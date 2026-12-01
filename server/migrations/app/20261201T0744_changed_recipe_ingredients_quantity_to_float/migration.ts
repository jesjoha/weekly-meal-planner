#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/63a58d089fb08ff812379a541978d4794d84910c30fdf7b2aa4cda9c0aafaf2c/contract';
import endContract from '../../snapshots/63a58d089fb08ff812379a541978d4794d84910c30fdf7b2aa4cda9c0aafaf2c/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/a3316809cf666e8af9cc4cbc79bbc722d9b16d47ad25422c588ec1114f150c4a/contract';
import startContract from '../../snapshots/a3316809cf666e8af9cc4cbc79bbc722d9b16d47ad25422c588ec1114f150c4a/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.alterColumnType({
        schema: 'public',
        table: 'recipe_ingredients',
        column: 'quantity',
        type: 'float8',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
