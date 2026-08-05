/**
 * =============================================
 * register.js
 * ---------------------------------------------
 * register.html 파일 전용 (회원가입 폼 처리)
 * =============================================
 */

document.addEventListener("DOMContentLoaded", function () {
  if (Auth.currentUser()) {
    location.href = "board.html";
    return;
  }

  $("#register-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const fd = new FormData(e.target);
    const res = Auth.register({ nickname: fd.get("nickname"), email: fd.get("email"), password: fd.get("password") });
    if (!res.ok) return alert(res.error);
    alert("가입이 완료되었습니다. 로그인해주세요");
    location.href = "login.html";
  });
});
