import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

export type OpenGraph = {
  // 리다이렉트를 따라간 뒤의 최종 주소
  url: string;
  title: string;
  description: string;
  // 썸네일 이미지 주소. 없으면 null
  image: string | null;
};

export class OpenGraphError extends Error {}

const TIMEOUT_MS = 6000;
const MAX_REDIRECTS = 5;
const MAX_HTML_BYTES = 512 * 1024;

// http(s) 주소만 받는다. 아니면 null
export function parseHttpUrl(input: string): URL | null {
  try {
    const url = new URL(input.trim());
    return url.protocol === "http:" || url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

function isPrivateAddress(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    );
  }
  const v6 = ip.toLowerCase();
  if (v6.startsWith("::ffff:")) return isPrivateAddress(v6.slice(7));
  return (
    v6 === "::" ||
    v6 === "::1" ||
    v6.startsWith("fc") ||
    v6.startsWith("fd") ||
    v6.startsWith("fe80")
  );
}

// 서버가 대신 요청을 보내 주는 기능이라, 내부망·로컬 주소로는 나가지 못하게 막는다.
async function assertPublicHost(url: URL): Promise<void> {
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost")) {
    throw new OpenGraphError("접근할 수 없는 주소입니다.");
  }
  let addresses: string[];
  if (isIP(host)) {
    addresses = [host];
  } else {
    try {
      addresses = (await lookup(host, { all: true })).map((a) => a.address);
    } catch {
      throw new OpenGraphError("주소를 찾을 수 없습니다.");
    }
  }
  if (addresses.some(isPrivateAddress)) {
    throw new OpenGraphError("접근할 수 없는 주소입니다.");
  }
}

async function fetchHtml(start: URL): Promise<{ html: string; url: URL }> {
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  let url = start;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    await assertPublicHost(url);

    let res: Response;
    try {
      res = await fetch(url, {
        // 리다이렉트는 직접 따라가며 매번 주소를 검사한다.
        redirect: "manual",
        signal,
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; LinkPreviewBot/1.0)",
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "ko,en;q=0.8",
        },
      });
    } catch {
      throw new OpenGraphError("페이지를 불러오지 못했습니다.");
    }

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      const next = location ? parseHttpUrl(new URL(location, url).href) : null;
      if (!next) throw new OpenGraphError("페이지를 불러오지 못했습니다.");
      url = next;
      continue;
    }
    if (!res.ok) {
      throw new OpenGraphError(`페이지를 불러오지 못했습니다. (${res.status})`);
    }

    const contentType = res.headers.get("content-type") ?? "";
    if (contentType && !/html|xml/i.test(contentType)) {
      // 이미지·PDF 같은 파일 주소: 읽을 메타 정보가 없다.
      return { html: "", url };
    }
    return { html: await readLimited(res, contentType), url };
  }
  throw new OpenGraphError("리다이렉트가 너무 많습니다.");
}

// 메타 태그는 문서 앞부분에 있으므로 앞쪽 일부만 읽는다.
async function readLimited(res: Response, contentType: string) {
  const reader = res.body?.getReader();
  if (!reader) return "";

  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (size < MAX_HTML_BYTES) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      size += value.byteLength;
    }
  } catch {
    throw new OpenGraphError("페이지를 불러오지 못했습니다.");
  } finally {
    reader.cancel().catch(() => {});
  }

  const bytes = Buffer.concat(chunks);
  const charset = /charset=["']?([\w-]+)/i.exec(contentType)?.[1];
  try {
    return new TextDecoder(charset ?? "utf-8").decode(bytes);
  } catch {
    return new TextDecoder("utf-8").decode(bytes);
  }
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] !== "#") return ENTITIES[code.toLowerCase()] ?? match;
    const point =
      code[1].toLowerCase() === "x"
        ? parseInt(code.slice(2), 16)
        : parseInt(code.slice(1), 10);
    try {
      return String.fromCodePoint(point);
    } catch {
      return match;
    }
  });
}

function clean(text: string | undefined): string {
  return text ? decodeEntities(text).replace(/\s+/g, " ").trim() : "";
}

// <meta property="og:title" content="..."> 같은 태그를 { "og:title": "..." } 로 모은다.
function collectMeta(html: string): Map<string, string> {
  const meta = new Map<string, string>();
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = new Map<string, string>();
    for (const m of tag.matchAll(
      /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g,
    )) {
      attrs.set(m[1].toLowerCase(), m[2] ?? m[3] ?? m[4] ?? "");
    }
    const key = (attrs.get("property") ?? attrs.get("name"))?.toLowerCase();
    const content = attrs.get("content");
    // 같은 키가 여러 번 나오면 첫 번째 값을 쓴다.
    if (key && content && !meta.has(key)) meta.set(key, content);
  }
  return meta;
}

export async function fetchOpenGraph(input: string): Promise<OpenGraph> {
  const start = parseHttpUrl(input);
  if (!start) {
    throw new OpenGraphError("http 또는 https로 시작하는 주소를 입력해 주세요.");
  }

  const { html, url } = await fetchHtml(start);
  const meta = collectMeta(html);
  const pick = (...keys: string[]) =>
    clean(keys.map((k) => meta.get(k)).find(Boolean));

  const title =
    pick("og:title", "twitter:title") ||
    clean(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1]) ||
    url.hostname.replace(/^www\./, "");

  const rawImage = pick("og:image", "og:image:url", "twitter:image");
  // 상대 경로로 적힌 이미지는 페이지 주소를 기준으로 풀어 준다.
  const image = rawImage
    ? (parseHttpUrl(new URL(rawImage, url).href)?.href ?? null)
    : null;

  return {
    url: url.href,
    title: title.slice(0, 200),
    description: pick("og:description", "twitter:description", "description").slice(0, 500),
    image,
  };
}
