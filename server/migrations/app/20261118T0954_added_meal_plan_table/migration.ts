#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/3ff6829099dde58fa4f926e729cbdbc1aa400e6aadcb20110ec7bb9f57287ea9/contract';
import startContract from '../../snapshots/3ff6829099dde58fa4f926e729cbdbc1aa400e6aadcb20110ec7bb9f57287ea9/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/81897d24efebb3b46d0c72c427774650aaa23c841bb6e1a4c51ce4e1c3454eeb/contract';
import endContract from '../../snapshots/81897d24efebb3b46d0c72c427774650aaa23c841bb6e1a4c51ce4e1c3454eeb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'meal_plans',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('week_start', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'meal_plans',
        constraint: 'meal_plans_week_start_key',
        columns: ['week_start'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
