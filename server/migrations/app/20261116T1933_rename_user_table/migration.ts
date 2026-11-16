#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/2fa8b06d34c28910827e3d80fe0fab1e9cd7f686c2438848b9e123410390bd1a/contract';
import endContract from '../../snapshots/2fa8b06d34c28910827e3d80fe0fab1e9cd7f686c2438848b9e123410390bd1a/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/a62d15a094e80be7b342d75e0538935972b9699c76dabb5339940dd50d17a889/contract';
import startContract from '../../snapshots/a62d15a094e80be7b342d75e0538935972b9699c76dabb5339940dd50d17a889/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'User', column: 'name' }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('users', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
