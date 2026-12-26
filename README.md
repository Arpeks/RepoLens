# RepoLens

Расширение для браузера, которое помогает быстрее разбирать код GitHub-репозиториев: добавляет кнопки **DeepWiki** и **GitDiagram** прямо в шапку репозитория.

## Возможности

- **Кнопка DeepWiki** — открывает страницу DeepWiki текущего репозитория: структура кода и документация
- **Кнопка GitDiagram** — открывает GitDiagram: визуализация связей в коде
- Работает с текущим дизайном шапки GitHub (старый дизайн тоже поддерживается)
- Кнопки возвращаются на место после клиентской навигации (Turbo/React)
- Английский и русский интерфейс; по умолчанию следует языку браузера
- Любую кнопку можно включить или выключить во всплывающем окне расширения

## Установка

### Из исходников

1. Клонировать репозиторий
2. Установить зависимости: `npm install`
3. Собрать расширение:
   - Chrome: `npm run build`
   - Firefox: `npm run build:firefox`
4. Загрузить в браузер:
   - **Chrome**: открыть `chrome://extensions/`, включить режим разработчика, нажать «Загрузить распакованное» и выбрать каталог `.output/chrome-mv3/`
   - **Firefox**: открыть `about:debugging#/runtime/this-firefox`, нажать «Загрузить временный аддон» и выбрать файл `manifest.json` в каталоге `.output/firefox-mv2/`

## Разработка

- Chrome: `npm run dev`
- Firefox: `npm run dev:firefox`

## Релиз

1. Обновить номер версии в `package.json`
2. Сделать коммит и создать тег:
   ```bash
   git add .
   git commit -m "Prepare for release vX.Y.Z"
   git tag vX.Y.Z
   git push origin main --tags
   ```
3. GitHub Actions автоматически соберёт Chrome- и Firefox-версии и создаст Release

## Оригинал

RepoLens — ребрендинг и современная версия расширения
[github-master-extension](https://github.com/beilunyang/github-master-extension).
Оригинальный автор — [BeilunYang](https://github.com/beilunyang).

## Автор

[Arpeks](https://github.com/ArpeksMenethil)