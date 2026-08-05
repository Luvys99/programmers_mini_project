/**
 * =============================================
 * post.js
 * ---------------------------------------------
 * post.html 파일 전용 ( 상세 페이지 처리 )
 * =============================================
 */

const postId = getParam("id");

function renderPost() {
    const posts = JSON.parse(localStorage.getItem("mb.posts") || "[]");
    const post = posts.find(p => p.id === postId);
    const box = $("#post-detail");
    if(!post){
        box.innerHTML = "<p>글을 찾을 수 없습니다.</p>";
        return;
    }

    const user = Auth.currentUser();
    const isAuthor = user && user.id === post.userId; // 내가 쓴 글이라면 true

    box.innerHTML = `
    <div class="card">
        <h2>${escapeHtml(post.title)}</h2>
        <div class="meta">${escapeHtml(post.nickname)} · ${formatTimeAgo(post.createAt)}</div>
        <p>${escapeHtml(post.content)}</p>
        ${isAuthor ? `<button id="delete-post-btn" class="btn btn-danger">삭제</button>` : ``}
    </div>
    `;

    const deleteBtn = $("#delete-post-btn");
    if(deleteBtn) {
        deleteBtn.addEventListener("click", () => {
            if(!confirm("정말 삭제할까요?")) return;
            const remaining = posts.filter(p => p.id !== postId);
            localStorage.setItem("mb.posts", JSON.stringify(remaining));
            location.href = "board.html";
        });
    }
}

// DOM의 로드가 끝나면 불러와라
document.addEventListener("DOMContentLoaded", () => {
    renderPost();
});