// 개발자 도구의 Console에 연결 확인 문장을 출력합니다.
console.log("JavaScript가 연결되었습니다.");

// 바뀌지 않는 게임 목록은 const로 저장합니다.
// tags에는 장르·인원·분위기·플레이 시간 키워드를 띄어 써서 적습니다.
const games = [
  { name: "스타듀 밸리", tags: "시뮬레이션 혼자 함께 힐링 몰입 보통" },
  { name: "마인크래프트", tags: "샌드박스 혼자 함께 힐링 탐험 보통" },
  { name: "잇 테이크 투", tags: "협동 함께 감동 유머 보통" },
  { name: "할로우 나이트", tags: "메트로배니아 혼자 도전 탐험 보통" },
  { name: "모여봐요 동물의 숲", tags: "시뮬레이션 혼자 함께 힐링 짧게" },
  { name: "오버쿡드 2", tags: "협동 함께 유머 긴장 짧게" },
  { name: "엘든 링", tags: "소울라이크 혼자 함께 도전 탐험 길게" },
  { name: "리그 오브 레전드", tags: "MOBA 함께 경쟁 긴장 보통" },
  { name: "발로란트", tags: "FPS 함께 경쟁 긴장 보통" },
  { name: "오버워치 2", tags: "FPS 함께 경쟁 유머 짧게" },
  { name: "배틀그라운드", tags: "배틀로얄 혼자 함께 경쟁 긴장 짧게" },
  { name: "메이플스토리", tags: "MMORPG 혼자 함께 몰입 힐링 길게" },
  { name: "마리오 카트 8 디럭스", tags: "레이싱 함께 유머 경쟁 짧게" },
  { name: "젤다의 전설: 야생의 숨결", tags: "오픈월드 혼자 탐험 힐링 길게" },
  { name: "더 위쳐 3: 와일드 헌트", tags: "오픈월드 혼자 몰입 탐험 길게" },
  { name: "레드 데드 리뎀션 2", tags: "오픈월드 혼자 몰입 감동 길게" },
  { name: "발더스 게이트 3", tags: "RPG 혼자 함께 몰입 탐험 길게" },
  { name: "슈퍼 마리오 오디세이", tags: "플랫포머 혼자 힐링 유머 짧게" },
  { name: "셀레스트", tags: "플랫포머 혼자 도전 감동 짧게" },
  { name: "하데스", tags: "로그라이크 혼자 도전 몰입 짧게" },
  { name: "발라트로", tags: "카드 혼자 몰입 힐링 짧게" },
  { name: "데이브 더 다이버", tags: "어드벤처 혼자 힐링 유머 짧게" },
  { name: "언더테일", tags: "RPG 혼자 감동 유머 보통" },
  { name: "철권 8", tags: "격투 함께 경쟁 도전 짧게" },
  { name: "포탈 2", tags: "퍼즐 혼자 함께 유머 몰입 짧게" },
  { name: "바이오하자드 4 리메이크", tags: "호러 혼자 공포 긴장 보통" },
  { name: "몬스터 헌터 와일즈", tags: "액션 RPG 혼자 함께 도전 탐험 보통" },
  { name: "심즈 4", tags: "시뮬레이션 혼자 힐링 유머 보통" }
];

// HTML에서 id로 네 요소를 찾습니다.
const pickForm = document.querySelector("#pick-form");
const tasteInput = document.querySelector("#taste");
const pickButton = document.querySelector("#pickButton");
const pickMessage = document.querySelector("#pickMessage");
const keywordButtons = document.querySelectorAll(".keyword-button");
const startButton = document.querySelector("#startButton");

// 요소가 보이면 선택 성공, null이면 HTML id를 다시 확인합니다.
console.log(pickForm, tasteInput, pickButton, pickMessage);

// 자료형을 예상하고 typeof로 확인합니다.
console.log(typeof tasteInput.value);    // string
console.log(typeof games.length);        // number
console.log(typeof pickButton.disabled); // boolean

// 입력한 키워드가 모두 tags에 들어 있는 게임만 후보로 모읍니다. rpg처럼 소문자로 써도 찾습니다.
function findCandidates(taste) {
  const keywords = taste.toUpperCase().replaceAll(",", " ").split(" ");
  const candidates = [];

  games.forEach(function (game) {
    let matched = true;

    keywords.forEach(function (keyword) {
      if (!game.tags.toUpperCase().includes(keyword)) {
        matched = false;
      }
    });

    if (matched) {
      candidates.push(game.name);
    }
  });

  return candidates;
}

// 후보 목록에서 하나를 무작위로 골라 돌려줍니다.
function pickRandomGame(candidates) {
  const index = Math.floor(Math.random() * candidates.length);
  return candidates[index];
}

// 뽑기 설정에서 사용할 다섯 요소를 찾습니다.
const themeButton = document.querySelector("#themeButton");
const nicknameInput = document.querySelector("#nickname");
const nicknameCount = document.querySelector("#nicknameCount");
const allGamesCheck = document.querySelector("#allGamesCheck");
const allGamesMessage = document.querySelector("#allGamesMessage");

// click · 테마를 바꾸고 버튼 문구를 다음 동작으로 바꿉니다.
function handleThemeClick() {
  const isDark = document.body.classList.toggle("dark");

  themeButton.textContent = isDark
    ? "밝은 테마로 바꾸기"
    : "어두운 테마로 바꾸기";
}

// input · 닉네임을 쓰거나 지울 때마다 현재 글자 수를 보여 줍니다.
function handleNicknameInput() {
  const currentLength = nicknameInput.value.length;
  nicknameCount.textContent = currentLength + " / 10";
}

// change · 키워드 없이 뽑기 선택 여부에 따라 안내 문구·스타일·입력창 상태를 함께 바꿉니다.
function handleAllGamesChange() {
  const pickAll = allGamesCheck.checked;

  tasteInput.disabled = pickAll;
  keywordButtons.forEach((button) => {
    button.disabled = pickAll;
  });
  allGamesMessage.textContent = pickAll
    ? "취향 키워드 없이 인원·플레이 시간만으로 뽑습니다."
    : "입력한 취향 키워드가 모두 들어간 게임 중에서 뽑습니다.";

  allGamesMessage.classList.toggle("is-checked", pickAll);
}

themeButton.addEventListener("click", handleThemeClick);
nicknameInput.addEventListener("input", handleNicknameInput);
allGamesCheck.addEventListener("change", handleAllGamesChange);

// 탭 컴포넌트 · 고른 탭과 aria-controls로 연결된 패널만 보여 줍니다.
// 묶음(.tabs) 안의 탭만 바꾸므로 같은 구조의 탭을 더 만들어도 서로 영향을 주지 않습니다.
function selectTab(tabGroup, selectedTab) {
  tabGroup.querySelectorAll(".tab").forEach((tab) => {
    const selected = tab === selectedTab;
    const panel = document.getElementById(tab.getAttribute("aria-controls"));

    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
    // 선택한 탭에만 Tab 키로 도착하고, 나머지 탭은 방향키로 옮겨 갑니다.
    tab.tabIndex = selected ? 0 : -1;
    panel.hidden = !selected;
  });
}

// 누른 키에 맞는 다음 탭의 위치를 돌려줍니다. 탭을 옮기는 키가 아니면 -1을 돌려줍니다.
function getNextTabIndex(key, index, count) {
  if (key === "ArrowRight") {
    return (index + 1) % count;
  }
  if (key === "ArrowLeft") {
    return (index - 1 + count) % count;
  }
  if (key === "Home") {
    return 0;
  }
  if (key === "End") {
    return count - 1;
  }
  return -1;
}

document.querySelectorAll(".tabs").forEach((tabGroup) => {
  const tabs = tabGroup.querySelectorAll(".tab");

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      selectTab(tabGroup, tab);
    });

    tab.addEventListener("keydown", (event) => {
      const nextIndex = getNextTabIndex(event.key, index, tabs.length);

      if (nextIndex === -1) {
        return;
      }

      event.preventDefault();
      selectTab(tabGroup, tabs[nextIndex]);
      tabs[nextIndex].focus();
    });
  });
});

// 아코디언 컴포넌트 · 질문 하나의 aria-expanded, 펼치기·접기 문구, 답의 표시를 함께 바꿉니다.
function setAccordionOpen(button, isOpen) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));

  button.setAttribute("aria-expanded", String(isOpen));
  button.querySelector(".accordion-state").textContent = isOpen ? "접기" : "펼치기";
  panel.hidden = !isOpen;
}

document.querySelectorAll(".accordion").forEach((accordion) => {
  const buttons = accordion.querySelectorAll(".accordion-button");
  const toggleAll = accordion.querySelector(".accordion-toggle-all");

  // 접힌 질문이 하나라도 있으면 모두 펼치기, 하나도 없으면 모두 접기로 문구를 바꿉니다.
  function hasClosedItem() {
    return accordion.querySelector('.accordion-button[aria-expanded="false"]') !== null;
  }

  function updateToggleAll() {
    toggleAll.textContent = hasClosedItem() ? "모두 펼치기" : "모두 접기";
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      setAccordionOpen(button, button.getAttribute("aria-expanded") === "false");
      updateToggleAll();
    });
  });

  toggleAll.addEventListener("click", () => {
    const isOpen = hasClosedItem();

    buttons.forEach((button) => {
      setAccordionOpen(button, isOpen);
    });
    updateToggleAll();
  });
});

// 모달 컴포넌트 · 기록 자세히 보기와 삭제 확인이 같은 함수로 열리고 같은 방식으로 닫힙니다.
// showModal()로 열면 뒤 화면을 조작할 수 없고, 닫히면 초점이 모달을 연 버튼으로 돌아갑니다.
function openModal(modal) {
  modal.showModal();
  document.body.classList.add("is-modal-open");
}

document.querySelectorAll(".modal").forEach((modal) => {
  // 닫기 버튼(data-modal-close)이나 모달 바깥의 어두운 배경을 누르면 닫습니다.
  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest("[data-modal-close]")) {
      modal.close();
    }
  });

  // 닫기 버튼·배경·Esc 중 무엇으로 닫아도 열림 표시(is-modal-open)를 지웁니다.
  modal.addEventListener("close", () => {
    document.body.classList.remove("is-modal-open");
  });
});

// 게임 뽑기 흐름에서 사용할 요소를 찾습니다.
const pickFlow = document.querySelector("#pickFlow");
const pickNext1 = document.querySelector("#pickNext1");
const pickSteps = document.querySelectorAll(".pick-step");
const pickProgress = document.querySelector("#pickProgress");
const playersSelect = document.querySelector("#players");
const playTimeSelect = document.querySelector("#playTime");
const playersHelp = document.querySelector("#playersHelp");
const selectError = document.querySelector("#selectError");
const pickSummary = document.querySelector("#pickSummary");
const pickResult = document.querySelector("#pickResult");
const stepNames = ["취향 입력", "인원·시간 선택", "내용 확인", "뽑기 완료", "게임 기록"];

// 처음 안내 문구를 저장해 두었다가 오류를 고치면 다시 보여 줍니다.
const tasteGuide = pickMessage.textContent;

// 확인 단계에서 정한 후보 목록입니다. 완료와 다시 뽑기에서 사용합니다.
let pickCandidates = [];

// 지금 보고 있는 단계입니다. 뽑기를 시작하기 전이거나 기록 저장을 마쳤으면 0입니다.
let currentStep = 0;

// 현재 단계만 보여 주고 진행 표시를 바꿉니다. 단계를 옮길 때마다 작성 상태도 임시 보관합니다.
// 복구할 때처럼 다시 보관할 필요가 없으면 save에 false를 넣습니다.
function showPickStep(step, save = true) {
  pickSteps.forEach((item) => {
    item.hidden = Number(item.dataset.step) !== step;
  });

  pickProgress.textContent = step <= 3
    ? `${step} / 3 · ${stepNames[step - 1]}`
    : stepNames[step - 1];

  currentStep = step;
  // 완료 단계에는 처음부터 다시 하기 버튼이 있으므로 같은 일을 하는 버튼은 숨깁니다.
  draftDiscard.hidden = !isDraftRestored || step === 4;

  if (save) {
    saveDraft();
  }
}

// 1·2단계에서 입력·선택한 조건을 키워드 하나로 모읍니다. 상관없음은 빈 값으로 둡니다.
function getCondition() {
  const taste = allGamesCheck.checked ? "" : tasteInput.value.trim();
  const players = playersSelect.value === "상관없음" ? "" : playersSelect.value;
  const playTime = playTimeSelect.value === "상관없음" ? "" : playTimeSelect.value;

  return `${taste},${players},${playTime}`;
}

// 완료 화면에서 뽑은 게임입니다. 기록할 때 사용합니다.
let currentGame = "";

// 확인 단계 · 조건에 맞는 후보를 찾고, 입력·선택한 값과 후보 수를 보여 줍니다.
function updatePickSummary() {
  const taste = allGamesCheck.checked ? "키워드 없이 뽑기" : tasteInput.value.trim();

  pickCandidates = findCandidates(getCondition());
  pickSummary.textContent =
    `키워드: ${taste} · 인원: ${playersSelect.value} · 플레이 시간: ${playTimeSelect.value} → 조건에 맞는 게임 ${pickCandidates.length}개 중에서 뽑습니다.`;
}

// 뽑은 게임을 완료 화면에 보여 줍니다.
function showPickResult(game) {
  const nickname = nicknameInput.value.trim();
  const greeting = nickname === "" ? "" : `${nickname}님, `;

  currentGame = game;
  pickResult.textContent = `${greeting}오늘의 게임은 「${currentGame}」입니다!`;
  showSavedRecord();
}

// 시작 · 기존 게임 뽑기 버튼을 누르면 흐름을 열고 1단계를 보여 줍니다.
pickButton.addEventListener("click", () => {
  pickFlow.hidden = false;
  pickButton.hidden = true;
  showPickStep(1);
  // 키워드 없이 뽑기를 선택해 입력창을 쓸 수 없으면 다음 버튼으로 포커스를 옮깁니다.
  (tasteInput.disabled ? pickNext1 : tasteInput).focus();
});

// 첫 화면의 시작 버튼 · 게임 뽑기 영역으로 이동해 1단계를 바로 엽니다.
// 하던 뽑기가 있으면 값을 그대로 두고 이동만 하고, 기록 저장까지 마쳤으면 새 뽑기를 시작합니다.
startButton.addEventListener("click", () => {
  window.location.hash = "#pick";

  if (pickFlow.hidden) {
    pickButton.click();
  } else if (currentStep === 0) {
    resetPickFlow();
  }
  document.querySelector("#pick").scrollIntoView();
});

// 입력창의 글을 키워드 목록으로 나눕니다. rpg는 버튼 글자와 같은 RPG로 바꿉니다.
function getKeywords() {
  return tasteInput.value.toUpperCase().replaceAll(",", " ").split(" ").filter((keyword) => keyword !== "");
}

// 입력창에 들어 있는 키워드의 버튼만 선택 표시합니다.
function updateKeywordButtons() {
  const keywords = getKeywords();

  keywordButtons.forEach((button) => {
    const selected = keywords.includes(button.textContent);
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

// 1단계의 오류 표시를 지우고 처음 안내 문구로 되돌립니다.
function clearTasteError() {
  pickMessage.textContent = tasteGuide;
  pickMessage.classList.remove("is-error");
  tasteInput.classList.remove("has-error");
  tasteInput.removeAttribute("aria-invalid");
}

// 키워드를 고치면 오류를 지우고 버튼의 선택 표시를 맞춥니다.
tasteInput.addEventListener("input", () => {
  clearTasteError();
  updateKeywordButtons();
});

// 키워드 버튼 · 누르면 입력창에 넣고 다시 누르면 뺀 뒤, 맞는 게임이 몇 개인지 알려 줍니다.
keywordButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const keyword = button.textContent;
    const keywords = getKeywords();
    const nextKeywords = keywords.includes(keyword)
      ? keywords.filter((item) => item !== keyword)
      : [...keywords, keyword];

    tasteInput.value = nextKeywords.join(", ");
    // 직접 입력했을 때와 똑같이 오류 해제 · 선택 표시 · 임시 보관이 되도록 input 이벤트를 알립니다.
    tasteInput.dispatchEvent(new Event("input", { bubbles: true }));

    if (nextKeywords.length > 0) {
      const count = findCandidates(tasteInput.value).length;
      pickMessage.textContent = count > 0
        ? `고른 키워드에 맞는 게임이 ${count}개 있습니다.`
        : "고른 키워드가 모두 들어간 게임이 없습니다. 키워드를 하나 빼 보세요.";
    }
  });
});

// 1단계 · 키워드가 비었거나 맞는 게임이 없으면 같은 단계에서 고치게 합니다.
pickForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taste = tasteInput.value.trim();
  const pickAll = allGamesCheck.checked;
  const missingTaste = !pickAll && taste === "";
  const noGame = !pickAll && findCandidates(taste).length === 0;

  if (missingTaste || noGame) {
    pickMessage.textContent = missingTaste
      ? "취향 키워드를 입력해 주세요. 위의 키워드 버튼을 눌러도 됩니다."
      : `'${taste}' 키워드가 모두 들어간 게임이 없습니다. 키워드를 줄이거나 위의 키워드 버튼에서 골라 주세요.`;
    pickMessage.classList.add("is-error");
    tasteInput.classList.add("has-error");
    // 빨간 테두리(색)만으로는 화면 낭독기가 알 수 없으므로 aria-invalid로도 오류를 알립니다.
    tasteInput.setAttribute("aria-invalid", "true");
    tasteInput.focus();
    // 작은 화면에서도 오류 문장이 화면 안에 보이게 합니다.
    pickMessage.scrollIntoView({ block: "nearest" });
    return;
  }

  clearTasteError();
  showPickStep(2);
  playersSelect.focus();
});

// 2단계 · 인원을 바꾸면 이전 오류를 지우고, 함께를 고르면 기기 확인 안내를 보여 줍니다.
playersSelect.addEventListener("change", () => {
  playersHelp.hidden = playersSelect.value !== "함께";
  selectError.textContent = "";
  selectError.classList.remove("is-error");
  playersSelect.classList.remove("has-error");
  playersSelect.removeAttribute("aria-invalid");
});

// 2단계 · 인원을 고르지 않았거나 맞는 게임이 없으면 같은 단계에서 고치게 합니다.
document.querySelector("#pickNext2").addEventListener("click", () => {
  const missingPlayers = playersSelect.value === "";
  const candidates = findCandidates(getCondition());

  if (missingPlayers || candidates.length === 0) {
    selectError.textContent = missingPlayers
      ? "함께 할 인원을 선택해 주세요. 상관없다면 '상관없음'을 고르면 됩니다."
      : "선택한 조건에 맞는 게임이 없습니다. 플레이 시간을 바꾸거나 이전 단계에서 키워드를 수정해 주세요.";
    selectError.classList.add("is-error");
    playersSelect.classList.toggle("has-error", missingPlayers);
    if (missingPlayers) {
      playersSelect.setAttribute("aria-invalid", "true");
    }
    playersSelect.focus();
    return;
  }

  selectError.textContent = "";
  selectError.classList.remove("is-error");
  playersSelect.classList.remove("has-error");
  playersSelect.removeAttribute("aria-invalid");

  updatePickSummary();
  showPickStep(3);
  document.querySelector("#pickComplete").focus();
});

// 이전 단계로 돌아가도 입력·선택한 값은 그대로 둡니다.
document.querySelector("#pickBack2").addEventListener("click", () => {
  showPickStep(1);
  (tasteInput.disabled ? pickNext1 : tasteInput).focus();
});

document.querySelector("#pickBack3").addEventListener("click", () => {
  showPickStep(2);
  playersSelect.focus();
});

// 완료 · 확인한 조건으로 게임을 뽑고, 같은 조건으로 다시 뽑을 수 있습니다.
document.querySelector("#pickComplete").addEventListener("click", () => {
  showPickResult(pickRandomGame(pickCandidates));
  showPickStep(4);
  document.querySelector("#pickAgain").focus();
});

// 다시 뽑기 · 방금 나온 게임을 뺀 후보에서 뽑고, 남은 후보가 없으면 조건을 바꾸라고 안내합니다.
document.querySelector("#pickAgain").addEventListener("click", () => {
  const others = pickCandidates.filter((name) => name !== currentGame);

  if (others.length === 0) {
    setRecordNotice(`이 조건에 맞는 게임은 「${currentGame}」 하나뿐입니다. 다른 게임을 뽑으려면 처음부터 다시 하기를 눌러 조건을 바꿔 주세요.`, false);
    return;
  }

  showPickResult(pickRandomGame(others));
  showPickStep(4);
});

// 다시 시작 · 입력·선택·오류·진행 상태를 모두 처음으로 돌리고, 임시 보관한 내용도 지웁니다.
// 완료 화면의 처음부터 다시 하기와 복구 안내의 처음부터 입력하기가 함께 씁니다.
function resetPickFlow() {
  clearDraft();
  tasteInput.value = "";
  updateKeywordButtons();
  playersSelect.value = "";
  playTimeSelect.value = "상관없음";

  clearTasteError();
  selectError.textContent = "";
  selectError.classList.remove("is-error");
  playersSelect.classList.remove("has-error");
  playersSelect.removeAttribute("aria-invalid");

  playersHelp.hidden = true;
  pickSummary.textContent = "";
  pickResult.textContent = "";
  pickCandidates = [];

  // 뽑기 설정의 키워드 없이 뽑기 선택도 풀어 입력창을 다시 쓸 수 있게 합니다.
  allGamesCheck.checked = false;
  handleAllGamesChange();

  // 기록 입력 칸과 완료 화면의 기록 안내도 비웁니다. 이미 저장한 기록은 그대로 둡니다.
  currentGame = "";
  resetRecordForm();
  setRecordNotice("", false);

  showPickStep(1);
  draftStatus.textContent = "처음부터 입력할 수 있습니다.";
  tasteInput.focus();
}

document.querySelector("#pickRestart").addEventListener("click", resetPickFlow);


// 뽑은 게임 기록에서 사용할 요소를 찾습니다.
const recordNotice = document.querySelector("#recordNotice");
const recordView = document.querySelector("#recordView");
const recordOpen = document.querySelector("#recordOpen");
const recordTarget = document.querySelector("#recordTarget");
const recordGuide = document.querySelector("#recordGuide");
const recordForm = document.querySelector("#recordForm");
const ratingField = document.querySelector("#ratingField");
const ratingInputs = document.querySelectorAll('input[name="rating"]');
const reviewField = document.querySelector("#reviewField");
const recordReview = document.querySelector("#recordReview");
const reviewHelp = document.querySelector("#reviewHelp");
const reviewCount = document.querySelector("#reviewCount");
const replayStop = document.querySelector("#replayStop");
const stopReasonField = document.querySelector("#stopReasonField");
const stopReason = document.querySelector("#stopReason");
const recordSubmitStatus = document.querySelector("#recordSubmitStatus");
const recordCancel = document.querySelector("#recordCancel");
const recordSave = document.querySelector("#recordSave");
const recordStatus = document.querySelector("#recordStatus");
const recordEmpty = document.querySelector("#recordEmpty");
const recordEmptyLink = document.querySelector("#recordEmptyLink");
const recordShowAll = document.querySelector("#recordShowAll");
const recordList = document.querySelector("#recordList");
const recordDialog = document.querySelector("#recordDialog");
const recordDialogTitle = document.querySelector("#recordDialogTitle");
const recordDetails = document.querySelector("#recordDetails");
const deleteDialog = document.querySelector("#deleteDialog");
const deleteDialogText = document.querySelector("#deleteDialogText");
const deleteConfirm = document.querySelector("#deleteConfirm");

// 기록은 { name, rating, review, stopReason, createdAt } 객체로 저장하고, 새 기록을 뒤에 넣습니다.
// 브라우저 저장 공간(localStorage)에는 이 이름으로 저장합니다.
const storageKey = "gamepick-records";
const reviewLimit = 30;

// 한 줄 평의 처음 안내 문구를 저장해 두었다가 조건을 다시 못 맞추면 되돌립니다.
const reviewGuide = reviewHelp.textContent;

// 기록 폼의 제출 상태입니다. idle(기본) · error(검사 실패) · loading(저장 중) · fail(저장 실패)
let submitState = "idle";

// 별점 1~5점에 맞는 별 모양입니다. 별점 - 1 위치의 문자열을 사용합니다.
const starTexts = ["★☆☆☆☆", "★★☆☆☆", "★★★☆☆", "★★★★☆", "★★★★★"];

// 브라우저에 저장해 둔 기록을 불러옵니다. 저장된 것이 없거나 읽을 수 없으면 빈 목록으로 시작합니다.
function loadRecords() {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === null ? [] : JSON.parse(saved);
  } catch (error) {
    return [];
  }
}

// 기록 목록을 브라우저에 저장합니다. 브라우저가 저장을 막았거나 공간이 가득 차면 false를 돌려줍니다.
function storeRecords(list) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(list));
    return true;
  } catch (error) {
    return false;
  }
}

let records = loadRecords();

// 같은 게임의 기록이 있으면 그 기록을, 없으면 null을 돌려줍니다.
function findRecord(name) {
  let found = null;

  records.forEach((record) => {
    if (record.name === name) {
      found = record;
    }
  });

  return found;
}

// 완료 화면의 기록 안내 · 문구가 없으면 숨기고, 저장에 성공하면 초록색으로 보여 줍니다.
function setRecordNotice(text, isSuccess) {
  recordNotice.textContent = text;
  recordNotice.hidden = text === "";
  recordNotice.classList.toggle("is-success", isSuccess);
  // 내 게임 기록으로 가는 링크는 저장에 성공했을 때만 보여 줍니다.
  recordView.hidden = true;
}

// 지금 뽑은 게임이 기록에 있는지에 따라 버튼과 안내 문구를 바꿉니다.
function updateRecordTexts() {
  const saved = findRecord(currentGame) !== null;

  recordOpen.textContent = saved ? "이 게임 기록 고치기" : "이 게임 기록하기";
  recordTarget.textContent = `기록할 게임: 「${currentGame}」`;
  recordGuide.textContent = saved
    ? "이미 기록한 게임입니다. 별점이나 한 줄 평을 바꿔 저장하면 기록이 새 값으로 바뀝니다."
    : "해 본 느낌을 별점과 한 줄 평으로 남겨 주세요.";
}

// 뽑은 게임이 이미 기록에 있으면 지난번 별점과 다시 하지 않는 이유를 완료 화면에 알려 줍니다.
function showSavedRecord() {
  const saved = findRecord(currentGame);
  let text = "";

  if (saved !== null) {
    text = saved.stopReason === null
      ? `지난번에 별점 ${saved.rating}점으로 기록한 게임입니다. 다시 해 봤다면 기록을 고칠 수 있습니다.`
      : `지난번에 별점 ${saved.rating}점, 다시 하지 않을 게임(${saved.stopReason})으로 기록했습니다. 같은 조건으로 다시 뽑아 보세요.`;
  }

  setRecordNotice(text, false);
  updateRecordTexts();
}

// 제출 상태에 맞춰 저장 버튼, 폼, 제출 안내 문구를 함께 바꿉니다.
// 저장 중에는 버튼을 disabled로 바꿔 같은 기록이 두 번 저장되지 않게 합니다.
function setSubmitState(state, message) {
  const loading = state === "loading";

  submitState = state;
  recordSave.disabled = loading;
  recordCancel.disabled = loading;
  draftDiscard.disabled = loading;
  recordForm.setAttribute("aria-busy", String(loading));

  if (loading) {
    recordSave.textContent = "저장 중…";
  } else if (state === "fail") {
    recordSave.textContent = "다시 저장하기";
  } else {
    recordSave.textContent = findRecord(currentGame) === null ? "기록 저장하기" : "기록 고치기";
  }

  recordSubmitStatus.textContent = message;
  recordSubmitStatus.classList.toggle("is-loading", loading);
  recordSubmitStatus.classList.toggle("is-error", state === "error" || state === "fail");
}

// 오류 표시 · 항목의 빨간 테두리(is-error), 오류 문장, aria-invalid를 함께 바꿉니다.
function showError(field, message) {
  field.classList.add("is-error");
  field.querySelector(".field-error").textContent = message;
  field.querySelectorAll("input, select").forEach((input) => {
    input.setAttribute("aria-invalid", "true");
  });
  return false;
}

// 오류 해제 · showError가 바꾼 세 가지를 모두 되돌립니다.
function clearError(field) {
  field.classList.remove("is-error");
  field.querySelector(".field-error").textContent = "";
  field.querySelectorAll("input, select").forEach((input) => {
    input.removeAttribute("aria-invalid");
  });

  // 고칠 항목이 하나도 남지 않으면 제출 오류 안내도 지웁니다.
  if (submitState === "error" && recordForm.querySelector('[aria-invalid="true"]') === null) {
    setSubmitState("idle", "");
  }
}

// 별점 · 하나도 고르지 않았으면 오류입니다.
function validateRating() {
  if (recordForm.querySelector('input[name="rating"]:checked') === null) {
    return showError(ratingField, "별점을 고르지 않았습니다. 1점부터 5점 중에서 하나 골라 주세요.");
  }
  clearError(ratingField);
  return true;
}

// 한 줄 평 · 공백만 있는 값과 2자보다 짧은 값을 순서대로 검사합니다.
function validateReview() {
  const review = recordReview.value.trim();

  if (!review) {
    return showError(reviewField, "한 줄 평을 입력해 주세요. (예: 친구랑 하니까 더 재밌었다)");
  }
  if (review.length < 2) {
    return showError(reviewField, "한 줄 평을 2자 이상 입력해 주세요.");
  }
  clearError(reviewField);
  return true;
}

// 다시 하지 않는 이유 · 칸이 열려 있을 때(disabled가 아닐 때)만 검사합니다.
function validateStopReason() {
  if (!stopReason.disabled && stopReason.value === "") {
    return showError(stopReasonField, "다시 하지 않는 이유를 골라 주세요. 이유를 남기지 않으려면 위의 표시를 해제하면 됩니다.");
  }
  clearError(stopReasonField);
  return true;
}

// 제출할 때 모든 항목을 순서대로 검사하고, 고쳐야 할 항목 이름을 모아 돌려줍니다.
function validateRecordForm() {
  const invalidNames = [];

  if (!validateRating()) {
    invalidNames.push("별점");
  }
  if (!validateReview()) {
    invalidNames.push("한 줄 평");
  }
  if (!validateStopReason()) {
    invalidNames.push("다시 하지 않는 이유");
  }

  return invalidNames;
}

// input · 한 줄 평을 쓰거나 지울 때마다 글자 수와 조건 충족 여부를 보여 줍니다.
// 글자 수는 입력한 그대로 세고, 2자 이상인지는 앞뒤 공백을 뺀 값으로 확인합니다.
function updateReviewState() {
  const ok = recordReview.value.trim().length >= 2;

  reviewCount.textContent = `${recordReview.value.length} / ${reviewLimit}자`;
  reviewHelp.textContent = ok ? "입력 조건을 충족했습니다." : reviewGuide;
  reviewField.classList.toggle("is-valid", ok);
}

// change · 다시 하지 않을 게임으로 표시하면 이유 칸을 보여 주고 고를 수 있게 합니다.
// 표시를 풀면 칸을 숨기고 disabled로 바꿔 제출값(FormData)에서 빠지게 합니다.
function updateStopReasonField() {
  const isStop = replayStop.checked;

  stopReasonField.hidden = !isStop;
  stopReason.disabled = !isStop;
  replayStop.setAttribute("aria-expanded", String(isStop));

  if (!isStop) {
    clearError(stopReasonField);
  }
}

// 기록 입력값, 안내·오류 문구, 이유 칸, 버튼 상태를 모두 처음으로 돌립니다.
function resetRecordForm() {
  recordForm.reset();
  clearError(ratingField);
  clearError(reviewField);
  updateReviewState();
  updateStopReasonField();
  setSubmitState("idle", "");
}

// 내 게임 기록 필터에서 사용할 버튼을 찾습니다.
const filterButtons = document.querySelectorAll(".filter-button");

// 지금 고른 표시 범위입니다. all(전체) · replay(다시 할 게임) · stop(다시 하지 않을 게임)
let currentFilter = "all";

// 기록이 하나도 없을 때의 안내 문구를 저장해 두었다가 다시 보여 줍니다.
const emptyTitle = recordEmpty.querySelector("h3").textContent;
const emptyText = recordEmpty.querySelector("p").textContent;

// 고른 범위에 맞는 기록만 골라냅니다. 다시 하지 않을 게임은 이유(stopReason)를 남긴 기록입니다.
function getVisibleRecords() {
  return records.filter((record) => {
    if (currentFilter === "all") {
      return true;
    }
    if (currentFilter === "stop") {
      return record.stopReason !== null;
    }
    return record.stopReason === null;
  });
}

// 결과가 0개일 때 · 기록이 아예 없는지, 고른 범위에만 없는지 나눠 안내합니다.
// 기록이 아예 없으면 게임 뽑기로 가는 링크를, 고른 범위에만 없으면 전체 기록 보기 버튼을 보여 줍니다.
function updateRecordEmpty() {
  const filtered = records.length > 0;
  let title = emptyTitle;
  let text = emptyText;

  if (filtered && currentFilter === "replay") {
    title = "다시 할 게임으로 남은 기록이 없습니다.";
    text = `기록한 게임 ${records.length}개가 모두 다시 하지 않을 게임으로 표시되어 있습니다. 전체 기록 보기를 누르면 모든 기록을 볼 수 있습니다.`;
  } else if (filtered && currentFilter === "stop") {
    title = "다시 하지 않을 게임으로 표시한 기록이 없습니다.";
    text = `기록한 게임 ${records.length}개가 모두 다시 할 게임입니다. 기록을 고칠 때 다시 하지 않을 게임으로 표시하면 여기에 모입니다.`;
  }

  recordEmpty.querySelector("h3").textContent = title;
  recordEmpty.querySelector("p").textContent = text;
  recordEmptyLink.hidden = filtered;
  recordShowAll.hidden = !filtered;
}

// 태그 · 클래스 · 글을 받아 요소 하나를 만듭니다. textContent로 넣어 글이 HTML 코드로 해석되지 않게 합니다.
function createText(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// 카드의 버튼 하나를 만듭니다. data-action은 행동의 종류, data-name은 어느 게임의 기록인지 알려 줍니다.
function createRecordButton(record, action, text) {
  const button = createText("button", "button button-secondary", text);
  button.type = "button";
  button.dataset.action = action;
  button.dataset.name = record.name;
  button.setAttribute("aria-label", `${record.name} ${text}`);
  button.setAttribute("aria-haspopup", "dialog");
  return button;
}

// 기록한 날짜를 한국어로 바꿉니다. 날짜가 없는 11주차 이전 기록이면 빈 문자열을 돌려줍니다.
function getDateText(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric", month: "long", day: "numeric"
  }).format(date);
}

// 별점을 별 모양과 숫자로 바꿉니다.
function getRatingText(record) {
  return `${starTexts[record.rating - 1]} ${record.rating}점`;
}

// 다시 하지 않는 이유가 있는지에 따라 상태 문구를 정합니다.
function getStateText(record) {
  return record.stopReason === null ? "다시 할 게임" : "다시 하지 않을 게임";
}

// 기록 한 건으로 카드 한 장(li)을 만듭니다. 상태에 따라 클래스(윗선 · 배경)와 라벨의 글이 함께 바뀝니다.
function createRecordCard(record) {
  const card = document.createElement("li");
  card.className = record.stopReason === null
    ? "record-card"
    : "record-card is-stopped";

  const top = document.createElement("div");
  top.className = "record-card-top";
  top.append(createText("span", "record-state", getStateText(record)));

  const dateText = getDateText(record.createdAt);
  if (dateText !== "") {
    const time = createText("time", "record-date", dateText);
    time.dateTime = record.createdAt;
    top.append(time);
  }

  const actions = document.createElement("div");
  actions.className = "record-actions";
  actions.append(
    createRecordButton(record, "open", "기록 자세히 보기"),
    createRecordButton(record, "delete", "기록 삭제")
  );

  card.append(
    top,
    createText("h3", "record-title", record.name),
    createText("p", "record-rating", getRatingText(record)),
    createText("p", "record-review", record.review),
    actions
  );
  return card;
}

// 기록 목록을 다시 그립니다. 고른 범위의 기록만 그리고, 0개이면 빈 목록 안내를 보여 줍니다.
function renderRecords() {
  const visibleRecords = getVisibleRecords();
  recordList.replaceChildren();

  visibleRecords.forEach((record) => {
    recordList.append(createRecordCard(record));
  });

  // 목록 · 빈 목록 안내 · 표시 개수를 모두 같은 visibleRecords 기준으로 바꿉니다.
  recordList.hidden = visibleRecords.length === 0;
  recordEmpty.hidden = visibleRecords.length !== 0;
  // 결과 수는 화면 낭독기로 들어도 이해하기 쉽도록 기호(/) 없이 문장으로 알립니다.
  recordStatus.textContent = records.length === 0
    ? "기록한 게임이 없습니다."
    : `기록한 게임 ${records.length}개 중 ${visibleRecords.length}개를 보여 줍니다.`;

  if (visibleRecords.length === 0) {
    updateRecordEmpty();
  }

  updateRecordTexts();
}

// 필터 선택 · 고른 버튼만 선택 표시(is-active · aria-pressed)하고, 그 범위로 목록을 다시 그립니다.
function selectFilter(filter) {
  currentFilter = filter;

  filterButtons.forEach((item) => {
    const selected = item.dataset.filter === filter;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-pressed", String(selected));
  });

  renderRecords();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectFilter(button.dataset.filter);
  });
});

// 전체 기록 보기 · 전체 필터로 돌아가고, 눌렀던 버튼이 사라지므로 초점을 전체 필터 버튼으로 옮깁니다.
recordShowAll.addEventListener("click", () => {
  selectFilter("all");
  filterButtons[0].focus();
});

// 기록 자세히 보기 모달의 항목 이름과 값을 한 줄 추가합니다.
function addDetail(label, value) {
  recordDetails.append(createText("dt", "detail-label", label), createText("dd", "detail-value", value));
}

// 기록 자세히 보기 · 고른 카드의 기록으로 모달 내용을 채우고 엽니다.
function openRecordDialog(record) {
  const dateText = getDateText(record.createdAt);

  recordDialogTitle.textContent = record.name;
  recordDetails.replaceChildren();
  addDetail("상태", getStateText(record));
  addDetail("별점", getRatingText(record));
  addDetail("한 줄 평", record.review);

  if (record.stopReason !== null) {
    addDetail("다시 하지 않는 이유", record.stopReason);
  }
  if (dateText !== "") {
    addDetail("기록한 날", dateText);
  }

  games.forEach((game) => {
    if (game.name === record.name) {
      addDetail("게임 키워드", game.tags.replaceAll(" ", " · "));
    }
  });

  openModal(recordDialog);
}

// 삭제 확인 · 어떤 기록을 지우는지 알려 주고, 삭제하기를 눌렀을 때 지울 게임 이름을 버튼에 적어 둡니다.
function openDeleteDialog(record) {
  deleteDialogText.textContent = `「${record.name}」에 남긴 별점과 한 줄 평이 지워지고 되돌릴 수 없습니다.`;
  deleteConfirm.dataset.name = record.name;
  openModal(deleteDialog);
}

// 목록 전체에 클릭 이벤트를 한 번만 연결하고, 누른 버튼의 data-action · data-name으로 행동과 기록을 찾습니다.
recordList.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const record = findRecord(button.dataset.name);

  if (button.dataset.action === "open") {
    openRecordDialog(record);
    return;
  }

  if (button.dataset.action === "delete") {
    openDeleteDialog(record);
  }
});

// 삭제하기 · 모달을 먼저 닫은 뒤 기록을 지워, 초점이 남은 목록의 필터 버튼으로 가게 합니다.
deleteConfirm.addEventListener("click", () => {
  deleteDialog.close();
  deleteRecord(deleteConfirm.dataset.name);
});

// 기록 삭제 · 지울 게임을 뺀 나머지만 다시 모아 저장하고, 남은 기록이 없으면 빈 목록 안내로 바뀝니다.
function deleteRecord(name) {
  const remaining = [];

  records.forEach((record) => {
    if (record.name !== name) {
      remaining.push(record);
    }
  });

  if (!storeRecords(remaining)) {
    recordStatus.textContent = `「${name}」 기록을 삭제하지 못했습니다. 브라우저의 사이트 데이터 저장이 막혀 있는지 확인한 뒤 다시 눌러 주세요.`;
    return;
  }

  records = remaining;
  renderRecords();
  recordStatus.textContent = `「${name}」 기록을 삭제했습니다. ${recordStatus.textContent}`;

  // 완료 화면의 게임을 지웠다면 지난번 별점 안내도 지웁니다.
  if (name === currentGame) {
    setRecordNotice("", false);
  }

  // 삭제한 카드와 함께 초점이 사라지지 않도록, 기록이 아예 없으면 게임 뽑기 링크로,
  // 남은 기록이 있으면 지금 선택한 필터 버튼으로 초점을 돌립니다. 바로 아래에서 결과 문장을 확인할 수 있습니다.
  const selectedFilter = document.querySelector('.filter-button[aria-pressed="true"]');
  (records.length === 0 ? recordEmptyLink : selectedFilter).focus();
}

// 저장 · 저장에 시간이 걸리는 상황을 보여 주려고 0.8초 뒤에 브라우저 저장 공간에 저장합니다.
// 이유 칸이 숨겨져 disabled이면 FormData에 들어가지 않아 stopReason은 null이 됩니다.
function saveRecord(data) {
  setTimeout(() => {
    const saved = findRecord(currentGame);
    const newRecord = {
      name: currentGame,
      rating: Number(data.get("rating")),
      review: data.get("review").trim(),
      stopReason: data.get("stopReason"),
      // 이미 기록한 게임을 고칠 때는 처음 기록한 날짜를 그대로 둡니다.
      createdAt: saved === null ? new Date().toISOString() : saved.createdAt
    };

    // 이미 기록한 게임이면 같은 자리의 기록을 바꾸고, 처음 기록하는 게임이면 끝에 넣습니다.
    const nextRecords = [];
    records.forEach((record) => {
      nextRecords.push(record.name === currentGame ? newRecord : record);
    });
    if (saved === null) {
      nextRecords.push(newRecord);
    }

    // 실패 · 기록 목록과 입력값은 그대로 두고, 버튼을 다시 눌러 같은 내용으로 다시 저장하게 합니다.
    if (!storeRecords(nextRecords)) {
      setSubmitState("fail", "기록을 저장하지 못했습니다. 브라우저가 사이트 데이터 저장을 막았거나 저장 공간이 가득 찼을 수 있습니다. 입력한 내용은 그대로 두었으니 다시 저장하기를 눌러 주세요.");
      recordSave.focus();
      return;
    }

    // 성공 · 임시 보관한 내용을 지우고, 기록 목록을 다시 그린 뒤 완료 화면에서 저장 결과와 다음 행동을 안내합니다.
    records = nextRecords;
    clearDraft();
    // 다른 보기를 골라 둔 상태에서도 새 카드가 보이도록 목록을 전체로 바꿉니다.
    selectFilter("all");
    resetRecordForm();
    setRecordNotice(saved === null
      ? `「${newRecord.name}」 기록을 저장했습니다. (별점 ${newRecord.rating}점) 아래 내 게임 기록에서 확인할 수 있습니다.`
      : `「${newRecord.name}」 기록을 별점 ${newRecord.rating}점으로 고쳤습니다. 아래 내 게임 기록에 반영했습니다.`, true);
    // 저장한 카드는 화면 아래에 있으므로 바로 확인하러 갈 수 있는 링크를 함께 보여 줍니다.
    recordView.hidden = false;
    showPickStep(4, false);
    currentStep = 0;
    document.querySelector("#pickAgain").focus();
    // 기록 폼이 닫히며 화면이 짧아져도 저장 완료 안내가 화면 밖으로 나가지 않게 합니다.
    recordNotice.scrollIntoView({ block: "center" });
  }, 800);
}

// 완료 → 기록 · 뽑은 게임의 기록 단계를 엽니다. 이미 기록한 게임이면 저장된 값을 채웁니다.
recordOpen.addEventListener("click", () => {
  const saved = findRecord(currentGame);

  resetRecordForm();
  updateRecordTexts();

  if (saved !== null) {
    ratingInputs[saved.rating - 1].checked = true;
    recordReview.value = saved.review;

    if (saved.stopReason !== null) {
      replayStop.checked = true;
      stopReason.value = saved.stopReason;
    }

    updateReviewState();
    updateStopReasonField();
  }

  showPickStep(5);
  (saved === null ? ratingInputs[0] : ratingInputs[saved.rating - 1]).focus();
});

// 별점을 고르면 별점 오류를 지웁니다.
ratingInputs.forEach((input) => {
  input.addEventListener("change", validateRating);
});

// 한 줄 평을 입력할 때마다 글자 수를 바꾸고, 오류가 보이는 중이면 현재 값으로 다시 검사합니다.
recordReview.addEventListener("input", () => {
  updateReviewState();

  if (reviewField.classList.contains("is-error")) {
    validateReview();
  }
});

replayStop.addEventListener("change", updateStopReasonField);

// 이유를 고르면 이유 오류를 지웁니다.
stopReason.addEventListener("change", () => {
  if (stopReasonField.classList.contains("is-error")) {
    validateStopReason();
  }
});

// submit · 버튼 클릭과 Enter 모두 여기서 최종 검사합니다.
recordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // 저장 중에 다시 제출되면 무시합니다.
  if (submitState === "loading") {
    return;
  }

  const invalidNames = validateRecordForm();

  // 조건을 못 맞춘 항목이 있으면 저장하지 않고, 첫 번째 오류 입력칸으로 초점을 옮깁니다.
  if (invalidNames.length > 0) {
    setSubmitState("error", `고쳐야 할 항목 ${invalidNames.length}개: ${invalidNames.join(", ")}. 항목 아래 안내대로 고친 뒤 다시 저장해 주세요.`);
    recordForm.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const data = new FormData(recordForm);
  setSubmitState("loading", "기록을 저장하고 있습니다. 잠시만 기다려 주세요.");
  saveRecord(data);
});

// 취소 · 입력한 별점·한 줄 평을 버리고 완료 화면으로 돌아갑니다.
recordCancel.addEventListener("click", () => {
  const saved = findRecord(currentGame);

  resetRecordForm();
  setRecordNotice(saved === null
    ? "기록하지 않았습니다. 게임을 해 본 뒤 이 게임 기록하기를 누르면 언제든 남길 수 있습니다."
    : `기록을 고치지 않았습니다. 저장된 별점 ${saved.rating}점이 그대로 남아 있습니다.`, false);
  showPickStep(4);
  recordOpen.focus();
});


// 작성 중인 뽑기 조건과 기록은 현재 탭의 저장 공간(sessionStorage)에 이 이름으로 임시 보관합니다.
// 저장을 마친 기록은 localStorage에 따로 남으므로, 임시값을 지워도 내 게임 기록은 그대로입니다.
const draftKey = "gamepick-draft-v1";
const draftStatus = document.querySelector("#draftStatus");
const draftDiscard = document.querySelector("#draftDiscard");
const discardDialog = document.querySelector("#discardDialog");

// 새로고침한 뒤 불러온 내용을 이어서 작성하고 있으면 true입니다.
let isDraftRestored = false;

// 입력값과 선택값에 뽑은 게임과 현재 단계를 더해 객체 하나로 모읍니다.
function getDraftValues() {
  return {
    step: currentStep,
    taste: tasteInput.value,
    pickAll: allGamesCheck.checked,
    nickname: nicknameInput.value,
    players: playersSelect.value,
    playTime: playTimeSelect.value,
    game: currentGame,
    rating: new FormData(recordForm).get("rating"),
    review: recordReview.value,
    replayStop: replayStop.checked,
    stopReason: stopReason.value
  };
}

// 뽑기 조건을 하나라도 입력했는지 확인합니다.
function hasDraftInput(draft) {
  return Boolean(draft.taste.trim() || draft.pickAll ||
    draft.players || draft.playTime !== "상관없음");
}

// 임시 보관한 내용과 복구 안내를 지웁니다.
function clearDraft() {
  try {
    sessionStorage.removeItem(draftKey);
  } catch (error) {
    // 저장 공간을 쓸 수 없으면 지울 임시값도 없으므로 안내만 지웁니다.
  }
  isDraftRestored = false;
  draftDiscard.hidden = true;
  draftStatus.textContent = "";
}

// 입력하거나 고르거나 단계를 옮길 때 임시 보관합니다. 아무것도 입력하지 않았으면 보관하지 않고,
// 첫 글자를 입력할 때 안내 상자가 생기며 입력칸이 밀리지 않도록 안내만 먼저 보여 줍니다.
function saveDraft() {
  if (currentStep === 0) {
    return;
  }

  const draft = getDraftValues();

  if (!hasDraftInput(draft)) {
    clearDraft();
    draftStatus.textContent = "입력하는 내용은 이 탭에 임시 보관합니다.";
    return;
  }

  let message = "입력한 내용을 임시 보관했습니다. 이 탭을 새로고침해도 이어서 할 수 있습니다.";

  try {
    sessionStorage.setItem(draftKey, JSON.stringify(draft));
  } catch (error) {
    message = "입력한 내용을 임시 보관하지 못했습니다. 새로고침하면 입력한 내용이 사라질 수 있습니다.";
  }

  // 같은 안내를 글자를 입력할 때마다 다시 읽어 주지 않도록 문구가 다를 때만 바꿉니다.
  if (draftStatus.textContent !== message) {
    draftStatus.textContent = message;
  }
}

// 뽑기 흐름 안의 입력과, 결과에 쓰이는 뽑기 설정(닉네임 · 키워드 없이 뽑기)이 바뀔 때 보관합니다.
[pickFlow, nicknameInput, allGamesCheck].forEach((element) => {
  element.addEventListener("input", saveDraft);
  element.addEventListener("change", saveDraft);
});

// 보관한 내용을 읽습니다. 없거나 읽을 수 없으면 null을 돌려주어 처음 화면으로 시작합니다.
function readDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(draftKey));

    if (!draft || typeof draft.taste !== "string") {
      return null;
    }
    return draft;
  } catch (error) {
    return null;
  }
}

// 선택 목록에 있는 값이면 그 값을, 없는 값이면 첫 항목을 고릅니다.
function setSelectValue(select, value) {
  select.value = value;

  if (select.selectedIndex === -1) {
    select.selectedIndex = 0;
  }
}

// 복구한 값으로 열 수 있는 단계를 정합니다. 앞 단계의 값이 조건에 맞지 않으면 그 단계를 엽니다.
function getDraftStep(draft) {
  const taste = tasteInput.value.trim();
  const hasTaste = allGamesCheck.checked || (taste !== "" && findCandidates(taste).length > 0);
  const hasPlayers = playersSelect.value !== "" && pickCandidates.length > 0;
  const hasGame = games.some((game) => game.name === draft.game);
  const validStep = Number.isInteger(draft.step) && draft.step >= 1 && draft.step <= 5;

  if (!validStep || !hasTaste) {
    return 1;
  }
  if (!hasPlayers) {
    return Math.min(draft.step, 2);
  }
  return hasGame ? draft.step : Math.min(draft.step, 3);
}

// 새로고침 뒤 복구 · 값을 먼저 채우고 글자 수 · 요약 · 결과를 맞춘 다음, 작성하던 단계를 엽니다.
function restoreDraft() {
  const draft = readDraft();

  if (!draft) {
    return;
  }

  tasteInput.value = draft.taste;
  updateKeywordButtons();
  allGamesCheck.checked = draft.pickAll === true;
  handleAllGamesChange();
  nicknameInput.value = String(draft.nickname || "").slice(0, 10);
  handleNicknameInput();
  setSelectValue(playersSelect, draft.players);
  setSelectValue(playTimeSelect, draft.playTime);
  playersHelp.hidden = playersSelect.value !== "함께";
  updatePickSummary();

  const step = getDraftStep(draft);

  if (step >= 4) {
    showPickResult(draft.game);
  }

  if (step === 5) {
    ratingInputs.forEach((input) => {
      input.checked = input.value === draft.rating;
    });
    recordReview.value = String(draft.review || "").slice(0, reviewLimit);
    replayStop.checked = draft.replayStop === true;
    setSelectValue(stopReason, draft.stopReason);
    updateReviewState();
    updateStopReasonField();
    setSubmitState("idle", "");
  }

  isDraftRestored = true;
  pickFlow.hidden = false;
  pickButton.hidden = true;
  showPickStep(step, false);
  draftStatus.textContent = `입력하던 내용을 불러왔습니다. ${stepNames[step - 1]} 단계부터 이어서 할 수 있습니다.`;

  // 새로고침하면 화면이 맨 위로 가므로, 주소를 #pick으로 바꿔 작성하던 영역을 보여 줍니다.
  window.location.replace("#pick");
}

// 처음부터 입력하기 · 실수로 눌러 입력이 사라지지 않도록 확인 모달을 먼저 엽니다. 기록을 저장하는 중에는 누를 수 없습니다.
draftDiscard.addEventListener("click", () => {
  if (submitState === "loading") {
    return;
  }
  openModal(discardDialog);
});

document.querySelector("#discardConfirm").addEventListener("click", () => {
  discardDialog.close();
  resetPickFlow();
});

// 페이지를 열 때 브라우저에 저장된 기록을 내 게임 기록에 보여 주고, 작성하던 내용이 있으면 복구합니다.
renderRecords();
restoreDraft();


// 주요 메뉴와 모바일 메뉴 버튼을 찾습니다.
const navLinks = document.querySelectorAll(".site-nav a");
const siteNav = document.querySelector("#site-nav");
const menuToggle = document.querySelector("#menu-toggle");

// 현재 위치 · 주소의 #(hash)과 href가 같은 메뉴만 is-current와 aria-current를 붙이고, 나머지에서는 뗍니다.
// 주소에 #이 없으면(처음 열었을 때) 첫 메뉴인 서비스 소개를 현재 위치로 봅니다.
// 본문 바로가기(#top)로 이동해도 본문의 첫 영역이 서비스 소개이므로 #이 없을 때와 같게 봅니다.
function updateCurrentNav() {
  const hash = window.location.hash === "#top" ? "" : window.location.hash;

  navLinks.forEach((link) => {
    const current = hash
      ? link.getAttribute("href") === hash
      : link === navLinks[0];

    link.classList.toggle("is-current", current);
    if (current) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  // 브라우저 탭 제목도 현재 메뉴 이름으로 바꿔, 탭이나 화면 낭독기로도 지금 위치를 알 수 있게 합니다.
  const currentLink = document.querySelector('.site-nav a[aria-current="location"]');
  const pageName = currentLink ? currentLink.textContent.trim() : "홈";
  document.title = pageName + " | 겜뽑기";
}

// 새로고침·뒤로 가기 때 브라우저가 예전 스크롤 위치를 되살리면 메뉴 표시와 화면이 어긋나므로,
// 스크롤 위치는 되살리지 않고 주소의 #에 맞는 영역으로 이동합니다. #이 없으면 맨 위로 이동합니다.
history.scrollRestoration = "manual";

function showHashSection() {
  const target = document.getElementById(window.location.hash.slice(1));

  if (target) {
    target.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

// 메뉴 클릭, 브라우저 뒤로·앞으로 가기로 주소의 #이 바뀔 때마다 다시 표시하고, 새로고침해도 처음에 한 번 표시합니다.
window.addEventListener("hashchange", updateCurrentNav);
window.addEventListener("hashchange", showHashSection);
updateCurrentNav();

// 새로고침 · 주소에 #이 있으면 이미지까지 모두 불러온 뒤 그 영역으로 이동해 위의 이미지 높이 때문에 위치가 밀리지 않게 합니다.
if (window.location.hash) {
  window.addEventListener("load", showHashSection);
}

// 모바일 메뉴 · 메뉴 표시(is-open), 버튼 문구, aria-expanded를 함께 바꿔 서로 어긋나지 않게 합니다.
function setMenuOpen(isOpen) {
  siteNav.classList.toggle("is-open", isOpen);
  menuToggle.textContent = isOpen ? "메뉴 닫기" : "메뉴 열기";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!siteNav.classList.contains("is-open"));
});

// Esc · 펼친 모바일 메뉴를 닫고, 초점을 메뉴 열기 버튼으로 돌려 키보드로 이어서 조작할 수 있게 합니다.
// 모달이 열려 있을 때 누른 Esc는 모달을 닫는 데만 사용합니다.
document.addEventListener("keydown", (event) => {
  const modalOpen = document.body.classList.contains("is-modal-open");

  if (event.key !== "Escape" || modalOpen || !siteNav.classList.contains("is-open")) {
    return;
  }

  setMenuOpen(false);
  menuToggle.focus();
});

// 목적지를 고르면 해당 영역으로 이동하고, 펼친 메뉴는 닫아 화면을 콘텐츠에 돌려줍니다.
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setMenuOpen(false);
  });
});
