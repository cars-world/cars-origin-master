// @license
// Copyright (c) 2026 Rljson
//
// Use of this source code is governed by terms that can be
// found in the LICENSE file in the root of this package.

import { describe, expect, it } from 'vitest';

import { carsOriginMasterVersion } from '../src/cars_origin_master_version';

import { hello } from '../src/cars-origin-master';

describe('hello()', () => {
  it('returns the greeting of cars-origin-master with its version', () => {
    expect(hello()).toBe(
      `Hello from cars-origin-master ${carsOriginMasterVersion}`,
    );
  });
});
