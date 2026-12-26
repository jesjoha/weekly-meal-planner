# Weekly Meal Planner

### Under active development!

## Description
This a project that is intended to ease our family's hassle of deciding/planning what to eat the incoming week. The application will hold a library of dishes that the app will choose from when generating a weekly meal plan. There will be constraints on how often a dish can appear in plans. For instance, if it has been included during any of the last two weeks it will not be eligible for selection the current week. 

## Instructions

### Prerequisites
To run the application locally you will need:
- node.js (developed with v24). If you're using mise there is a mise.toml in the root that tells mise what version to use.
- local instance of postgresql v.18 OR Docker with Docker Compose.

To try the application locally, do the following:
```bash
git clone https://github.com/jesjoha/weekly-meal-planner.git
cd weekly-meal-planner
```
### Setup
If you're using Docker for the database instance you need to create a `.env`-file in the root of the project with the following contents:
```env
POSTGRES_USER=username
POSTGRES_PASSWORD=password
POSTGRES_DB=database_name
```
and set the username, password and database name to your own liking.

If you are using a local instance of postgresql, you need to create the database in postgres. It is recommended to create a new user with a password before you create the database that can then be assigned as the owner of the database. 

Start the containerized database with the command
```bash
sudo docker compose up -d # starts the container in the background (detached mode).
```

Next you need to create another `.env`-file in the server folder:
```bash
cd server
touch .env
```
Add the following to the `.env`-file using the same username, password and database name used in the `.env`-file in the project root (or in your local instance of the database):
```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
```

Install server dependencies with
```bash
npm install
```
The project uses Prisma ORM 8 for database migrations and has the database contract in [`src/prisma/contract.prisma`](./server/src/prisma/contract.prisma). To apply every missing database migration (all of them at this point) to your newly created database, run
```bash
npm run migrate:apply
```
Now the tables are in the database and you can add some sample data to some of them.
```bash
npx tsx data-scripts/ingredient_script.ts
npx tsx data-scripts/recipe_script.ts
```
The database is populated and you can start the server:
```bash
npm run dev
```
Let's move on to the frontend in a new terminal!

```bash
cd weekly-meal-planner/client
npm install
touch .env
```
Add the following to the created `.env`-file:
```env
PUBLIC_API_URL=http://localhost:8000/api
```
Start the client server with 
```bash
npm run dev
```
and visit [http://localhost:5173](http://localhost:5173) to see the application in your browser.

## Architecture

