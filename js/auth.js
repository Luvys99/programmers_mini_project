/**
 * =============================================
 * auth.js
 * ---------------------------------------------
 * 회원가입 / 로그인 / 로그아웃 관련 자바스크립트 파일. (학습용, 실무x)
 * =============================================
 */

const Auth = {
  register({ nickname, email, password }) {
    nickname = (nickname || "").trim();
    email = (email || "").trim();

    // 매개변수 값 확인
    if (!nickname || !email || !password) {
      return {
        ok: false,
        error: "모든 항목을 입력해주세요",
      };
    }
    // 가입된 회원인지 확인
    //const users = JSON.parse(localStorage.getItem("mb.users") || "[]");
    const users = Store.getUsers();
    if (users.find((u) => u.email === email)) {
      return {
        ok: false,
        error: "이미 가입된 이메일입니다.",
      };
    }
    // 실제 회원 가입
    const user = { id: uid("user"), nickname, email, password };
    users.push(user);
    // localStorage.setItem("mb.users", JSON.stringify(users));
    Store.saveUsers(users);
    return {
      ok: true,
      user,
    };
  },
  login({ email, password }) {
    // const users = JSON.parse(localStorage.getItem("mb.users") || "[]");
    const users = Store.getUsers();
    const user = users.find((u) => u.email === (email || "").trim());
    if (!user || user.password !== password) {
      return {
        ok: false,
        error: "이메일 또는 비밀번호가 올바르지 않습니다.",
      };
    }
    //localStorage.setItem("mb.session", user.id);
    Store.setSession(user.id);
    return {
      ok: true,
      user,
    };
  },
  currentUser() {
    // const id = localStorage.getItem("mb.session");
    const id = Store.getSessionUserId();
    if (!id) return null;
    // const users = JSON.parse(localStorage.getItem("mb.users") || "[]");
    // return user.find((u) => u.id === id) || null;
    return Store.getUsers().find((u) => u.id === id) || null;
  },
  logout() {
    //localStorage.removeItem("mb.session");
    Store.clearSession();
  },
};
