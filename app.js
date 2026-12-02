const DIAG_DATA = {
  washer: {
    label: "Стиральная машина",
    symptoms: [
      { sym: "Не сливает воду", desc: "Возможен засор фильтра/патрубка или выход из строя сливного насоса (помпы)." },
      { sym: "Не греет воду", desc: "Частая причина — перегорание ТЭНа или неисправность датчика температуры." },
      { sym: "Сильно вибрирует или шумит при отжиме", desc: "Требуется проверка амортизаторов, подшипников или балансировки барабана." }
    ]
  },
  fridge: {
    label: "Холодильник",
    symptoms: [
      { sym: "Не морозит или слабо охлаждает", desc: "Возможна утечка хладагента, поломка термостата или пускового реле компрессора." },
      { sym: "Намерзает лёд на задней стенке", desc: "Проверка системы оттайки (No Frost), уплотнителя двери или датчика испарителя." },
      { sym: "Не включается компрессор", desc: "Диагностика платы управления, реле и пусковой цепи." }
    ]
  },
  dishwasher: {
    label: "Посудомоечная машина",
    symptoms: [
      { sym: "Не набирает или не сливает воду", desc: "Проверка впускного клапана, датчика уровня воды или сливной помпы." },
      { sym: "Плохо отмывает посуду", desc: "Засор разбрызгивателей, неисправность циркуляционного насоса или нагревателя." }
    ]
  },
  oven: {
    label: "Плита / духовой шкаф",
    symptoms: [
      { sym: "Не работает конфорка или нагрев", desc: "Проверка переключателя мощности, ТЭНа, термостата или силовой проводки." },
      { sym: "Выбивает автомат при включении", desc: "Пробой нагревательного элемента или короткое замыкание в цепи питания." }
    ]
  }
};

const symptomEl = document.getElementById("symptom-select");
const titleEl = document.getElementById("diag-title");
const descEl = document.getElementById("diag-desc");
const issueEl = document.getElementById("r-issue");
let currentApp = "washer";

function loadSymptoms(appKey) {
  const data = DIAG_DATA[appKey];
  symptomEl.innerHTML = data.symptoms
    .map((s, idx) => `<option value="${idx}">${s.sym}</option>`)
    .join("");
  updateDiagCard();
}

function updateDiagCard() {
  const data = DIAG_DATA[currentApp];
  const item = data.symptoms[Number(symptomEl.value) || 0];
  titleEl.textContent = `${data.label}: ${item.sym}`;
  descEl.textContent = item.desc;
}

document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentApp = btn.dataset.app;
    loadSymptoms(currentApp);
  });
});

symptomEl.addEventListener("change", updateDiagCard);

document.getElementById("use-diag-btn").addEventListener("click", () => {
  issueEl.value = titleEl.textContent;
  document.getElementById("request").scrollIntoView({ behavior: "smooth" });
  issueEl.focus();
});

const form = document.getElementById("repair-form");
const resBox = document.getElementById("r-result");
const preview = document.getElementById("r-preview");
const mailEl = document.getElementById("r-mail");
const copyEl = document.getElementById("r-copy");
const statusEl = document.getElementById("r-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("r-name").value.trim();
  const phone = document.getElementById("r-phone").value.trim();
  const issue = issueEl.value.trim();
  const agree = document.getElementById("r-agree").checked;

  if (!name || !phone || !issue || !agree) {
    resBox.hidden = false;
    preview.textContent = "Заполните имя, телефон, описание поломки и подтвердите согласие.";
    return;
  }

  const text = `Заявка в ТоргСервис Плюс (Старый Оскол)\nИмя: ${name}\nТелефон: ${phone}\nНеисправность: ${issue}`;
  preview.textContent = text;
  resBox.hidden = false;
  statusEl.textContent = "";
  mailEl.href = `mailto:torgsplus.2024@yandex.ru?subject=${encodeURIComponent("Вызов мастера: " + name)}&body=${encodeURIComponent(text)}`;
});

copyEl.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(preview.textContent);
    statusEl.textContent = "Скопировано. Телефон мастера: +7 (951) 155-58-05.";
  } catch {
    statusEl.textContent = "Выделите текст вручную.";
  }
});

document.querySelectorAll("[data-modal]").forEach((t) => {
  t.addEventListener("click", () => {
    const m = document.getElementById(t.dataset.modal);
    if (m) m.hidden = false;
  });
});

document.querySelectorAll(".modal").forEach((m) => {
  m.addEventListener("click", (e) => {
    if (e.target === m || e.target.hasAttribute("data-close")) m.hidden = true;
  });
});

loadSymptoms("washer");
