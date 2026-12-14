# Обновлённый код сайта Гильдии

## dist/index.html

```html
<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#101116">
  <title>Гильдия «Стороны Света» — ПК-клуб и настольные игры в Батайске</title>
  <meta name="description" content="Гильдия «Стороны Света» в Батайске. Игровые ПК, PS5 Pro и настольные игры.">
  <meta name="keywords" content="ПК клуб Батайск, компьютерный клуб Батайск, настольные игры Батайск, день рождения Батайск">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:site_name" content="Гильдия «Стороны Света»">
  <meta property="og:title" content="Гильдия «Стороны Света» — игровой клуб в Батайске">
  <meta property="og:description" content="Игровые ПК, PS5 Pro и настольные игры в Батайске.">
  <meta property="og:image" content="https://guild-world-sides-bataysk.gigglygeranium4.chatgpt.site/assets/img/gathering-960.jpg">
  <meta property="og:url" content="https://guild-world-sides-bataysk.gigglygeranium4.chatgpt.site/">
  <link rel="icon" type="image/x-icon" href="favicon.ico" sizes="16x16 32x32 48x48">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Golos+Text:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script defer src="script.js"></script>
</head>
<body>
  <a class="skip" href="#main">К содержанию</a>
  <header class="header">
    <div class="shell header-row">
      <a class="brand" href="#top" aria-label="Гильдия «Стороны Света», на главную"><img data-logo src="assets/img/logo.png" width="46" height="46" alt=""><span><strong>ГИЛЬДИЯ</strong><small>СТОРОНЫ СВЕТА</small></span></a>
      <button class="burger" type="button" aria-controls="navigation" aria-expanded="false" aria-label="Меню"><span></span><span></span><span></span></button>
      <nav id="navigation" aria-label="Главное меню">
        <a href="#about">О клубе</a><a href="#spaces">Что у нас</a><a href="#offers">Акции</a><a href="#prices">Цены</a><a href="#schedule">Расписание</a><a href="#gallery">Галерея</a><a href="#contacts">Контакты</a>
        <a class="nav-contact" data-phone></a>
        <div class="nav-mobile-actions"><a data-vk>ВКонтакте</a><a data-telegram hidden>Telegram</a></div>
      </nav>
      <div class="header-actions">
        <a class="header-phone" data-phone></a>
        <a class="social-icon vk-icon" data-vk aria-label="ВКонтакте">
          <svg width="26" height="26" viewBox="86 157 346 208" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M430 350c-3-18-36-54-56-74-7-7-7-11-2-18 17-24 47-66 50-85 2-8-3-13-13-13h-35c-12 0-15 6-19 14-17 42-49 85-61 85-6 0-7-7-7-17v-70c0-9-3-12-10-12h-58c-9 0-12 6-8 12 5 7 11 13 13 31v55c0 12-1 16-7 16-13 0-43-42-63-101-4-10-8-13-18-13h-36c-12 0-14 6-12 15 9 44 61 187 170 187 24 0 29-5 29-14v-33c0-10 3-13 10-13 7 0 20 4 43 26 24 22 26 34 41 34h35c9 0 15-3 14-12Z"/>
          </svg>
        </a>
        <a class="social-icon" data-telegram aria-label="Telegram" hidden>TG</a>
      </div>
    </div>
  </header>
  <main id="main">
    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="hero-art" id="hero-media" aria-hidden="true"></div>
      <div class="shell hero-body">
        <div class="hero-copy">
          <p class="label">Компьютерный клуб и антикафе · Батайск</p>
          <h1 id="hero-title">Здесь начинается<br><em>твоя игра</em></h1>
          <p class="hero-deck">Собирай друзей на катку, занимай диван у PS5 Pro или выбирай настолку на весь вечер.</p>
          <div class="actions">
            <a class="button gold" href="#offers">Узнать об акциях</a>
            <a class="button outline" data-vk>Мы ВКонтакте</a>
          </div>
        </div>
      </div>
      <dl class="shell stats" id="stats" aria-label="Гильдия в цифрах"></dl>
    </section>

    <a class="morning-strip" href="#offers">
      <span class="shell morning-strip-inner"><strong data-morning-title></strong><span>Каждый день <span data-morning-time></span></span><strong data-morning-percent></strong></span>
    </a>

    <section id="about" class="section shell about">
      <div class="about-media" id="about-media"><span>Фото клуба готовится к публикации</span></div>
      <div>
        <p class="label">О клубе</p>
        <h2>Встретимся<br>в Гильдии</h2>
        <p>«Стороны Света» — компьютерный клуб и антикафе в Батайске. Здесь можно сыграть с друзьями на ПК, занять отдельную комнату с PS5 Pro или выбрать игру из коллекции настолок.</p>
        <p>Для спокойного вечера есть домашний кинотеатр, библиотека манги и ранобэ. За партией можно встретиться и у стола для настольного тенниса.</p>
        <p class="motto">«У каждого свой способ играть»</p>
      </div>
    </section>

    <section id="spaces" class="section section-edge">
      <div class="shell">
        <p class="label">Что у нас</p><h2>Выбери свою игру</h2>
        <div class="card-grid spaces" id="spaces-grid"></div>
      </div>
    </section>

    <section id="offers" class="section shell">
      <p class="label">Спецпредложения</p><h2>Акции клуба</h2>
      <article class="card morning-offer">
        <p class="morning-percent" data-morning-percent></p>
        <div>
          <h3 data-morning-title></h3>
          <p class="morning-time">Каждый день <span data-morning-time></span></p>
          <p>Скидка на компьютеры, настольные игры и PlayStation.</p>
        </div>
      </article>
    </section>

    <section id="prices" class="section section-edge">
      <div class="shell">
        <p class="label">Цены</p><h2>Тарифы клуба</h2>
        <p class="section-note">Утренние цены отмечены золотым. Они действуют ежедневно с <span data-morning-time></span> на игровое время в рамках акции.</p>
        <div class="card-grid prices" id="prices-grid"></div>
        <p class="night-note" id="night-note"></p>
      </div>
    </section>

    <section id="schedule" class="section shell">
      <p class="label">Расписание</p><h2>Когда приходить</h2>
      <div class="tab-list" role="tablist" aria-label="Виды расписания">
        <button type="button" id="tab-hours" role="tab" aria-selected="true" aria-controls="panel-hours">Часы работы</button>
        <button type="button" id="tab-events" role="tab" aria-selected="false" aria-controls="panel-events" tabindex="-1">Мероприятия</button>
      </div>
      <div class="table-wrap" id="panel-hours" role="tabpanel" aria-labelledby="tab-hours" tabindex="0">
        <table><caption class="sr-only">Режим работы</caption><thead><tr><th scope="col">День</th><th scope="col">Время</th></tr></thead><tbody id="hours-rows"></tbody></table>
      </div>
      <div id="panel-events" role="tabpanel" aria-labelledby="tab-events" tabindex="0" hidden>
        <div class="table-wrap">
          <table><caption class="sr-only">Афиша клуба</caption><thead><tr><th scope="col">Событие</th><th scope="col">Дни</th><th scope="col">Время</th></tr></thead><tbody id="events-rows"><!-- ЗАМЕНИТЬ --></tbody></table>
        </div>
        <p class="events-announcement">Новые мероприятия анонсируем <a data-vk>во ВКонтакте</a>.</p>
      </div>
    </section>

    <section id="games" class="section section-edge" aria-labelledby="games-title">
      <div class="shell">
        <p class="label">Каталог игр</p><h2 id="games-title">Настольные игры</h2>
        <p class="section-note">Выбирайте игру по составу компании или ищите по названию. В каталоге указаны игры и дополнения, которые есть в Гильдии.</p>
        <div class="game-search">
          <label for="game-search">Поиск по названию или дополнению</label>
          <input type="search" id="game-search" placeholder="Например, «Бункер»">
          <p id="game-search-status" class="sr-only" role="status"></p>
        </div>
        <div class="game-catalog" id="game-catalog"></div>
        <p id="games-empty" class="section-note" hidden>Ничего не найдено. Попробуйте другое название.</p>
      </div>
    </section>

    <section id="gallery" class="section shell">
      <p class="label">Галерея</p><h2>Атмосфера Гильдии</h2>
      <div class="gallery-grid" id="gallery-grid"></div>
    </section>

    <section id="contacts" class="section section-edge">
      <div class="shell contact-layout">
        <div class="contact-copy">
          <p class="label">Контакты</p><h2 class="contact-title">Как нас<br>найти</h2>
          <address><span data-address></span><a data-phone></a><a data-email hidden></a></address>
          <p class="visit-hours" id="visit-hours"></p>
          <div class="actions"><a class="button gold" id="route-link" target="_blank" rel="noopener noreferrer">Построить маршрут</a><a class="button outline" data-call>Позвонить</a></div>
        </div>
        <div class="map" id="map">
          <div class="map-placeholder">
            <span class="map-marker" aria-hidden="true">⌖</span>
            <p data-address></p>
            <button class="button outline" id="load-map" type="button">Загрузить Яндекс Карту</button>
          </div>
          <a class="map-external" id="map-link" target="_blank" rel="noopener noreferrer">Открыть в Яндекс Картах</a>
        </div>
      </div>
    </section>

    <section id="club-guidelines" class="section section-edge" aria-labelledby="guidelines-title">
      <div class="shell">
        <details class="guidelines-box">
          <summary><h2 id="guidelines-title">Правила клуба</h2></summary>
          <ol id="guidelines-list"></ol>
          <p>В Гильдии действует принцип «Всё, что не запрещено, разрешено».</p>
        </details>
      </div>
    </section>
  </main>

  <footer>
    <div class="shell">
      <div class="footer-top">
        <a class="brand" href="#top" aria-label="Гильдия «Стороны Света», на главную"><img data-logo src="assets/img/logo.png" width="46" height="46" alt=""><span><strong>ГИЛЬДИЯ</strong><small>СТОРОНЫ СВЕТА</small></span></a>
        <nav class="footer-nav" aria-label="Ссылки в подвале"><a href="#prices">Цены</a><a href="#schedule">Расписание</a><a href="#games">Каталог игр</a><a href="#gallery">Галерея</a><a href="#contacts">Контакты</a><a href="#club-guidelines">Правила</a></nav>
        <div class="footer-contacts"><a data-phone></a><span data-address></span></div>
        <div class="footer-socials"><a data-vk>ВКонтакте</a><a data-telegram hidden>Telegram</a></div>
      </div>
      <div class="footer-bottom"><span>© 2026 Гильдия «Стороны Света»</span><a href="privacy.html">Политика конфиденциальности</a><button type="button" class="text-button" id="cookie-settings">Настройки cookie</button></div>
      <p class="footer-legal">Цены и условия акций, указанные на сайте, носят информационный характер и не являются публичной офертой, определяемой положениями Статьи 437 (2) ГК РФ. Сроки проведения акций уточняйте у администратора</p>
    </div>
  </footer>

  <dialog id="lightbox" class="lightbox" aria-labelledby="photo-caption">
    <div class="dialog-top"><p id="photo-caption"></p><button class="close" type="button" data-close aria-label="Закрыть фото">×</button></div>
    <div class="lightbox-figure"><img id="photo-full" alt=""><button class="previous" type="button" data-step="-1" aria-label="Предыдущее фото">‹</button><button class="next" type="button" data-step="1" aria-label="Следующее фото">›</button></div>
  </dialog>

  <aside class="cookie" id="cookie-banner" aria-labelledby="cookie-title" hidden>
    <div><strong id="cookie-title">Настройки cookie</strong><p>Запомним выбор в браузере. Внешняя карта загружается с вашего разрешения.</p><a href="privacy.html#cookies">Подробнее</a></div>
    <div class="actions"><button type="button" class="button outline" data-cookie="essential">Только необходимые</button><button type="button" class="button gold" data-cookie="all">Разрешить карту</button></div>
  </aside>

  <noscript><p class="shell">Для интерактивных разделов включите JavaScript. Адрес клуба и телефон указаны в <a href="https://moy-bataisk.ru/?action=view&amp;id=21258&amp;module=articles">анонсе открытия</a>.</p></noscript>
</body>
</html>
```

## dist/style.css

```css
:root {
  color-scheme: dark;
  --background: #0e1016;
  --panel: #151923;
  --edge: #191e29;
  --line: #303543;
  --text: #f7f5ed;
  --muted: #b7bdc9;
  --gold: #f6cf54;
  --ink: #17130b;
  --header-row-height: 70px;
  --body: "Golos Text", Arial, sans-serif;
  --display: "Oswald", "Arial Narrow", Arial, sans-serif;
  font: 1rem/1.6 var(--body);
  color: var(--text);
  background: var(--background);
}
*, *::before, *::after { box-sizing: border-box; }
[hidden] { display: none !important; }
html { scroll-behavior: smooth; scroll-padding-top: calc(var(--header-row-height) + 15px); }
body { margin: 0; overflow-wrap: anywhere; }
body:has(dialog[open]) { overflow: hidden; }
button, input { font: inherit; max-width: 100%; }
button { cursor: pointer; }
a { color: inherit; text-underline-offset: .23em; }
img, iframe { display: block; max-width: 100%; }
h1, h2, h3, p, dl, dd { margin: 0; }
h1, h2, h3 { font-family: var(--display); line-height: 1.04; font-weight: 700; }
h1, h2 { text-transform: uppercase; }
h2 { font-size: clamp(2rem, 10vw, 2.5rem); margin-bottom: .4em; }
h3 { font-size: clamp(1.47rem, 2.5vw, 1.85rem); }
:focus-visible { outline: 2px solid #fff4ad; outline-offset: 4px; }
.shell { width: min(100% - 32px, 1360px); margin-inline: auto; }
.sr-only, .skip:not(:focus) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.skip:focus { position: fixed; top: 10px; left: 10px; z-index: 20; padding: 8px 16px; background: var(--gold); color: var(--ink); }
.header { position: sticky; z-index: 6; top: 0; border-bottom: 1px solid #ffffff20; background: #101218f5; }
.header-row { min-height: var(--header-row-height); display: flex; align-items: center; justify-content: space-between; gap: 14px; }
.brand { display: inline-flex; gap: 9px; align-items: center; flex: none; line-height: 1.06; text-decoration: none; }
.brand img { flex: none; border-radius: 50%; }
.brand strong, .brand small { display: block; }
.brand strong { font: 700 1.25rem/1 var(--display); letter-spacing: .045em; }
.brand small { color: var(--gold); font-size: .75rem; letter-spacing: .06em; margin-top: 6px; font-weight: 700; }
.header-actions { display: flex; align-items: center; gap: 11px; margin-left: auto; }
.header-phone { display: inline-flex; align-items: center; min-height: 44px; font-size: .86rem; white-space: nowrap; text-decoration: none; }
.social-icon { display: inline-grid; flex: none; width: 44px; height: 44px; place-content: center; border: 1px solid #646677; border-radius: 8px; text-decoration: none; font-weight: 700; }
.vk-icon { color: #fff; background: var(--panel); transition: background-color .18s, border-color .18s; }
.vk-icon:hover { background: var(--edge); border-color: var(--gold); }
.burger { display: grid; flex: none; order: 2; width: 44px; height: 44px; align-content: center; justify-content: center; gap: 5px; background: transparent; border: 1px solid var(--line); border-radius: 7px; color: var(--text); }
.burger span { width: 19px; height: 2px; background: currentColor; }
#navigation { display: none; position: absolute; top: 100%; inset-inline: 0; align-items: stretch; background: #101218; max-height: calc(100dvh - var(--header-row-height) - 1px); overflow-y: auto; border-bottom: 1px solid var(--line); padding: 10px 16px; }
@media (width < 1280px) {
  .burger[aria-expanded="true"] + #navigation { display: grid; }
  body:has(.burger[aria-expanded="true"]) .cookie { visibility: hidden; }
}
#navigation a { display: inline-flex; align-items: center; min-width: 44px; min-height: 44px; padding: 6px 12px; text-decoration: none; font-weight: 600; }
#navigation a:hover, .footer-nav a:hover, .header-phone:hover { color: var(--gold); }
.nav-mobile-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 8px 0; }
.button { display: inline-flex; align-items: center; justify-content: center; min-height: 46px; padding: 10px 20px; font-size: .9rem; font-weight: 700; line-height: 1.23; text-decoration: none; border: 1px solid transparent; border-radius: 7px; text-align: center; transition: background-color .18s, border-color .18s; }
.button.gold { background: var(--gold); color: var(--ink); }
.button.gold:hover { background: #ffe28a; }
.button.outline { color: var(--text); border-color: #b3b8c17a; background: #15192388; }
.button.outline:hover { border-color: var(--gold); }
.actions { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; }
.hero { position: relative; isolation: isolate; display: flex; flex-direction: column; min-height: 670px; border-bottom: 1px solid var(--line); background: #191e2a; }
.hero-art, .hero-art::after, .hero-art img { position: absolute; inset: 0; width: 100%; height: 100%; }
.hero-art { z-index: -1; overflow: hidden; }
.hero-art img { object-fit: cover; object-position: 64% 57%; }
.hero-art::after { content: ""; background: linear-gradient(90deg, #0b0d13ed 0%, #0b0d13c9 33%, #10152141 74%), linear-gradient(0deg,#0e1016 1%,#0e101668 24%,transparent 55%); }
.hero-body { display: flex; flex: 1; align-items: center; padding-block: 72px 48px; }
.hero-copy { min-width: 0; max-width: min(100%, 1020px); }
.label { display: flex; align-items: center; gap: .55rem; margin-bottom: 15px; color: var(--gold); font-size: .83rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.label::before { content: "✦"; flex: none; }
h1 { font-size: clamp(2.25rem, 11vw, 3.1rem); letter-spacing: -.025em; }
h1 em { font-style: normal; color: var(--gold); }
.hero-deck { max-width: 490px; margin-block: 23px 26px; font-size: clamp(1.05rem, 1.6vw, 1.25rem); color: #efeff4; }
.hero .button { min-height: 50px; }
.stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0; border-top: 1px solid #ffffff3a; padding-block: 8px 15px; }
.stat { min-width: 0; display: flex; flex-direction: column-reverse; justify-content: flex-end; gap: 4px; padding: 10px 8px 10px 0; align-items: flex-start; }
.stat dd { font: 700 clamp(2.2rem, 4vw, 3.8rem)/1.07 var(--display); color: var(--gold); }
.stat dt { color: #e4e6ed; font-size: .9rem; }
.section { padding-block: clamp(52px, 8vw, 107px); }
.section-edge { background: #12151d; border-block: 1px solid #ffffff0f; }
.section-note { margin: 0 0 20px; color: var(--muted); }
.about { display: grid; gap: 26px; align-items: center; }
.about-media { min-height: 240px; border-radius: 12px; overflow: hidden; display: grid; place-items: center; background: var(--edge); color: var(--muted); }
.about-media img { width: 100%; height: clamp(240px, 34vw, 460px); object-fit: cover; object-position: center; }
.about p:not(.label) { max-width: 62ch; }
.about p + p { margin-top: 14px; }
.motto { padding-left: 16px; border-left: 2px solid var(--gold); color: var(--gold); font-weight: 600; }
.card-grid { display: grid; gap: 12px; margin-top: 24px; }
.card { position: relative; min-width: 0; display: flex; flex-direction: column; align-items: start; gap: 12px; padding: clamp(16px, 3vw, 24px); border: 1px solid var(--line); border-radius: 12px; background: var(--panel); }
.card p { font-size: .98rem; color: var(--muted); }
.card .button { margin-top: auto; max-width: 100%; }
.card:hover { border-color: #a38b4e; }
.card-icon { flex: none; width: 32px; height: 32px; color: var(--gold); }
.card-icon svg { display: block; width: 100%; height: 100%; }
.morning-strip { display: block; color: var(--ink); background: var(--gold); text-decoration: none; }
.morning-strip:hover { background: #ffe28a; }
.morning-strip-inner { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 16px; padding-block: 10px; min-height: 48px; }
.morning-strip-inner strong:last-child { margin-left: auto; font-size: 1.15rem; }
.morning-offer { display: grid; align-items: center; gap: 18px; border-color: #796638; background: linear-gradient(110deg, #30291a, var(--panel) 70%); }
.morning-offer .morning-percent { font: 700 clamp(3rem, 9vw, 6rem)/1 var(--display); color: var(--gold); }
.morning-offer .morning-time { color: var(--gold); font-weight: 700; margin-block: 6px; }
.tariff { container-type: inline-size; padding: clamp(14px, 2.2vw, 26px); gap: 16px; }
.tariff-title { display: flex; align-items: center; gap: 11px; }
.tariff-table { font-variant-numeric: tabular-nums; }
.tariff-table :is(th, td) { padding: 9px 3px; font-size: clamp(.875rem, 1.4vw, 1rem); }
.tariff-table thead { background: transparent; }
.tariff-table :is(th, td):not(:first-child) { text-align: right; }
.tariff-table td { color: var(--text); font-weight: 650; }
.tariff-morning { display: block; color: var(--gold); font-size: max(.8125rem, .875em); }
@container (width < 18rem) {
  .tariff-morning span { display: block; }
  .tariff-table th:first-child { width: 34%; }
}
.tariff .tariff-note { font-size: .9rem; }
.night-note { margin-top: 16px; border-left: 2px solid var(--gold); padding-left: 13px; color: var(--muted); }
.game-search { max-width: 540px; margin-bottom: 16px; }
.game-search label { display: block; font-weight: 600; margin-bottom: 6px; }
.game-search input { display: block; width: 100%; min-height: 46px; padding: 8px 12px; background: var(--panel); border: 1px solid #6b7080; border-radius: 7px; color: var(--text); }
.game-catalog { display: grid; gap: 8px; }
.game-group, .guidelines-box { border: 1px solid var(--line); border-radius: 11px; background: var(--panel); }
.game-group summary, .guidelines-box summary { display: flex; align-items: center; min-height: 56px; padding: 11px 15px; gap: 12px; cursor: pointer; list-style: none; }
.game-group summary::-webkit-details-marker, .guidelines-box summary::-webkit-details-marker { display: none; }
.game-group summary { font-weight: 700; }
.game-count { font-size: .87rem; margin-left: auto; color: var(--gold); }
.disclosure, .guidelines-box summary::after { display: block; flex: 0 0 9px; height: 9px; margin-right: 4px; margin-top: -3px; border-right: 2px solid var(--gold); border-bottom: 2px solid var(--gold); transform: rotate(45deg); }
[open] > summary .disclosure, .guidelines-box[open] summary::after { transform: rotate(225deg); margin-top: 4px; }
.game-list { display: grid; margin: 0; padding: 2px 15px 15px; list-style: none; }
.game-list li { padding: 10px 0; border-top: 1px solid var(--line); }
.game-list strong, .game-list li > span { display: block; }
.game-list li > span, .guidelines-box li, .guidelines-box p { color: var(--muted); }
.guidelines-box summary { justify-content: space-between; }
.guidelines-box summary::after { content: ""; }
.guidelines-box h2 { margin: 0; font-size: clamp(1.7rem, 4vw, 3rem); }
.guidelines-box ol { margin: 0; padding: 0 clamp(20px, 4vw, 40px) 0 clamp(34px, 5vw, 58px); }
.guidelines-box li + li { margin-top: 7px; }
.guidelines-box p { padding: 14px 16px; }
.tab-list { display: flex; flex-wrap: wrap; margin-block: 23px 14px; gap: 8px; }
.tab-list button { min-height: 44px; padding: 7px 17px; color: var(--text); border: 1px solid var(--line); border-radius: 7px; background: var(--panel); font-weight: 650; }
.tab-list button[aria-selected="true"] { border-color: var(--gold); color: var(--ink); background: var(--gold); }
.table-wrap { border: 1px solid var(--line); border-radius: 10px; }
table { border-collapse: collapse; width: 100%; text-align: left; overflow-wrap: break-word; }
.table-wrap thead th:first-child { border-top-left-radius: 9px; }
.table-wrap thead th:last-child { border-top-right-radius: 9px; }
#events-rows td:last-child { white-space: nowrap; }
thead { color: var(--gold); background: var(--edge); }
td, th { padding: 13px 15px; }
tbody td, tbody th { border-top: 1px solid var(--line); font-weight: 400; }
tbody td { color: var(--muted); }
.events-announcement { margin-top: 10px; color: var(--muted); }
.events-announcement a { display: inline-flex; min-height: 44px; align-items: center; color: var(--gold); }
.gallery-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; margin-top: 24px; }
.gallery-tile { position: relative; display: grid; align-items: end; isolation: isolate; min-height: 155px; color: var(--text); padding: 13px; overflow: hidden; background: var(--edge); border: 1px solid var(--line); border-radius: 9px; text-align: left; }
.gallery-tile:first-child { grid-column: span 2; min-height: 230px; }
.gallery-tile img { position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .24s; }
.gallery-tile::after { content: ""; position: absolute; z-index: -1; inset: 0; background: linear-gradient(0deg,#0b0d13f2,transparent 58%); }
@media (hover: hover) {
  .gallery-tile:hover img { transform: scale(1.04); }
}
.gallery-tile span { min-width: 0; font-size: .9rem; font-weight: 700; }
.contact-layout { display: grid; align-items: center; gap: 23px; }
.contact-title { line-height: 1.2; }
address { display: grid; justify-items: start; font-style: normal; gap: 5px; font-size: 1.12rem; }
.visit-hours { margin-block: 14px 20px; color: var(--muted); }
.map { position: relative; height: 350px; overflow: hidden; border: 1px solid #484940; border-radius: 12px; background: radial-gradient(ellipse at 50% 50%, #303b50, #1d2434); }
.map iframe { position: absolute; inset: 0; border: 0; height: 100%; width: 100%; }
.map-placeholder { display: grid; height: 100%; place-content: center; justify-items: center; gap: 10px; text-align: center; padding: 12px 12px 49px; background: repeating-linear-gradient(45deg, transparent 0 34px, #ffffff0a 34px 35px); }
.map-marker { color: var(--gold); font-size: 2.3rem; line-height: 1; }
.map-external { position: absolute; left: 10px; bottom: 11px; display: flex; align-items: center; min-height: 44px; padding: 6px 11px; border-radius: 6px; color: white; background: #171c27f5; font-size: .88rem; }
footer { background: #090b10; border-top: 1px solid var(--line); }
.footer-top { display: grid; align-items: start; gap: 18px; padding-block: 25px; }
.footer-nav, .footer-contacts, .footer-socials { display: flex; gap: 4px 15px; flex-wrap: wrap; }
.footer-contacts { flex-direction: column; }
.footer-bottom { border-top: 1px solid var(--line); padding-block: 12px; display: flex; align-items: center; gap: 6px 16px; flex-wrap: wrap; color: var(--muted); font-size: .85rem; }
.footer-legal { padding-bottom: 16px; color: var(--muted); font-size: .8125rem; line-height: 1.5; }
.footer-nav a, .footer-contacts a, .footer-socials a, .footer-bottom a, .text-button,
address a, .cookie a, .policy a { display: inline-flex; min-height: 44px; min-width: 44px; align-items: center; }
.text-button { color: inherit; background: none; border: 0; padding: 0; text-decoration: underline; text-underline-offset: .23em; }
dialog { padding: 20px; background: var(--panel); color: var(--text); width: min(100% - 24px, 505px); max-height: calc(100dvh - 24px); border: 1px solid var(--line); border-radius: 12px; overflow: auto; }
dialog::backdrop { background: #05060bdc; }
.dialog-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; }
.close, [data-step] { display: grid; place-items: center; flex: none; background: #161a25ef; color: white; border: 1px solid #8a8fa2; border-radius: 50%; width: 44px; height: 44px; font-size: 1.5rem; line-height: 1; }
.lightbox { width: min(100% - 16px, 1250px); max-width: none; padding: 10px; }
.lightbox[open] { display: flex; flex-direction: column; }
.lightbox-figure { position: relative; min-height: 44px; display: grid; grid-template-rows: minmax(0, 1fr); }
.lightbox img { width: 100%; height: 100%; min-height: 0; object-fit: contain; touch-action: pinch-zoom; }
[data-step] { position: absolute; top: 50%; transform: translateY(-50%); }
.previous { left: 6px; }
.next { right: 6px; }
.cookie {
  position: fixed;
  z-index: 5;
  inset: auto 12px 12px;
  margin-inline: auto;
  width: min(calc(100% - 24px), 810px);
  max-height: calc(100dvh - var(--header-row-height) - 24px);
  overflow-y: auto;
  overscroll-behavior: contain;
  display: grid;
  gap: 12px;
  border: 1px solid #66606a;
  border-radius: 10px;
  background: #191e29;
  padding: 13px 15px;
  box-shadow: 0 8px 32px #000b;
  font-size: .89rem;
}
.cookie p { margin-top: 3px; color: var(--muted); }
.cookie .actions { justify-content: center; }
.policy { max-width: 780px; }
.policy h1 { font-size: clamp(1.5rem, 7.6vw, 4.5rem); hyphens: auto; }
.policy h1, .policy h2 { text-transform: none; line-height: 1.15; }
.header-row:not(:has(.header-actions)) { flex-wrap: wrap; gap: 6px; padding-block: 8px; }
.header-row > .button { padding-inline: 10px; }
.policy h2 { font-size: 1.8rem; margin-block: 25px 10px; }
.policy p { margin-block: 12px; }
.policy p a, .policy li a { display: inline; }
.policy ul { padding-inline-start: 1.4em; }
.policy li + li { margin-top: .4em; }

@media (min-width: 630px) {
  h1 { font-size: clamp(3.1rem, 7.6vw, 7.1rem); }
  h2 { font-size: clamp(2.5rem, 6vw, 5rem); }
  .shell { width: min(100% - 64px, 1360px); }
  .stats { grid-template-columns: repeat(4, 1fr); padding-block: 14px; }
  .stat + .stat { border-left: 1px solid #ffffff29; padding-left: 18px; }
  .spaces, .prices { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .morning-offer { grid-template-columns: auto minmax(0, 1fr); column-gap: clamp(18px, 4vw, 55px); }
  .game-list { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 22px; }
  .gallery-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .gallery-tile { min-height: 175px; }
  .cookie { grid-template-columns: minmax(0, 1fr) minmax(0, 53%); align-items: center; }
  .footer-top { grid-template-columns: auto 1fr; }
}
@media (min-width: 880px) {
  :root { --header-row-height: 76px; }
  .hero { min-height: min(730px, max(640px, 83svh)); }
  .hero-art img { object-position: center 61%; }
  .about { grid-template-columns: 1.1fr 1fr; gap: clamp(28px, 5vw, 80px); }
  .spaces { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .contact-layout { grid-template-columns: .85fr 1.15fr; gap: 44px; }
  .footer-top { grid-template-columns: auto 1fr auto auto; align-items: center; }
}
@media (min-width: 1180px) {
  .shell { width: min(100% - 84px, 1360px); }
}
@media (min-width: 1280px) {
  .burger { display: none; }
  #navigation { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 12px; position: static; background: none; padding: 0; border: 0; overflow: visible; max-height: none; }
  #navigation a { padding-inline: 0; font-size: .875rem; justify-content: center; }
  #navigation .nav-contact, #navigation .nav-mobile-actions { display: none; }
  .header-actions { margin: 0; }
}
@media (min-width: 1920px) {
  .hero { min-height: clamp(730px, 38vw, 1150px); }
  .hero-art img { object-position: center 54%; }
}
@media (width < 630px) {
  .hero { min-height: 665px; }
  .hero-body { align-items: end; padding-block: 84px 27px; }
  .hero-art img { object-position: 60% 45%; }
  .hero-art::after { background: linear-gradient(0deg,#0e1016 1%,#0e1016df 30%,#0e10169e 59%,#0e101631 100%); }
}
@media (width < 480px) {
  :root:has(.header-actions) { --header-row-height: 106px; }
  :root:has(main.policy) { --header-row-height: 114px; }
  .header-row:has(.header-actions) { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 12px; padding-block: 6px; }
  .header-row > .brand { grid-area: 1 / 1; justify-self: start; }
  .burger { grid-area: 1 / 2; }
  .header-actions { grid-area: 2 / 1 / 3 / -1; margin-left: 0; }
  .header-phone { margin-right: auto; }
  .hero .actions, .tab-list { display: grid; grid-template-columns: minmax(0, 1fr); }
  .table-wrap :is(td, th) { padding: 10px clamp(4px, 2vw - 2px, 8px); font-size: .875rem; }
  .gallery-tile { padding: 9px; }
  .cookie { gap: 6px; padding: 10px 12px; }
  .cookie .button { width: 100%; }
}
@media (prefers-reduced-motion: no-preference) {
  .reveal { animation: rise .55s ease-out both; }
  @keyframes rise { from { opacity: .67; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

## dist/script.js

```js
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
```

## dist/privacy.html

```html
<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Политика конфиденциальности — Гильдия «Стороны Света»</title>
  <link rel="icon" type="image/x-icon" href="favicon.ico" sizes="16x16 32x32 48x48">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="header"><div class="shell header-row"><a class="brand" href="./"><img src="assets/img/logo.png" width="46" height="46" alt=""><span><strong>ГИЛЬДИЯ</strong><small>СТОРОНЫ СВЕТА</small></span></a><a href="./" class="button outline">На главную</a></div></header>
  <main class="policy shell section">
    <h1>Политика конфиденциальности</h1>
    <p>Политика описывает обработку данных посетителей сайта игрового клуба «Гильдия „Стороны Света“» и порядок обращений по вопросам персональных данных. К такой обработке применяются требования <a href="https://www.consultant.ru/document/cons_doc_LAW_61801/">Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных»</a>.</p>

    <h2>1. Контакты по вопросам данных</h2>
    <p>Обращения по вопросам работы сайта и обработки персональных данных принимает администрация клуба. Адрес клуба — г. Батайск, ул. Ленина, 170А. Телефон <a href="tel:+79515303555">+7 (951) 530-35-55</a>. Письменное обращение можно передать администратору по адресу клуба.</p>

    <h2>2. Какие данные обрабатываются и зачем</h2>
    <ul>
      <li><strong>Посещение сайта.</strong> Платформа хостинга может обрабатывать IP-адрес, сведения о браузере, время обращения и запрошенный адрес страницы для доставки страниц, обеспечения безопасности и диагностики сбоев.</li>
      <li><strong>Поиск по каталогу.</strong> Запрос обрабатывается в браузере посетителя. Код сайта не передаёт его на сервер.</li>
      <li><strong>Обращения в клуб.</strong> На сайте нет регистрации, форм заявок и онлайн-оплаты. Если посетитель обращается по телефону или через ВКонтакте, клуб может получить номер телефона, имя или идентификатор профиля и содержание обращения в объёме, необходимом для ответа.</li>
    </ul>
    <p>Правовое основание зависит от цели обработки. Клуб учитывает согласие посетителя, когда оно требуется законом, его запрос на заключение или исполнение договора в применимых случаях, а также обязанности, установленные законом. Техническая обработка для работы и защиты сайта может осуществляться в законных интересах при соблюдении прав и свобод посетителя.</p>

    <h2 id="cookies">3. Локальное хранилище и настройки cookie</h2>
    <p>Сайт сохраняет выбор «Только необходимые» или «Разрешить карту» в локальном хранилище браузера (<code>localStorage</code>). Запись содержит только выбранную настройку и не отправляется кодом сайта на сервер. У неё нет заданного срока истечения. Выбор сохраняется до изменения настройки или удаления данных сайта в браузере.</p>
    <p>Чтобы отменить разрешение на автоматическую загрузку карты, откройте «Настройки cookie» в подвале сайта и выберите «Только необходимые». Сайт уберёт встроенную карту. Если Яндекс уже сохранил свои cookie или данные, их можно удалить в настройках браузера.</p>

    <h2>4. Яндекс Карты, шрифты и внешние ссылки</h2>
    <p>Встроенная карта загружается по кнопке «Загрузить Яндекс Карту» или автоматически после выбора «Разрешить карту». При загрузке браузер обращается к Яндексу, который может получать IP-адрес, сведения о браузере и устройстве и использовать собственные cookie. Клуб передаёт виджету координаты своего адреса. Подробнее об обработке данных сервисом — в <a href="https://yandex.ru/legal/confidential/ru/">политике конфиденциальности Яндекса</a>.</p>
    <p>На главной странице браузер запрашивает шрифты у Google Fonts. Сервис может получать технические данные запроса, включая IP-адрес и сведения о браузере. Обработку этих данных описывает <a href="https://policies.google.com/privacy?hl=ru">политика конфиденциальности Google</a>.</p>
    <p>При переходе по ссылкам на Яндекс Карты, ВКонтакте и другие внешние ресурсы обработка данных на этих ресурсах регулируется их собственными условиями и политиками.</p>

    <h2>5. Счётчики аналитики</h2>
    <p>На сайте не подключены счётчики посещаемости. Если клуб подключит аналитику, он заранее обновит эту политику, указав сервис, цели, состав данных и сроки хранения. Для необязательной аналитики будет предусмотрен отдельный выбор. Разрешение на загрузку карты не считается разрешением на аналитику сайта.</p>

    <h2>6. Хранение и защита данных</h2>
    <p>Выбор по карте хранится в браузере. Технические журналы, если они ведутся, обрабатывает платформа хостинга в рамках своих настроек и условий. Данные обращений используются в течение времени, необходимого для ответа или решения вопроса. По достижении цели или при утрате правового основания данные подлежат удалению или уничтожению, если закон не требует дальнейшего хранения. Передача страниц сайта осуществляется по HTTPS.</p>

    <h2>7. Права посетителя</h2>
    <p>Посетитель вправе запросить сведения об обработке своих персональных данных и потребовать их уточнения, блокирования или уничтожения при наличии оснований. Согласие на обработку можно отозвать. Клуб рассматривает запросы в порядке и сроки, предусмотренные 152-ФЗ. Действия или бездействие по обработке данных можно обжаловать в <a href="https://rkn.gov.ru/">Роскомнадзоре</a> или в суде.</p>

    <h2>8. Изменения политики</h2>
    <p>Актуальная редакция доступна по ссылке «Политика конфиденциальности» в подвале сайта.</p>
  </main>
</body>
</html>
```

## dist/download-html.html

```html
<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Скачать сайт Гильдии</title>
  <link rel="icon" type="image/x-icon" href="favicon.ico" sizes="16x16 32x32 48x48">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <p class="shell"><a class="button gold" id="download" href="Guild-Site.html" download="Guild-Site.html">Скачать Guild-Site.html</a></p>
  <script>document.getElementById('download').click();</script>
</body>
</html>
```

## BRIEF.md

```markdown
# Гильдия «Стороны Света»

Одностраничный сайт на HTML, CSS и JavaScript без сборки. Тёмный графит и синий фон поддерживают цвет игрового зала, золотой акцент отсылает к оригинальной эмблеме. Oswald используется для заголовков, Golos Text — для основного текста.

## Слоган

- **Здесь начинается твоя игра** — выбран для первого экрана. Подходит и для компьютерных игр, и для настолок.
- Собери свою команду.
- Твой вечер. Твоя игра.

## Редактирование

- В начале `dist/script.js` расположен `CONFIG`. Меняй там адрес, телефон, расписание, акции, цены, игры, правила и фото. Каждая строка в `prices` содержит название тарифа и две суммы в рублях в порядке «будни, выходные». Четвёртое поле `true` включает утреннюю цену для строки. Размер скидки и время задаются в `morningOffer`.
- Для Telegram заполни `CONFIG.contact.telegram` ссылкой канала. Кнопки появятся в шапке, мобильном меню и подвале.
- Ссылка на дом в Яндекс Картах хранится в `CONFIG.contact.mapUrl`. Встроенная карта использует её центр, масштаб и метку. Координаты маршрута и карточки клуба заданы в `latitude` и `longitude`.
- Логотип — `dist/assets/img/logo.png`, квадрат 320 × 320. Оригинальный знак кадрирован из присланного файла. Для нового фонового фото подготовь JPEG шириной 640, 960, 1600, 1920 и 2560 пикселей. Для галереи обычно достаточно 640, 960 и 1280 пикселей. Имена имеют вид `gathering-960.jpg`. В `CONFIG.media` укажи имя файла без ширины и расширения, доступные ширины, размеры самого большого варианта и описание для доступности.
- Время вечеров настольных игр уточняется. После подтверждения обнови `CONFIG.events` и убери комментарий `<!-- ЗАМЕНИТЬ -->` у таблицы мероприятий в `dist/index.html`.

## Размещение

Загрузи содержимое `dist/` в корень любого статического хостинга. При смене домена обнови `CONFIG.url` и адреса в метатегах `og:url` и `og:image` в `index.html`. Если поменяешь фото первого экрана, синхронизируй `og:image` и ссылку на изображение в структурированных данных.

Фотографии, логотип, четыре прайса, перечень настолок и правила переданы заказчиком. Телефон, режим работы, утренняя акция и дни вечеров настольных игр уточнены в переписке. Адрес и характеристики клуба найдены в [анонсе «Моего Батайска»](https://moy-bataisk.ru/?action=view&id=21258&module=articles). Перечень игр PS5 и точное время вечеров настольных игр ожидают данных от клуба.
```
