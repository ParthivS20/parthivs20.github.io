---
title: Roboto Origin Humanoid
summary: Building and extending an open-source humanoid robot.
period: Sep 2026 – Present
tags: [Mechanical, Software]
order: 2
# cover: ./cover.jpg
# photos:
#   - src: ./assembly.jpg
#     caption: Assembly
---

## Assembly and bring-up

I assembled the robot by hand and led software installation and bring-up. I traced an intermittent leg dropout to a CAN thread and IMU USB interrupts sharing one CPU core, fixed it in source and reported it upstream.

## Hands and head

I’m designing custom grippers, dexterous hands and a head, including a single-servo adaptive gripper and a hot-swappable interface between a simple gripper and a dexterous hand.

## Reinforcement learning

I’m starting on sim-to-sim and sim-to-real policies, including a cart-pushing policy for sustained, large opposing loads with carts of varying size and mass.
