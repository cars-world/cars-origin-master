// @license
// Copyright (c) 2026 Rljson
//
// Use of this source code is governed by terms that can be
// found in the LICENSE file in the root of this package.

import { mkdtemp, rm } from 'node:fs/promises';
import { Server } from 'node:http';
import { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { carsOriginMasterVersion } from '../src/cars_origin_master_version';

import { defaultPort, originWorld, ready, start } from '../src/start';

describe('start()', () => {
  let server: Server | undefined;
  let dataDir: string;

  beforeEach(async () => {
    dataDir = await mkdtemp(join(tmpdir(), 'cars-origin-master-'));
  });

  afterEach(async () => {
    if (server) await new Promise((done) => server!.close(done));
    server = undefined;
    await rm(dataDir, { recursive: true, force: true });
  });

  const url = (path: string) =>
    `http://localhost:${(server!.address() as AddressInfo).port}${path}`;

  it('starts cars-master with the greeting of the origin side', async () => {
    const messages: string[] = [];
    server = await start({ PORT: '0', CARS_DATA_DIR: dataDir }, (m) =>
      messages.push(m),
    );
    const greeting = `Hello from cars-origin-master ${carsOriginMasterVersion}`;
    expect(await (await fetch(url('/'))).text()).toBe(greeting);
    expect((await (await fetch(url('/api/hello'))).json()).lines).toEqual([
      greeting,
    ]);
    await ready(server);
    expect(messages).toEqual([
      'cars-origin-master listens on port 0',
      'cars-origin-master uses the dev storage',
      'cars-origin-master seeded 2 manufacturers and 8 catalogs',
    ]);
  });

  it('writes to and reads from the dev storage', async () => {
    server = await start({ PORT: '0', CARS_DATA_DIR: dataDir }, () => {});
    await ready(server);
    const res = await fetch(url('/api/storage/check'), { method: 'POST' });
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({
      variant: 'dev',
      database: true,
      blobs: true,
    });
  });

  it('shows the catalogs of its world', async () => {
    server = await start({ PORT: '0', CARS_DATA_DIR: dataDir }, () => {});
    await ready(server);
    const { catalogs } = await (
      await fetch(url('/api/preview/catalogs'))
    ).json();
    expect(catalogs).toHaveLength(8);
    expect(originWorld.manufacturers?.count).toBe(2);
    const first = catalogs[0].id;
    const { cars } = await (
      await fetch(url(`/api/preview/catalogs/${first}/cars`))
    ).json();
    expect(cars.length).toBeGreaterThan(0);
  });

  it('uses the default port without PORT', () => {
    expect(defaultPort).toBe(3000);
  });

  it('defaults to process.env and console.log', async () => {
    const log = console.log;
    const messages: string[] = [];
    console.log = (m: string) => messages.push(m);
    process.env['PORT'] = '0';
    process.env['CARS_DATA_DIR'] = dataDir;
    try {
      server = await start();
      await ready(server);
    } finally {
      console.log = log;
      delete process.env['PORT'];
      delete process.env['CARS_DATA_DIR'];
    }
    expect(messages[0]).toBe('cars-origin-master listens on port 0');
  });
});
