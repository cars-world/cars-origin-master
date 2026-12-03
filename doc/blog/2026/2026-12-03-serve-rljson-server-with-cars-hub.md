<!--
@license
Copyright (c) rljson

Use of this source code is governed by terms that can be
found in the LICENSE file in the root of this package.
-->

# Serve @rljson/server with CARS_HUB

## Motivation

- The new `@cars-world/cars-master` serves `@rljson/server` beside its
  HTTP routes when `CARS_HUB=on`
- The origin master passes its environment through, so it gets the hub
  without code of its own

## Strategy

- Plan: [cars_master_on_server](https://github.com/cars-world/cars-pm/blob/main/doc/2026-Q4/tickets/2026-12-03-cars_master_on_server-serve-the-master-through-rljson-server.md)
- Document `CARS_HUB`; in the cluster only `dev` switches it on

## Dependency updates

- `@cars-world/cars-master`: the hub at `/api/socket.io` on the
  storage of the master

## Open Points

- The hub has no access control yet; `test` and `prod` stay without it
