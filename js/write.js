/**
 * =============================================
 * write.js
 * ---------------------------------------------
 * write.html 파일 전용 ( 글쓰기 처리 )
 * =============================================
 */

document.addEventListener("DOMContentLoaded", () => {
    const user = Auth.currentUser();

    if(!user) {
        alert("로그인이 필요합니다.");
        location.href = "login.html";
        return;
    }

    $("#post-form").addEventListener("submit" , (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const title = (fd.get("title") || "").trim();
        const content = (fd.get("content") || "").trim();
        if(!title || !content){
            return alert("제목과 내용을 모두 입력해주세요.");
        }

        const posts = JSON.parse(localStorage.getItem("mb.posts") || "[]");
        posts.push({
            id: uid("post"),
            userId: user.id,
            nickname: user.nickname,
            title,
            content,
            createAt: new Date().toISOString(),
        });
        localStorage.setItem("mb.posts", JSON.stringify(posts));
        alert("게시글이 등록되었습니다.");
        location.href = "board.html";
    });
});