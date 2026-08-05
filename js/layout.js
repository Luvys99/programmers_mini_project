/**
 * =============================================================
 * layout.js
 * -------------------------------------------------------------
 * 공통의 헤더와 푸터를 분리하는데 사용할 자바스크립트 파일
 * =============================================================
 * 
 */

// 바닐라 자바스크립트로 만들 때 클래스보다 객체로 만드는 것을 더 선호하신다. 
const layout = { 
    renderHeader() {
        //const host = document.querySelector("#app-header");
        const host = $("#app-header");
        if(!host) return;
        host.innerHTML = `
        <header class="site-header">
        <a class="brand" href="board.html">미니 게시판</a>
        <nav>
          <a href="board.html">목록</a>
          <a href="write.html">글쓰기</a>
          <!-- 로그인 성공하면 아래 UI가 보이도록 -->
          <!-- <span>김기수님</span>
            <button id="logout-btn" class="btn">로그아웃</button> -->
          <!-- 로그인 안되어 있으면 아래 UI가 보이도록 -->
          <a href="login.html">로그인</a>
          <a href="register.html">회원가입</a>
        </nav>
      </header>
    `;

    },
    renderFooter() {
        const host = $("#app-footer");
        if(!host) return;
        host.unnerHTML = `<footer class="site-footer">미니 게시판 · 실습용 프로젝트</footer>`;
    },
    init() {
        this.renderHeader();
        this.renderFooter();
    },

};

document.addEventListener("DOMContentLoaded", () => {
    layout.init();
});
