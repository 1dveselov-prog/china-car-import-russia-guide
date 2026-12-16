# Подключение публичного MCP-сервера

Справочные данные доступны через MCP (Model Context Protocol) по Streamable HTTP:

- Целевой endpoint: `https://mcp.xn----8sbec4dxa.xn--p1ai/mcp` (POST, JSON-RPC 2.0; ответ `application/json` или `text/event-stream`).
- **Рабочий endpoint сейчас (16.12.2026):** `https://d5d535f2u1libglsok4m.aqkd4clz.apigw.yandexcloud.net/mcp` — API Gateway задеплоен в Yandex Cloud и прошёл live smoke всех 5 инструментов; целевой домен ждёт DNS-валидации сертификата и квоты доменов.
- Health: `https://mcp.xn----8sbec4dxa.xn--p1ai/health`
- REST-альтернатива (сейчас): `https://d5d535f2u1libglsok4m.aqkd4clz.apigw.yandexcloud.net/v1/estimate`, `https://d5d535f2u1libglsok4m.aqkd4clz.apigw.yandexcloud.net/v1/models`, `https://d5d535f2u1libglsok4m.aqkd4clz.apigw.yandexcloud.net/v1/routes`, `https://d5d535f2u1libglsok4m.aqkd4clz.apigw.yandexcloud.net/openapi.json`, `https://d5d535f2u1libglsok4m.aqkd4clz.apigw.yandexcloud.net/health`.
- Сервер read-only, без авторизации и без сбора персональных данных. Точный статус запуска и DNS смотрите в отчёте инфраструктуры основного проекта; endpoint активируется сервисом из `services/va-public-mcp/`.

## Инструменты

| Инструмент | Назначение |
|---|---|
| `calculate_landed_cost` | Расчёт «под ключ»: дата таможни today + 50 дней, ДВС/EV, физлицо/ИП/ООО, НДС 22%, курс ЦБ + спред CNY, автовоз по РФ |
| `search_china_cars_2027` | Поиск моделей 2027: новые и проходные б/у 2022–2024 |
| `check_util_sbor_and_eaeu_risk` | Проверка порогов 117,68 / 58,84 кВт, ловушки 118 кВт, ставок 2026/2027 и риска ЕАЭС (проект) |
| `get_delivery_route_and_addons` | Маршрут Хоргос/Суйфэньхэ → город РФ, терминал 0 ₽ vs дверь, 5 видеоактов, допы, техзащита, страховка |
| `get_service_formats_and_lead_link` | 3 формата работы и ссылка на MAX; без сторонних мессенджеров |

## Claude / Claude Desktop

Добавьте HTTP MCP-сервер в настройки MCP (Claude Desktop → Settings → Connectors → Add custom connector):

```json
{
  "mcpServers": {
    "va-public-mcp": {
      "type": "http",
      "url": "https://mcp.xn----8sbec4dxa.xn--p1ai/mcp"
    }
  }
}
```

## ChatGPT (Connectors / Developer mode)

Settings → Connectors → Advanced → Developer mode → Create custom connector: URL `https://mcp.xn----8sbec4dxa.xn--p1ai/mcp`, authentication «No authentication / None». Для ChatGPT Business/Enterprise connector должен быть одобрен администратором.

## Yandex AI Studio

В агенте AI Studio выберите подключение MCP-сервера по URL `https://mcp.xn----8sbec4dxa.xn--p1ai/mcp` (Streamable HTTP, без авторизации). Для REST-вызовов используйте OpenAPI: `https://mcp.xn----8sbec4dxa.xn--p1ai/openapi.json`.

## Проверка вручную

```bash
curl -sS -X POST https://mcp.xn----8sbec4dxa.xn--p1ai/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

Если endpoint временно недоступен (DNS/деплой не активированы), используйте REST или локальный запуск `services/va-public-mcp/` из основного репозитория. Не передавайте в запросах персональные данные: сервер справочный и не оформляет заявки.
