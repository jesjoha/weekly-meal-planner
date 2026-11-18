#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/3ff6829099dde58fa4f926e729cbdbc1aa400e6aadcb20110ec7bb9f57287ea9/contract';
import endContract from '../../snapshots/3ff6829099dde58fa4f926e729cbdbc1aa400e6aadcb20110ec7bb9f57287ea9/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/9bf8aeae06a5973ab4d772c6d18173111325cd62f4b6357ac9d97edb7a879928/contract';
import startContract from '../../snapshots/9bf8aeae06a5973ab4d772c6d18173111325cd62f4b6357ac9d97edb7a879928/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'recipes',
        columns: [
          col('default_servings', 'int4', {
            notNull: true,
            default: lit(4),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('instructions', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('prep_minutes', 'int4', {
            notNull: true,
            default: lit(30),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'recipes',
        constraint: 'recipes_name_key',
        columns: ['name'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
