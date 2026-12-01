<!--
@license
Copyright (c) rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Seed the origin example world

## Motivation

- `@cars-world/cars-master` 0.3.0 writes an example world into an empty
  database and shows it under `/api/preview/catalogs`
- The origin side gets a world of its own, so its data differs from the
  other side's

## Strategy

- Plan: [cars_master_seed_world](https://github.com/cars-world/cars-pm/blob/main/doc/2026-Q4/tickets/2026-12-01-cars_master_seed_world-seed-a-demo-car-world-and-show-it.md)
- Pass the world to `start()` of `cars-master`; no server code here

## The world

- `originWorld`: two manufacturers with two catalogs each, twelve cars per catalog, every catalog in two model years — 8 catalogs
- The master listens first and seeds after its storage opens; the tests
  wait with `ready(server)`

## Dependency updates

- `@cars-world/cars-master` 0.3.0: listens first, retries the storage,
  seeds the world, answers the preview routes

## Open Points

- The world comes from `@rljson/edge` 0.0.3 without organizations; the
  providers and workshop associations follow with `cars-models`
