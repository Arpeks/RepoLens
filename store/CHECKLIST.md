# Публикация RepoLens в Chrome Web Store

## Что уже готово в репозитории

| Что | Где |
| --- | --- |
| Пакет для загрузки | `.output/repolens-1.0.0-chrome.zip` (собрать заново: `npm run zip`) |
| Иконка 128×128 | `store/assets/icon-128.png` |
| Скриншоты 1280×800 | `store/assets/screenshot-1-github-header.png`, `store/assets/screenshot-2-popup.png` |
| Промо-плитки | `store/assets/promo-small-440x280.png`, `store/assets/promo-large-920x680.png` |
| Тексты листинга (en + ru) | `store/LISTING.md` |
| Privacy policy (текст) | `store/PRIVACY.md` |
| Privacy policy (страница) | `docs/privacy.html` — хостить через GitHub Pages |

Исходники графики — SVG в `store/assets/src/`, пересборка: `rsvg-convert -w W -h H src/x.svg -o x.png`.

## Шаги публикации

1. **Аккаунт разработчика.** https://chrome.google.com/webstore/devconsole — регистрация, разовый платёж $5.
2. **Add new item** → загрузить `.output/repolens-1.0.0-chrome.zip`.
3. **Store listing.** Добавить два языка: English (US) и Русский; поля копировать из `store/LISTING.md` (summary ≤ 132 символов, категория Tools).
4. **Graphics.** Загрузить иконку 128×128, два скриншота, промо-плитки (small/large).
5. **Privacy practices.**
   - Данные не собираются → отметить «does not collect or use user data» (настройки лежат локально в `chrome.storage.sync`).
   - Single purpose и обоснования разрешений (storage, хост github.com) — готовые тексты в `store/PERMISSIONS.md`.
   - Affiliate/remote code: нет (весь код в пакете).
   - Privacy policy URL: страница `docs/privacy.html` после включения GitHub Pages (см. ниже) либо любой свой хост.
6. **Submit for review.** Проверка обычно от нескольких часов до пары дней; статус видно в dashboard.

## GitHub Pages для privacy policy

Settings репозитория `Arpeks/RepoLens` → Pages → Source: `main`, folder: `/docs` → Save.
URL политики: `https://arpeks.github.io/RepoLens/privacy.html`
(в dashboard Pages может появиться задержка до минуты после сохранения).

## Подпись обновлений (Verified CRX Uploads)

Дашборд требует подписывать обновления ключом разработчика (RSA-2048).

- Пара ключей: `~/Keys/repolens-cws/privatekey.pem` (chmod 600) и `publickey.pem`.
  **Никогда** не коммитить в репозиторий, не загружать в Google Account и публичные хранилища.
- Однократно: dashboard → вкладка **Package** → секция **Verified CRX Uploads** → **Opt In** →
  вставить содержимое `publickey.pem`.
- Подпись пакета: `npm run sign` (build + `chromium --pack-extension`) → `.output/chrome-mv3.crx`.
  Загружать на dashboard именно `.crx` (кнопка Upload New Package), не zip.
- Каждая новая версия: `npm run sign` → загрузить свежий `.crx`.
- Warning: потеря приватного ключа = обращение в CWS support, замена до одной недели.

## Обновления версии

1. Bump `version` в `package.json`.
2. `npm run zip` (chrome) и/или `npm run zip:firefox`.
3. Загрузить новый zip в тот же item в dashboard; версия в манифесте возьмётся из `package.json`.
4. Git-релиз по QWEN.md: коммит → тег `vX.Y.Z` → пуш (только после одобрения пользователя) → CI соберёт GitHub Release.

## Firefox (опционально, позже)

AMO — https://addons.mozilla.org/dev/. Тот же порядок действий: `npm run zip:firefox` → загрузка `.output/repolens-1.0.0-firefox.zip`. Для AMO потребуется собственная privacy policy (та же страница) и краткое описание разрешений.