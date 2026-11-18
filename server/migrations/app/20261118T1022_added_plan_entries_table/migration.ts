#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/3b549dd8900105009e97b75ad3a1e08a05335369ffd475312819bff81919e175/contract';
import endContract from '../../snapshots/3b549dd8900105009e97b75ad3a1e08a05335369ffd475312819bff81919e175/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/a55df8ca39f77cad2edba25dd4163cc777609571294605a1061c156ab8368c78/contract';
import startContract from '../../snapshots/a55df8ca39f77cad2edba25dd4163cc777609571294605a1061c156ab8368c78/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'plan_entries',
        columns: [
          col('day_of_week', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('meal_plan_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('recipe_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'plan_entries',
        index: 'plan_entries_meal_plan_id_idx_64c562db',
        columns: ['meal_plan_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'plan_entries',
        index: 'plan_entries_recipe_id_idx_bc78e692',
        columns: ['recipe_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'plan_entries',
        foreignKey: {
          name: 'plan_entries_meal_plan_id_fkey',
          columns: ['meal_plan_id'],
          references: { schema: 'public', table: 'meal_plans', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'plan_entries',
        foreignKey: {
          name: 'plan_entries_recipe_id_fkey',
          columns: ['recipe_id'],
          references: { schema: 'public', table: 'recipes', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
