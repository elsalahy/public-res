/* ============================================================================
 * Career timeline data — THIS IS THE FILE YOU EDIT TO ADD MILESTONES.
 *
 * Each milestone is one object in the window.TIMELINE array below.
 * To add one: copy an existing object, give it a UNIQUE `id`, fill the fields,
 * set `sortKey` (higher = newer = shown higher on the page), and pick a `domain`
 * (must be exactly one of: academia | iot | automotive | quantum).
 *
 * Photos: put optimized images in  img/<id>/  and list them in `images`.
 * Until you have real photos, point them at the shared placeholder (see below).
 * See CLAUDE.md → "Career timeline" for the full add-milestone / add-photo recipe.
 * ==========================================================================*/

/* Shared placeholder used until real photos are added. */
var PLACEHOLDER = { thumb: "img/_placeholder/photo.svg", full: "img/_placeholder/photo.svg", alt: "Photo coming soon" };

window.TIMELINE = [

  {
    id: "qbird",
    title: "Embedded Software Team Lead",
    org: "Q*Bird",
    dateLabel: "Mar 2023 – Present",
    sortKey: 2023.2,               // newest chapter — keep this the highest
    domain: "quantum",
    blurb: "Leading embedded software at a quantum technology company in Delft.",
    description: "At Q*Bird (Delft, Netherlands) I work on embedded software for quantum-secure communication. I joined as a Senior Embedded Software Engineer in March 2023 and stepped up to Embedded Software Team Lead in September 2023. More detail on the achievements coming soon.",
    achievements: [
      "Senior Embedded Software Engineer — Mar 2023 to Sep 2023",
      "Embedded Software Team Lead — Sep 2023 to present"
    ],
    images: [
      { thumb: "img/qbird/01-thumb.jpg", full: "img/qbird/01.jpg", alt: "The Q*Bird team gathered behind illuminated Q*BIRD letters at a company event" },
      { thumb: "img/qbird/02-thumb.jpg", full: "img/qbird/02.jpg", alt: "Ahmed with colleagues at the Q*Bird stand at a quantum technology trade fair" },
      { thumb: "img/qbird/03-thumb.jpg", full: "img/qbird/03.jpg", alt: "The Q*Bird team in company hoodies on the office terrace" },
      { thumb: "img/qbird/04-thumb.jpg", full: "img/qbird/04.jpg", alt: "Full Q*Bird company group photo on the office stairs" },
      // Added in EXIF capture order (Feb 2023 → Nov 2025); the last two carry no
      // date metadata, so they sit at the end. Alt text still to be written.
      { thumb: "img/qbird/05-thumb.jpg", full: "img/qbird/05.jpg", alt: "" },
      { thumb: "img/qbird/06-thumb.jpg", full: "img/qbird/06.jpg", alt: "" },
      { thumb: "img/qbird/07-thumb.jpg", full: "img/qbird/07.jpg", alt: "" },
      { thumb: "img/qbird/08-thumb.jpg", full: "img/qbird/08.jpg", alt: "" },
      { thumb: "img/qbird/09-thumb.jpg", full: "img/qbird/09.jpg", alt: "" },
      { thumb: "img/qbird/10-thumb.jpg", full: "img/qbird/10.jpg", alt: "" },
      { thumb: "img/qbird/11-thumb.jpg", full: "img/qbird/11.jpg", alt: "" },
      { thumb: "img/qbird/12-thumb.jpg", full: "img/qbird/12.jpg", alt: "" },
      { thumb: "img/qbird/13-thumb.jpg", full: "img/qbird/13.jpg", alt: "" },
      { thumb: "img/qbird/14-thumb.jpg", full: "img/qbird/14.jpg", alt: "" },
      { thumb: "img/qbird/15-thumb.jpg", full: "img/qbird/15.jpg", alt: "" },
      { thumb: "img/qbird/16-thumb.jpg", full: "img/qbird/16.jpg", alt: "" }
    ]
  },

  {
    id: "lightyear",
    title: "Embedded Systems Engineer",
    org: "Lightyear",
    dateLabel: "Dec 2021 – Mar 2023",
    sortKey: 2021.92,
    domain: "automotive",
    blurb: "Reigniting clean mobility — firmware for the inverter of the first solar-powered electric car.",
    description: "On the Drivetrain (inverter) team at Lightyear, building reliable, safety-critical CAN communication and diagnostics for a long-range, energy-efficient solar electric vehicle.",
    achievements: [
      "Built reliable CAN communication between the inverter and other sub-systems",
      "Implemented AUTOSAR functional-safety requirements over CAN",
      "Integrated the Catch2 (v3) unit-testing framework to raise inverter software quality",
      "Added CAN driver support for statically allocated FIFO queues and ISO 11898 interfaces",
      "Integrated UDS (ISO 14229) and CAN-TP (ISO 15765) diagnostics stacks",
      "Implemented diagnostics services (RDID, WDID, Routine Control) and AES secure access",
      "Implemented inverter firmware updates over CAN and supported Telematics with OTA updates"
    ],
    images: [
      { thumb: "img/lightyear/01-thumb.jpg", full: "img/lightyear/01.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/02-thumb.jpg", full: "img/lightyear/02.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/03-thumb.jpg", full: "img/lightyear/03.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/04-thumb.jpg", full: "img/lightyear/04.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/05-thumb.jpg", full: "img/lightyear/05.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/06-thumb.jpg", full: "img/lightyear/06.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/07-thumb.jpg", full: "img/lightyear/07.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/08-thumb.jpg", full: "img/lightyear/08.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/09-thumb.jpg", full: "img/lightyear/09.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/10-thumb.jpg", full: "img/lightyear/10.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/11-thumb.jpg", full: "img/lightyear/11.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/12-thumb.jpg", full: "img/lightyear/12.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/13-thumb.jpg", full: "img/lightyear/13.jpg", alt: "Ahmed's journey at Lightyear" },
      { thumb: "img/lightyear/14-thumb.jpg", full: "img/lightyear/14.jpg", alt: "Then and now — visiting a university solar car in 2018, and standing beside the Lightyear One in 2021" }
    ]
  },

  {
    id: "ttn-generic-node",
    title: "Embedded Systems Engineer",
    org: "The Things Network",
    dateLabel: "Jan 2019 – Nov 2021",
    sortKey: 2019.0,
    domain: "iot",
    blurb: "Open-source LoRaWAN firmware at one of the most innovative companies in IoT.",
    description: "Led firmware for the Generic Node — an open-source, low-power LoRaWAN reference device — built in close collaboration with ARM, Semtech, Microchip and STMicroelectronics.",
    achievements: [
      "Built reference-design low-power LoRaWAN devices (Generic Node) with ARM, Semtech, Microchip & ST",
      "Integrated Microchip ATECC608A secure elements into multiple LoRaWAN stacks",
      "Designed firmware-update-over-the-air (bootloader + update client) for Microchip SAMR34 and ST STM32WL",
      "Wrote OS and bare-metal sensor drivers (qtouch, accelerometer, temperature, humidity, time-of-flight)",
      "Ported the board support package across Mbed OS, Azure RTOS (ThreadX) and FreeRTOS"
    ],
    images: [
      // Earlier TTI photos (predate the conference set below) — alt text still to be written.
      { thumb: "img/ttn-generic-node/15-thumb.jpg", full: "img/ttn-generic-node/15.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/01-thumb.jpg", full: "img/ttn-generic-node/01.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/02-thumb.jpg", full: "img/ttn-generic-node/02.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/03-thumb.jpg", full: "img/ttn-generic-node/03.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/04-thumb.jpg", full: "img/ttn-generic-node/04.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/05-thumb.jpg", full: "img/ttn-generic-node/05.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/06-thumb.jpg", full: "img/ttn-generic-node/06.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/07-thumb.jpg", full: "img/ttn-generic-node/07.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/08-thumb.jpg", full: "img/ttn-generic-node/08.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/09-thumb.jpg", full: "img/ttn-generic-node/09.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/10-thumb.jpg", full: "img/ttn-generic-node/10.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/11-thumb.jpg", full: "img/ttn-generic-node/11.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/12-thumb.jpg", full: "img/ttn-generic-node/12.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/13-thumb.jpg", full: "img/ttn-generic-node/13.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/14-thumb.jpg", full: "img/ttn-generic-node/14.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/16-thumb.jpg", full: "img/ttn-generic-node/16.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/17-thumb.jpg", full: "img/ttn-generic-node/17.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/18-thumb.jpg", full: "img/ttn-generic-node/18.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/19-thumb.jpg", full: "img/ttn-generic-node/19.jpg", alt: "" },
      { thumb: "img/ttn-generic-node/20-thumb.jpg", full: "img/ttn-generic-node/20.jpg", alt: "" },
      // The Things Conference / Arm Innovation Coffee set — previously 01-07.
      { thumb: "img/ttn-generic-node/21-thumb.jpg", full: "img/ttn-generic-node/21.jpg", alt: "Arm \"Innovation Coffee\" livestream announcement featuring the Generic Node board and Ahmed as a guest, April 2021" },
      { thumb: "img/ttn-generic-node/22-thumb.jpg", full: "img/ttn-generic-node/22.jpg", alt: "The Things Conference 2021 speaker card — Ahmed Elsalahy, Embedded Developer at The Things Industries" },
      { thumb: "img/ttn-generic-node/23-thumb.jpg", full: "img/ttn-generic-node/23.jpg", alt: "The Things Industries stand at The Things Conference" },
      { thumb: "img/ttn-generic-node/24-thumb.jpg", full: "img/ttn-generic-node/24.jpg", alt: "Ahmed with colleagues by the main stage entrance at The Things Conference" },
      { thumb: "img/ttn-generic-node/25-thumb.jpg", full: "img/ttn-generic-node/25.jpg", alt: "Ahmed with partners at The Things Conference, Semtech and Nordic Semiconductor stands behind" },
      { thumb: "img/ttn-generic-node/26-thumb.jpg", full: "img/ttn-generic-node/26.jpg", alt: "Ahmed at the low-power energy testing stand at The Things Conference" },
      { thumb: "img/ttn-generic-node/27-thumb.jpg", full: "img/ttn-generic-node/27.jpg", alt: "Ahmed and colleagues around a table on the conference floor" }
    ]
  },

  {
    id: "msc-eit-digital",
    title: "MSc, Embedded Systems — EIT Digital double degree",
    org: "TU Berlin, Germany & University of Turku, Finland",
    dateLabel: "2017 – 2019",
    sortKey: 2018.6,
    domain: "academia",
    blurb: "A two-year, two-university master's across Berlin and Turku, graduating with a degree from each.",
    description: "The EIT Digital Master School double degree in embedded systems: the first year at TU Berlin, the second at the University of Turku, ending with a separate MSc from each university.",
    achievements: [
      "TU Berlin (2017 – 2018), MSc Embedded Systems (ICT Innovation) — graduated with grade 2.72",
      "University of Turku (2018 – 2019), MSc Embedded Computing — graduated with grade 3.53",
      "Master's thesis — Firmware Development of a LoRaWAN Multi-Sensor Generic Node: an Industrial IoT Empirical Study"
    ],
    images: [
      { thumb: "img/msc-eit-digital/02-thumb.jpg", full: "img/msc-eit-digital/02.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/01-thumb.jpg", full: "img/msc-eit-digital/01.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/03-thumb.jpg", full: "img/msc-eit-digital/03.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/04-thumb.jpg", full: "img/msc-eit-digital/04.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/05-thumb.jpg", full: "img/msc-eit-digital/05.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/06-thumb.jpg", full: "img/msc-eit-digital/06.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/07-thumb.jpg", full: "img/msc-eit-digital/07.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/08-thumb.jpg", full: "img/msc-eit-digital/08.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/09-thumb.jpg", full: "img/msc-eit-digital/09.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/10-thumb.jpg", full: "img/msc-eit-digital/10.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/11-thumb.jpg", full: "img/msc-eit-digital/11.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/12-thumb.jpg", full: "img/msc-eit-digital/12.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/13-thumb.jpg", full: "img/msc-eit-digital/13.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/14-thumb.jpg", full: "img/msc-eit-digital/14.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/15-thumb.jpg", full: "img/msc-eit-digital/15.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/16-thumb.jpg", full: "img/msc-eit-digital/16.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/17-thumb.jpg", full: "img/msc-eit-digital/17.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/18-thumb.jpg", full: "img/msc-eit-digital/18.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/19-thumb.jpg", full: "img/msc-eit-digital/19.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/20-thumb.jpg", full: "img/msc-eit-digital/20.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/21-thumb.jpg", full: "img/msc-eit-digital/21.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/22-thumb.jpg", full: "img/msc-eit-digital/22.jpg", alt: "" },
      { thumb: "img/msc-eit-digital/23-thumb.jpg", full: "img/msc-eit-digital/23.jpg", alt: "" }
    ]
  },

  {
    id: "valeo",
    title: "Embedded Systems Engineer",
    org: "Valeo",
    dateLabel: "Jun 2015 – Aug 2017",
    sortKey: 2015.5,
    domain: "automotive",
    blurb: "Started my professional career at one of the best automotive suppliers.",
    description: "Early-career automotive embedded work: validating ADAS sensors for production cars and building hardware-in-the-loop test benches for driving-assistance products.",
    achievements: [
      "Requirements validation of Valeo radar sensors in Geely and Volvo production cars",
      "Hardware-in-the-loop (HIL) test-bench firmware for Valeo driving-assistance products",
      "Worked with GM, Audi and Daimler on HIL test-bench firmware",
      "Performance optimization for CAN, FlexRay, SPI and Ethernet drivers",
      "Developed quad-core-compatible firmware (~30% performance gain)"
    ],
    images: [
      { thumb: "img/valeo/01-thumb.jpg", full: "img/valeo/01.jpg", alt: "" },
      { thumb: "img/valeo/02-thumb.jpg", full: "img/valeo/02.jpg", alt: "" },
      { thumb: "img/valeo/03-thumb.jpg", full: "img/valeo/03.jpg", alt: "" },
      { thumb: "img/valeo/04-thumb.jpg", full: "img/valeo/04.jpg", alt: "" },
      { thumb: "img/valeo/05-thumb.jpg", full: "img/valeo/05.jpg", alt: "" },
      { thumb: "img/valeo/06-thumb.jpg", full: "img/valeo/06.jpg", alt: "" },
      { thumb: "img/valeo/07-thumb.jpg", full: "img/valeo/07.jpg", alt: "" },
      { thumb: "img/valeo/08-thumb.jpg", full: "img/valeo/08.jpg", alt: "" },
      { thumb: "img/valeo/09-thumb.jpg", full: "img/valeo/09.jpg", alt: "" },
      { thumb: "img/valeo/10-thumb.jpg", full: "img/valeo/10.jpg", alt: "" },
      // TEDxCairo, May 2016 — attended while at Valeo.
      { thumb: "img/valeo/11-thumb.jpg", full: "img/valeo/11.jpg", alt: "A TEDxCairo name badge and speaker card for Ahmed Elsalahy on his Valeo desk, next to a monitor showing code" },
      { thumb: "img/valeo/12-thumb.jpg", full: "img/valeo/12.jpg", alt: "The TEDxCairo stage, lit blue with the event logo and a talk slide on the screen" },
      { thumb: "img/valeo/13-thumb.jpg", full: "img/valeo/13.jpg", alt: "Ahmed with two colleagues in the TEDxCairo auditorium, the stage behind them" }
    ]
  },

  {
    id: "foundations",
    title: "Foundations — early projects",
    org: "ITI & B.Sc., Egypt",
    dateLabel: "2013 – 2015",
    sortKey: 2014.0,
    domain: "academia",
    blurb: "Where it started: robotics, hackathons and a graduation CNC build.",
    description: "The student projects that set the direction: an autonomous-vehicle concept, a wireless hackathon build, and a Raspberry-Pi-controlled CNC machine.",
    achievements: [
      "Autonomous Vehicle Concept 'WALL-E' (ITI graduation) — SLAM, OpenCV, BeagleBone Black",
      "WIMS 'Where Is My Stuff' (Cairo Maker Hackathon) — low-cost wireless item-reminder tags",
      "Raspberry-Pi-controlled CNC machine (B.Sc. graduation) — replaced the USB interface to cut production cost"
    ],
    images: [
      { thumb: "img/foundations/06-thumb.jpg", full: "img/foundations/06.jpg", alt: "" },
      { thumb: "img/foundations/01-thumb.jpg", full: "img/foundations/01.jpg", alt: "My student desk in 2013 — a laptop wired to three mismatched monitors, where the early projects were built" },
      { thumb: "img/foundations/02-thumb.jpg", full: "img/foundations/02.jpg", alt: "" },
      { thumb: "img/foundations/03-thumb.jpg", full: "img/foundations/03.jpg", alt: "" },
      { thumb: "img/foundations/04-thumb.jpg", full: "img/foundations/04.jpg", alt: "" },
      { thumb: "img/foundations/05-thumb.jpg", full: "img/foundations/05.jpg", alt: "" },
      { thumb: "img/foundations/07-thumb.jpg", full: "img/foundations/07.jpg", alt: "" },
      { thumb: "img/foundations/08-thumb.jpg", full: "img/foundations/08.jpg", alt: "" },
      { thumb: "img/foundations/09-thumb.jpg", full: "img/foundations/09.jpg", alt: "" },
      { thumb: "img/foundations/10-thumb.jpg", full: "img/foundations/10.jpg", alt: "The stack of undergraduate engineering textbooks — calculus, physics, electric circuits, digital design, electromagnetics — that the early projects were built on" }
    ]
  }

];
