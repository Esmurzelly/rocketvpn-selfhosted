import * as migration_20261208_142825 from './20261208_142825';
import * as migration_20261210_190458 from './20261210_190458';

export const migrations = [
  {
    up: migration_20261208_142825.up,
    down: migration_20261208_142825.down,
    name: '20261208_142825',
  },
  {
    up: migration_20261210_190458.up,
    down: migration_20261210_190458.down,
    name: '20261210_190458'
  },
];
