// 참고자료(패들렛 '탐구보고서' 1~11)와 탐구계획서 항목 정의
// 학생 화면(index.html)과 교사 화면(teacher.html)이 함께 사용합니다.

const PADLET = "https://padlet.com/ksjssam/2026-2-2dductx4y3r5cozp";
const W = (id) => PADLET + "/wish/" + id;

window.RESOURCES = [
  { no: 1, title: "주제 영역(목표) 찾기", tip: "주요결과(8~11쪽), 인포그래픽(12~15쪽)에서 우리 팀의 SDG 목표를 고르세요.",
    links: [
      { label: "한국의 SDG 이행보고서 2025 (PDF)", url: W("E851Q0O6lKxwaVAb") },
      { label: "지표누리 SDG 통계", url: "https://www.index.go.kr/sdg" }
    ] },
  { no: 2, title: "선행연구에서 주제 찾기 – 우수 보고서", tip: "선배들의 보고서에서 주제, 가설, 실험 방법을 어떻게 썼는지 살펴보세요.",
    links: [
      { label: "2025 우수 보고서 (PDF)", url: W("O7A9QmozrRAnW6x3") },
      { label: "2024 우수 보고서 (PDF)", url: W("YDgnZe1zrRdxZwrA") },
      { label: "2024 지속가능발전 공모전 우수사례집 (PDF)", url: W("goElQyORp5XbW3yY") }
    ] },
  { no: 3, title: "선행연구에서 주제 찾기 – 전국과학전람회", tip: "국립중앙과학관 → 행사 → 전국과학전람회 → 전람회 통합검색에서 키워드로 찾아보세요.",
    links: [
      { label: "국립중앙과학관", url: "https://www.science.go.kr/mps/index.do" },
      { label: "패들렛 실습 안내", url: W("LNV1Q7yjLKPBWmq3") }
    ] },
  { no: 4, title: "지속가능발전포털에서 주제 찾기", tip: "국민참여마당 → 지속가능발전 실천 사례 → 공모전 결과를 살펴보세요.",
    links: [
      { label: "지속가능발전포털", url: "https://ncsd.go.kr/" },
      { label: "2025 지속가능발전 공모전 우수 사례집 (PDF)", url: W("L8KjW9v2LBX2aJbv") },
      { label: "2024 지속가능발전 공모전 우수사례집 (PDF)", url: W("BJkrQA9RL1pwQEge") }
    ] },
  { no: 5, title: "논문 검색을 통한 주제 찾기 – 사이언스온", tip: "키워드 검색, 워드 클라우드, 논문 초록 요약(AI-Helper)을 활용하세요. 출처는 꼭 기록!",
    links: [
      { label: "사이언스온 SCIENCE ON", url: "https://scienceon.kisti.re.kr/main/mainForm.do" },
      { label: "패들렛 실습 안내", url: W("lkROZPpk09OOZjMg") }
    ] },
  { no: 6, title: "과학잡지, 과학기사를 통한 주제 찾기", tip: "기사를 요약하고, 기사와 연결된 과학 원리를 찾아 정리해 보세요.",
    links: [
      { label: "사이언스타임즈", url: "https://www.sciencetimes.co.kr/" },
      { label: "YTN 사이언스", url: "https://science.ytn.co.kr/" },
      { label: "KISTI 과학향기", url: "https://scent.kisti.re.kr/site/main/home" },
      { label: "BBC 사이언스", url: "https://www.bbcscience.kr/" },
      { label: "메이커스 매거진", url: "http://makersmagazine.net/" },
      { label: "패들렛 실습 안내(과학잡지)", url: W("XGyBQb1kL35waL6K") },
      { label: "패들렛 실습 안내(과학기사)", url: W("1xkVaqozJRygZl0e") }
    ] },
  { no: 7, title: "다큐멘터리를 통한 주제 찾기", tip: "논제와 관련된 다큐멘터리를 보고 질문을 만들어 보세요.",
    links: [
      { label: "추천 다큐멘터리 (유튜브)", url: "https://youtu.be/utlRrigdi4I?feature=shared" },
      { label: "패들렛 실습 안내", url: W("j40PQDY4k7MkZvXB") }
    ] },
  { no: 8, title: "도서에서 주제 찾기", tip: "관련 도서의 머리말(전체)과 목차(소주제)를 보고 질문을 만들어 보세요.",
    links: [
      { label: "교보문고 도서 검색", url: "https://www.kyobobook.co.kr/" },
      { label: "패들렛 실습 안내", url: W("wKmOZ57AmKdVazMA") }
    ] },
  { no: 9, title: "인터넷 검색을 통한 주제 찾기", tip: "위키로 뼈대를 잡고, 검색으로 근거 자료를 모으세요. 위키는 참고문헌으로 쓰지 않아요.",
    links: [
      { label: "나무위키", url: "https://namu.wiki/" },
      { label: "위키백과(영문)", url: "https://en.wikipedia.org/" },
      { label: "패들렛 실습 안내", url: W("R7dXadNzrKb0Z6bl") }
    ] },
  { no: 10, title: "생활 속에서 논제 관련 주제 찾기", tip: "학교, 집, 동네에서 직접 보고 겪은 불편함에서 출발해 보세요.",
    links: [
      { label: "패들렛 실습 자료", url: W("E1P8aXpkLrO8awA9") }
    ] },
  { no: 11, title: "교과서에서 주제 찾기", tip: "교과서에서 논제와 관련된 과학 개념을 찾아 정리하고, 질문을 만들어 보세요.",
    links: [
      { label: "패들렛 실습 안내", url: W("zV61Q6xYLEDPWO98") }
    ] }
];

window.SDG_GOALS = [
  "1. 빈곤 퇴치", "2. 기아 종식·지속가능한 농업", "3. 건강과 웰빙", "4. 양질의 교육", "5. 성평등",
  "6. 물과 위생", "7. 깨끗한 에너지", "8. 양질의 일자리와 경제성장", "9. 산업·혁신·사회기반시설",
  "10. 불평등 감소", "11. 지속가능한 도시와 공동체", "12. 지속가능한 소비와 생산", "13. 기후변화 대응",
  "14. 해양 생태계 보전", "15. 육상 생태계 보전", "16. 평화·정의·제도", "17. 글로벌 파트너십"
];

// 탐구계획서 항목 (탐구계획서.pdf 순서)
// type: text(한 줄), area(여러 줄), select(SDG 목표)
const hyp = (n) => ({
  id: "hyp" + n, title: "가설 " + n + (n === 1 ? "" : " (선택)"), optional: n > 1, resources: [11, 5],
  guide: "'○○가 ~할수록 △△는 ~할 것이다'처럼, 바꾸는 것(조작변인)과 측정하는 것(종속변인)이 드러나게 쓰세요.",
  example: n === 1 ? "가설: 잔반량을 그래프로 매일 공개하면 일주일 뒤 1인당 잔반량이 줄어들 것이다.\n독립변인: 잔반량 공개 여부 / 종속변인: 1인당 잔반 무게(g)\n조작변인: 공개함 vs 공개하지 않음 / 통제변인: 같은 학년, 같은 요일 메뉴, 같은 저울" : "",
  fields: [
    { key: "hyp" + n + "_text", label: "가설", type: "area", rows: 2 },
    { key: "hyp" + n + "_iv", label: "독립변인", type: "text" },
    { key: "hyp" + n + "_dv", label: "종속변인", type: "text" },
    { key: "hyp" + n + "_mv", label: "조작변인", type: "text" },
    { key: "hyp" + n + "_cv", label: "통제변인", type: "text" }
  ]
});

window.PLAN_SECTIONS = [
  { id: "info", title: "기본 정보", resources: [],
    guide: "제목은 나중에 바뀌어도 괜찮아요. '무엇이 무엇에 미치는 영향'처럼 변인이 드러나게 쓰면 좋아요.",
    example: "잔반 표시 방식이 중학생의 급식 잔반량에 미치는 영향",
    fields: [
      { key: "title", label: "연구 제목(가제)", type: "text" },
      { key: "members", label: "구성원(학번·이름)", type: "text" },
      { key: "field", label: "융합 분야 (예: 화학+사회, 생명+정보)", type: "text" }
    ] },
  { id: "problem", title: "관심 있는 주제 및 문제 인식", resources: [10, 6, 7, 9],
    guide: "① 직접 보거나 겪은 현상 ② 그것이 왜 문제인지(누구에게, 어떤 피해) ③ 문제의 크기를 보여 주는 자료(숫자, 통계, 기사)를 차례로 쓰세요.",
    example: "점심시간마다 잔반통이 가득 찬다. 버려지는 음식은 처리 과정에서 온실가스를 배출하고 예산도 낭비한다. 우리 학교의 하루 잔반량을 영양사 선생님께 요청할 예정이다.",
    fields: [ { key: "problem", label: "문제 인식", type: "area", rows: 6 } ] },
  { id: "sdg", title: "K-SDGs 지속가능발전 목표, 세부목표", resources: [1, 4],
    guide: "큰 목표 하나만 쓰지 말고, 연구와 직접 연결되는 세부목표 번호와 내용까지 찾아 쓰세요. 이행보고서 부록의 목표별 표에서 확인할 수 있어요.",
    example: "목표 12 → 세부목표 12.3: 2030년까지 1인당 식품폐기물을 절반으로 줄임 → 지표 12.3.1 식량손실지수·식량폐기지수. 함께 연결되는 목표: 13 기후변화 대응",
    fields: [
      { key: "sdg_goal", label: "핵심 SDG 목표", type: "select" },
      { key: "sdg_target", label: "세부목표(번호·내용)", type: "area", rows: 2 },
      { key: "sdg_indicator", label: "관련 지표(있다면)", type: "text" },
      { key: "sdg_link", label: "함께 연결되는 목표", type: "text" }
    ] },
  { id: "motive", title: "주제 선정 이유 (연구 동기)", resources: [8, 11, 2],
    guide: "계기(구체적 경험), 필요성(아직 해결되지 않은 점), 융합성(과학 + 다른 교과가 어떻게 쓰이는지)이 모두 들어가야 해요.",
    example: "잔반을 줄이자는 포스터는 많지만 실제로 잔반이 줄었는지 측정한 적은 없다. 잔반 무게를 과학적으로 재고(과학), 그래프로 분석하고(수학), 행동 변화를 이끄는 방법을 설계하려 한다(사회·디자인).",
    fields: [ { key: "motive", label: "연구 동기", type: "area", rows: 6 } ] },
  hyp(1), hyp(2), hyp(3),
  { id: "design", title: "탐구 설계", resources: [3, 2],
    guide: "다른 사람이 그대로 따라 할 수 있을 만큼 자세히 쓰세요. 몇 번, 며칠, 몇 명, 어떤 도구로 측정하는지 숫자로 적어요.",
    example: "준비물: 전자저울(최대 30kg), 기록지, 태블릿\n방법: 1주차는 평소대로 잔반 무게를 매일 측정, 2주차는 그래프를 급식실 입구에 공개하고 측정\n분석: 요일별 1인당 잔반량(g) 평균 비교, 막대그래프\n안전: 저울 이동 시 2인 1조, 위생장갑 착용",
    fields: [
      { key: "design_material", label: "준비물·도구", type: "area", rows: 3 },
      { key: "design_method", label: "실험·조사 방법(순서대로)", type: "area", rows: 6 },
      { key: "design_analysis", label: "자료 수집·분석 방법", type: "area", rows: 3 },
      { key: "design_safety", label: "안전·윤리 유의사항", type: "area", rows: 2 }
    ] },
  { id: "prior", title: "선행 연구", resources: [2, 3, 5],
    guide: "비슷한 연구를 2~3개 찾아 하나씩 추가하세요. '누가, 무엇을, 어떻게 했고, 무엇을 알아냈는지' 정리하고, 찾은 자료의 링크를 붙이거나 파일(PDF, 한글, 사진 등)을 올리세요. 마지막에 우리 연구는 무엇이 다른지 쓰세요.",
    example: "제목: 급식 만족도와 잔반량의 관계 / 출처: ○○중학교, 2024 우수 보고서\n핵심 내용: 학생 120명에게 급식 만족도 설문을 했고, 만족도가 낮은 메뉴일수록 잔반이 많다고 답했다.\n우리 연구와 다른 점: 설문만 했다. 우리는 잔반 무게를 직접 측정해 행동 변화를 숫자로 확인한다.",
    fields: [
      { key: "prior_items", label: "선행 연구 목록", type: "items" },
      { key: "prior_diff", label: "우리 연구와 다른 점", type: "area", rows: 3 }
    ] },
  { id: "refs", title: "참고문헌", resources: [5],
    guide: "저자(기관), 연도, 제목, 출처(사이트 주소) 순서로 쓰세요. 나무위키·블로그는 참고문헌으로 쓰지 않아요.",
    example: "국가통계연구원, 2025, 한국의 SDG 이행보고서 2025, https://www.index.go.kr/sdg",
    fields: [ { key: "refs", label: "참고문헌 목록", type: "area", rows: 4 } ] }
];

// 작성률 계산에 쓰는 필수 항목 (선택 가설 제외)
window.requiredKeys = function () {
  const keys = [];
  window.PLAN_SECTIONS.forEach((s) => { if (!s.optional) s.fields.forEach((f) => keys.push(f.key)); });
  return keys;
};
window.progressOf = function (data) {
  const keys = window.requiredKeys();
  const filled = (v) => Array.isArray(v) ? v.some((it) => it && (String(it.title || "").trim() || String(it.summary || "").trim())) : String(v || "").trim().length > 0;
  const done = keys.filter((k) => data && filled(data[k])).length;
  return Math.round((done / keys.length) * 100);
};
// 선행 연구 목록을 사람이 읽는 글로 (구글 시트 칸, 교사 화면용)
window.itemsToText = function (items) {
  if (!Array.isArray(items)) return String(items || "");
  return items.filter((it) => it && (it.title || it.source || it.url || it.summary || (it.files && it.files.length))).map((it, i) => {
    const lines = [(i + 1) + ". " + (it.title || "(제목 없음)") + (it.source ? " / " + it.source : "")];
    if (it.summary) lines.push("   내용: " + it.summary);
    if (it.url) lines.push("   링크: " + it.url);
    (it.files || []).forEach((f) => lines.push("   파일: " + f.name + " " + f.url));
    return lines.join("\n");
  }).join("\n\n");
};
// 구글 시트에 항목별로 적을 글 (목록은 글로 바꿔서)
window.readableOf = function (data) {
  const out = {};
  window.PLAN_SECTIONS.forEach((s) => s.fields.forEach((f) => {
    const v = data[f.key];
    out[f.key] = f.type === "items" ? window.itemsToText(v) : String(v || "");
  }));
  return out;
};
window.fieldLabels = function () {
  const out = {};
  window.PLAN_SECTIONS.forEach((s) => s.fields.forEach((f) => {
    out[f.key] = s.id.startsWith("hyp") ? "가설" + s.id.slice(3) + " " + f.label : f.label;
  }));
  return out;
};
