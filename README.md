# Project Golden Ball — 2-DOF Ball Balancing System (EE390, KFUPM)

Project showcase website for **Project Golden Ball**, a 2-DOF real-time ball balancing platform developed for **EE390** at **King Fahd University of Petroleum & Minerals (KFUPM)** under the supervision of **Dr. Ali Albeladi**.

## Team
- **Abdullah Siddiqui**
- **Abdulrahman Siddiqui**
- **Moneeruzzama Toha**

## Hardware Overview
- **Microcontroller:** Adafruit QT Py CH552 (8-bit 8051 core)
- **Sensor:** 7-inch diagonal 4-wire resistive touchscreen (read via 8-bit ADC on `P1.1`, `P1.4`, `P1.5`, `P3.2`)
- **Actuators:** 2 × MG996R 20 kg servos (`P3.1` / X-axis, `P3.0` / Y-axis)
- **Custom PCB:** Single-layer KiCad `Servo-Carrier` Rev. F (`42.50 × 32.50 mm`), 5 V power bank input distributed cleanly to both servos and the QT Py
- **Mechanical:** Custom 3D-printed base, orthogonal servo mounts, central 2-DOF universal gimbal, pushrods, and tight-fit 7-inch screen tray

## Website Features
- Interactive **50 Hz 2-DOF PD Ball-Balancer Simulator** with live `Kp`, `Kd`, and deadband sliders
- Interactive **3D WebGL STL Viewer** (`assets/Ball_Platform_Tight_Screen_300mm.stl`)
- Live **KiCad Gerber PCB Viewer** rendered directly from `assets/gerbers/Servo-Carrier-*.gbr` & `*.drl`
- Copyable **Arduino / CH55xduino** and **Bare-Metal Keil C51** firmware
