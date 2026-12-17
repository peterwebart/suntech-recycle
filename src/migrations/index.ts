import * as migration_20261217_040317_initial from './20261217_040317_initial';

export const migrations = [
  {
    up: migration_20261217_040317_initial.up,
    down: migration_20261217_040317_initial.down,
    name: '20261217_040317_initial'
  },
];
