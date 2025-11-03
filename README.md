Todo App

A simple To-Do List web app built with Next.js, TypeORM, SQLite, and Tailwind CSS.
Features include adding, completing, and deleting tasks with a clean, modern UI.

## Features

Add new tasks by typing and pressing Enter or clicking Add.

Toggle task completion.

Delete tasks.

Persistent storage with SQLite via TypeORM.

Modern responsive UI with Tailwind CSS.

Professional icons with Lucide-React.

## Tech Stack

Next.js (App Router / React 18)

TypeScript

TypeORM for database ORM

SQLite for local database

Tailwind CSS for styling

Lucide-React for icons

Fetch API for client-server communication

## Getting Started

1. Clone the repository
git clone https://github.com/cvetanoskip/To-do-list.git
cd To-do-list

2. Install dependencies
npm install

3. Run the app locally
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
4. If you want to run the app in Docker (recommended for consistent environment):
## Create the data folder for SQLite persistence:
mkdir data
## Build the Docker image:
docker compose build
## Start the container:
docker compose up

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Notes

The SQLite database (todos.sqlite) is ignored in Git. Each developer should run locally to generate their own database.

This project uses React state + fetch API for simplicity; you can extend it to use SWR or React Query for better client caching.
