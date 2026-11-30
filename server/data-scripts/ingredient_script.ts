import { db } from "../src/prisma/db";

async function main() {

	const ingredientsToAdd = [
		{
			name : "minced beef",
			category : "meat"
		},
		{
			name : "sushi",
			category : "fish"
		},
		{
			name: "onion yellow",
			category: "vegetable"
		},
		{
			name: "butter",
			category: "dairy"
		},
		{
			name: "cooking cream",
			category: "dairy"
		},
		{
			name: "rice",
			category: "carbohydrate"
		},
		{
			name: "chicken breast",
			category: "meat"
		},
		{
			name: "broccoli",
			category: "vegetable"
		},
		{
			name: "tomato",
			category: "vegetable"
		},
		{
			name: "dried basil",
			category: "herb"
		},
		{
			name: "garlic",
			category: "vegetable"
		},
		{
			name: "dried thyme",
			category: "herb"
		},
		{
			name: "dried oregano",
			category: "herb"
		}
    ]

  const insertedIngredients = await db.orm.public.Ingredient.createAndCount(ingredientsToAdd, {
    onConflict: "skip",
    conflictOn: ["name"]
  });
  console.log("Inserted ingredients:", insertedIngredients);

  const ingredients = await db.orm.public.Ingredient.all();
  console.log("All Ingredients:", ingredients);

  await db.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});