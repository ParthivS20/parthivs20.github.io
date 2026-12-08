---
title: CAN Telemetry and Debug Platform
summary: Live CAN monitoring, debugging and logging for our solar car.
role: Developer, Longhorn Racing Solar
order: 7
cover: ./signal-dashboard.webp
coverAlt: The live Signal Dashboard with sender and CAN ID filters, decoded values, and last-update times for synthetic messages
---

I built Electron, a CAN telemetry and debugging tool for our solar car. We can plug a CAN adapter directly into the car in the shop or monitor the same signals remotely while it’s driving.

[View Electron on GitHub](https://github.com/lhr-solar/Electron)

## Why we built it

We didn’t have an easy, standard way to read and decode CAN traffic. When the car faulted, we needed to know which controller sent a message, what its signals meant, and when it last reported.

Electron groups incoming signals by sender and message. We can filter by controller, CAN ID, or message name. Each message has a last-update timestamp, so we can see whether it’s still coming in. When the battery pack kept faulting, we watched the battery management boards in real time to narrow down where to investigate.

## Quick signal views

We can give a signal its own live graph, current-value readout, or min/max callout. For pedal tuning, the min and max readouts showed us the range the pedals actually reported, giving us the bounds we needed to tune them.

![Analytics views showing a speed trend, a charge readout, and a maximum temperature from synthetic CAN traffic](./analytics.webp)

*The Analytics tab puts signal trends, current values, and extrema side by side.*

## DBC reference

The DBC viewer is a searchable reference for how CAN messages are laid out. We can look up a message by ID, sender, or signal name and check bit positions, scaling, units, and enum values.

![The DBC Viewer showing a synthetic CAN message and a table of its signal definitions](./dbc-viewer.webp)

## Supported inputs

- PEAK-System PCAN-USB adapter
- Vector VN CAN interface
- USB SLCAN adapters such as CANable running SLCAN firmware
- USB-UART serial output directly from our boards
- SLCAN streams over TCP
- CANP, our custom transport for wireless telemetry from the car

## How it works

A Python FastAPI backend feeds CAN frames from these inputs through the same decoding pipeline with `python-can` and `cantools`. Socket.IO sends batches of decoded messages to the React dashboard. Recent samples stay in memory for quick views.

The server writes decoded signals to InfluxDB as time-series data so we can revisit a run later and use it to inform the next vehicle design. Grafana queries that history from InfluxDB and also receives a live push directly from the server. We use both feeds to build dashboards for the pit crew and views for post-run analysis.

![The Python backend feeds the React dashboard and quick stats. Grafana receives live telemetry directly from the server and queries stored time-series data from InfluxDB.](/diagrams/can-telemetry-pipeline.svg)
