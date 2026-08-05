/**
 * =============================================
 * login.js
 * ---------------------------------------------
 * login.html 파일 전용 (로그인 폼 처리)
 * =============================================
 */

document.addEventListener("DOMContentLoaded", (e) => {
  if (Auth.currentUser()) {
    location.href = "board.html";
    return;
  }

  $("#login-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const fd = new FormData(e.target);
    const res = Auth.login({ email: fd.get("email"), password: fd.get("password") });
    if (!res.ok) return alert(res.error);
    location.href = "board.html";
  });
});
