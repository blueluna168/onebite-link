import { createClient as createSupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// 쿠키를 읽지 않는 서버용 클라이언트.
// "use cache" 안에서는 cookies()를 쓸 수 없어서, 캐시되는 조회에는 이 클라이언트를 쓴다.
export const createClient = () =>
  createSupabaseClient(supabaseUrl!, supabaseKey!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
