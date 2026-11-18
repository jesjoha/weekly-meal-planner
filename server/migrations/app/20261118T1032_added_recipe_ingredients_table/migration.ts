#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/3b549dd8900105009e97b75ad3a1e08a05335369ffd475312819bff81919e175/contract';
import startContract from '../../snapshots/3b549dd8900105009e97b75ad3a1e08a05335369ffd475312819bff81919e175/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/9813fa6bda403e4a1d47f65815a2e5b6664ee7231780c2ccdb43618b653d530f/contract';
import endContract from '../../snapshots/9813fa6bda403e4a1d47f65815a2e5b6664ee7231780c2ccdb43618b653d530f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'recipe_ingredients',
        columns: [
          col('ingredient_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('quantity', 'numeric', { notNull: true, codecRef: { codecId: 'pg/numeric@1' } }),
          col('recipe_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('unit', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['recipe_id', 'ingredient_id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'recipe_ingredients',
        index: 'recipe_ingredients_ingredient_id_idx_30032a11',
        columns: ['ingredient_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'recipe_ingredients',
        index: 'recipe_ingredients_recipe_id_idx_bc78e692',
        columns: ['recipe_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'recipe_ingredients',
        foreignKey: {
          name: 'recipe_ingredients_recipe_id_fkey',
          columns: ['recipe_id'],
          references: { schema: 'public', table: 'recipes', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'recipe_ingredients',
        foreignKey: {
          name: 'recipe_ingredients_ingredient_id_fkey',
          columns: ['ingredient_id'],
          references: { schema: 'public', table: 'ingredients', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
