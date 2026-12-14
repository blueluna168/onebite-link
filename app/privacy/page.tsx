import type { Metadata } from "next";
import Link from "next/link";

// 개인정보 처리방침. 로그인 없이 누구나 볼 수 있어야 한다
// (proxy의 보호 대상 경로에 넣지 않는다).
// 개인정보보호위원회 「개인정보 처리방침 작성지침(2025.4.)」 기준으로 작성했다.
// 수집 항목·위탁·국외 이전이 바뀌면 이 페이지도 함께 고친다.

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: "한입 링크의 개인정보 처리방침 안내 페이지입니다.",
  robots: { index: true, follow: true },
};

const SERVICE_NAME = "한입 링크";
const OPERATOR_NAME = "홍길동";
const CONTACT_EMAIL = "honggildong@gmail.com";

// 시행일은 고정값이다. 내용을 바꿀 때만 새 시행일로 고치고,
// 시행 7일 전부터 변경 사항을 알린다.
const EFFECTIVE_DATE = "2026-12-14";

const SECTIONS = [
  { id: "purpose", title: "개인정보의 처리 목적" },
  { id: "items", title: "처리하는 개인정보의 항목 및 수집 방법" },
  { id: "retention", title: "개인정보의 처리 및 보유 기간" },
  { id: "destruction", title: "개인정보의 파기 절차 및 방법" },
  { id: "outsourcing", title: "개인정보 처리업무의 위탁" },
  { id: "transfer", title: "개인정보의 국외 이전" },
  { id: "rights", title: "정보주체의 권리·의무 및 행사방법" },
  { id: "security", title: "개인정보의 안전성 확보 조치" },
  { id: "cookies", title: "개인정보 자동 수집 장치의 설치·운영 및 거부" },
  { id: "officer", title: "개인정보 보호책임자" },
  { id: "remedy", title: "권익침해 구제방법" },
  { id: "changes", title: "개인정보 처리방침의 변경" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-[640px] px-5 pb-16 pt-9">
      <Link
        href="/"
        className="link-hover text-[14px] font-bold leading-[1.4] text-[var(--accent)]"
      >
        {SERVICE_NAME}
      </Link>
      <header className="mb-6 mt-3">
        <h1 className="text-[26px] font-bold leading-[1.3] tracking-tight">
          개인정보 처리방침
        </h1>
        <p className="mt-2 text-[14px] leading-[1.4] text-[var(--text-sub)]">
          시행일: <time dateTime={EFFECTIVE_DATE}>{EFFECTIVE_DATE}</time>
        </p>
      </header>

      <div className="flex flex-col gap-6">
        <Card>
          <p>
            {SERVICE_NAME}(이하 &quot;서비스&quot;)은 정보주체의 자유와 권리
            보호를 위해 「개인정보 보호법」 및 관계 법령이 정한 바를 준수하여,
            적법하게 개인정보를 처리하고 안전하게 관리하고 있습니다. 이에
            「개인정보 보호법」 제30조에 따라 정보주체에게 개인정보의 처리와
            보호에 관한 절차 및 기준을 안내하고, 이와 관련한 고충을 신속하고
            원활하게 처리할 수 있도록 하기 위하여 다음과 같이 개인정보
            처리방침을 수립·공개합니다.
          </p>
        </Card>

        <Card>
          <nav aria-label="목차">
            <h2 className="mb-3 text-[17px] font-bold leading-[1.4]">목차</h2>
            <ol className="flex list-decimal flex-col gap-1 pl-6 text-[15px] leading-[1.5]">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="link-hover text-[var(--accent)]"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </Card>

        <Section id="purpose">
          <p>
            서비스는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는
            개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이
            변경되는 경우에는 「개인정보 보호법」 제18조에 따라 별도의 동의를
            받는 등 필요한 조치를 이행할 예정입니다.
          </p>
          <ol className="flex list-decimal flex-col gap-3 pl-6">
            <li>
              <strong>회원 가입 및 관리</strong>
              <br />
              회원 가입 의사 확인, 본인 식별·인증, 회원자격 유지·관리, 비밀번호
              재설정 메일 발송, 서비스 부정이용 방지
            </li>
            <li>
              <strong>서비스 제공</strong>
              <br />
              링크와 폴더의 저장·조회·수정·삭제, 저장한 링크의 제목·설명·썸네일
              정보 표시
            </li>
            <li>
              <strong>고충 처리</strong>
              <br />
              정보주체의 문의사항 확인, 사실조사를 위한 연락·통지, 처리결과 통보
            </li>
          </ol>
        </Section>

        <Section id="items">
          <p>
            서비스는 「개인정보 보호법」 제15조제1항제4호(계약의 체결·이행)에
            따라 서비스 제공에 필요한 최소한의 개인정보를 처리합니다.
          </p>
          <Table
            head={["구분", "수집 항목", "수집 방법"]}
            rows={[
              [
                "이메일 회원가입",
                "(필수) 이메일 주소, 비밀번호(단방향 암호화하여 저장하며 원문은 보관하지 않음)",
                "회원가입 화면에서 직접 입력",
              ],
              [
                "카카오 로그인",
                "(필수) 카카오 회원번호, 카카오계정 이메일 주소, 닉네임, 프로필 사진",
                "카카오 로그인 시 정보주체가 동의한 항목을 카카오로부터 전달받음",
              ],
              [
                "서비스 이용",
                "저장한 링크의 주소·제목·설명·썸네일 이미지 주소, 폴더 이름",
                "서비스 이용 과정에서 정보주체가 입력하거나 생성",
              ],
              [
                "자동 수집",
                "IP 주소, 쿠키, 접속 일시, 서비스 이용 기록, 브라우저 정보(User-Agent)",
                "서비스 이용 과정에서 자동으로 생성·수집",
              ],
            ]}
          />
        </Section>

        <Section id="retention">
          <p>
            서비스는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터
            개인정보를 수집할 때 안내한 보유·이용기간 내에서 개인정보를
            처리·보유합니다.
          </p>
          <Table
            head={["처리 목적", "보유 기간"]}
            rows={[
              ["회원 가입 및 관리", "회원 탈퇴 시까지"],
              ["서비스 제공(링크·폴더)", "회원 탈퇴 또는 정보주체가 삭제할 때까지"],
              ["고충 처리", "처리 완료 시까지"],
            ]}
          />
          <p className="text-[14px] leading-[1.5] text-[var(--text-sub)]">
            다만, 관계 법령 위반에 따른 수사·조사가 진행 중인 경우에는 해당
            수사·조사 종료 시까지 보유합니다.
          </p>
        </Section>

        <Section id="destruction">
          <p>
            서비스는 개인정보 보유기간의 경과, 처리목적 달성으로 개인정보가
            불필요하게 되었을 때에는 지체 없이 해당 개인정보를 파기합니다.
          </p>
          <ul className="flex list-disc flex-col gap-2 pl-6">
            <li>
              <strong>파기 절차</strong>: 회원 탈퇴 요청 또는 보유기간 만료 시
              지체 없이 파기합니다.
            </li>
            <li>
              <strong>파기 방법</strong>: 전자적 파일 형태의 정보는 복구 및
              재생이 불가능한 방법으로 영구 삭제합니다.
            </li>
          </ul>
        </Section>

        <Section id="outsourcing">
          <p>
            서비스는 원활한 서비스 운영을 위해 다음과 같이 개인정보 처리업무를
            위탁하고 있습니다.
          </p>
          <Table
            head={["수탁자", "위탁 업무", "보유·이용 기간"]}
            rows={[
              [
                "Supabase, Inc.",
                "회원 정보와 링크·폴더 데이터의 저장, 로그인·인증 처리, 비밀번호 재설정 메일 발송",
                "회원 탈퇴 또는 위탁계약 종료 시까지",
              ],
              [
                "Vercel Inc.",
                "웹 서비스 호스팅 및 운영",
                "위탁계약 종료 시까지",
              ],
            ]}
          />
          <p className="text-[14px] leading-[1.5] text-[var(--text-sub)]">
            서비스는 「개인정보 보호법」 제26조에 따라 위탁계약 시 개인정보의
            안전한 처리를 위한 기술적·관리적 보호조치, 재위탁 제한, 수탁자에
            대한 관리·감독, 손해배상 책임에 관한 사항을 계약(수탁자의 데이터
            처리 약관)으로 정하고 있습니다. 위탁 업무의 내용이나 수탁자가
            변경될 경우 지체 없이 이 처리방침을 통하여 공개합니다.
          </p>
        </Section>

        <Section id="transfer">
          <p>
            서비스는 아래와 같이 개인정보를 국외에서 저장·처리하고 있습니다.
            이는 서비스 제공 계약의 이행을 위하여 개인정보의 처리위탁·보관이
            필요한 경우로서, 「개인정보 보호법」 제28조의8제1항제3호가목에 따라
            이 처리방침에 공개하는 방법으로 진행합니다.
          </p>
          <Table
            head={["항목", "Supabase, Inc.", "Vercel Inc."]}
            rows={[
              [
                "이전받는 자의 연락처",
                "privacy@supabase.com",
                "privacy@vercel.com",
              ],
              [
                "이전 국가",
                "싱가포르 (AWS ap-southeast-1 리전)",
                "미국",
              ],
              [
                "이전 일시 및 방법",
                "회원가입·로그인 및 서비스 이용 시점에 암호화된 네트워크(HTTPS)를 통해 전송",
                "서비스 접속 시점에 암호화된 네트워크(HTTPS)를 통해 전송",
              ],
              [
                "이전 항목",
                "2항에 적힌 모든 항목 (이메일 주소, 암호화된 비밀번호, 카카오 회원번호·이메일 주소·닉네임·프로필 사진, 링크·폴더 정보, IP 주소, 접속 일시)",
                "IP 주소, 쿠키, 접속 일시, 서비스 이용 기록, 브라우저 정보, 요청 처리 과정에서 전달되는 이메일 주소와 링크·폴더 정보",
              ],
              [
                "이전 목적",
                "회원 정보와 서비스 데이터의 저장, 로그인·인증 처리, 비밀번호 재설정 메일 발송",
                "웹 서비스 호스팅 및 요청 처리",
              ],
              [
                "보유·이용 기간",
                "회원 탈퇴 또는 위탁계약 종료 시까지",
                "위탁계약 종료 시까지",
              ],
            ]}
          />
          <p>
            정보주체는 개인정보의 국외 이전을 거부할 수 있습니다. 거부하려면
            회원 탈퇴를 요청하거나{" "}
            <EmailLink />로 연락해 주세요. 다만, 국외 이전은 서비스 제공에
            필수적이므로 거부할 경우 서비스를 이용할 수 없습니다.
          </p>
        </Section>

        <Section id="rights">
          <p>
            정보주체는 서비스에 대해 언제든지 다음과 같은 개인정보 보호 관련
            권리를 행사할 수 있습니다.
          </p>
          <ol className="flex list-decimal flex-col gap-1 pl-6">
            <li>개인정보 열람 요구</li>
            <li>개인정보 정정·삭제 요구</li>
            <li>개인정보 처리정지 요구</li>
            <li>개인정보 처리에 대한 동의 철회 및 회원 탈퇴</li>
          </ol>
          <p>
            저장한 링크와 폴더는 서비스 화면에서 직접 수정·삭제할 수 있습니다.
            그 밖의 권리 행사와 회원 탈퇴는 <EmailLink />로 이메일을 보내 요청할
            수 있으며, 서비스는 지체 없이 조치하겠습니다.
          </p>
        </Section>

        <Section id="security">
          <ul className="flex list-disc flex-col gap-2 pl-6">
            <li>
              <strong>기술적 조치</strong>: 비밀번호 단방향 암호화 저장, HTTPS
              통신 암호화, 데이터베이스 행 수준 보안(Row Level Security)을 적용해
              본인의 데이터에만 접근할 수 있도록 접근 권한 제한
            </li>
            <li>
              <strong>관리적 조치</strong>: 개인정보 취급자 최소화, 정기적인 자체
              점검
            </li>
            <li>
              <strong>물리적 조치</strong>: 국제 보안 인증(SOC 2)을 획득한
              클라우드 인프라 이용
            </li>
          </ul>
        </Section>

        <Section id="cookies">
          <p>
            서비스는 로그인 상태를 유지하기 위해 쿠키(cookie)를 사용합니다.
            광고나 방문 분석을 위한 쿠키는 사용하지 않습니다.
          </p>
          <ul className="flex list-disc flex-col gap-2 pl-6">
            <li>
              <strong>사용 목적</strong>: 로그인 세션 유지
            </li>
            <li>
              <strong>거부 방법</strong>: 웹브라우저의 설정 &gt; 개인정보 보호 및
              보안 메뉴에서 쿠키 저장을 거부할 수 있습니다. 다만, 쿠키 저장을
              거부하면 로그인이 필요한 서비스를 이용할 수 없습니다.
            </li>
          </ul>
        </Section>

        <Section id="officer">
          <p>
            서비스는 개인정보 처리에 관한 업무를 총괄하여 책임지고, 개인정보
            처리와 관련한 정보주체의 불만처리 및 피해구제를 위하여 아래와 같이
            개인정보 보호책임자를 지정하고 있습니다.
          </p>
          <div className="rounded-[12px] bg-[var(--bg)] px-4 py-3">
            <p>
              <strong>개인정보 보호책임자</strong>: {OPERATOR_NAME}
            </p>
            <p>
              <strong>연락처</strong>: <EmailLink />
            </p>
          </div>
        </Section>

        <Section id="remedy">
          <p>
            정보주체는 개인정보 침해로 인한 구제를 받기 위하여 아래 기관에 분쟁
            해결이나 상담을 신청할 수 있습니다.
          </p>
          <ul className="flex list-disc flex-col gap-1 pl-6">
            <RemedyItem
              name="개인정보분쟁조정위원회"
              phone="1833-6972"
              href="https://www.kopico.go.kr"
              label="www.kopico.go.kr"
            />
            <RemedyItem
              name="개인정보침해신고센터"
              phone="118"
              href="https://privacy.kisa.or.kr"
              label="privacy.kisa.or.kr"
            />
            <RemedyItem
              name="대검찰청"
              phone="1301"
              href="https://www.spo.go.kr"
              label="www.spo.go.kr"
            />
            <RemedyItem
              name="경찰청"
              phone="182"
              href="https://ecrm.cyber.go.kr"
              label="ecrm.cyber.go.kr"
            />
          </ul>
        </Section>

        <Section id="changes">
          <p>
            이 개인정보 처리방침은 {EFFECTIVE_DATE}부터 적용됩니다. 법령, 정책
            또는 보안기술의 변경에 따라 내용이 추가·삭제·수정될 경우에는 변경
            사항의 시행 7일 전부터 이 페이지를 통하여 고지합니다.
          </p>
        </Section>
      </div>
    </main>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="card flex flex-col gap-3 rounded-[16px] bg-[var(--card)] p-5">
      {children}
    </div>
  );
}

// 목차의 순서대로 제목 앞에 번호를 붙인다.
function Section({
  id,
  children,
}: {
  id: SectionId;
  children: React.ReactNode;
}) {
  const index = SECTIONS.findIndex((section) => section.id === id);
  return (
    <section id={id} className="scroll-mt-6">
      <Card>
        <h2 className="text-[20px] font-bold leading-[1.4]">
          {index + 1}. {SECTIONS[index].title}
        </h2>
        {children}
      </Card>
    </section>
  );
}

// 보더 대신 옅은 배경의 머리행과 행 사이 옅은 선으로 구분한다.
function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[14px] leading-[1.5]">
        <thead className="bg-[var(--bg)]">
          <tr>
            {head.map((cell) => (
              <th
                key={cell}
                scope="col"
                className="px-3 py-2 font-bold first:rounded-l-[8px] last:rounded-r-[8px]"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row[0]}
              className="border-b border-[rgba(0,0,0,0.06)] last:border-b-0"
            >
              {row.map((cell, i) => (
                <td key={i} className="px-3 py-2 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EmailLink() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="link-hover text-[var(--accent)]"
    >
      {CONTACT_EMAIL}
    </a>
  );
}

function RemedyItem({
  name,
  phone,
  href,
  label,
}: {
  name: string;
  phone: string;
  href: string;
  label: string;
}) {
  return (
    <li>
      {name}: (국번없이) {phone} (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className="link-hover text-[var(--accent)]"
      >
        {label}
      </a>
      )
    </li>
  );
}
