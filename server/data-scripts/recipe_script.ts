import { db } from "../src/prisma/db";

async function main() {

  const recipesToAdd = [
    {
      name : "meatballs and pasta",
      instructions : "roll and fry, boil water with pasta."
    },
    {
      name : "sushi",
      instructions : "buy from cittari."
    }
  ]

  for (const recipe of recipesToAdd) {
    const created = await db.orm.public.Recipe.create(recipe)
    console.log("Created:", created)
  }

  const recipes = await db.orm.public.Recipe.all();
  console.log("All Recipes:", recipes);

  await db.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});