const CONFIG = {
  name: 'Гильдия «Стороны Света»',
  url: 'https://guild-world-sides-bataysk.gigglygeranium4.chatgpt.site/',
  contact: {
    city: 'Батайск', region: 'Ростовская область', street: 'ул. Ленина, 170А',
    phone: '+7 (951) 530-35-55', email: '',
    latitude: 47.114734, longitude: 39.747112,
    mapUrl: 'https://yandex.ru/maps/11033/bataysk/house/ulitsa_lenina_170a/Z0AYcQNnSUUFQFptfX1wdXtkbA==/?ll=39.747166%2C47.114563&pt=39.747112%2C47.114734%2Cpm2rdm&z=19.36',
    vk: 'https://vk.ru/guildworldsides', telegram: '',
  },
  hours: {
    summary: 'Ежедневно, круглосуточно при наличии гостей ночью. Если к 23:00 гостей нет, клуб закрывается до 08:00.',
    rows: [
      ['Понедельник — воскресенье', '08:00–23:00'],
      ['Ночное время', '23:00–08:00, если в клубе остаются гости'],
    ],
  },
  events: [['Вечера настольных игр', 'Четверг и пятница', '18:00–22:00']],
  stats: [
    { value: 10, label: 'игровых ПК' },
    { value: 50, prefix: '≈', label: 'настольных игр' },
    { value: 40, suffix: '+', label: 'тайтлов манги и ранобэ' },
    { value: 'PS5 Pro', label: 'в отдельной комнате' },
  ],
  spaces: [
    { title: 'Игровые ПК', icon: 'pc', text: '10 мест с GeForce RTX 5060 Ti, AMD Ryzen 5 5600X и 32 ГБ памяти. Можно устроить командную катку.' },
    { title: 'Настольные игры', icon: 'dice', text: 'Около 50 игр, от классики до больших стратегий. Для партий есть отдельная комната.', link: { href: '#games', label: 'Посмотреть каталог' } },
    { title: 'PS5 Pro', icon: 'gamepad', text: 'Отдельная комната, мягкий диван и большой экран для игр вдвоём или в одиночку.', link: { href: '#price-ps5', label: 'Тарифы PS5' } },
    { title: 'Вечера настольных игр', icon: 'star', text: 'Собираемся за настолками по четвергам и пятницам.', link: { href: '#schedule', label: 'Посмотреть расписание' } },
    { title: 'Настольный теннис', icon: 'racket', text: 'Можно сыграть партию между катками или прийти ради игры в теннис.' },
    { title: 'Кино и библиотека', icon: 'book', text: 'Домашний кинотеатр и больше 40 тайтлов манги и ранобэ для спокойного вечера.' },
  ],
  morningOffer: { title: 'Утренняя скидка', time: '8:00–13:00', discount: 0.25 },
  prices: [
    { id: 'pc', title: 'Компьютерный зал', icon: 'pc', rows: [
      ['1 час', 120, 130, true], ['3 часа', 330, 360, true], ['5 часов', 500, 550, true], ['Ночь · 10 часов', 650, 750],
    ] },
    { id: 'ps5', title: 'PlayStation 5', icon: 'gamepad', rows: [
      ['1 час', 350, 400, true], ['3 часа', 800, 950, true], ['5 часов', 1100, 1350, true], ['Ночь · 10 часов', 1600, 1800],
    ] },
    { id: 'board', title: 'Настольные игры', icon: 'dice', rows: [
      ['1 час', 50, 60, true], ['3 часа', 120, 150, true], ['5 часов', 200, 250, true], ['Комната · 1 час', 800, 900],
    ], note: 'В стоимость аренды комнаты входят настольные игры, игровой стол и телевизор.' },
    { id: 'tennis', title: 'Настольный теннис', icon: 'racket', rows: [
      ['15 минут', 50, 70], ['30 минут', 80, 100], ['60 минут', 150, 190], ['120 минут', 280, 350],
    ], note: 'Стоимость указана за одного игрока.' },
  ],
  nightTariff: 'Ночной пакет для ПК и PS5 действует с 22:00 до 08:00. Он доступен совершеннолетним и несовершеннолетним с письменным разрешением родителей. Если к 23:00 в клубе нет гостей, он закрывается до 08:00.',
  boardGames: [
    { title: 'Игры с ведущим', games: [
      ['Descent: Сказания тьмы', 'Descent: Война изменника'],
      ['Мафия'],
      ['Забытые моря'],
    ] },
    { title: 'На большую компанию', games: [
      ['Бункер'],
      ['Крутогидон', 'Эпичная схватка боевых магов, Лютый дебош в адской школе'],
      ['Трамвай смерти'],
      ['Взрывные котята: Рецепт котострофы'],
      ['Гномы-вредители'],
      ['Корни / Root', 'Речное братство, Подземный мир, Мародёры, Набор бродяг, Изгнанники и Партизаны'],
      ['Эверделл', 'Жемчужный ручей, Острые хребты, Золото долины'],
      ['Эволюция', 'Растения, Время летать, Континенты'],
      ['Манчкин Бигбосс'],
      ['Манчкин', 'Дополнения 2, 3, 4, 5, 6, 6.5, 7, 9 и 10'],
      ['Марш муравьёв'],
      ['Картографы', 'Картографы: Герои'],
      ['7 чудес'],
      ['Чужая планета'],
      ['Цитадели Делюкс'],
      ['Таверна «Красный дракон»', 'Злодеи, Пирушка в стиле кунг-фу'],
      ['Каркассон', 'Пять дополнений'],
      ['Зельеварение'],
      ['Ведьмин круг'],
      ['Котэм Сити'],
      ['Битва шиноби'],
    ] },
    { title: 'До четырёх игроков', games: [
      ['Зомбицид: Белая смерть'],
      ['Древний ужас', 'Дополнение «Разрушенные города»'],
      ['Ужас Аркхэма'],
      ['Ночной парад сотни ёкаев', 'Король обезьян, Проклятый трон, Шёпот сияющей луны, Восход ками'],
      ['Дорога приключений: Истоки'],
      ['Тираны подземелья'],
      ['Звёздная империя: Фронтир'],
      ['Азул'],
      ['Зверь'],
      ['Океаны'],
      ['Буллет: Ураганный экшен'],
      ['Реликвиум'],
      ['Космобюро'],
      ['Грибы и корни'],
      ['Предназначение', 'До трёх игроков'],
    ] },
    { title: 'Карточные игры один на один', games: [
      ['Большой замес в маленьком Токио', 'Замес: Культурный шок'],
      ['Карточные войны', 'Финн и Джейк, Бимо и Ливнерог, Лимонохват и Гантер, Снежный Король и Марселин'],
      ['Покемон', 'Каменное сердце, Древние истоки, Первобытная дуэль, Стартовый набор Чеспин'],
      ['Pixel Tactics'],
      ['UNO'],
      ['Амазония'],
    ] },
    { title: 'Классические настольные игры', games: [
      ['Монополия: Большая афера'],
      ['Шахматы'],
      ['Шашки'],
      ['Го'],
      ['Словодел'],
      ['Настольный хоккей'],
    ] },
  ],
  visitorGuidelines: [
    'На территории клуба действуют нормы законодательства РФ, в том числе требования общественного порядка и безопасности.',
    'В помещении клуба запрещено курить, в том числе использовать электронные сигареты.',
    'Запрещено употреблять алкоголь, наркотические и другие сильнодействующие вещества, а также табачные изделия.',
    'У компьютеров нельзя есть и пить.',
    'Запрещены оскорбления, нецензурные выражения, агрессия и провокации в адрес посетителей или сотрудников.',
    'Запрещены призывы к насилию и разжигание вражды на расовой, национальной, религиозной или любой другой почве.',
    'Нельзя самостоятельно включать, разбирать или перемещать оборудование клуба.',
    'Запрещено повреждать имущество клуба.',
    'На территории клуба запрещены действия сексуального характера независимо от возраста.',
  ],
  media: {
    logo: 'assets/img/logo.png',
    hero: { file: 'gathering', widths: [640, 960, 1600, 1920, 2560], width: 2560, height: 1920, alt: 'Гости клуба собрались за большим столом для настольной игры' },
    about: { file: 'tabletop', widths: [640, 960, 1280], width: 1280, height: 963, alt: 'Карты и миниатюры во время партии в настольную игру' },
    gallery: [
      { file: 'birthday', widths: [640, 960, 1280], width: 1280, height: 960, position: '50% 54%', title: 'День рождения в Гильдии', alt: 'Гости у праздничного баннера и разноцветных шаров' },
      { file: 'pc-room', widths: [640, 960, 1280], width: 1280, height: 1707, position: '60% 48%', title: 'В компьютерном зале', alt: 'Игроки в наушниках машут рукой из-за компьютеров' },
      { file: 'card-game', widths: [640, 960, 1280], width: 1280, height: 1707, position: '50% 46%', title: 'Партия во «Взрывных котят»', alt: 'Двое гостей раскладывают карты за зелёным игровым столом' },
      { file: 'console-room', widths: [640, 960, 1280], width: 1280, height: 1707, position: '50% 60%', title: 'В комнате с PS5', alt: 'Гости с контроллерами на диване перед экраном с игрой' },
      { file: 'gaming', widths: [640, 960, 1280], width: 1280, height: 964, title: 'Командная катка', alt: 'Игроки в наушниках за компьютерами в синем зале' },
      { file: 'console', widths: [640, 960, 1280], width: 1280, height: 960, title: 'Матч на PlayStation', alt: 'Двое гостей смотрят на экран с футбольной игрой' },
      { file: 'bunker', widths: [640, 960, 1280], width: 1280, height: 1707, title: 'Раскладка «Бункера»', alt: 'Карты и коробка настольной игры «Бункер» на игровом столе' },
    ],
  },
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function node(tag, className = '', text = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function externalLink(link, url) {
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}

const { city, region, street, phone, email, latitude, longitude, mapUrl, vk, telegram } = CONFIG.contact;
const address = `${city}, ${street}`;
const phoneLink = 'tel:' + phone.replace(/[^+\d]/g, '');
const mapWidget = new URL('https://yandex.ru/map-widget/v1/');
mapWidget.search = new URL(mapUrl).search;

$$('[data-address]').forEach((item) => { item.textContent = address; });
$$('[data-phone]').forEach((link) => { link.textContent = phone; link.href = phoneLink; });
$$('[data-call]').forEach((link) => { link.href = phoneLink; });
$$('[data-vk]').forEach((link) => externalLink(link, vk));
$$('[data-telegram]').forEach((link) => {
  if (!telegram) return;
  externalLink(link, telegram);
  link.hidden = false;
});
$$('[data-email]').forEach((link) => {
  if (!email) return;
  link.textContent = email;
  link.href = 'mailto:' + email;
  link.hidden = false;
});
$$('[data-logo]').forEach((image) => { image.src = CONFIG.media.logo; });
$('#visit-hours').textContent = CONFIG.hours.summary;
const morningOffer = CONFIG.morningOffer;
$$('[data-morning-title]').forEach((item) => { item.textContent = morningOffer.title; });
$$('[data-morning-time]').forEach((item) => { item.textContent = morningOffer.time; });
$$('[data-morning-percent]').forEach((item) => { item.textContent = '−' + morningOffer.discount * 100 + '%'; });
$('#map-link').href = mapUrl;
$('#route-link').href = `https://yandex.ru/maps/?rtext=~${encodeURIComponent(latitude + ',' + longitude)}&rtt=auto`;

const structuredData = node('script');
structuredData.type = 'application/ld+json';
structuredData.textContent = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: CONFIG.name,
  url: CONFIG.url,
  description: 'Компьютерный клуб и антикафе с настольными играми в Батайске. ' + CONFIG.hours.summary,
  image: new URL('assets/img/gathering-960.jpg', CONFIG.url).href,
  telephone: phone,
  address: { '@type': 'PostalAddress', streetAddress: street, addressLocality: city, addressRegion: region, addressCountry: 'RU' },
  geo: { '@type': 'GeoCoordinates', latitude, longitude },
  sameAs: telegram ? [vk, telegram] : [vk],
});
document.head.append(structuredData);

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const counterObserver = !reducedMotion.matches && 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      observer.unobserve(target);
      const { value, prefix = '', suffix = '' } = CONFIG.stats[Number(target.dataset.index)];
      const start = performance.now();
      function tick(now) {
        const progress = Math.min(1, (now - start) / 650);
        target.textContent = prefix + Math.round(value * (1 - (1 - progress) ** 3)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: .35 })
  : null;

CONFIG.stats.forEach(({ value, label, prefix = '', suffix = '' }, index) => {
  const stat = node('div', 'stat');
  const number = node('dd', '', prefix + value + suffix);
  number.dataset.index = index;
  stat.append(node('dt', '', label), number);
  $('#stats').append(stat);
  if (typeof value === 'number') counterObserver?.observe(number);
});

function photoPath(photo, width) {
  return `assets/img/${photo.file}-${width}.jpg`;
}

function makePicture(photo, sizes, eager = false, decorative = false) {
  const image = node('img');
  image.alt = decorative ? '' : photo.alt;
  image.width = photo.width;
  image.height = photo.height;
  image.srcset = photo.widths.map((width) => `${photoPath(photo, width)} ${width}w`).join(', ');
  image.sizes = sizes;
  image.src = photoPath(photo, photo.widths[1] ?? photo.widths[0]);
  image.loading = eager ? 'eager' : 'lazy';
  image.decoding = 'async';
  if (eager) image.fetchPriority = 'high';
  return image;
}

if (CONFIG.media.hero) $('#hero-media').append(makePicture(CONFIG.media.hero, '(max-width: 900px) 900px, 100vw', true, true));
if (CONFIG.media.about) $('#about-media').replaceChildren(makePicture(CONFIG.media.about, '(min-width: 880px) 50vw, 100vw'));

const icons = {
  pc: `
    <rect x="1.5" y="3" width="21" height="14.25" rx="2.25"/>
    <path d="M12 17.25V21M7.5 21h9M1.5 14.25h21"/>`,
  dice: `
    <rect x="2.25" y="2.25" width="19.5" height="19.5" rx="4.5"/>
    <g fill="currentColor" stroke="none">
      <circle cx="7.5" cy="7.5" r="1.5"/>
      <circle cx="16.5" cy="7.5" r="1.5"/>
      <circle cx="12" cy="12" r="1.5"/>
      <circle cx="7.5" cy="16.5" r="1.5"/>
      <circle cx="16.5" cy="16.5" r="1.5"/>
    </g>`,
  gamepad: `
    <path d="M7 5.25h10c3 0 4 2.5 4.7 6l.9 5.2c.45 2.75-2.45 4.35-4.4 2.2l-2.7-3.15h-7l-2.7 3.15c-1.95 2.15-4.85.55-4.4-2.2l.9-5.2c.7-3.5 1.7-6 4.7-6Z"/>
    <path d="M5.25 10.5h4.5M7.5 8.25v4.5"/>
    <g fill="currentColor" stroke="none">
      <circle cx="15.25" cy="11.5" r="1.2"/>
      <circle cx="18" cy="9" r="1.2"/>
    </g>`,
  star: '<path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z"/>',
  racket: `
    <path d="M6 14c-2.2-2.2-1.4-5.9 1.9-9.2C11.3 1.4 16 1 19 4s2.6 7.7-.8 11.1C14.9 18.4 11.2 19.2 9 17Z"/>
    <path d="m6.75 14.75-5 5 2.5 2.5 5-5M6.5 6.5l10 10"/>
    <circle cx="19.5" cy="19.5" r="2.25" fill="currentColor" stroke="none"/>`,
  book: '<path d="M12 5v15M3 4h4c3 0 5 2 5 3 0-1 2-3 5-3h4v14h-5c-2 0-3 1-4 2-1-1-2-2-4-2H3V4Z"/>',
};

function icon(name) {
  const wrapper = node('span', 'card-icon');
  wrapper.setAttribute('aria-hidden', 'true');
  wrapper.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
  return wrapper;
}

for (const space of CONFIG.spaces) {
  const card = node('article', 'card');
  card.append(icon(space.icon), node('h3', '', space.title), node('p', '', space.text));
  if (space.link) {
    const link = node('a', 'button outline', space.link.label);
    link.href = space.link.href;
    card.append(link);
  }
  $('#spaces-grid').append(card);
}

const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', minimumFractionDigits: 0, maximumFractionDigits: 2 });
for (const tariff of CONFIG.prices) {
  const card = node('article', 'card tariff');
  card.id = 'price-' + tariff.id;
  const heading = node('div', 'tariff-title');
  heading.append(icon(tariff.icon), node('h3', '', tariff.title));

  const table = node('table', 'tariff-table');
  table.append(node('caption', 'sr-only', 'Тарифы · ' + tariff.title));
  const columns = table.createTHead().insertRow();
  for (const label of ['Тариф', 'Будни', 'Выходные']) {
    const column = node('th', '', label);
    column.scope = 'col';
    columns.append(column);
  }
  const body = table.createTBody();
  for (const [period, weekday, weekend, morningEligible] of tariff.rows) {
    const row = body.insertRow();
    const label = node('th', '', period);
    label.scope = 'row';
    row.append(label);
    for (const amount of [weekday, weekend]) {
      const cell = row.insertCell();
      cell.append(node('span', '', rubles.format(amount)));
      if (morningEligible) {
        const discounted = rubles.format(amount * (1 - morningOffer.discount));
        const morningPrice = node('span', 'tariff-morning', 'Утром ');
        morningPrice.append(node('span', '', discounted));
        cell.append(morningPrice);
      }
    }
  }
  card.append(heading, table);
  if (tariff.note) card.append(node('p', 'tariff-note', tariff.note));
  $('#prices-grid').append(card);
}
$('#night-note').textContent = CONFIG.nightTariff;

const gamesInput = $('#game-search');
const catalog = $('#game-catalog');
const searchStatus = $('#game-search-status');
const emptyCatalog = $('#games-empty');
const normalized = (text) => text.toLocaleLowerCase('ru').replaceAll('ё', 'е');
const gameGroups = CONFIG.boardGames.map(({ title, games }) => {
  const group = node('details', 'game-group');
  const summary = node('summary');
  const count = node('span', 'game-count');
  summary.append(node('span', '', title), count, node('span', 'disclosure'));
  const list = node('ul', 'game-list');
  const entries = games.map(([name, extra]) => {
    const item = node('li');
    item.append(node('strong', '', name));
    if (extra) item.append(node('span', '', extra));
    list.append(item);
    return { item, text: normalized([name, extra].filter(Boolean).join(' ')) };
  });
  count.textContent = entries.length;
  group.append(summary, list);
  catalog.append(group);
  return { group, count, entries, wasOpen: group.open };
});

let filtering = false;
gamesInput.addEventListener('input', () => {
  const terms = normalized(gamesInput.value).trim().split(/\s+/).filter(Boolean);
  const searching = terms.length > 0;
  let matches = 0;
  for (const state of gameGroups) {
    const { group, count, entries } = state;
    if (searching && !filtering) state.wasOpen = group.open;
    let visible = 0;
    for (const entry of entries) {
      entry.item.hidden = !terms.every((term) => entry.text.includes(term));
      if (!entry.item.hidden) visible += 1;
    }
    group.hidden = visible === 0;
    if (searching) group.open = visible > 0;
    else if (filtering) group.open = state.wasOpen;
    count.textContent = visible;
    matches += visible;
  }
  filtering = searching;
  emptyCatalog.hidden = matches > 0;
  searchStatus.textContent = searching ? `Найдено позиций — ${matches}` : '';
});

for (const guideline of CONFIG.visitorGuidelines) $('#guidelines-list').append(node('li', '', guideline));
$$('a[href="#club-guidelines"]').forEach((link) => {
  link.addEventListener('click', () => { $('.guidelines-box').open = true; });
});

function renderRows(selector, rows) {
  for (const [label, ...values] of rows) {
    const row = node('tr');
    const heading = node('th', '', label);
    heading.scope = 'row';
    row.append(heading, ...values.map((value) => node('td', '', value)));
    $(selector).append(row);
  }
}
renderRows('#hours-rows', CONFIG.hours.rows);
renderRows('#events-rows', CONFIG.events);

const tabs = $$('[role=tab]');
function selectTab(active) {
  tabs.forEach((tab) => {
    const selected = tab === active;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    const positions = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
    if (!Object.hasOwn(positions, event.key)) return;
    event.preventDefault();
    const next = tabs[(positions[event.key] + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

const burger = $('.burger');
const nav = $('#navigation');
function closeMenu() { burger.setAttribute('aria-expanded', 'false'); }
matchMedia('(min-width: 1280px)').addEventListener('change', closeMenu);
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', String(burger.getAttribute('aria-expanded') === 'false')));
nav.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    burger.focus();
  }
});

const gallery = CONFIG.media.gallery;
const lightbox = $('#lightbox');
const fullPhoto = $('#photo-full');
let currentPhoto = 0;
function showPhoto(index) {
  currentPhoto = (index + gallery.length) % gallery.length;
  const photo = gallery[currentPhoto];
  fullPhoto.src = photoPath(photo, photo.widths.at(-1));
  fullPhoto.alt = photo.alt;
  $('#photo-caption').textContent = `${photo.title} · ${currentPhoto + 1}\u00a0/\u00a0${gallery.length}`;
}
gallery.forEach((photo, index) => {
  const tile = node('button', 'gallery-tile');
  tile.type = 'button';
  const sizes = index === 0
    ? '(min-width: 1444px) 676px, (min-width: 630px) 50vw, 100vw'
    : '(min-width: 1444px) 334px, (min-width: 630px) 25vw, 50vw';
  const thumbnail = makePicture(photo, sizes, false, true);
  if (photo.position) thumbnail.style.objectPosition = photo.position;
  tile.append(thumbnail, node('span', '', photo.title));
  tile.addEventListener('click', () => { showPhoto(index); lightbox.showModal(); });
  $('#gallery-grid').append(tile);
});
$$('[data-step]', lightbox).forEach((button) => {
  button.hidden = gallery.length < 2;
  button.addEventListener('click', () => showPhoto(currentPhoto + Number(button.dataset.step)));
});
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
});
let touchOrigin;
fullPhoto.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'touch') return;
  touchOrigin = { x: event.clientX, y: event.clientY };
  fullPhoto.setPointerCapture(event.pointerId);
});
fullPhoto.addEventListener('pointercancel', () => { touchOrigin = undefined; });
fullPhoto.addEventListener('pointerup', (event) => {
  if (!touchOrigin) return;
  const dx = event.clientX - touchOrigin.x;
  const dy = event.clientY - touchOrigin.y;
  touchOrigin = undefined;
  if (Math.abs(dy) > 65 && Math.abs(dy) > Math.abs(dx)) lightbox.close();
  else if (Math.abs(dx) > 45) showPhoto(currentPhoto + (dx < 0 ? 1 : -1));
});

$('[data-close]', lightbox).addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });

const cookieBanner = $('#cookie-banner');
const consentKey = 'guild-media-consent';
const mapPlaceholder = $('.map-placeholder');
let cookieChoice = '';
try { cookieChoice = localStorage.getItem(consentKey) || ''; } catch {}
cookieBanner.hidden = Boolean(cookieChoice);

function showMap() {
  if ($('#map iframe')) return;
  const frame = node('iframe');
  frame.title = 'Яндекс Карта: Гильдия «Стороны Света»';
  frame.loading = 'lazy';
  frame.src = mapWidget.href;
  $('#map').insertBefore(frame, $('#map-link'));
  mapPlaceholder.hidden = true;
}
if (cookieChoice === 'all') showMap();
$('#load-map').addEventListener('click', showMap);
$('#cookie-settings').addEventListener('click', () => {
  closeMenu();
  cookieBanner.hidden = false;
  $('[data-cookie]', cookieBanner).focus();
});
$$('[data-cookie]').forEach((button) => {
  button.addEventListener('click', () => {
    cookieChoice = button.dataset.cookie;
    try { localStorage.setItem(consentKey, cookieChoice); } catch {}
    cookieBanner.hidden = true;
    if (cookieChoice === 'all') showMap();
    else {
      $('#map iframe')?.remove();
      mapPlaceholder.hidden = false;
    }
  });
});

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      target.classList.add('reveal');
      observer.unobserve(target);
    });
  }, { threshold: .12 });
  $$('.section, .card, .gallery-tile').forEach((item) => revealObserver.observe(item));
}
