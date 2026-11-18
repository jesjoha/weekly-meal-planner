# Entity relationship diagram

The entity relationship diagram for the database of the weekly meal planner.

```mermaid
erDiagram
  MEAL_PLAN ||--o{ PLAN_ENTRY : contains
  RECIPE ||--o{ PLAN_ENTRY : "used in"
  RECIPE ||--o{ RECIPE_INGREDIENT : requires
  INGREDIENT ||--o{ RECIPE_INGREDIENT : "part of"

  MEAL_PLAN {
    int id PK
    date week_start UK
    string name
  }
  PLAN_ENTRY {
    int id PK
    int meal_plan_id FK
    int recipe_id FK
    int day_of_week
  }
  RECIPE {
    int id PK
    string name
    text instructions
    int default_servings
    int prep_minutes
  }
  RECIPE_INGREDIENT {
    int recipe_id PK,FK
    int ingredient_id PK,FK
    decimal quantity
    string unit
  }
  INGREDIENT {
    int id PK
    string name UK
    string category
  }
```