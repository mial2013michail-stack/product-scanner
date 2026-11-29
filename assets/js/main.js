/* Сканер товаров — лендинг: язык, копирование SHA, появление блоков */

(function () {
  'use strict';

  var STORAGE_KEY = 'scanner-lang';
  var DEFAULT_LANG = 'ru';

  var meta = {
    ru: {
      title: 'Сканер товаров — приложение для магазина · Android и Windows',
      desc: 'Нативное приложение для магазина: сканирование QR и штрихкодов, разбор GS1, карточка товара и партии, история, импорт ассортимента. Работает офлайн на Android и Windows.'
    },
    en: {
      title: 'Store Scanner — a store app · Android & Windows',
      desc: 'A native app for stores: QR and barcode scanning, GS1 parsing, product and unit cards, history, catalog import. Runs offline on Android and Windows.'
    }
  };

  var dict = {
    ru: {
      'brand.name': 'Сканер товаров',
      'brand.sub': 'store scanner',

      'nav.features': 'Возможности',
      'nav.screens': 'Экраны',
      'nav.download': 'Скачать',
      'nav.faq': 'Вопросы',
      'nav.cta': 'Скачать',

      'hero.eyebrow': 'Версия 1.0.0 · Android и Windows',
      'hero.title': 'Сканер товаров<br><span class="accent">для магазина</span>',
      'hero.lead': 'Один код — вся информация: наименование, партия, срок годности и история сканирований. Приложение работает локально, без сервера и подписки.',
      'hero.android': 'Android · APK',
      'hero.windows': 'Windows · x64',
      'hero.fact1': 'Работает офлайн',
      'hero.fact2': 'Без регистрации',
      'hero.fact3': 'Данные на устройстве',
      'hero.panelTag': 'GS1 · Digital Link',

      'mock.scanTitle': 'Сканер',
      'mock.scanHint': 'Наведите камеру на код',
      'mock.paste': 'Вставить из буфера',
      'mock.image': 'Загрузить изображение',
      'mock.found': 'GS1 · найдено',
      'mock.resultName': 'Молоко 3,2%',
      'mock.resultBadge': 'годен до 01.12.2026',

      'stats.demo': 'товаров в демо-каталоге',
      'stats.gs1': 'AI GS1: 01 · 10 · 11 · 17 · 21',
      'stats.platforms': 'платформы: Android и Windows',
      'stats.servers': 'серверов и подписок',

      'features.kicker': 'Возможности',
      'features.title': 'Всё для полки, а не для отчёта',
      'features.lead': 'Сканирование, карточка конкретной единицы товара, история и импорт ассортимента — в одном приложении, которое не зависит от интернета.',

      'f1.title': 'GS1 и Digital Link',
      'f1.desc': 'Разбор AI 01, 10, 11, 17, 21 в любом виде: element string, скобочный формат (01)…, ссылки id.gs1.org. Партия и срок подставляются в карточку автоматически.',
      'f2.title': 'Локальная база SQLite',
      'f2.desc': 'Каталог, партии и история лежат на устройстве. Никаких аккаунтов, облаков и задержек: карточка открывается мгновенно даже без сети.',
      'f3.title': 'История сканирований',
      'f3.desc': 'Каждый скан сохраняется: код, товар, партия, время и статус срока. Историю можно листать, искать по названию и коду, очищать по фильтру.',
      'f4.title': 'Импорт Excel и CSV',
      'f4.desc': 'Столбцы сопоставляются автоматически: штрихкод, наименование, бренд, партия, срок годности. Существующие карточки обновляются, а не дублируются.',
      'f5.title': 'Доиск в открытых базах',
      'f5.desc': 'Если товара нет в каталоге, приложение ищет его в Open Food Facts и UPCitemdb: название, бренд, состав, фото и пищевая ценность.',
      'f6.title': 'Русский и английский',
      'f6.desc': 'Интерфейс на русском по умолчанию, английский включается в настройках. Навигация адаптивная: нижняя панель на телефоне, боковой рейл на компьютере.',

      'screens.kicker': 'Экраны',
      'screens.title': 'Три экрана, которые делают работу',
      'screens.lead': 'Карточка товара и карточка единицы — это разные вещи. Приложение показывает и то, и другое: что за товар и какая именно упаковка в руках.',

      'mock.cardTitle': 'Карточка',
      'mock.cardName': 'Молоко 3,2%',
      'mock.cardSub': 'Простоквашино · 930 мл',
      'mock.chipFresh': 'В наличии',
      'mock.rowLot': 'Партия',
      'mock.rowSerial': 'Серийный',
      'mock.rowExp': 'Годен до',
      'mock.rowCountry': 'Страна',
      'mock.rowCountryVal': 'Россия',
      'mock.rowCategory': 'Категория',
      'mock.rowCategoryVal': 'Молочные',
      'mock.rowScanned': 'Сканов',
      'mock.btnAgain': 'Сканировать ещё',
      'mock.btnHistory': 'В историю',
      's1.title': 'Товар и единица',
      's1.desc': 'Срок, партия и серийный номер — из самого кода.',

      'mock.historyTitle': 'История',
      'mock.search': 'Поиск по названию или коду',
      'mock.h1': 'Молоко 3,2%',
      'mock.h2': 'Йогурт Activia',
      'mock.h3': 'Хлеб «Бородинский»',
      'mock.h4': 'Кофе Jardin',
      'mock.h5': 'Шоколад Alpen Gold',
      'mock.h6': 'Сыр «Российский»',
      'mock.h7': 'Вода BonAqua',
      's2.title': 'История под рукой',
      's2.desc': 'Цветная метка сразу показывает срок годности.',

      'mock.importTitle': 'Импорт',
      'mock.fileMeta': '248 строк · 12 столбцов',
      'mock.mapBarcode': 'Штрихкод',
      'mock.mapName': 'Наименование',
      'mock.mapNameVal': 'Товар',
      'mock.mapBrand': 'Бренд',
      'mock.mapBrandVal': 'Бренд',
      'mock.mapLot': 'Партия',
      'mock.mapLotVal': 'Партия',
      'mock.mapExp': 'Срок годности',
      'mock.mapExpVal': 'Дата',
      'mock.stAdd': 'добавлено',
      'mock.stUpd': 'обновлено',
      'mock.stSkip': 'пропущено',
      'mock.btnImport': 'Импортировать',
      's3.title': 'Импорт без ручной работы',
      's3.desc': 'Столбцы подставляются сами, дубликаты обновляются.',

      'dl.kicker': 'Загрузка',
      'dl.title': 'Скачайте под свою платформу',
      'dl.lead': 'Обе версии собраны из одного кода и имеют одинаковый набор функций. База данных создаётся при первом запуске.',
      'dl.android': 'Android',
      'dl.androidReq': 'Android 7.0 и новее · APK · 79,4 МБ',
      'dl.androidBtn': 'Скачать APK',
      'dl.a1': 'Скачайте файл на телефон.',
      'dl.a2': 'Разрешите установку из этого источника.',
      'dl.a3': 'Откройте приложение и отсканируйте код.',
      'dl.windows': 'Windows',
      'dl.windowsReq': 'Windows 10/11 · x64 · ZIP · 14,2 МБ',
      'dl.windowsBtn': 'Скачать ZIP',
      'dl.w1': 'Распакуйте архив в любую папку.',
      'dl.w2': 'Запустите product_scanner.exe.',
      'dl.w3': 'Если появится SmartScreen — «Подробнее» → «Выполнить всё равно».',
      'dl.note': 'Файлы раздаются как есть, без установщика и телеметрии. На Windows камера не используется: код можно вставить из буфера или загрузить изображение.',

      'faq.kicker': 'Вопросы',
      'faq.title': 'Коротко о главном',
      'q1.q': 'Нужен ли интернет?',
      'q1.a': 'Нет. Сканирование, карточки, история и импорт работают полностью офлайн. Сеть нужна только для доиска товара в открытых базах и загрузки фотографий.',
      'q2.q': 'Почему Windows предупреждает о неизвестном издателе?',
      'q2.a': 'Исполняемый файл не подписан платным сертификатом. SmartScreen показывает стандартное предупреждение: «Подробнее» → «Выполнить всё равно». SHA-256 обоих файлов опубликован выше — можно сверить.',
      'q3.q': 'Где хранятся данные?',
      'q3.a': 'В локальной базе SQLite. На Android — в приватной папке приложения, на Windows — в %APPDATA%\\com.store\\product_scanner\\product_scanner.db. Резервная копия — это копия одного файла.',
      'q4.q': 'Как быстро наполнить каталог?',
      'q4.a': 'Два пути: «Настройки → Демо-каталог» загрузит 48 товаров с партиями и сроками, либо импортируйте свой Excel/CSV с колонками «Штрихкод», «Наименование», «Партия», «Срок годности».',
      'q5.q': 'Код не читается камерой — что делать?',
      'q5.a': 'На телефоне: протрите объектив, включите свет, держите камеру в 15–20 см и не наклоняйте. На компьютере камеры нет — используйте «Вставить из буфера» или «Загрузить изображение».',

      'footer.tagline': 'Локальное приложение для магазина. Без серверов, аккаунтов и подписок.',
      'footer.rights': '© 2026 Сканер товаров',
      'footer.version': 'версия 1.0.0'
    },

    en: {
      'brand.name': 'Store Scanner',
      'brand.sub': 'product scanner',

      'nav.features': 'Features',
      'nav.screens': 'Screens',
      'nav.download': 'Download',
      'nav.faq': 'FAQ',
      'nav.cta': 'Download',

      'hero.eyebrow': 'Version 1.0.0 · Android & Windows',
      'hero.title': 'A product scanner<br><span class="accent">for your store</span>',
      'hero.lead': 'One code — everything you need: name, batch, expiry date and scan history. The app runs locally, with no server and no subscription.',
      'hero.android': 'Android · APK',
      'hero.windows': 'Windows · x64',
      'hero.fact1': 'Works offline',
      'hero.fact2': 'No sign-up',
      'hero.fact3': 'Data stays on device',
      'hero.panelTag': 'GS1 · Digital Link',

      'mock.scanTitle': 'Scanner',
      'mock.scanHint': 'Point the camera at a code',
      'mock.paste': 'Paste from clipboard',
      'mock.image': 'Load an image',
      'mock.found': 'GS1 · matched',
      'mock.resultName': 'Milk 3.2%',
      'mock.resultBadge': 'best before 01.12.2026',

      'stats.demo': 'products in the demo catalog',
      'stats.gs1': 'GS1 AIs: 01 · 10 · 11 · 17 · 21',
      'stats.platforms': 'platforms: Android & Windows',
      'stats.servers': 'servers or subscriptions',

      'features.kicker': 'Features',
      'features.title': 'Built for the shelf, not for reports',
      'features.lead': 'Scanning, a card for the exact unit, history and catalog import — in one app that does not depend on the internet.',

      'f1.title': 'GS1 and Digital Link',
      'f1.desc': 'AIs 01, 10, 11, 17 and 21 in any form: element strings, the bracketed (01)… format and id.gs1.org links. Batch and expiry land in the card automatically.',
      'f2.title': 'Local SQLite database',
      'f2.desc': 'Catalog, batches and history live on the device. No accounts, no cloud, no delays: a card opens instantly, even offline.',
      'f3.title': 'Scan history',
      'f3.desc': 'Every scan is saved: code, product, batch, time and expiry status. Browse it, search by name or code, clear it by filter.',
      'f4.title': 'Excel and CSV import',
      'f4.desc': 'Columns are matched automatically: barcode, name, brand, batch, expiry date. Existing cards are updated instead of duplicated.',
      'f5.title': 'Lookup in open databases',
      'f5.desc': 'If a product is not in the catalog, the app checks Open Food Facts and UPCitemdb for name, brand, ingredients, photo and nutrition.',
      'f6.title': 'Russian and English',
      'f6.desc': 'The interface is Russian by default; English is enabled in settings. Navigation adapts: a bottom bar on phones, a side rail on desktop.',

      'screens.kicker': 'Screens',
      'screens.title': 'Three screens that do the work',
      'screens.lead': 'A product card and a unit card are different things. The app shows both: what the product is and which exact package is in your hand.',

      'mock.cardTitle': 'Product',
      'mock.cardName': 'Milk 3.2%',
      'mock.cardSub': 'Prostokvashino · 930 ml',
      'mock.chipFresh': 'In stock',
      'mock.rowLot': 'Batch',
      'mock.rowSerial': 'Serial',
      'mock.rowExp': 'Best before',
      'mock.rowCountry': 'Country',
      'mock.rowCountryVal': 'Russia',
      'mock.rowCategory': 'Category',
      'mock.rowCategoryVal': 'Dairy',
      'mock.rowScanned': 'Scans',
      'mock.btnAgain': 'Scan another',
      'mock.btnHistory': 'History',
      's1.title': 'Product and unit',
      's1.desc': 'Expiry, batch and serial come from the code itself.',

      'mock.historyTitle': 'History',
      'mock.search': 'Search by name or code',
      'mock.h1': 'Milk 3.2%',
      'mock.h2': 'Activia yogurt',
      'mock.h3': 'Borodinsky bread',
      'mock.h4': 'Jardin coffee',
      'mock.h5': 'Alpen Gold chocolate',
      'mock.h6': 'Russian cheese',
      'mock.h7': 'BonAqua water',
      's2.title': 'History at hand',
      's2.desc': 'A colour dot shows expiry status at a glance.',

      'mock.importTitle': 'Import',
      'mock.fileMeta': '248 rows · 12 columns',
      'mock.mapBarcode': 'Barcode',
      'mock.mapName': 'Name',
      'mock.mapNameVal': 'Product',
      'mock.mapBrand': 'Brand',
      'mock.mapBrandVal': 'Brand',
      'mock.mapLot': 'Batch',
      'mock.mapLotVal': 'Batch',
      'mock.mapExp': 'Expiry date',
      'mock.mapExpVal': 'Date',
      'mock.stAdd': 'added',
      'mock.stUpd': 'updated',
      'mock.stSkip': 'skipped',
      'mock.btnImport': 'Import',
      's3.title': 'Import without busywork',
      's3.desc': 'Columns map themselves, duplicates get updated.',

      'dl.kicker': 'Download',
      'dl.title': 'Get the build for your platform',
      'dl.lead': 'Both builds come from the same code and have the same feature set. The database is created on first launch.',
      'dl.android': 'Android',
      'dl.androidReq': 'Android 7.0 or newer · APK · 79.4 MB',
      'dl.androidBtn': 'Download APK',
      'dl.a1': 'Download the file to your phone.',
      'dl.a2': 'Allow installs from this source.',
      'dl.a3': 'Open the app and scan a code.',
      'dl.windows': 'Windows',
      'dl.windowsReq': 'Windows 10/11 · x64 · ZIP · 14.2 MB',
      'dl.windowsBtn': 'Download ZIP',
      'dl.w1': 'Unpack the archive into any folder.',
      'dl.w2': 'Run product_scanner.exe.',
      'dl.w3': 'If SmartScreen appears — “More info” → “Run anyway”.',
      'dl.note': 'Files are shipped as is, without an installer or telemetry. Windows has no camera: paste a code from the clipboard or load an image.',

      'faq.kicker': 'FAQ',
      'faq.title': 'The short version',
      'q1.q': 'Do I need internet?',
      'q1.a': 'No. Scanning, cards, history and import work fully offline. Network is only needed to look a product up in open databases and to load photos.',
      'q2.q': 'Why does Windows warn about an unknown publisher?',
      'q2.a': 'The executable is not signed with a paid certificate, so SmartScreen shows a standard warning: “More info” → “Run anyway”. The SHA-256 of both files is published above for verification.',
      'q3.q': 'Where is the data stored?',
      'q3.a': 'In a local SQLite database. On Android — in the app’s private folder; on Windows — in %APPDATA%\\com.store\\product_scanner\\product_scanner.db. A backup is a copy of that single file.',
      'q4.q': 'How do I fill the catalog quickly?',
      'q4.a': 'Two ways: “Settings → Demo catalog” loads 48 products with batches and expiry dates, or import your own Excel/CSV with Barcode, Name, Batch and Expiry date columns.',
      'q5.q': 'The camera won’t read a code — what now?',
      'q5.a': 'On a phone: clean the lens, add light, hold the camera 15–20 cm away and keep it level. On a desktop there is no camera — use “Paste from clipboard” or “Load an image”.',

      'footer.tagline': 'A local app for stores. No servers, accounts or subscriptions.',
      'footer.rights': '© 2026 Store Scanner',
      'footer.version': 'version 1.0.0'
    }
  };

  function readLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ru' || saved === 'en') return saved;
    } catch (e) { /* file:// или приватный режим */ }
    return DEFAULT_LANG;
  }

  function applyLang(lang) {
    var d = dict[lang] || dict[DEFAULT_LANG];
    document.documentElement.lang = lang;
    document.title = meta[lang].title;

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta[lang].desc);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = d[el.getAttribute('data-i18n')];
      if (value != null) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var value = d[el.getAttribute('data-i18n-html')];
      if (value != null) el.innerHTML = value;
    });

    document.querySelectorAll('.lang button').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  document.querySelectorAll('.lang button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  applyLang(readLang());

  /* копирование SHA-256 */
  function copyFallback(text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return copyFallback(text);
      });
    }
    return copyFallback(text);
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var code = btn.parentElement.querySelector('code[data-sha]');
      if (!code) return;
      copyText(code.getAttribute('data-sha')).then(function () {
        btn.classList.add('is-copied');
        btn.textContent = '✓';
        setTimeout(function () {
          btn.classList.remove('is-copied');
          btn.textContent = '⧉';
        }, 1600);
      }).catch(function () {
        btn.textContent = '!';
        setTimeout(function () { btn.textContent = '⧉'; }, 1600);
      });
    });
  });

  /* появление блоков при скролле */
  var revealItems = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (el) { observer.observe(el); });
  }

  /* тень навигации при скролле */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
