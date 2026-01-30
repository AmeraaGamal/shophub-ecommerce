# ShopHub – E-Commerce Demo

Modern e-commerce frontend built with **React (Vite)**, **TailwindCSS**, **React Router**, **Axios**, and **Context API**. Uses [Fake Store API](https://fakestoreapi.com) as the backend.

## Features

- **Home** – Hero, featured products, categories
- **Shop** – All products with sort (asc/desc), limit, category filter, search, pagination
- **Product detail** – Single product with add to cart
- **Cart** – Add/remove, quantity, total, persisted in localStorage
- **Users** – List and user detail (demo)
- **Carts** – List and cart detail by ID or user (demo)
- **Login** – Auth demo (token in localStorage)
- **404** – Not found page
- **Dark mode** – Toggle with persistence
- **Toasts** – Notifications (react-hot-toast)
- **Loading skeletons** – Product and list skeletons

## Tech stack

- React 18 + Vite 5
- React Router 6
- TailwindCSS 3
- Axios
- react-hot-toast

## Setup

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/   # Button, ProductCard, Loader, RatingStars, Skeleton
├── context/      # Cart, Auth, Theme
├── layout/       # Navbar, Footer, MainLayout
├── pages/        # Home, Shop, ProductDetail, Cart, Users, UserDetail, Carts, Login, NotFound
├── routes/       # Router config
├── services/     # API (axios)
└── hooks/        # (optional)
```

## API

Base URL: `https://fakestoreapi.com`

- Products: `GET /products`, `GET /products/:id`, `GET /products/categories`, `GET /products/category/:category`
- Users: `GET /users`, `GET /users/:id`
- Carts: `GET /carts`, `GET /carts/:id`, `GET /carts/user/:userId`
- Auth: `POST /auth/login`

## Demo login

Fake Store API accepts any credentials; for example: `mor_2314` / `83r5^_`.
