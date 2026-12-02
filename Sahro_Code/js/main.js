// ===== Константы =====
const BRAND = "Sahro Code";
const TELEGRAM = "https://t.me/GhostXOrder";
const WORK_XXXX = "https://navy-coder.github.io/xxxx/"; // пример работы: демо детейлинг-студии
const WORK_COFFEE = "https://navy-coder.github.io/xxxxcoffie/"; // пример работы: демо кофейни
const DEFAULT_LANG = "ru";
const STORAGE_KEY = "sahrocode-lang";

// ===== Все тексты сайта =====
const TEXTS = {
  ru: {
    "meta.title": "Sahro Code — сайты-визитки, Telegram-боты и автоматизация в Ташкенте",
    "meta.description": "Sahro Code: сайты-визитки, Telegram-боты и автоматизация для малого бизнеса в Ташкенте. Сначала бесплатный пример.",
    "nav.cta": "Telegram",
    "cta.write": "Написать в Telegram",
    "price.note": "Цены ниже, точная стоимость по задаче",

    "hero.eyebrow": "IT-студия · Ташкент",
    "hero.title": "Сайты, Telegram-боты и автоматизация",
    "hero.lead": "Делаю то, что приносит заявки и экономит время. Сначала бесплатный пример под вашу задачу, потом решаете, продолжать ли.",

    "rail.brand": "Sahro Code · Ташкент",
    "rail.services": "Услуги",
    "rail.pricing": "Цены",
    "rail.process": "Процесс",
    "rail.works": "Работы",
    "rail.faq": "FAQ",
    "rail.contacts": "Контакты",
    "rail.label": "Разделы сайта",

    "chip.sites": "Сайты",
    "chip.bots": "Telegram-боты",
    "chip.auto": "Автоматизация",
    "chip.lang": "RU / UZ",
    "chip.city": "Ташкент",
    "chip.free": "Бесплатный пример",

    "services.title": "Что делаю",
    "services.site.title": "Сайты-визитки",
    "services.site.text": "Одна страница: чем вы занимаетесь и как с вами связаться. Нормально открывается на телефоне.",
    "services.bot.title": "Telegram-боты",
    "services.bot.text": "Бот принимает заявки, отвечает на частые вопросы и передаёт вам готовое обращение.",
    "services.auto.title": "Автоматизация",
    "services.auto.text": "Убираю ручную рутину: перенос данных, уведомления, сбор заявок в одном месте.",

    "pricing.title": "Цены",
    "pricing.g.sites": "Сайты",
    "pricing.g.bots": "Боты",
    "pricing.g.other": "Автоматизация и поддержка",
    "pricing.i.card.name": "Сайт-визитка",
    "pricing.i.card.desc": "1 страница, RU + UZ",
    "pricing.i.normal.name": "Нормальный сайт",
    "pricing.i.normal.desc": "3–5 страниц",
    "pricing.i.complex.name": "Сложный сайт",
    "pricing.i.complex.desc": "каталог, админка",
    "pricing.i.scroll.name": "Scroll-сайт",
    "pricing.i.scroll.desc": "анимация при прокрутке",
    "pricing.i.simple.name": "Простой бот",
    "pricing.i.simple.desc": "меню, ответы, заявки",
    "pricing.i.booking.name": "Бот с записью и админкой",
    "pricing.i.booking.desc": "запись клиентов, панель администратора",
    "pricing.i.auto.name": "Автоматизация бизнеса",
    "pricing.i.auto.desc": "убираем ручную рутину",
    "pricing.i.support.name": "Поддержка сайта",
    "pricing.i.support.desc": "обновления и правки сайта",
    "pricing.note": "Точная стоимость зависит от задачи. Предоплата 50%. Домен и хостинг оплачиваются отдельно.",
    "pricing.cta": "Обсудить в Telegram",

    "process.title": "Как работаем",
    "process.s1.title": "Задача",
    "process.s1.text": "Вы пишете, что нужно. Я задаю уточняющие вопросы.",
    "process.s2.title": "Бесплатный пример",
    "process.s2.text": "Показываю пример под вашу задачу. Он ни к чему не обязывает.",
    "process.s3.title": "Правки",
    "process.s3.text": "Вы говорите, что поменять, я вношу правки.",
    "process.s4.title": "Запуск",
    "process.s4.text": "Запускаю и показываю, как этим пользоваться.",

    "works.title": "Примеры работ",
    "works.xxxx.title": "XXXX Redline Detailing",
    "works.xxxx.text": "Демо-концепт сайта детейлинг-студии: услуги, этапы работы, форма заявки.",
    "works.xxxx.cta": "Смотреть сайт",
    "works.coffee.title": "XXXX Coffee",
    "works.coffee.text": "Демо-сайт кофейни: меню, история, контакты и форма сообщения.",
    "works.ph.title": "Здесь будет пример работы",
    "works.ph.text": "Скоро добавлю.",

    "faq.title": "Частые вопросы",
    "faq.q1": "Сколько это стоит?",
    "faq.a1": "Ориентиры — в разделе «Цены». Точную стоимость называю после обсуждения задачи.",
    "faq.q2": "Сколько времени займёт работа?",
    "faq.a2": "Срок зависит от задачи. Назову его, когда пойму, что именно нужно.",
    "faq.q3": "Что нужно от меня?",
    "faq.a3": "Рассказать о своём деле и о том, что хотите получить. Остальное уточним в переписке.",
    "faq.q4": "А если пример не подойдёт?",
    "faq.a4": "Пример бесплатный и ни к чему не обязывает. Не подошло — просто скажете.",

    "contacts.title": "Напишите в Telegram и расскажите о своей задаче",
    "contacts.text": "Напишите в Telegram одним сообщением, что нужно. Отвечу и предложу, с чего начать.",

    "footer.city": "Ташкент, Узбекистан"
  },

  // TODO: проверить узбекский текст у носителя языка
  uz: {
    "meta.title": "Sahro Code — vizitka saytlar, Telegram botlar va avtomatlashtirish (Toshkent)",
    "meta.description": "Sahro Code: Toshkentdagi kichik biznes uchun vizitka saytlar, Telegram botlar va avtomatlashtirish. Avval bepul namuna.",
    "nav.cta": "Telegram",
    "cta.write": "Telegramda yozish",
    "price.note": "Narxlar pastda, aniq narx vazifaga qarab",

    "hero.eyebrow": "IT-studiya · Toshkent",
    "hero.title": "Saytlar, Telegram botlar va avtomatlashtirish",
    "hero.lead": "Mijoz va vaqt tejash olib keladigan ishlarni qilaman. Avval vazifangiz uchun bepul namuna, keyin davom etish-etmaslikni o‘zingiz hal qilasiz.",

    "rail.brand": "Sahro Code · Toshkent",
    "rail.services": "Xizmatlar",
    "rail.pricing": "Narxlar",
    "rail.process": "Jarayon",
    "rail.works": "Ishlar",
    "rail.faq": "Savollar",
    "rail.contacts": "Aloqa",
    "rail.label": "Sayt bo‘limlari",

    "chip.sites": "Saytlar",
    "chip.bots": "Telegram botlar",
    "chip.auto": "Avtomatlashtirish",
    "chip.lang": "RU / UZ",
    "chip.city": "Toshkent",
    "chip.free": "Bepul namuna",

    "services.title": "Nima qilaman",
    "services.site.title": "Vizitka saytlar",
    "services.site.text": "Bitta sahifa: nima bilan shug‘ullanishingiz va siz bilan qanday bog‘lanish mumkinligi. Telefonda qulay ochiladi.",
    "services.bot.title": "Telegram botlar",
    "services.bot.text": "Bot arizalarni qabul qiladi, tez-tez beriladigan savollarga javob beradi va tayyor murojaatni sizga yuboradi.",
    "services.auto.title": "Avtomatlashtirish",
    "services.auto.text": "Qo‘lda bajariladigan ishlarni qisqartiraman: ma’lumot ko‘chirish, xabarnomalar, arizalarni bir joyga yig‘ish.",

    "pricing.title": "Narxlar",
    "pricing.g.sites": "Saytlar",
    "pricing.g.bots": "Botlar",
    "pricing.g.other": "Avtomatlashtirish va qo‘llab-quvvatlash",
    "pricing.i.card.name": "Vizitka sayt",
    "pricing.i.card.desc": "1 sahifa, RU + UZ",
    "pricing.i.normal.name": "To‘liq sayt",
    "pricing.i.normal.desc": "3–5 sahifa",
    "pricing.i.complex.name": "Murakkab sayt",
    "pricing.i.complex.desc": "katalog, admin panel",
    "pricing.i.scroll.name": "Scroll-sayt",
    "pricing.i.scroll.desc": "aylantirishda animatsiya",
    "pricing.i.simple.name": "Oddiy bot",
    "pricing.i.simple.desc": "menyu, javoblar, arizalar",
    "pricing.i.booking.name": "Yozuv va admin paneli bilan bot",
    "pricing.i.booking.desc": "mijozlarni yozish, administrator paneli",
    "pricing.i.auto.name": "Biznesni avtomatlashtirish",
    "pricing.i.auto.desc": "qo‘lda bajariladigan ishni kamaytiramiz",
    "pricing.i.support.name": "Saytni qo‘llab-quvvatlash",
    "pricing.i.support.desc": "yangilanishlar va tuzatishlar",
    "pricing.note": "Aniq narx vazifaga bog‘liq. Oldindan to‘lov 50%. Domen va hosting alohida to‘lanadi.",
    "pricing.cta": "Telegramda muhokama qilish",

    "process.title": "Qanday ishlaymiz",
    "process.s1.title": "Vazifa",
    "process.s1.text": "Nima kerakligini yozasiz. Men aniqlashtiruvchi savollar beraman.",
    "process.s2.title": "Bepul namuna",
    "process.s2.text": "Vazifangiz uchun namuna ko‘rsataman. U sizni hech narsaga majburlamaydi.",
    "process.s3.title": "O‘zgartirishlar",
    "process.s3.text": "Nimani o‘zgartirish kerakligini aytasiz, men tuzatishlar kiritaman.",
    "process.s4.title": "Ishga tushirish",
    "process.s4.text": "Ishga tushiraman va undan qanday foydalanishni ko‘rsataman.",

    "works.title": "Ishlar namunalari",
    "works.xxxx.title": "XXXX Redline Detailing",
    "works.xxxx.text": "Detayling-studiya saytining demo-konsepti: xizmatlar, ish bosqichlari, ariza formasi.",
    "works.xxxx.cta": "Saytni ko‘rish",
    "works.coffee.title": "XXXX Coffee",
    "works.coffee.text": "Qahvaxonaning demo-sayti: menyu, tarix, aloqa va xabar formasi.",
    "works.ph.title": "Bu yerda ish namunasi bo‘ladi",
    "works.ph.text": "Tez orada qo‘shaman.",

    "faq.title": "Tez-tez beriladigan savollar",
    "faq.q1": "Bu qancha turadi?",
    "faq.a1": "Taxminiy narxlar «Narxlar» bo‘limida. Aniq narxni vazifani muhokama qilgandan keyin aytaman.",
    "faq.q2": "Ish qancha vaqt oladi?",
    "faq.a2": "Muddat vazifaga bog‘liq. Aynan nima kerakligini tushunganimdan keyin aytaman.",
    "faq.q3": "Mendan nima talab qilinadi?",
    "faq.a3": "O‘z ishingiz va nimani olmoqchi ekanligingiz haqida aytib berish. Qolganini yozishmada aniqlaymiz.",
    "faq.q4": "Namuna to‘g‘ri kelmasa-chi?",
    "faq.a4": "Namuna bepul va hech narsaga majburlamaydi. To‘g‘ri kelmasa, shunchaki aytasiz.",

    "contacts.title": "Telegramga yozing va vazifangiz haqida gapirib bering",
    "contacts.text": "Telegramda bitta xabar bilan nima kerakligini yozing. Javob beraman va nimadan boshlashni taklif qilaman.",

    "footer.city": "Toshkent, O‘zbekiston"
  }
};

// ===== Цены =====
// Меняйте цены ТОЛЬКО здесь. from — сумма в тысячах сум (700 = 700 тыс., 1500 = 1,5 млн).
// byTask — приписка «по задаче», perMonth — цена в месяц.
// Названия и описания позиций — в TEXTS (ключи pricing.i.<id>.name / .desc).
const PRICES = [
  { id: "sites", items: [
    { id: "card",    from: 700 },
    { id: "normal",  from: 1500 },
    { id: "complex", from: 3000 },
    { id: "scroll",  from: 2000 }
  ]},
  { id: "bots", items: [
    { id: "simple",  from: 500 },
    { id: "booking", from: 1200 }
  ]},
  { id: "other", items: [
    { id: "auto",    from: 1000, byTask: true },
    { id: "support", from: 200,  perMonth: true }
  ]}
];

function amount(n) {
  return n >= 1000 ? String(n / 1000).replace(".", ",") : String(n);
}

const PRICE_FORMAT = {
  ru: function (it) {
    const unit = it.from >= 1000 ? "млн сум" : "тыс. сум";
    return (it.byTask ? "по задаче, " : "") + "от " + amount(it.from) + " " + unit + (it.perMonth ? " в месяц" : "");
  },
  uz: function (it) {
    const unit = it.from >= 1000 ? "mln so‘mdan" : "ming so‘mdan";
    return (it.byTask ? "vazifaga qarab, " : "") + (it.perMonth ? "oyiga " : "") + amount(it.from) + " " + unit;
  }
};

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function renderPricing(lang) {
  const list = document.getElementById("pricing-list");
  if (!list) return;
  const dict = TEXTS[lang] || TEXTS[DEFAULT_LANG];
  const fmt = PRICE_FORMAT[lang] || PRICE_FORMAT[DEFAULT_LANG];
  list.textContent = "";

  PRICES.forEach(function (group) {
    const box = el("div", "pgroup");
    box.appendChild(el("h3", "pgroup__title", dict["pricing.g." + group.id]));
    group.items.forEach(function (it) {
      const row = el("div", "price-row");
      const main = el("div", "price-row__main");
      main.appendChild(el("span", "price-row__name", dict["pricing.i." + it.id + ".name"]));
      main.appendChild(el("span", "price-row__dots"));
      main.appendChild(el("span", "price-row__price", fmt(it)));
      row.appendChild(main);
      row.appendChild(el("p", "price-row__desc", dict["pricing.i." + it.id + ".desc"]));
      box.appendChild(row);
    });
    list.appendChild(box);
  });
}

// ===== Логика =====
function getSavedLang() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return TEXTS[v] ? v : DEFAULT_LANG;
  } catch (e) {
    return DEFAULT_LANG;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) {
    /* хранилище недоступно — язык просто не запомнится */
  }
}

function setLang(lang) {
  const dict = TEXTS[lang] || TEXTS[DEFAULT_LANG];
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    const value = dict[el.dataset.i18nAria];
    if (value !== undefined) el.setAttribute("aria-label", value);
  });

  renderPricing(lang);

  document.title = dict["meta.title"];
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", dict["meta.description"]);

  document.querySelectorAll(".lang__btn").forEach(function (btn) {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  saveLang(lang);
}

function init() {
  document.querySelectorAll("[data-tg]").forEach(function (a) {
    a.href = TELEGRAM;
  });
  document.querySelectorAll('[data-work="xxxx"]').forEach(function (a) {
    a.href = WORK_XXXX;
  });
  document.querySelectorAll('[data-work="coffee"]').forEach(function (a) {
    a.href = WORK_COFFEE;
  });
  document.querySelectorAll("[data-brand]").forEach(function (el) {
    el.textContent = BRAND;
  });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll(".lang__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.dataset.lang);
    });
  });

  setLang(getSavedLang());
  initReveal();
  initRail();
}

// Правая колонка: подсвечивает раздел, который сейчас на экране
function initRail() {
  const links = document.querySelectorAll(".rail__link");
  if (!links.length || !("IntersectionObserver" in window)) return;

  const byId = {};
  links.forEach(function (a) {
    byId[a.getAttribute("href").slice(1)] = a;
  });

  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.removeAttribute("aria-current"); });
      const link = byId[e.target.id];
      if (link) link.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  Object.keys(byId).forEach(function (id) {
    const section = document.getElementById(id);
    if (section) io.observe(section);
  });
}

// Плавное появление блоков при прокрутке
function initReveal() {
  const items = document.querySelectorAll(".card, .work, .steps li, .faq, .section h2, .contact__box, .pricing__foot");
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(function (el) {
    el.classList.add("reveal");
    io.observe(el);
  });
}

init();
