// 게스트(포트폴리오 공개용 데모 계정) 판별.
// 데모 계정은 Supabase app_metadata.demo = true. DB 쪽 읽기 전용 트리거(migrations/20261106050000_guest_read_only.sql)와 같은 기준이다.
export const GUEST_READ_ONLY_MESSAGE = "게스트 모드는 읽기 전용이에요";

export function isGuestClaims(claims: unknown): boolean {
  if (!claims || typeof claims !== "object") return false;
  const meta = (claims as { app_metadata?: unknown }).app_metadata;
  return Boolean(meta && typeof meta === "object" && (meta as { demo?: unknown }).demo === true);
}

// 자동 게스트 입장: 로그인 안 한 방문자를 로그인 화면 대신 데모 계정으로 바로 들여보낸다.
// Vercel 환경 변수 AUTO_GUEST=on + DEMO_USER_ID가 둘 다 있을 때만 켜진다. 끄려면 AUTO_GUEST를 지우고 재배포.
export function isAutoGuestEnabled(): boolean {
  return process.env.AUTO_GUEST === "on" && Boolean(process.env.DEMO_USER_ID);
}

// 입장 후 돌아갈 경로. 같은 사이트 경로만 허용 (외부 주소로 튕기는 오픈 리다이렉트 방지)
export function safeNextPath(next: string | null): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return "/";
  if (next === "/auth" || next.startsWith("/auth/")) return "/";
  return next;
}
