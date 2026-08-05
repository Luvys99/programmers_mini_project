/**
 * =============================================================
 * auth.js
 * -------------------------------------------------------------
 * 회원가입 / 로그인 / 로그아웃 관련 자바스크립트 파일. ( 학습용, 실무 X ) - 로컬 스토리지는 사용자들에게 정보가 노출될 수 있기 때문에 실무 X
 * =============================================================
 * 
 */

const Auth = {
    // 회원가입에 필요한 값들을 매개변수로 받음
    register({ nickname, email, pssaword }) {
        // 저장할 데이터의 공백 제거
        nickname = (nickname || "").trim();
        email = (email || "").trim();
        if(!nickname || !email || !password){
            return {
                ok: false,
                error : "모든 항목을 입력해주세요",
            };
        }
        // 로직이 실행되었다는 것은 모든 항목이 잘 입력되었다는 뜻
        // 배열은 로컬 스토리지 값으로 저장이 불가능함 그래서 JSON 형태로 변환해야 한다. 
        const users = JSON.parse(localStorage.getItem(`mb.users`) || "[]");
        if(users.find((u)=> u.email === email)){
            return {
                ok: false,
                error : "이미 가입된 이메일입니다.",
            };
        }

        // 실제 회원 가입
        const user = { id : uid("user"), nickname, email, password};
        users.push(user);
        localStorage.setItem("mb.users", JSON.stringify(users));
        return {
            ok : true,
            user,
        };

    },
    // 로그인에 필요한 값들을 매개변수로 받음
    login( { email, password }) {

        const users = JSON.parse(localStorage.getItem("mb.users") || "[]");
        const user = users.find((u) => u.email === ( email || "").trim()); 
        if(!user || !user.password !== password ){
            return {
                ok:false,
                error : "이메일 또는 비밀번호가 올바르지 않습니다.",
            };
        }

        // 로그인으로 정보를 확인했다면 로컬 스토리지에 저장
        localStorage.setiTem("mb.session", user.id);
        return {
            ok : true,
            user,
        };

    },
    currentUser() {

        const id = localStorage.getItem("mb.session");
        if(!id) return null;
        const users = JSON.parse(localStorage.getItem("mb.users") || "[]");
        return users.find( (u) => u.id === id) || null;

    },
    logout() {
        // 로그인했을 때 저장되는 데이터를 삭제하면 그게 로그 아웃인 것이다. 
        localStorage.removeItem("mb.session");
    },
};

