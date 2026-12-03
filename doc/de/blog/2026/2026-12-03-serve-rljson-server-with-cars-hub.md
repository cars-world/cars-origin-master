<!--
@license
Copyright (c) rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# @rljson/server mit CARS_HUB bedienen

## Motivation

- Der neue `@cars-world/cars-master` bedient `@rljson/server` neben
  seinen HTTP-Routen, wenn `CARS_HUB=on` gesetzt ist
- Der origin-Master reicht seine Umgebung durch und bekommt den Hub ohne
  eigenen Code

## Strategie

- Plan: [cars_master_on_server](https://github.com/cars-world/cars-pm/blob/main/doc/2026-Q4/tickets/2026-12-03-cars_master_on_server-serve-the-master-through-rljson-server.md)
- `CARS_HUB` dokumentieren; im Cluster schaltet nur `dev` ihn ein

## Aktualisierte Abhängigkeiten

- `@cars-world/cars-master`: der Hub unter `/api/socket.io` auf dem
  Speicher des Masters

## Offene Punkte

- Der Hub hat noch keine Zugriffskontrolle; `test` und `prod` bleiben
  ohne ihn
