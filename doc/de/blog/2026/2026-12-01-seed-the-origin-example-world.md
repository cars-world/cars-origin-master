<!--
@license
Copyright (c) rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Die Beispielwelt von origin anlegen

## Motivation

- `@cars-world/cars-master` 0.3.0 schreibt eine Beispielwelt in eine leere
  Datenbank und zeigt sie unter `/api/preview/catalogs`
- Die Seite origin bekommt eine eigene Welt, damit sich ihre Daten von
  denen der anderen Seite unterscheiden

## Strategie

- Plan: [cars_master_seed_world](https://github.com/cars-world/cars-pm/blob/main/doc/de/2026-Q4/tickets/2026-12-01-cars_master_seed_world-seed-a-demo-car-world-and-show-it.md)
- Die Welt an `start()` von `cars-master` übergeben; kein Servercode hier

## Die Welt

- `originWorld`: zwei Hersteller mit je zwei Katalogen, zwölf Autos je Katalog, jeder Katalog in zwei Modelljahren — 8 Kataloge
- Der Master lauscht zuerst und legt die Welt an, sobald sein Speicher
  offen ist; die Tests warten mit `ready(server)`

## Aktualisierte Abhängigkeiten

- `@cars-world/cars-master` 0.3.0: lauscht zuerst, versucht den Speicher
  erneut, legt die Welt an, beantwortet die Vorschau-Routen

## Offene Punkte

- Die Welt kommt aus `@rljson/edge` 0.0.3 ohne Organisationen; die
  Dienstleister und Werkstattverbände folgen mit `cars-models`
