# Yumio 🍽️

**Yumio** is a full-stack recipe-sharing web application designed to make
discovering, creating, and managing recipes simple and enjoyable.

Users can explore recipes, search and filter them by categories and ingredients,
save their favorites, and share their own culinary creations.

## Live Demo

[Explore Yumio](https://yumio.zaika.ks.ua/recipes/filter/all#hero)

## Screenshots

### Homepage & Recipe Catalog

Explore recipes, search by keywords, and discover new dishes using filters and
sorting options.

![Yumio Homepage](./screenshots/homepage.webp)

### User Profile & Saved Recipes

Manage your personal recipe collection and keep your favorite recipes in one
place.

![Yumio Saved Recipes](./screenshots/profile-saved-recipes.webp)

## Features

- **User Authentication** — registration, login, logout, and session management.
- **Recipe Discovery** — browse and explore a collection of recipes.
- **Search & Filtering** — find recipes by categories and ingredients.
- **Recipe Sorting** — sort recipes by popularity, newest, and cooking time.
- **Recipe Details** — view detailed information, ingredients, and cooking
  instructions.
- **Recipe Creation** — create recipes with descriptions, images, ingredients,
  and cooking details.
- **Favorites** — add and remove recipes from your personal favorites.
- **Personal Profile** — manage your own recipes and saved recipes.
- **Pagination** — load more recipes in personal collections.

## Tech Stack

- **Framework:** Next.js 16
- **Library:** React 19
- **Language:** TypeScript
- **Styling:** CSS Modules
- **Server State:** TanStack Query
- **Client State:** Zustand
- **HTTP Client:** Axios
- **Forms:** Formik, Yup
- **Notifications:** React Hot Toast
- **Icons:** Lucide React

## Architecture

The frontend is built with Next.js App Router and follows a component-based
architecture.

- **App Router** — handles application routing, layouts, and page rendering.
- **API Routes** — provide an intermediary layer between the frontend and the
  backend REST API.
- **TanStack Query** — manages server state, data fetching, caching, and
  mutations.
- **Zustand** — manages client-side application state.
- **Reusable Components** — provide modular UI elements for recipes, forms,
  navigation, filters, and modals.
- **TypeScript** — provides static typing for application data and components.

### Data Flow

Client-side components communicate with Next.js API routes. The API routes
forward requests to the Express backend, which handles business logic and
database operations.

## Project Structure

```text
project-yumio-front/
├── app/
│   ├── (auth routes)/
│   ├── (privat routes)/
│   ├── api/
│   ├── recipes/
│   ├── @modal/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AddRecipeForm/
│   ├── AuthProvider/
│   ├── Filters/
│   ├── Header/
│   ├── Modal/
│   ├── RecipeCard/
│   ├── RecipeDetails/
│   ├── RecipesList/
│   └── ...
├── lib/
│   ├── api/
│   ├── query/
│   └── store/
├── types/
├── public/
├── screenshots/
├── fonts/
├── proxy.ts
├── next.config.ts
└── package.json
```

## Getting Started

### Prerequisites

- Node.js
- npm
- A running instance of the
  [Yumio Backend](https://github.com/konorezzova-spec/project-yumio-back)

### 1. Clone the repository

```bash
git clone https://github.com/konorezzova-spec/project-Yumio-Front.git

cd project-Yumio-Front
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000
API_URL=http://localhost:4000
```

**Environment variables:**

- `SITE_URL` — frontend application URL.
- `NEXT_PUBLIC_API_URL` — base URL used by client-side requests to Next.js API
  routes.
- `API_URL` — backend URL used by Next.js API routes to communicate with the
  Express server.

For local development, the frontend runs on port `3000` and the backend on port
`4000`.

### 4. Run the development server

```bash
npm run dev
```

### 5. Open the application

Visit [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command         | Description                           |
| --------------- | ------------------------------------- |
| `npm run dev`   | Starts the development server         |
| `npm run build` | Builds the application for production |
| `npm run start` | Starts the production server          |
| `npm run lint`  | Runs ESLint                           |

## Backend

Yumio frontend communicates with a separate REST API built with Node.js,
Express.js, and MongoDB.

- **Backend Repository:**
  [project-yumio-back](https://github.com/konorezzova-spec/project-yumio-back)

For backend setup and API documentation, refer to the backend repository.

## Deployment

- **Live Demo:** [Yumio](https://yumio.zaika.ks.ua/recipes/filter/all#hero)
- **API Documentation:**
  [Swagger UI](https://project-yumio-back.onrender.com/api-docs)

## Author

[GitHub](https://github.com/konorezzova-spec)
