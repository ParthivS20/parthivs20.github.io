---
title: Roboto Origin Humanoid
summary: Building an open-source humanoid and teaching it to push carts.
period: Sep 2026 – Present
role: Undergraduate Research Assistant, Human Centered Robotics Lab
advisor: Dr. Luis Sentis
order: 1
cover: ./cover.webp
coverAlt: Roboto Origin humanoid hanging from its support gantry in the lab
---

The goal of this project is to find out how easy it really is to build a humanoid, design modifications for it, and create and deploy new behaviors.

## Current work: pushing carts

We are working toward a robot that can push and maneuver rolling carts, with the longer-term goal of deploying several of them in a factory.

![The humanoid gripping a rolling cart in simulation](./cart-sim.webp)

*Cart pushing in MuJoCo simulation.*

In simulation, a pretrained walking policy drives the legs, inverse kinematics places the arms on the handles, and a learned policy times the stop. It passed on 14 of 20 unseen carts, compared with 10 without it, and completed a walk, 90° turn, and walk with no falls in 10 of 10 runs. Adding 40 ms of command delay caused falls, which is one of the sim-to-real gaps we are working on.

<video controls muted playsinline preload="metadata" poster="/videos/roboto-cart-push.jpg" src="/videos/roboto-cart-push.mp4"></video>

*Cart pushing on the real robot, with a safety tether.*

## Grippers and head

We are designing custom grippers and a head so we can add vision to the stack. For cart pushing we integrated the open-source Pinc’Open gripper, with its own CAN and power electronics on the arm.

![The 3D-printed Pinc'Open gripper on a bench](./gripper.webp)
![The gripper and its electronics mounted on the robot's arm](./gripper-on-arm.webp)

*The gripper on the bench, and wired up on the arm.*

![Block diagram of gripper control and power distribution](/diagrams/gripper-electronics.svg)

Custom designs are also in progress, including dexterous hands and a hot-swappable interface between a simple gripper and a dexterous hand.

We are also adding a multi-DOF head. We may move some of the hardware into it, and it will carry a depth camera so we can add vision into the stack.

## Reinforcement learning and policies

We do our main training in Isaac Lab, then move policies into MuJoCo for sim-to-sim testing.

- **Prebuilt policies:** such as the pretrained walker that drives the legs for cart pushing
- **Custom policies:** such as the learned stop timing for cart pushing
- **Motion retargeting:** the dance below was made with GMR (General Motion Retargeting)

## Walking and moving

<video controls muted playsinline preload="metadata" poster="/videos/roboto-walking.jpg" src="/videos/roboto-walking.mp4"></video>

*Walking under remote control, supported by a gantry.*

<video controls muted playsinline preload="metadata" poster="/videos/roboto-dance.jpg" src="/videos/roboto-dance.mp4"></video>

*Whole-body dance, made using GMR.*

## Bring-up and commissioning

We assembled the robot by hand and brought up its software. Before a humanoid can walk, every motor needs a unique address and verified wiring, each CAN bus has to match the right limb, and the control software needs timely feedback from every joint. A fault in any of these can look like a bad motor or harness.

We built a toolkit to make those stages repeatable: setup notes, motor and bus maps, calibration procedures, diagnostic captures, and motion preview in simulation. It separates bench checks of a single motor from checks across the robot’s four CAN branches, which narrows down where a fault is.

Its Motor Comms Verifier is a browser dashboard running off the robot’s RDK X5. It checks all 23 motors branch by branch and shows which joint failed, which is much easier than reading raw CAN frames.

![Motor Comms Verifier dashboard showing four CAN branches and a 3D joint map](./motor-verifier-wide.webp)

*The verifier dashboard, shown with no robot connected.*

## Code

- [Roboto Origin Toolkit](https://github.com/ParthivS20/roboto-origin-toolkit): our team’s assembly, commissioning, and bring-up toolkit.
- [LearningRL](https://github.com/mark-helwig/LearningRL): a humanoid locomotion reinforcement learning course repository (by mark-helwig) with Isaac Lab tasks and MuJoCo replay, including a walking task for Roboto Origin.
