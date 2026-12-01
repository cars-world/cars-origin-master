// @license
// Copyright (c) 2026 Rljson
//
// Use of this source code is governed by terms that can be
// found in the LICENSE file in the root of this package.

import {
  defaultPort,
  ready,
  start as startMaster,
  type WorldCfg,
} from '@cars-world/cars-master';

import { Server } from 'node:http';

import { hello } from './cars-origin-master.ts';

export { defaultPort, ready };

/**
 * The example world of the origin side: two manufacturers with two catalogs each, every catalog in
 * two model years, twelve cars per catalog
 */
export const originWorld: WorldCfg = {
  manufacturers: { count: 2, catalogsPerManufacturer: 2 },
  catalogs: { carsPerCatalog: 12, revisions: { count: 1 } },
  layers: { parts: false, cad: false, workshops: false },
};

/**
 * Starts the master of the origin side, where catalogs are captured
 * originally: `cars-master` with the name and the greeting of this side.
 * The storage comes from the environment, see `CARS_STORAGE` of
 * `@cars-world/cars-master`.
 * @param env - The environment; `PORT` selects the port
 * @param log - Where the start messages go
 * @returns The listening server
 */
export function start(
  env: Record<string, string | undefined> = process.env,
  log: (message: string) => void = console.log,
): Promise<Server> {
  return startMaster({
    env,
    log,
    name: 'cars-origin-master',
    greeting: hello(),
    world: originWorld,
  });
}
