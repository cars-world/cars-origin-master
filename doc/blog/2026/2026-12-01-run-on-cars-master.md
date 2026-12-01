<!--
@license
Copyright (c) rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Run on cars-master

## Motivation

- This repo was a copy of the server of the walking skeleton
- `@cars-world/cars-master` now holds the server and its storage; this
  repo only names its side, as arch-017 has it

## Strategy

- Depend on `@cars-world/cars-master` from GitHub Packages
- Start it with the name `cars-origin-master` and the greeting `Hello from cars-origin-master <version>`

## The change

- `src/start.ts` calls `start` of `cars-master`; the server class of its
  own is gone
- The storage comes from the environment: SQLite and local files by
  default, Azure SQL and Blob Storage with `CARS_STORAGE=azure`, which
  the chart sets in the cluster
- The tests start the dev variant in a temporary folder and run the
  storage check: 8 tests, coverage 100 %

## Reading the package

- The workflows read `@cars-world` with the token of the repo
  (`packages: read`)
- The image build gets a `.npmrc` with that token as the build secret
  `npmrc`; it never lands in a layer of the image

## Open Points

- The package grants this repo read access once it is published
