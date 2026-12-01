// @license
// Copyright (c) 2026 Rljson
//
// Use of this source code is governed by terms that can be
// found in the LICENSE file in the root of this package.

import { carsOriginMasterVersion } from './cars_origin_master_version.ts';

/**
 * Returns the greeting of this package.
 * @returns The line "Hello from cars-origin-master <version>"
 */
export function hello(): string {
  return `Hello from cars-origin-master ${carsOriginMasterVersion}`;
}
