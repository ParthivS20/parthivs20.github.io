---
title: Solar Vehicle Battery Pack Designs
summary: 5.25 kWh, 32s9p battery pack for the 2026 HighNoon solar race car.
period: 2024 – Present
role: Battery Pack Lead, Longhorn Racing Solar
order: 2
cover: ./cover.webp
coverAlt: CAD render of the 2026 battery pack with the lid removed
---

We took HighNoon’s 2026 battery pack from cell selection and architecture through structural design, validation, and manufacturing. It had to be light, compact, buildable with our team’s resources, and able to support eight hours of continuous driving and more than 2,000 miles of operation. The redesign cut pack mass by 10% and volume by 15%.

![Assembled battery pack with the lid off and the boards powered on](./assembled-pack.webp)

*The assembled pack, powered up.*

## Cells and architecture

We chose Samsung 50S cells to balance capacity, power, thermal performance, and cost. The previous pack had thermal problems, so low internal resistance mattered.

Expected current draw was about 25 A RMS with peaks around 50 A, which a low parallel count could handle. We maximized the series count within the voltage limits of the motor inverter and MPPTs, then added parallel cells to maximize stored energy, arriving at 32s9p.

## Thermal design

We estimated heat generation from cell internal resistance and the expected current profile. We also ran simulations in Voltt using resistance maps across state of charge and temperature, with current duty cycles taken from track driving.

I first designed a liquid-cooled cold plate with integrated channels. The new low-resistance cells turned out not to need active cooling, so we did not run the pumps and used the plate as a large thermal mass. The lesson: choose the cooling architecture after characterizing the cells and the real duty cycle.

![CAD view of the cooling channels in the base plate](./cold-plate-cad.webp)
![The machined aluminum cold plate](./cold-plate-machined.webp)

*Cold plate channels in CAD, and the machined part.*

![Render of the full cooling loop with ducts, radiator, and lines to the pack](./cooling-system.webp)

*The cooling loop as designed.*

![Plot of simulated cell temperature over time, peaking near 51 degrees Celsius](./voltt-temperature.webp)

*Simulated cell temperature in Voltt, peaking near 51 °C.*

![Simulated pack voltage and temperature at 5, 10, 15, and 20 amps](./voltt-2027-study.webp)

*Early study for the 2027 pack with EVE 50PL cells: voltage and temperature at constant current.*

## Segments and welding

Each segment is a single MJF-printed part, which allowed the complex separator geometry our welding approach needed. It was our first pack with single-sided welding, which left the cathode side entirely for cooling. The printed parts warped, and we adjusted the design to compensate.

![CAD render of one cell segment with its monitoring board](./segment-cad.webp)

*One segment with its monitoring board.*

## Electrical

The pack includes a custom BMS for cell monitoring, balancing, and protection, and is designed to meet high-voltage isolation, containment, and fault-protection requirements.

We brought up and integrated the BMS: we built the harnessing, got communication working with all the BMS chips, debugged broken connections, and designed the system’s logic.

![Eight cell segments, monitoring boards, and contactors wired together on a bench](./segments-bench.webp)

*Segments, monitoring boards, and contactors wired up on the bench.*

## Structure and mounting

The structure is carbon fiber and aluminum honeycomb. We reinforced the mounting tabs to reduce bending stress and checked them against a 5g load with FEA and hand calculations.

![The bare carbon fiber and aluminum honeycomb enclosure with its dividers](./enclosure.webp)

*The built enclosure.*

![Finite element deformation plot of the enclosure](./fea-deformation.webp)

*Static structural FEA of the enclosure: 0.13 mm maximum total deformation.*

## On the road

![Longhorn Racing's solar car, number 80, on the track](./solar-car.webp)

*Our solar car.*
