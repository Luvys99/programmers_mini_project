/* 요소 선택 짧은 별칭 */
const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

/** 사용자 입력을 안전하게 표시하기 위한 이스케이프 (XSS 방지) */
function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** 고유 id 생성 (시간 + 랜덤) */
function uid(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

/** 주소창의 ?key=value 값을 읽기 (예: post.html?id=abc → getParam('id') === 'abc') */
function getParam(name, fallback = "") {
  return new URLSearchParams(location.search).get(name) ?? fallback;
}

/** 상대 시간 표기: "방금 전", "3분 전" ... */
function formatTimeAgo(dateInput) {
  const diffSec = Math.floor(
    (Date.now() - new Date(dateInput).getTime()) / 1000,
  );
  if (diffSec < 60) return "방금 전";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}분 전`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour}시간 전`;
  return `${Math.floor(diffHour / 24)}일 전`;
}
