#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/63a58d089fb08ff812379a541978d4794d84910c30fdf7b2aa4cda9c0aafaf2c/contract';
import startContract from '../../snapshots/63a58d089fb08ff812379a541978d4794d84910c30fdf7b2aa4cda9c0aafaf2c/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/90c493261c5d9c48e8baee0743f241cbd52ad1ea7eb1276a646de507540aa9aa/contract';
import endContract from '../../snapshots/90c493261c5d9c48e8baee0743f241cbd52ad1ea7eb1276a646de507540aa9aa/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'plan_entries',
        constraint: 'plan_entries_pkey',
        kind: 'primaryKey',
      }),
      this.dropColumn({ schema: 'public', table: 'plan_entries', column: 'id' }),
      this.addPrimaryKey({
        schema: 'public',
        table: 'plan_entries',
        constraint: 'plan_entries_pkey',
        columns: ['meal_plan_id', 'recipe_id'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
