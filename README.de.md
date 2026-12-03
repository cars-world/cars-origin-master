<!--
@license
Copyright (c) rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# @cars-world/cars-origin-master

[English](README.md) | Deutsch

[![CI](https://github.com/cars-world/cars-origin-master/actions/workflows/quick_check.yaml/badge.svg)](https://github.com/cars-world/cars-origin-master/actions/workflows/quick_check.yaml)

Master der Seite origin der cars-Beispiel-App, wo Kataloge ursprünglich erfasst werden.

## Motivation

- Die Seite origin der cars-Beispiel-App betreibt einen eigenen Master,
  wo Kataloge ursprünglich erfasst werden
- Er instanziiert `@cars-world/cars-master` mit dem Namen und dem Gruß
  seiner Seite; der Master beantwortet `GET /`, `GET /api/hello`,
  `GET /health` und `POST /api/storage/check`
- Ohne Azure läuft er auf SQLite und dem lokalen Dateisystem; im Cluster
  auf seiner eigenen Azure-SQL-Datenbank und seinem Blob-Container
  (`CARS_STORAGE=azure`, siehe `@cars-world/cars-master`)
- Mit `CARS_HUB=on` bedient er zusätzlich `@rljson/server` unter
  `/api/socket.io` auf demselben Speicher (siehe
  `@cars-world/cars-master`); im Cluster nur in `dev`
- Er läuft als Container in den Stufen `dev`, `test` und `prod`, auch
  hinter einem Proxy, der ihn unter einem Pfad ausliefert und dieses
  Präfix entfernt

## Installation

Das Package ist privat und nicht auf npm veröffentlicht. Hänge von einer
getaggten Version seines Git-Repos ab:

```bash
pnpm add git+ssh://git@github.com/cars-world/cars-origin-master.git#semver:^0.0.1
```

## Verwendung

Den Server starten:

```ts
import { start } from '@cars-world/cars-origin-master';

await start({ PORT: '3000', CARS_STORAGE: 'dev', CARS_DATA_DIR: './data' });
```

Die Installation braucht ein Token, das `@cars-world/cars-master` aus
GitHub Packages lesen darf, siehe dessen README. Der Image-Build bekommt
es als Build-Secret `npmrc`:

```bash
docker build --secret id=npmrc,src=$HOME/.npmrc .
```

`GET /` antwortet dann mit `Hello from cars-origin-master <version>`.

Beim Start schreibt er die Beispielwelt `originWorld` in eine leere
Datenbank: zwei Hersteller mit je zwei Katalogen, zwölf Autos je Katalog, jeder Katalog in zwei Modelljahren.
`GET /api/preview/catalogs` listet ihre 8 Kataloge,
`GET /api/preview/catalogs/<id>/cars` die Autos eines Katalogs.

### Container

Das Image in der Registry `crcars` bauen, getaggt mit der Version:

Ein Push auf `main` baut das Image und rollt es von selbst nach `dev`
aus: der Workflow `deploy.yaml` ruft den Workflow `build` von
[cars-deployment](https://github.com/cars-world/cars-deployment) auf, der
das Image mit `<version>-<kurzer Commit>` taggt. **Actions → Deploy to
dev → Run workflow** rollt `main` erneut aus. Nur für einen Versuch von
Hand bauen:

```bash
az acr build --registry crcars --image cars-origin-master:<version> .
```

Ein Image, das zwischen zwei Releases gebaut wird, bekommt auch den
kurzen Commit, so nennt jeder Tag genau einen Build:

```bash
az acr build --registry crcars \
  --image cars-origin-master:<version>-$(git rev-parse --short HEAD) .
```

## Grenzen

- Hält noch keine Daten; nur die Speicherprüfung von `cars-master` schreibt

## Dokumentation

- Die Guides in [doc/guides](doc/guides)

## Stand

Vor 1.0 — die API kann sich zwischen Minor-Versionen ändern.

## Mitwirken

Siehe [doc/guides/develop-guide.md](doc/guides/develop-guide.md).

## Lizenz

MIT — siehe [LICENSE](LICENSE).
