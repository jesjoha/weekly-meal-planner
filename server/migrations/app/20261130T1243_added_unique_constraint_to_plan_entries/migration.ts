#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/9813fa6bda403e4a1d47f65815a2e5b6664ee7231780c2ccdb43618b653d530f/contract';
import startContract from '../../snapshots/9813fa6bda403e4a1d47f65815a2e5b6664ee7231780c2ccdb43618b653d530f/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/a3316809cf666e8af9cc4cbc79bbc722d9b16d47ad25422c588ec1114f150c4a/contract';
import endContract from '../../snapshots/a3316809cf666e8af9cc4cbc79bbc722d9b16d47ad25422c588ec1114f150c4a/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addUnique({
        schema: 'public',
        table: 'plan_entries',
        constraint: 'plan_entries_meal_plan_id_recipe_id_key',
        columns: ['meal_plan_id', 'recipe_id'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
