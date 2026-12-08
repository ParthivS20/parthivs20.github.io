---
title: HV Busbar Distribution Module
summary: One bolt-together module that replaces the high-voltage wiring in our solar car's battery pack.
role: Longhorn Racing Solar
order: 3
cover: ./cover.webp
coverAlt: CAD render of the busbar module with contactors, fuses, copper busbars, and control boards
---

We designed a single module that mounts the pack’s high-voltage components directly onto copper busbars, in place of a web of cables.

## The problem

![The previous high-voltage layout, with long cables and wiring spread across the enclosure](./before.webp)

*Before: high-voltage components spread around the enclosure and joined by cable.*

The old layout took up a lot of space and was a mess of high-voltage wiring. Every cable run was something to build by hand, trace while debugging, and trust to stay connected.

## Requirements

- Mount the high-voltage components directly, with no high-voltage wires between them
- Combine everything on one module that can be isolated for safety
- Bring sensing and control into one place
- Take up much less space than the old layout
- Be easy to manufacture with a waterjet and bolts

## What has to fit

- Main fuse
- HV+ and HV− contactors
- Solar array main and precharge contactors
- Precharge PCB with chip resistors
- Solar array fuse
- External charger input

## Design

**Busbar layout.** Flat copper busbars take the place of cables, so each component bolts straight to the conductor.

**Isolation.** Low walls separate neighboring busbars. Taller walls go between HV+ and HV−, and between connection points that are accessed more often.

**Captive fasteners.** PEM nuts are pressed directly into the busbars, so there are no loose nuts to hold during assembly.

**Material.** The structure is ASA, chosen for its temperature resistance.

## Manufacturing and assembly

1. Waterjet cut the busbars.
2. Press the PEM nuts into them.
3. Bolt the busbars and components onto the ASA base.

![The assembled busbar module on a bench with its control boards powered](./after.webp)

*After: the assembled module on the bench.*

## Result

The module is much smaller than the old layout and easier to build. With no high-voltage wires inside it, it is more reliable, and having sensing and control in one place makes debugging a lot easier.

## Next

This year we are redoing the whole electrical architecture. Motor power and motor precharge will also come directly from this module. We are also combining array precharge into the main HV system, and precharging with PCB-mount relays instead of full contactors.
