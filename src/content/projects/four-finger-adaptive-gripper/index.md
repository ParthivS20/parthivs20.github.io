---
title: Four-Finger Adaptive Gripper
summary: Four fingers conform to uneven objects using one motor and spring-loaded links.
order: 4.5
cover: ./cover.webp
coverAlt: CAD model of the four-finger gripper with its fingers folded inward
noImages: true
---

## The class challenge

Our Robot Mechanism Design project had a two-motor limit. The assignment was to put as much of the behavior as possible into the mechanism itself. We used one motor for all four fingers and reserved the second for the wrist. Our grasp targets were objects 25–80 mm wide, at least 15 N of total grip force, a 0.5 kg payload against the palm, and a two-second close.

## How four fingers adapt with one motor

The motor turns a crank that moves a shared sliding block. Each finger connects to that block through its own telescoping rod with a spring inside. When a finger hits a raised part of an object, it stops and its rod extends against the spring. The block keeps moving, so the other fingers can reach surfaces farther away. This lets the same motor command close the fingers around an asymmetric object.

![2D simulation of four fingers making contact at different angles](/diagrams/four-finger-adaptive-gripper.gif)

*The front and rear views show different sections of one asymmetric object. Each finger stops at its own contact angle while its rod extends.*

## From requirements to geometry

We used the target opening widths to calculate how far the sliding block needed to travel. We then checked 80 combinations of finger lever and rod lengths. For each design, we evaluated 121 motor positions across 12 object widths against limits for spring travel, grip force, motor torque, and transmission angle. In the model, 48 designs passed. We chose a more compact layout with a small increase in estimated peak torque.

## CAD motion previews

![CAD assembly with the gripper open and its drive visible through the enclosure](./cad-open.webp)
![CAD assembly with the fingers folded inward](./cad-closed.webp)

*The CAD views show the gripper open and closed, with the drive visible through the enclosure.*

<video controls muted playsinline preload="metadata" poster="/videos/four-finger-gripper-cad.webp" src="/videos/four-finger-gripper-cad.mp4" aria-label="3D CAD animation of the gripper opening and closing"></video>

*Unloaded opening and closing, reconstructed from the STEP assembly.*

<video controls muted playsinline preload="metadata" poster="/videos/four-finger-gripper-cad-stops.webp" src="/videos/four-finger-gripper-cad-stops.mp4" aria-label="3D CAD animation of two diagonal fingers stopping and their rods extending"></video>

*Simulated stops hold the front-left and rear-right fingertips. The shared block keeps moving, and the highlighted spring-loaded rods extend. In this STEP revision, the two right fingers share a rod. The 2D animation shows the four independent rods in the proposed design.*

## Initial prototype

![The first physical gripper prototype on a workbench, with its four green fingers open and the linkage visible](./initial-prototype.webp)

Our initial prototype exposed collisions, joint binding, and a sliding block that tilted. To fix the binding, we switched to metal dowels and bearings at the rotating joints and along the sliding block's guides. A later calculation on the updated geometry estimated that the 15 N target would take more torque than the direct-drive stepper's reference holding torque. Grip force still needed a bench test.

## Hand control

We wrote a webcam tracker that turns hand openness into a percentage. The Arduino maps that percentage to motor travel. We built stepper and servo versions of the software and wrote motor-only tests so we could check movement independently of the camera.

## Next steps

We want to slim down the housing, make the gripper more ergonomic, and add a motor for wrist rotation. One grasp motor and one wrist motor fit the class limit. A follow-on version could use a second wrist motor for another axis.
