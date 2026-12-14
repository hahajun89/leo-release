// 레오 모바일 설정 — 수파베이스 프로젝트 주소와 「공개 키」 두 가지만 넣어요.
// 공개 키(anon / publishable)는 앱에 들어가도 되는 키예요. 「service_role」·「secret」 키와 DB 비밀번호는 절대 여기에 넣지 마세요.
window.LEO_CONFIG = {
  url: "https://gmbitdyojbwzmbtekxik.supabase.co",
  key: "sb_publishable_u_UvkzWSoTR4eE83QZFQlg_Lxtkm3It", // 공개 키 (publishable) — 앱에 들어가도 되는 키
  vapid: "BFvEJlGZ7GIforH9fVoX5iP4PFwGbOiHz_bRQk6daM0mCk9PQh2itejfKAOW1-PGb0bkHJ6daqWUdGk5Luv1anY",      // 알림 공개 키 — 앱 「더 보기 › 알림 키 만들기」에서 만든 값
  center: ""      // 화면 위에 보일 이름 (비워도 돼요)
};
