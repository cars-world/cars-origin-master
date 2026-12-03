<!--
@license
Copyright (c) rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# @cars-world/cars-origin-master

English | [Deutsch](README.de.md)

[![CI](https://github.com/cars-world/cars-origin-master/actions/workflows/quick_check.yaml/badge.svg)](https://github.com/cars-world/cars-origin-master/actions/workflows/quick_check.yaml)

Master of the origin side of the cars example app, where catalogs are captured originally.

## Motivation

- The origin side of the cars example app runs its own master, where catalogs are captured originally
- It instantiates `@cars-world/cars-master` with the name and the
  greeting of its side; the master answers `GET /`, `GET /api/hello`,
  `GET /health` and `POST /api/storage/check`
- Without Azure it runs on SQLite and the local file system; in the
  cluster on its own Azure SQL database and blob container
  (`CARS_STORAGE=azure`, see `@cars-world/cars-master`)
- With `CARS_HUB=on` it also serves `@rljson/server` at
  `/api/socket.io` on the same storage (see `@cars-world/cars-master`);
  in the cluster only in `dev`
- It runs as a container in the stages `dev`, `test` and `prod`, also
  behind a proxy that serves it under a path and strips that prefix

## Installation

The package is private and not published to npm. Depend on a tagged
version of its git repository:

```bash
pnpm add git+ssh://git@github.com/cars-world/cars-origin-master.git#semver:^0.0.1
```

## Usage

Start the server:

```ts
import { start } from '@cars-world/cars-origin-master';

await start({ PORT: '3000', CARS_STORAGE: 'dev', CARS_DATA_DIR: './data' });
```

Installing needs a token that may read `@cars-world/cars-master` from
GitHub Packages, see its README. The image build gets it as the build
secret `npmrc`:

```bash
docker build --secret id=npmrc,src=$HOME/.npmrc .
```

`GET /` then answers `Hello from cars-origin-master <version>`.

On start it writes the example world `originWorld` into an empty
database: two manufacturers with two catalogs each, twelve cars per catalog, every catalog in two model years.
`GET /api/preview/catalogs` lists its 8 catalogs,
`GET /api/preview/catalogs/<id>/cars` the cars of one.

### Container

Build the image in the registry `crcars`, tagged with the version:

A push to `main` builds the image and deploys it to `dev` by itself:
the workflow `deploy.yaml` calls the workflow `build` of
[cars-deployment](https://github.com/cars-world/cars-deployment), which
tags the image `<version>-<short commit>`. **Actions → Deploy to dev →
Run workflow** deploys `main` again. Build it by hand only for a try:

```bash
az acr build --registry crcars --image cars-origin-master:<version> .
```

An image built between two releases gets the short commit as well, so
each tag names exactly one build:

```bash
az acr build --registry crcars \
  --image cars-origin-master:<version>-$(git rev-parse --short HEAD) .
```

## Limitations

- Holds no data yet; only the storage check of `cars-master` writes

## Documentation

- The guides in [doc/guides](doc/guides)

## Status

Before 1.0 — the API may change between minor versions.

## Contributing

See [doc/guides/develop-guide.md](doc/guides/develop-guide.md).

## License

MIT — see [LICENSE](LICENSE).
