# 🛡️ Security Knowledge Hub

Four interactive, animated field guides for offensive security — built as a static site for GitHub Pages. Original educational material for **beginners learning from scratch** and **professionals refreshing fast**.

| Track | Covers |
|-------|--------|
| 🛰️ **IoT Security** (`iot/`) | Teardown, UART, JTAG/SWD, SPI/I²C, firmware RE, emulation, secure boot, BLE, Zigbee/Z-Wave, network, web/cloud, MQTT — 8 live protocol labs |
| 🔬 **Hardware Hacking** (`hardware/`) | Embedded architecture, debug/extraction, side-channel (SPA/DPA/CPA), fault injection (voltage/clock/EMFI), countermeasures |
| 🧬 **Binary Analysis** (`binary/`) | ELF internals, linking/PLT/GOT, linear vs recursive disassembly, DBI, taint, symbolic execution, stack overflow → ROP |
| 🚗 **Car Hacking** (`automotive/`) | CAN frames & arbitration, OBD-II, SocketCAN, replay/injection, CAN RE, UDS SecurityAccess, keyless/TPMS, defense |

Every track has: plain-language + technical explanations, original diagrams, **interactive protocol animations**, inline knowledge-check quizzes, click-to-define glossary popovers with "research deeper" links, client-side search, and quick-revision notes.

## Structure

```
security-hub/
├── index.html            # landing page (4 track cards)
├── assets/
│   ├── core.css          # shared design system
│   └── core.js           # shared framework (nav, quiz, glossary, search, animations engine)
├── iot/index.html        # self-contained IoT track (8 labs)
├── hardware/index.html   # Hardware Hacking track
├── binary/index.html     # Binary Analysis track
├── automotive/index.html # Car Hacking track
├── data/                 # metadata: collection.json, glossary.md, learning-paths.md
└── README.md
```

All internal links are **relative**, so the bundle works at a repo root (`https://user.github.io/`) or in a subfolder (`https://user.github.io/security-hub/`).

## Deploy on GitHub Pages

1. Put these files in your `*.github.io` repo (at the root, or in a subfolder like `security-hub/`).
2. **Settings → Pages →** deploy from your branch, root (`/`).
3. Visit `https://<user>.github.io/` (or `/security-hub/`).

No build step, no dependencies, no backend — pure static HTML/CSS/JS.

## ⚠️ Scope & ethics

Original educational material — concepts, methodology, diagrams and animations written from scratch. Informed by the landscape of well-known references in each field but **reproducing no book's text, figures, or structure**. For **authorized** security research, education, and PoC development only. Respect radio regulations, vehicle safety, and your Rules of Engagement.

## License

Suggested: content under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), code snippets under MIT. Add a `LICENSE` file of your choice.
