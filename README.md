# 🛍️ ShopAdmin — Панель управления магазином

[![Vue 3](https://img.shields.io/badge/Vue-3.4-4FC08D?logo=vue.js&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Pinia](https://img.shields.io/badge/Pinia-2.1-4FC08D?logo=pinia&logoColor=white)](https://pinia.vuejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.2-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> Админ-панель для управления заказами и товарами с ролевой авторизацией, тёмной темой и модалками.

---

## ✨ Фичи

### Авторизация и роли

- Три уровня доступа: **Админ**, **Менеджер**, **Наблюдатель**
- Динамическое скрытие кнопок и действий на основе прав
- Сохранение сессии в `localStorage`

### Управление заказами

- Список с фильтрами по статусу и поиском
- Быстрая смена статуса (кнопки в карточке)
- Редактирование через модалку (без перезагрузки)
- Экспорт в CSV (для менеджеров)

### Управление товарами

- Сетка карточек с изображениями
- Модалки создания/редактирования
- Валидация и уведомления (toast)
- Фильтры по категории и поиску

### Интерфейс

- Тёмная/светлая тема с сохранением выбора
- Анимации переходов, лоадеры, скелетоны
- Система уведомлений (toast)

---

## 🛠 Технологический стек

| Категория     | Технологии              |
| ------------- | ----------------------- |
| **Фреймворк** | Vue 3 (Composition API) |
| **Язык**      | TypeScript 5            |
| **Сборка**    | Vite 5                  |
| **Стейт**     | Pinia 2                 |
| **Роутинг**   | Vue Router 4            |
| **Стили**     | Tailwind CSS + SCSS     |

---

## 🚀 Быстрый старт

### Требования

- Node.js 18+
- npm / pnpm / yarn

### Установка

```bash
npm install

npm run dev
```
