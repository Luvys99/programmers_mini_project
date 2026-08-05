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

//댓글 랜더링
function postCommentHtml(comment) {
    const user = Auth.currentUser();
    const isAuthor = user && user.id === comment.userId; // 내가 쓴 글이라면 true

    return `
    <div class="comment-item">
        <strong>${escapeHtml(comment.nickname)}</strong> ${escapeHtml(comment.content)}
        <span class="meta">${formatTimeAgo(comment.createAt)}</span>
    </div>
    ${isAuthor ? `<button data-action="delete-comment" data-id="${comment.id}" class="btn btn-danger">삭제</button>` : ``}
    </div>
    `;
}

function renderComments() {
    const list = JSON.parse(localStorage.getItem("mb.comments") || "[]")
        .filter((c) => c.postId === postId)
        .sort((a,b) => new Date(b.createAt) - new Date(a.createAt));

    const box = $("#comment-list");
    box.innerHTML = list.length ? list.map(postCommentHtml).join("") : "<p>아직 댓글이 없습니다.</p>";

 }

// DOM의 로드가 끝나면 불러와라
document.addEventListener("DOMContentLoaded", () => {
    renderPost();
    renderComments();

    $("#comment-form").addEventListener("submit", (e) => {
        e.preventDefault();

        const user = Auth.currentUser();
        if(!user) return alert("로그인이 필요합니다.");

        const fd = new FormData(e.target);
        const content = (fd.get("content") || "").trim();
        if(!content) return alert("댓글 내용을 입력해주세요.");

        const comments = JSON.parse(localStorage.getItem("mb.comments") || "[]");
        comments.push({
            id: uid("comment"),
            postId,
            userId: user.id,
            nickname: user.nickname,
            content,
            createAt: new Date().toISOString(),
        });
        localStorage.setItem("mb.comments", JSON.stringify(comments));

        e.target.reset();
        renderComments();
    });

    $("#comment-list").addEventListener("click", (e) => {
        const btn = e.target.closest('[data-action="delete-comment"]');
        if(!btn) return;
        if(!confirm("이 댓글을 삭제하시겠습니까?")) return;

        const reaminig = JSON.parse(localStorage.getItem("mb.comments") || "[]")
            .filter((c) => c.id !== btn.dataset.id);

        localStorage.setItem("mb.comments", JSON.stringify(reaminig));
        renderComments();
    });

});