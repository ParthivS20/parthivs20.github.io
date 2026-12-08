---
title: Water Disinfecting Robot
summary: Prototypes that move the lab’s disinfecting electrodes through water.
period: 2023 – 2024, 2026 – Present
role: Undergraduate Research Assistant, Fan Materials Innovation Lab
advisor: Dr. Donglei “Emma” Fan
order: 6
cover: ./cover.webp
coverAlt: CAD render of the first prototype showing the drive base, magnet plate, and electrode holder
---

Clean drinking water can be hard to get after disasters like Hurricane Harvey or the 2021 Texas freeze. This project builds robots that carry the lab’s disinfecting electrodes through water, so they can treat more than a single container.

## Current work

- We designed a prototype autonomous surface vehicle that carries the lab’s proprietary disinfecting electrodes, for self-guided path following and disinfection across a body of water.
- We built remote start/stop and monitoring around an ESP32 over WiFi, for untethered field operation.
- We designed the chassis and electrode carriage for 3D printing, reducing part count and simplifying geometry to lower production cost.

## First prototype: magnetic drive

The electronics stay dry. A small two-wheeled base drives underneath the tank and pulls the electrode holder inside the water along with magnets. We controlled it from a phone over Bluetooth.

![The first prototype with its drive base under a clear tank and the electrode holder in the water above](./v1-in-tank.webp)

*The base under the tank, with the electrode holder in the water above it.*

The base holds an ESP32, motor controller, buck converter, battery, and N20 gear motors. Between iterations we added magnets to improve turning, stiffened the supports, and reworked the electrode contacts.

![Several 3D-printed iterations of the base, magnet plates, and electrode holders](./v1-printed-parts.webp)

*Printed iterations of the base, magnet plates, and holders.*

## Second prototype

The second version kept the magnetic coupling and moved to larger wheels and motors for more torque, so it could overcome the friction from the magnets.

![CAD view of the second drive base beneath a transparent tank](./v2-tank-cad.webp)

*Second drive base under the tank.*

![CAD model of the electronics stack with an ESP32 and motor drivers](./v2-electronics-cad.webp)
![The partly assembled second drive base with wheels, motors, and boards](./v2-build.webp)

*Electronics in CAD, and the base during assembly.*

- **Power:** two buck converters supply the motors and logic separately from the 9 V battery. A later board revision gave the motors and microcontroller their own power sources, so current spikes could not brown out the controller.
- **Structure:** thinned printed parts flexed and broke, so we redesigned the body around flat acrylic panels.
- **Steering:** gyroscope feedback kept the robot straight but not parallel to the tank walls, which led us to a line-following approach.
