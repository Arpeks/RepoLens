# Обоснования разрешений для Chrome Web Store

Вставлять в дашборде на вкладке «Меры по обеспечению конфиденциальности» (Privacy practices).
Пакет собран без `activeTab` — он расширению не нужен (весь код работает в content script и popup).

## Single purpose description

**EN:**
RepoLens adds two buttons — DeepWiki and GitDiagram — to the header of GitHub repository pages, next to the native Star/Fork controls. Every feature of the extension serves this single purpose: faster access to a repository's code wiki and commit-history diagram from github.com.

**RU:**
RepoLens добавляет в шапку страниц репозиториев GitHub две кнопки — DeepWiki и GitDiagram — рядом с нативными Star/Fork. Все функции расширения обслуживают эту единственную цель: быстрый доступ к AI-вики кода и диаграмме истории коммитов прямо с github.com.

## Permission justification: storage

**EN:**
Used solely to save the user's two button-visibility settings (showDeepWiki, showGitDiagram) via chrome.storage.sync. The values stay in the user's own browser profile and are never transmitted to the developer or any third party. No other data is read or written with this permission.

**RU:**
Используется только для хранения двух локальных настроек видимости кнопок (showDeepWiki, showGitDiagram) через chrome.storage.sync. Значения остаются в профиле самого пользователя и никогда не передаются разработчику или третьим лицам. Какие-либо другие данные этим разрешением не читаются и не записываются.

## Host permission justification: github.com

**EN:**
The extension only operates on github.com pages: its content script inserts the DeepWiki and GitDiagram buttons into the repository header (the actions list next to Star/Fork). No other websites are accessed, read, or modified. The buttons navigate to deepwiki.com / gitdiagram.com only when the user clicks them.

**RU:**
Расширение работает только на страницах github.com: content script вставляет кнопки DeepWiki и GitDiagram в шапку репозитория (список действий рядом с Star/Fork). Другие сайты не посещаются, не читаются и не изменяются. Переход на deepwiki.com / gitdiagram.com происходит только по клику пользователя.

## (Если дашборд всё же спросит activeTab)

Пакет с `activeTab` не загружать: разрешение лишнее, текущий zip собран без него (`npm run zip`).