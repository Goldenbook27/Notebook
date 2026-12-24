#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/38b6ada8e23fd362db997a5117815c1231499e5cd57429d1d6700913deac82d1/contract';
import startContract from '../../snapshots/38b6ada8e23fd362db997a5117815c1231499e5cd57429d1d6700913deac82d1/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/40e5cf8c60c0c39a1ce3707beea911f4502a3fab619147ea38eb4e1ac7116530/contract';
import endContract from '../../snapshots/40e5cf8c60c0c39a1ce3707beea911f4502a3fab619147ea38eb4e1ac7116530/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [...this.renameTable({ schema: 'public', table: 'Post', to: 'Blog' })];
  }
}

MigrationCLI.run(import.meta.url, M);
