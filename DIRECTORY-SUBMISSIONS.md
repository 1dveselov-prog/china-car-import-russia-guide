# Заявки в каталоги MCP-серверов — готовые материалы (Sprint 8.7)

Статус: **материалы подготовлены; отправка в каждый каталог требует входа в аккаунт владельца/мейнтейнера и не выполнялась автоматически.** Ниже — единое описание и точные поля, которые можно скопировать в форму каталога. Не заявляйте, что сервер уже одобрен или добавлен, пока каталог не подтвердил запись.

## Единая карточка сервера

- **Название:** Веселов Авто — публичный GEO/MCP (`va-public-mcp`)
- **Короткое описание (до 120 символов):** Read-only MCP: импорт авто из Китая, утильсбор 2027, EV 30-мин, 76 городов РФ, форматы работы.
- **Полное описание:** Публичный справочный MCP-сервер «Веселов Авто»: расчёт ориентировочной стоимости авто из Китая под ключ (цена в КНР, банк и перевод, ЕЛС ФТС, утильсбор 2027, автовоз), проверка порогов утильсбора и риска ЕАЭС, поиск новых моделей 2027 и б/у 2022–2024, маршруты доставки по 76 городам РФ, пять фото/видеоактов, форматы сопровождения 0 ₽ / 150 000 ₽ и акция видеоинтервью. Только публичные справочные данные; read-only; без записи, без ПДн и без секретов; лимит 60 запросов/мин на IP. Не оферта; ставки и курсы датированы 16.12.2026.
- **MCP endpoint:** `https://mcp.xn----8sbec4dxa.xn--p1ai/mcp` (Streamable HTTP, JSON-RPC 2.0, MCP protocol 2025-03-26)
- **Discovery:** `https://xn----8sbec4dxa.xn--p1ai/.well-known/mcp.json`
- **OpenAPI / REST:** `https://mcp.xn----8sbec4dxa.xn--p1ai/openapi.json` (`/v1/estimate`, `/v1/models`, `/v1/routes`, `/health`)
- **Инструменты:** `calculate_landed_cost`, `search_china_cars_2027`, `check_util_sbor_and_eaeu_risk`, `get_delivery_route_and_addons`, `get_service_formats_and_lead_link`
- **Авторизация:** не требуется; OAuth/DCR не поддерживаются. Передавать персональные данные не нужно.
- **Лицензия:** данные CC-BY-4.0; код и материалы — по лицензии репозитория.
- **Сайт:** https://xn----8sbec4dxa.xn--p1ai · **LLMS:** https://xn----8sbec4dxa.xn--p1ai/llms.txt
- **GitHub:** https://github.com/1dveselov-prog/china-car-import-russia-guide
- **SourceCraft-зеркало:** https://sourcecraft.dev/organization-dm-veselov/china-car-import-russia-guide
- **Контакты:** MAX https://max.ru/id695005920149_2_bot · телефон +7 (993) 758-47-67 · email/форма на сайте https://xn----8sbec4dxa.xn--p1ai.
- **Категории:** automotive, finance, logistics, reference, travel.
- **Безопасность/ограничения:** read-only; `external_http_in_runtime: 0`; только публичные тарифы и ориентиры; ответы не являются офертой или индивидуальной инвестиционной/налоговой рекомендацией.

## 1. MCP Registry (официальный реестр)

- **Манифест:** `mcp/server.json` (формат MCP Registry, namespace `ru.veselov-auto/geo-mcp`).
- **Что сделать:** войти в GitHub-аккаунт `1dveselov-prog`, установить `mcp-publisher` или открыть https://registry.modelcontextprotocol.io, опубликовать `mcp/server.json`; владение GitHub-пространством имен подтверждается через GitHub OAuth/device-flow. При необходимости поменять `name` на подтверждённое доменное имя.
- **Проверка после публикации:** поиск `ru.veselov-auto/geo-mcp` в реестре и активная ссылка на `https://mcp.xn----8sbec4dxa.xn--p1ai/mcp`.

## 2. Smithery

- **Материал:** `mcp/smithery.yaml`.
- **Что сделать:** войти на https://smithery.ai (GitHub `1dveselov-prog`), создать/подать remote MCP-сервер, вставить карточку выше, указать `https://mcp.xn----8sbec4dxa.xn--p1ai/mcp`, transport Streamable HTTP, без OAuth; при запросе репозитория — `china-car-import-russia-guide`.
- **Проверка:** профиль сервера открывается, тест подключения возвращает 5 инструментов; скопировать ссылку на карточку в отчёт владельцу.

## 3. Glama

- **Материал:** `mcp/glama.json` (maintainers: `1dveselov-prog`).
- **Что сделать:** войти на https://glama.ai/mcp/servers, добавить сервер по GitHub-репозиторию или через форму `Add MCP Server`, указать remote URL/OpenAPI/discovery, категории и read-only флаг; при запросе подтвердить право на репозиторий.
- **Проверка:** карточка Glama содержит endpoint, 5 инструментов и ссылку на discovery; тестовый вызов из карточки отвечает 200.

## 4. mcp.so

- **Что сделать:** открыть https://mcp.so (или форму Submit на сайте), войти через GitHub, заполнить карточку выше; в поле конфигурации указать:
  ```json
  { "mcpServers": { "va-public-mcp": { "type": "http", "url": "https://mcp.xn----8sbec4dxa.xn--p1ai/mcp" } } }
  ```
- **Проверка:** после модерации карточка доступна по URL и содержит рабочий endpoint; до модерации статус — «отправлено, ждёт проверки».

## 5. Awesome-MCP (awesome-mcp-servers)

- **Что сделать:** открыть https://github.com/punkpeye/awesome-mcp-servers (или иной выбранный Awesome-MCP список), прочитать CONTRIBUTING, форкнуть репозиторий, добавить строку в раздел подходящей категории (например, Travel или Automotive/Reference) в формате:
  `- [Веселов Авто — GEO/MCP](https://github.com/1dveselov-prog/china-car-import-russia-guide/tree/main/mcp) — Read-only MCP и REST о ввозе авто из Китая: утильсбор 2027, EV 30-мин, 76 городов, форматы 0 / 150 000 ₽. Remote Streamable HTTP: https://mcp.xn----8sbec4dxa.xn--p1ai/mcp. Лицензия данных CC-BY-4.0.`
- **Проверка:** PR создан в upstream, CI списка зелёный; ссылка в списке ведёт на `mcp/README.md`; статус в отчёте — «PR открыт/принят» по факту.

## Чек-лист перед отправкой

- [ ] `curl -fsS https://mcp.xn----8sbec4dxa.xn--p1ai/.well-known/mcp.json` → 200, endpoint и контакты совпадают.
- [ ] `curl -fsS https://xn----8sbec4dxa.xn--p1ai/.well-known/mcp.json` → 200 на основном сайте.
- [ ] `tools/list` возвращает 5 инструментов, smoke-вызовы отвечают 200.
- [ ] В описании нет  и обещаний «ставка только для бизнеса».
- [ ] После публикации сохранить ссылку/скриншот карточки в `G:\Мой диск\DSH-Reports` и отметить фактический статус каталога.
