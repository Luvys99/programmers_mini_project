/**
 * =============================================
 * layout.js
 * ---------------------------------------------
 * 공통의 헤더와 푸터를 분리하는데 사용할 자바스크립트 파일.
 * =============================================
 */

const Layout = {
  renderHeader() {
    const host = $("#app-header");
    if (!host) return;

    //로그인 상태인지 값 가져오기
    const user = Auth.currentUser();

    //로그인이 되어 있으면
    const rightArea = user 
    ? `<a href="write.html">글쓰기</a>
        <span>${escapeHtml(user.nickname)}</span>
        <button id="logout-btn" class="btn">로그아웃</button> ` 
    : `<a href="login.html">로그인</a>
        <a href="register.html">회원가입</a>`;
    
    host.innerHTML = `
    <header class="site-header">
      <a class="brand" href="board.html">미니 게시판</a>
      <nav>
        <a href="board.html">목록</a>
        ${rightArea}
      </nav>
    </header>
    `;

    const logoutBtn = $("#logout-btn");
    if( logoutBtn){
      logoutBtn.addEventListener("click", () => {
        Auth.logout();
        location.href = "login.html";
      });
    }

  },
  renderFooter() {
    const host = $("#app-footer");
    if (!host) return;
    host.innerHTML = `<footer class="site-footer">미니 게시판 · 실습용 프로젝트</footer>`;
  },
  init() {
    this.renderHeader();
    this.renderFooter();
  },
};

document.addEventListener("DOMContentLoaded", () => {
  Layout.init();
});
