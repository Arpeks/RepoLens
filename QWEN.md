# RepoLens — руководство по проекту

Расширение для браузера (WXT + React + TypeScript, Manifest V3/V2), которое добавляет кнопки
**DeepWiki** и **GitDiagram** в шапку репозиториев GitHub.
Автор: [Arpeks](https://github.com/ArpeksMenethil). Оригинал расширения: [BeilunYang](https://github.com/beilunyang).

## Стек и соглашения

- WXT 0.20.x, React 19, TypeScript. Entrypoints: `background`, `content`, `popup`.
- Менеджер пакетов — **только npm** (pnpm удалён; `package-lock.json` закоммичен для `npm ci` в CI).
- Локали UI — только **en** и **ru** (китайский удалён намеренно).
- Акцентный цвет — GitHub blue (`#0969da`, в тёмной теме `#4493f8`); фиолетовый `#8957e5` не использовать.
- Источник иконки расширения: `public/icon/repolens.svg` (растеризация — `rsvg-convert -w <size> -h <size>`).

## Команды

| Команда | Назначение |
| --- | --- |
| `npm install` | установка зависимостей |
| `npm run dev` / `npm run dev:firefox` | dev-режим Chrome / Firefox |
| `npm run build` / `npm run build:firefox` | продакшен-сборка в `.output/chrome-mv3` / `.output/firefox-mv2` |
| `npm run compile` | `tsc --noEmit` — должно быть 0 ошибок |
| `npm run zip` / `npm run zip:firefox` | архивы для релиза |

## Карта кода

- `lib/repo-buttons.ts` — вставка кнопок в DOM: контейнер `ul[data-testid="repo-header-actions"]`,
  fallback'и (star/fork-кнопка → её `<ul>`, старый `ul.pagehead-actions`), клонирование нативных кнопок GitHub.
- `entrypoints/content.ts` — content script: выборка настроек, MutationObserver для Turbo/React-навигации.
- `entrypoints/popup/` — UI настроек: чипы кнопок DeepWiki/GitDiagram, флаги языка в шапке.
- `i18n/` и `public/_locales/` — строки en/ru (in-app и manifest).

## Релиз: пуш с тегом версии

1. Поднять версию в `package.json`.
2. Закоммитить изменения.
3. `git tag vX.Y.Z`
4. `git push origin main --tags` — пуш тега запускает GitHub Actions:
   сборка Chrome + Firefox, zip-пакеты, создание Release.

Важно: workflow исполняется из файла по коммиту тега. Если CI сломан — сначала починить workflow
на main, затем перевесить тег на фиксирующий коммит (`git tag -f vX.Y.Z && git push -f origin vX.Y.Z`).

## Git-особенности

- Формат объектов репозитория — **SHA-256** (GitHub-сервер аккаунта). Новые репозитории создавать
  только как `git init -b main --object-format=sha256`, иначе push отклоняется.
- Remote: `git@github.com:ArpeksMenethil/RepoLens.git`.
- **Пушить в remote можно только после явного одобрения пользователя.** Коммиты делать локально
  спокойно; `git push` (включая push тегов и force-push) — только с разрешения пользователя.

## Нельзя

- Возвращать pnpm, китайские локали или фиолетовый акцент.
- Пушить без тега при релизе (релиз создаётся только тегом `v*`).
- Пушить в remote без явного одобрения пользователя.