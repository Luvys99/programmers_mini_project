/**
 * =============================================
 * board.js
 * ---------------------------------------------
 * board.html 파일 전용 ( 글 목록 불러오기 )
 * =============================================
 */

// 게시글 카드 정보 리턴해주는 함수
function postCardHtml(post){
    return `
    <a class="card" href="post.html?id=${encodeURIComponent(post.id)}">
        <span class="post-title">${post.title}</span>
        <div class="meta">${post.nickname} · ${formatTimeAgo(post.createAt)}</div>
    </a>
    `;
}

// 게시글을 불러와서 뿌려주는 코드
function renderPosts() {
    const list = JSON.parse(localStorage.getItem("mb.posts") || "[]")
        .sort( (a,b) => new Date(b.createAt) - new Date(a.createAt),
    );

    const box = $("#post-list");
    box.innerHTML = list.length ? list.map(postCardHtml).join("") : "<p>아직 글이 없습니다.</p>";
}

document.addEventListener("DOMContentLoaded", () => {
    renderPosts();
});