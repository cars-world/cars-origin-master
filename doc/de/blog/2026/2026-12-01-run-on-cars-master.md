<!--
@license
Copyright (c) rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Auf cars-master laufen

## Motivation

- Dieses Repo war eine Kopie des Servers aus dem Walking Skeleton
- `@cars-world/cars-master` enthält jetzt den Server und seinen
  Speicher; dieses Repo nennt nur seine Seite, wie arch-017 es vorsieht

## Strategie

- Von `@cars-world/cars-master` aus GitHub Packages abhängen
- Es mit dem Namen `cars-origin-master` und dem Gruß `Hello from cars-origin-master <version>` starten

## Die Änderung

- `src/start.ts` ruft `start` von `cars-master` auf; die eigene
  Server-Klasse ist weg
- Der Speicher kommt aus der Umgebung: standardmäßig SQLite und lokale
  Dateien, Azure SQL und Blob Storage mit `CARS_STORAGE=azure`, das das
  Chart im Cluster setzt
- Die Tests starten die Dev-Variante in einem temporären Ordner und
  führen die Speicherprüfung aus: 8 Tests, Abdeckung 100 %

## Das Paket lesen

- Die Workflows lesen `@cars-world` mit dem Token des Repos
  (`packages: read`)
- Der Image-Build bekommt eine `.npmrc` mit diesem Token als
  Build-Secret `npmrc`; sie landet nie in einer Schicht des Images

## Offene Punkte

- Das Paket gibt diesem Repo Lesezugriff, sobald es veröffentlicht ist
