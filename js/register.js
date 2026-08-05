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
    const nickname = document.forms[0].nickname.value;
    const email = document.forms[0].email.value;
    const password = document.forms[0].password.value;

    const res = Auth.register({ nickname, email, password });
    if (!res.ok) return alert(res.error);
    alert("가입이 완료되었습니다. 로그인해주세요");
    location.href = "login.html";
  });
});
