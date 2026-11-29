# Сайт «Сканер товаров»

**Онлайн:** https://mial2013michail-stack.github.io/

Статический лендинг с загрузкой обеих сборок. Никаких зависимостей, сборки и CDN — открывается как файл или раздаётся любым веб-сервером.

## Структура

```
site/
├── index.html                 — вся страница (RU по умолчанию, EN — переключатель в шапке)
├── assets/
│   ├── css/styles.css         — палитра и радиусы из приложения
│   ├── js/main.js             — RU/EN, копирование SHA-256, появление блоков
│   └── img/favicon.svg        — иконка
└── downloads/
    ├── product_scanner-1.0.0-android.apk        79,4 МБ
    └── product_scanner-1.0.0-windows-x64.zip    14,2 МБ
```

## Как открыть

- Двойной клик по `index.html` — работает и с диска (`file://`).
- Локальный сервер (если нужен «как в интернете»):

```cmd
cd /d D:\кастомизация\site
python -m http.server 8080
```

Затем `http://localhost:8080`.

## Как опубликовать

Сейчас сайт опубликован через **GitHub Pages** в двух адресах:
основной — `mial2013michail-stack.github.io` (репозиторий `mial2013michail-stack/mial2013michail-stack.github.io`),
зеркало — `/product-scanner/` (репозиторий `mial2013michail-stack/product-scanner`).
Оба из ветки `main`, источник Pages — `/`. После `git push` страница пересобирается автоматически (~1 минута).

Папка самодостаточна — подойдёт и любой другой хостинг статики:

- **GitHub Pages**: залить содержимое `site/` в репозиторий, включить Pages.
- **Netlify / Cloudflare Pages**: drag & drop папки.
- **Свой сервер**: скопировать `site/` в каталог nginx/IIS.

Ограничение: APK 79 МБ. GitHub Pages отдаёт файлы до 100 МБ — проходит. Netlify — до 100 МБ на файл в бесплатном тарифе.

## Обновление версии

1. Пересобрать приложение (см. `../README.md`).
2. Положить новые файлы в `downloads/` с новым именем (например, `…-1.1.0-android.apk`).
3. В `index.html` обновить ссылки `href`, размеры, версию в шапке/подвале.
4. Пересчитать SHA-256 и заменить значения в атрибутах `data-sha` и в тексте `<code>`:

```powershell
Get-FileHash .\downloads\product_scanner-1.1.0-android.apk -Algorithm SHA256
```

## Текущие контрольные суммы

| Файл | SHA-256 |
|------|---------|
| APK  | `5673CBE0AC4703565BC34F442FBCE11BC1099A01B0468F078BCDDD8D80165D2B` |
| ZIP  | `540F2F1A085B36EFCA2E23CC69A5A8CB39DD2B742D1E04562247B14D2D518F8B` |

## Что менять в дизайне

Все цвета и радиусы — в `:root` файла `assets/css/styles.css`:

```css
--canvas: #f6f8f7;   /* холст */
--ink: #0a0f0c;      /* графит */
--primary: #00e27a;  /* электрический зелёный */
--mint: #00d3f2;     /* бирюза */
--divider: #e2e6e3;  /* линии */
```

Тексты RU/EN — в объекте `dict` файла `assets/js/main.js`; ключи совпадают с атрибутами `data-i18n` в HTML.
