# RENOVA — сайт цеха перетяжки мебели в Актобе

Одностраничный сайт на русском (`/ru`) и казахском (`/kk`). Заявки идут в WhatsApp и по телефону, бэкенда нет.

Стек: Next.js 16, React 19, TypeScript, Tailwind CSS 4, lucide-react. Нужен Node.js 22 или новее.

## Запуск

```bash
npm install
npm run dev        # разработка, http://localhost:3000
npm run build      # production-сборка
npm run start      # запуск сборки
npm run typecheck  # проверка типов
npm run images     # заново нарезать фото из images/
```

В режиме разработки виден помеченный заполнитель блока отзывов. В production-сборке его нет.

## Где что менять

| Что | Файл |
|---|---|
| Телефон, WhatsApp, адрес, соцсети, часы работы | `src/config/business.ts` |
| Тексты сайта и шаблон сообщения WhatsApp | `src/i18n/ru.ts`, `src/i18n/kk.ts` |
| Работы, категории и описания фото | `src/content/works.ts` |
| Рамки нарезки коллажей на до/после | `scripts/prepare-images.mjs` |
| Компании-клиенты | `src/content/clients.ts` |
| Отзывы (блок появится, когда массив не пуст) | `src/content/reviews.ts` |
| Цвета и шрифтовые токены | `src/app/globals.css` |
| События аналитики | `src/lib/analytics.ts`, `src/components/Analytics.tsx` |

Как добавить работу: положить коллаж в `images/`, добавить рамки в `scripts/prepare-images.mjs`, выполнить `npm run images`, добавить запись с тем же `slug` в `src/content/works.ts`.

## Структура

```
src/app/[lang]/        страницы локалей: главная, privacy, not-found
src/app/robots.ts      robots.txt
src/app/sitemap.ts     sitemap.xml
src/components/        Header, Sections, Portfolio, BeforeAfter, Analytics, JsonLd
src/config/business.ts данные о бизнесе
src/content/           работы и отзывы
src/i18n/              словари ru и kk
scripts/               подготовка изображений
docs/                  SEO, список для владельца, отчёт о тестах
```

## Деплой

Подойдёт Vercel или любой сервер с Node.js: сайт использует оптимизатор изображений Next.js, поэтому статического хостинга недостаточно.

1. Задать переменные окружения по образцу `.env.example`.
2. **Обязательно задать `NEXT_PUBLIC_SITE_URL`** с настоящим доменом. Без него сайт отдаёт `noindex`, запрет в `robots.txt` и пустой sitemap, чтобы тестовый адрес не попал в выдачу.
3. Выполнить `npm run build && npm run start` или подключить репозиторий к Vercel. Переменные `NEXT_PUBLIC_*` читаются при сборке, после их изменения нужна новая сборка.

## Аналитика

Счётчики подключаются переменными `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_YM_ID` и загружаются только после согласия посетителя в баннере. Пока ни один ID не задан, баннера и счётчиков нет. Если GA4 настроен внутри GTM, не задавайте `NEXT_PUBLIC_GA_ID`, иначе события задвоятся.

| Событие | Когда |
|---|---|
| `click_whatsapp` | клик по любой кнопке WhatsApp, параметры `location`, `locale` |
| `click_call` | клик по номеру телефона |
| `click_map`, `click_instagram`, `click_tiktok` | переход на карту и в соцсети |
| `cta_projects` | кнопка «Смотреть работы» |
| `language_switch` | смена языка |
| `portfolio_filter`, `portfolio_select` | выбор категории и работы |

В Метрике события приходят как цели `reachGoal`: создайте цели с такими же именами. Событий отправки формы нет, потому что формы на сайте нет. Новый трекер кнопки добавляется атрибутами `data-track` и `data-location`.

Search Console и Яндекс Вебмастер подтверждаются кодами из `NEXT_PUBLIC_GOOGLE_VERIFICATION` и `NEXT_PUBLIC_YANDEX_VERIFICATION`.

## Документы

- [docs/OWNER-CHECKLIST.md](docs/OWNER-CHECKLIST.md) — что должен предоставить владелец
- [docs/SEO.md](docs/SEO.md) — исследование, карта ключевых слов, метаданные, карты
- [docs/TEST-REPORT.md](docs/TEST-REPORT.md) — результаты проверки
