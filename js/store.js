
// 리팩토링
// 흩어져 있던 메서드들을 store.js에 한번에 묶어서 관리
const Store = {
    KEYS: {
        users: "mb.users",
        session: "mb.session",
        posts: "mb.posts",
        comments: "mb.comments",
    },

    _get(Key, fallback) {
        try{
            const raw = localStorage.getItem(Key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    },
    _set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },
    // 유저 목록에서 사용할 수 있는 스토리지 저장
    getUsers() {
        return this._get(this.KEYS.users, []);
    },
    saveUsers(list) {
        this._set(this.KEYS.users, list);
    },
    // 로그인 세션
    getSessionUserId() {
        return this._get(this.KEYS.session, null);
    },
    setSession(userId) {
        this._set(this.KEYS.session, userId);
    },
    // 로그 아웃
    clearSession() {
        localStorage.removeItem(this.KEYS.session);
    },
    // 게시글 목록
    getPosts() {
        return this._get(this.KEYS.posts, []);
    },
    savePosts(list) {
        this._set(this.KEYS.posts, list);
    },
    // 댓글 목록
    getComments() {
        return this._get(this.KEYS.comments, []);  
    },
    saveComments(list) {
        this._set(this.KEYS.comments, list);
    },
};