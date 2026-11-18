#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/81897d24efebb3b46d0c72c427774650aaa23c841bb6e1a4c51ce4e1c3454eeb/contract';
import startContract from '../../snapshots/81897d24efebb3b46d0c72c427774650aaa23c841bb6e1a4c51ce4e1c3454eeb/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/a55df8ca39f77cad2edba25dd4163cc777609571294605a1061c156ab8368c78/contract';
import endContract from '../../snapshots/a55df8ca39f77cad2edba25dd4163cc777609571294605a1061c156ab8368c78/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'ingredients',
        columns: [
          col('category', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'ingredients',
        constraint: 'ingredients_name_key',
        columns: ['name'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
