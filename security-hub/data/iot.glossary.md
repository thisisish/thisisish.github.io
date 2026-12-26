---
title: "Glossary"
type: glossary
collection: iot-security-testing
summary: "Canonical definitions for terms used across the IoT Security Testing collection. Reuse these entries; do not duplicate."
---

# Glossary

> **Integration note:** Before adding a new term elsewhere, check here first and
> link to the canonical entry. Each term has a stable anchor (`#term-slug`).
> If your wider library already defines a term (e.g. *entropy*, *IDOR*), link to
> that canonical entry instead of the one below and remove the duplicate.

### <a id="term-attack-surface"></a>Attack surface
The sum of all points where an attacker can interact with a system. For IoT this spans hardware, firmware, radio, network, companion app, and cloud.

### <a id="term-baud-rate"></a>Baud rate
The signalling speed of a serial (UART) link in symbols per second. Common values: 9600, 57600, 115200. Must match on both ends or output is garbled.

### <a id="term-ble"></a>BLE (Bluetooth Low Energy)
A low-power wireless protocol common in consumer IoT. Exposes data via the GATT model (services → characteristics → values).

### <a id="term-bore"></a>BORE (Break Once, Run Everywhere)
When one hard-coded or shared secret is reused across every unit, so compromising one device compromises the whole product line.

### <a id="term-bootloader"></a>Bootloader
Early-stage code that initializes hardware and loads the OS/kernel (e.g. U-Boot). Often interruptible over UART, yielding low-level control.

### <a id="term-chain-of-trust"></a>Chain of trust
A boot sequence where each stage cryptographically verifies the next, rooted in immutable ROM. Breaking any link allows unsigned code execution.

### <a id="term-chip-off"></a>Chip-off
Desoldering a memory chip to read it in an external programmer. Destructive; a last resort when in-circuit reads fail.

### <a id="term-dpa"></a>DPA (Differential Power Analysis)
A side-channel attack that recovers secret keys by statistically correlating power-consumption traces with hypotheses about processed data.

### <a id="term-eeprom"></a>EEPROM
Small rewritable non-volatile memory, often on I²C (24-series). Stores config, calibration, sometimes keys.

### <a id="term-entropy"></a>Entropy (firmware)
A measure of randomness in data. High, flat entropy in a firmware image usually indicates encryption or compression.

### <a id="term-fault-injection"></a>Fault injection (glitching)
Actively disturbing a chip (voltage, clock, EM, laser) at a precise moment to corrupt execution — e.g. skip a security check.

### <a id="term-firmware"></a>Firmware
The software stored on a device that runs its functions. May be a full Linux filesystem or a single bare-metal/RTOS blob.

### <a id="term-gatt"></a>GATT (Generic Attribute Profile)
The BLE data model: a device exposes *services*, each containing *characteristics* (readable/writable values identified by UUIDs).

### <a id="term-glitch"></a>Glitch
See [Fault injection](#term-fault-injection).

### <a id="term-i2c"></a>I²C
A two-wire bus (SDA data, SCL clock) for low-speed peripherals and EEPROMs.

### <a id="term-idor"></a>IDOR (Insecure Direct Object Reference)
An authorization flaw where changing an identifier (e.g. a device ID) grants access to another user's resource. A top cause of "device → fleet" compromise in IoT clouds.

### <a id="term-jtag"></a>JTAG
A hardware debug/boundary-scan interface (TCK/TMS/TDI/TDO) giving deep CPU control: halt, read/write memory, dump flash.

### <a id="term-mqtt"></a>MQTT
A lightweight publish/subscribe messaging protocol widely used as the IoT message bus. Weak ACLs expose entire fleets.

### <a id="term-nor-nand"></a>NOR / NAND flash
Non-volatile storage. NOR (often 8-pin SPI SOIC) is common for firmware; NAND/eMMC for larger storage.

### <a id="term-ota"></a>OTA (Over-the-Air update)
Remote firmware update mechanism. A high-value target: abuse can enable mass compromise.

### <a id="term-rdp"></a>RDP / CRP (Read-out / Code Read Protection)
A lock setting that blocks debug reads of internal flash. Often the target of fault-injection attacks.

### <a id="term-rolling-code"></a>Rolling code
A scheme where each transmission uses a fresh code, defeating naive replay (contrast static codes, which replay trivially).

### <a id="term-sdr"></a>SDR (Software-Defined Radio)
A radio whose processing is done in software, letting one device receive (and sometimes transmit) across many bands and protocols.

### <a id="term-secure-boot"></a>Secure boot
See [Chain of trust](#term-chain-of-trust).

### <a id="term-side-channel"></a>Side-channel
Unintended information leakage through physical measurements — power, EM, timing — exploited to recover secrets.

### <a id="term-spi"></a>SPI
A four-wire bus (CLK, MOSI, MISO, CS) for flash and peripherals. Primary route to read external NOR flash.

### <a id="term-swd"></a>SWD (Serial Wire Debug)
ARM's two-wire debug interface (SWDIO, SWCLK). Same capabilities as JTAG in a smaller footprint.

### <a id="term-trust-boundary"></a>Trust boundary
A point where one component relies on another's correctness or identity. Misplaced trust across boundaries is the root of most IoT failures.

### <a id="term-uart"></a>UART
An asynchronous serial interface (TX, RX, GND). The serial *console* is the highest-value, lowest-effort hardware foothold.

### <a id="term-zigbee"></a>Zigbee
An 802.15.4-based low-power mesh protocol. Security hinges on network keys exchanged during device joining.

### <a id="term-zwave"></a>Z-Wave
A sub-GHz mesh protocol. Security improved markedly from S0 (weak inclusion) to S2 (ECDH-based).
