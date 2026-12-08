---
title: Rotary Vane Air Motor
summary: A two-stage compressed-air motor built in 30 hours at Hackallax.
period: December 2026
order: 8
cover: ./final-build.webp
coverAlt: Assembled rotary vane motor on the workbench with its air fitting and gear reduction
---

## The challenge

We had 30 hours to design and build an air motor for a 30-second run. The compressor was off for the run, so our air budget was one 15-gallon tank. The test setup paired the motor with one of the event’s generators and a resistor bank. Peak power and total energy came from the same voltage trace, using **P = V²/R**.

## Estimating input power

We modeled a tank charged to about **200 psig**, a regulator set to **120 psig**, and **25 ft of nominal ¼-in hose** plus quick-connect fittings. We estimated airflow from the tank’s pressure drop during an open-hose test. The hose passed much less air than our first model assumed, so we revised the supply model before sizing the motor.

For a pneumatic input estimate, we multiplied mass flow by the ideal work per kilogram for [air expanding to atmospheric pressure](https://www.grc.nasa.gov/www/k-12/BGP/powtrbth.html). For example, 10 g/s at a modeled motor inlet of 50 psig and an assumed 20 °C gives roughly **1 kW of ideal pneumatic power**. The calculation uses absolute pressures and can be repeated across the run as flow and inlet pressure change.

## From model to hardware

We compared piston, turbine, and vane concepts. We built the two-stage vane design so the air could keep expanding in a larger second stage. We swept port timing and displacement, then matched gearing and electrical load to the generator’s torque and speed. A 2D OpenFOAM check compared gas power against our simpler model. End-face leakage still had to be checked on hardware.

![Design drawing showing the two vane stages, their inlet and exhaust ports, and the air path through the assembly](./two-stage-design.webp)

*An early 2:1 layout study showing how air passes from the high-pressure stage into the larger low-pressure stage.*

## From flaps to sliders

We first printed the whole rotor in flexible TPU. Its flaps bent against the housing, but they flexed too much, leaked air, and dragged. We switched to a rigid rotor and tried rigid sliders, then TPU sliders. Cut-down nails acted as pins to extend the sliders mechanically at startup.

The TPU sliders still deformed enough to add friction. That led us to a multi-material fin design that could combine a rigid structure with a compliant sealing surface.

![First all-TPU rotor with flexible flaps on the workbench](./flap-prototype.webp)
![Rigid rotor with yellow TPU sliders inside the open motor housing](./vane-prototype.webp)

*The first flap rotor on the left and the later TPU slider prototype on the right.*

## How we worked

We used agents to brainstorm concepts and help with CAD. Claude ran simulation sweeps on a workstation, and automated slicing helped us prepare the next print while comparing results. On the bench, fit, sealing, and how freely the rotor turned guided the next revision.
