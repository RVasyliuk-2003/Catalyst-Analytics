<div align="center">

# 📊 Catalyst Analytics

**Сайт компанії з рішень у сфері даних та AI: послуги, портфоліо, кар’єра і контакти.**

[English version](README.md) · [Репозиторій на GitHub](https://github.com/RVasyliuk-2003/Catalyst-Analytics)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![SCSS Modules](https://img.shields.io/badge/Styles-SCSS%20Modules-CD6799?logo=sass&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployment-Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## ✨ Можливості

**Сайт компанії**

- Головна сторінка з hero-блоком, каруселлю партнерів і перевагами компанії
- Окремі сторінки послуг, компанії, портфоліо, кар’єри та контактів
- Адаптивна верстка для комп’ютерів, планшетів і телефонів
- Спільна навігація в шапці й футер із контактами та соціальними посиланнями

**Портфоліо та кар’єра**

- Кейси з пошуком за ключовими словами, фільтром категорій і сортуванням
- Детальні сторінки кейсів за ID: огляд проєкту, архітектура, метрики, технології, результати, галерея та відгук
- Фільтрація вакансій і окремі сторінки деталей вакансії
- Картки послуг та індустрій ведуть до відповідних результатів портфоліо через параметри URL

**Навігація**

- Маршрути React Router для основних сторінок і сторінок деталей
- Після переходу на інший маршрут сторінка прокручується нагору
- Фільтри портфоліо можна відкрити через URL, наприклад `/portfolio?category=Machine%20Learning`

---

## 🧱 Технології

| Сфера | Інструменти |
| --- | --- |
| Інтерфейс | React 19, TypeScript |
| Збірка | Vite 8 |
| Маршрутизація | React Router 7 |
| Стилі | SCSS Modules, глобальний CSS |
| Компоненти інтерфейсу | Swiper, `react-international-phone` |
| Розгортання | Vercel |

---

## 🏗️ Як влаштований проєкт

- `src/main.tsx` запускає застосунок і підключає `BrowserRouter`.
- `src/App.tsx` збирає спільні шапку, вміст маршрутів і футер. Компонент `ScrollToTop` прокручує сторінку нагору при зміні маршруту.
- `src/components/MainPage/Main.tsx` містить маршрути сторінок.
- Стилі компонентів зберігаються поруч із ними в окремих SCSS-модулях.
- Дані послуг, індустрій, кейсів і вакансій розміщені в TypeScript-файлах і відображаються відповідними компонентами.
- Сторінка портфоліо читає параметри `category` та `search` з URL і встановлює фільтри кейсів.
- `vercel.json` запускає `npm run build`, публікує каталог `dist` і перенаправляє запити на `index.html` для клієнтських маршрутів.

---

## 🚀 Запуск

**Потрібно:** Node.js і npm.

```bash
git clone https://github.com/RVasyliuk-2003/Catalyst-Analytics.git
cd Catalyst-Analytics
npm install
npm run dev
```

Локальну адресу сервера Vite покаже в терміналі.

### Доступні команди

| Команда | Що робить |
| --- | --- |
| `npm run dev` | Запускає сервер розробки |
| `npm run build` | Збирає TypeScript-проєкти та створює production-збірку |
| `npm run preview` | Локально переглядає production-збірку |
| `npm run lint` | Перевіряє код через Oxlint |
| `npm run format` | Форматує файли через Prettier |
| `npm run format:check` | Перевіряє форматування без змін файлів |

---

## 📁 Структура проєкту

```text
src/
├── assets/                  # Спільні зображення та іконки
├── components/
│   ├── HeaderPage/          # Шапка сайту та навігація
│   ├── FooterPage/          # Футер сайту
│   └── MainPage/
│       ├── HeroPage/        # Блоки головної сторінки
│       ├── ServicesPage/    # Послуги та індустрії
│       ├── Portfolio/       # Кейси та деталі проєктів
│       ├── AboutUsPage/     # Інформація про компанію
│       ├── Career/          # Вакансії та їхні деталі
│       └── ContactUs/       # Контактна сторінка та форма
├── data/                    # Спільні дані послуг, проєктів і вакансій
├── App.tsx                  # Спільна оболонка застосунку
├── index.css                # Глобальні стилі та змінні дизайну
├── reset.css                # Скидання стилів браузера
└── main.tsx                 # Точка входу React і маршрутизатор
```

---

## 👤 Автор

**RVasyliuk-2003** · [GitHub](https://github.com/RVasyliuk-2003)
