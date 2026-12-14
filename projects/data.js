/* ============================================================================
 * Projects data — THIS IS THE FILE YOU EDIT TO ADD PROJECTS.
 *
 * The projects page is a free-form showcase (side projects, degree projects,
 * anything) — it is NOT tied to the career timeline. Each project is one object
 * in the window.PROJECTS array below.
 *
 * To add a project: copy an existing object, give it a UNIQUE `id`, fill the
 * fields, and drop optimized photos in  img/<id>/ .
 * See CLAUDE.md → "Projects page" for the full add-project / add-photo / video
 * recipe.
 *
 * FIELD REFERENCE
 *   id          unique slug (also the image folder name and #anchor)
 *   title       project name
 *   category    short label shown as a badge, e.g. "Side project",
 *               "Graduation project", "Hackathon" (optional)
 *   dateLabel   free-text date / context, e.g. "2014 · ITI" (optional)
 *   tags        array of keyword chips (optional)
 *   blurb       one-line teaser shown on the card
 *   description longer text shown in the detail popup
 *   highlights  array of bullet points shown in the detail popup (optional)
 *   links       array of { label, url } external links (optional)
 *   note        a short standing note shown above the gallery in the detail
 *               popup, e.g. an intellectual-property statement (optional)
 *   video       a YouTube or Vimeo URL — embeds a click-to-play player in the
 *               detail popup. Any other URL becomes a "Watch video" button.
 *               For several videos, pass an array of { url, label } objects (or
 *               plain URLs); each renders its own player, in order. A ?t=/&t=
 *               start time in the URL is honoured. Leave "" for no video.
 *               (optional)
 *   images      array of { thumb, full, alt }. The FIRST image is the card
 *               cover. Use the placeholder below until you have real photos.
 * ==========================================================================*/

var PLACEHOLDER = { thumb: "img/_placeholder/photo.svg", full: "img/_placeholder/photo.svg", alt: "Photo coming soon" };

window.PROJECTS = [

  {
    id: "falqon-series",
    title: "Falqon Series (MQX4000 / CH5000, MQT4000 / QN5000, MQS4000)",
    category: "Product line",
    dateLabel: "2023 – present · Falqon Systems",
    tags: ["Rust", "FPGA", "Embedded Linux", "Yocto", "PetaLinux", "Vivado", "CAN", "I2C", "SPI", "SFP", "mTLS", "Tokio", "Jenkins", "Azure"],
    blurb: "Falqon Systems' quantum-secure communication product line: centre hub, user node and optical switch.",
    description: "The Falqon series is the quantum key distribution product line of Falqon Systems (formerly Q*Bird), deployed with customers across Europe. I architected the embedded software shared across the line — a Rust and embedded Linux platform on Xilinx RFSoC hardware, built with Yocto and PetaLinux on a RAM-based filesystem — and led the firmware for each product in the chain.",
    highlights: [
      "Helped launch the MK4 and MK5 product generations, leading the RFSoC R&D for both releases",
      "MQX4000 / CH5000 Center Hub: architected and built firmware that runs 24/7 with zero downtime, continuously fetching high-speed ADC data sampled on the FPGA and keeping the optical chain accurately calibrated",
      "MQT4000 / QN5000 User Node: designed a microservice calibration system for precise, real-time control of multiple high-speed DACs and ADCs, with coordinated control of the laser",
      "MQS4000 Optical Switch: designed and implemented a high-density optical-splice path switcher driven over an Ethernet interface",
      "Shared platform: one architecture and design language across the line, with kernel drivers and Rust services on Tokio, Tonic, gRPC and Protocol Buffers",
      "Link monitoring: an SFP transceiver driver built on the SFF-8472 digital diagnostics interface over I2C, reading optical power and transceiver health straight from the module so deployed systems raise alarms on signal loss or a degrading link instead of failing silently",
      "Distributed clock: drivers for the LMK04828B jitter cleaner and LMX2594 PLL/synthesizer, aligning clocks across systems so Falqon Systems' patented distributed-clock scheme stays stable in 24/7 operation"
    ],
    links: [
      { label: "Falqon Systems solutions", url: "https://www.falqonsystems.com/solutions/" }
    ],
    note: "Out of respect for Falqon Systems' intellectual property, this page shows only material that is already publicly available. No confidential or proprietary information is included.",
    video: "",
    images: [
      { thumb: "img/falqon-series/06-thumb.jpg", full: "img/falqon-series/06.jpg", alt: "Falqon 5000-series units stacked in a server rack — a 1U optical switch above 2U units, their green fibre connectors catching the light" },
      { thumb: "img/falqon-series/07-thumb.jpg", full: "img/falqon-series/07.jpg", alt: "The Falqon CH5000 connectivity hub — a blue 2U rack unit with photodiode, output, quantum channel and quantum data ports on the front panel" },
      { thumb: "img/falqon-series/08-thumb.jpg", full: "img/falqon-series/08.jpg", alt: "The Falqon QN5000 QKD node — a blue 2U rack unit with a laser status indicator and quantum channel and quantum data ports" },
      { thumb: "img/falqon-series/09-thumb.jpg", full: "img/falqon-series/09.jpg", alt: "A Falqon 5000-series quantum optical switch — a 1U rack unit with banks of green fibre-optic connectors" },
      { thumb: "img/falqon-series/04-thumb.jpg", full: "img/falqon-series/04.jpg", alt: "A 16 GHz oscilloscope in the lab showing repeating optical pulse traces from the quantum channel" },
      { thumb: "img/falqon-series/05-thumb.jpg", full: "img/falqon-series/05.jpg", alt: "My desk at Falqon Systems — an ultrawide monitor, development boards and the neon logo of Q*Bird, the company's former name, on the wall" }
    ]
  }

  ,{
    id: "lightyear-zero-inverter",
    title: "Lightyear Zero (Inverter sub-system)",
    category: "Production vehicle",
    dateLabel: "2021 – 2023 · Lightyear",
    tags: ["C", "C++ (17)", "CAN", "Diagnostics", "FUOTA", "UDS ISO 14229", "CAN TP ISO 15765", "SmartFusion2", "Verilog", "FPGA", "Libero", "Python", "AUTOSAR", "Functional Safety", "AES"],
    blurb: "Inverter software for the first long-range, solar-powered electric production car.",
    description: "Lightyear Zero is a long-range, energy-efficient, solar-powered electric vehicle. As part of the inverter (drivetrain) team I owned the CAN communication, the diagnostics stack and firmware updates for the inverter sub-system, alongside the functional safety requirements that a production vehicle demands.",
    highlights: [
      "Built reliable CAN communication between the inverter and the other vehicle sub-systems",
      "Implemented AUTOSAR functional safety requirements over CAN",
      "Implemented the diagnostics stack: UDS (ISO 14229) over CAN TP (ISO 15765), with services such as RDID, WDID and Routine Control",
      "Added diagnostics secure access using AES, and firmware updates over CAN",
      "Added CAN driver support for statically allocated FIFO queues and ISO 11898 interfaces",
      "Integrated the Catch2 (v3) unit testing framework to raise the maturity and quality of the inverter software",
      "Supported the telematics team in delivering over-the-air software updates"
    ],
    links: [
      { label: "Lightyear 0 (Wikipedia)", url: "https://en.wikipedia.org/wiki/Lightyear_0" }
    ],
    video: "",
    images: [
      { thumb: "img/lightyear-zero-inverter/01-thumb.jpg", full: "img/lightyear-zero-inverter/01.jpg", alt: "Sitting in the driver's seat of the Lightyear car with a thumbs up" },
      { thumb: "img/lightyear-zero-inverter/02-thumb.jpg", full: "img/lightyear-zero-inverter/02.jpg", alt: "The inverter opened up on the bench — the control board over the power stage in its aluminium housing, with a programmer ribbon attached" },
      { thumb: "img/lightyear-zero-inverter/03-thumb.jpg", full: "img/lightyear-zero-inverter/03.jpg", alt: "Programming the inverter's SmartFusion2 FPGA with a Microsemi FlashPro4 programmer" },
      { thumb: "img/lightyear-zero-inverter/04-thumb.jpg", full: "img/lightyear-zero-inverter/04.jpg", alt: "An inverter unit packed in foam on the lab bench next to a Microchip programmer" },
      { thumb: "img/lightyear-zero-inverter/05-thumb.jpg", full: "img/lightyear-zero-inverter/05.jpg", alt: "At the lab bench with an inverter control board and bench instruments" },
      { thumb: "img/lightyear-zero-inverter/06-thumb.jpg", full: "img/lightyear-zero-inverter/06.jpg", alt: "In the Lightyear lab, with colleagues working behind the equipment cage" },
      { thumb: "img/lightyear-zero-inverter/07-thumb.jpg", full: "img/lightyear-zero-inverter/07.jpg", alt: "My desk at Lightyear, looking out over the site being built next door" },
      { thumb: "img/lightyear-zero-inverter/08-thumb.jpg", full: "img/lightyear-zero-inverter/08.jpg", alt: "Then and now — a university solar car in 2018, and standing beside the Lightyear One in 2021" }
    ]
  }

  ,{
    id: "generic-node",
    title: "Generic Node",
    category: "Open-source reference design",
    dateLabel: "2019 – 2021 · The Things Network",
    tags: ["C", "C++ (11)", "LoRaWAN", "SAMR34", "STM32WL", "FUOTA", "ATECC608A", "Bare-metal", "FreeRTOS", "Mbed OS", "Azure RTOS", "I2C"],
    blurb: "Open-source LoRaWAN reference device built with ARM, Semtech, Microchip and STMicroelectronics — 4,000 units produced.",
    description: "The Generic Node is a low-power LoRaWAN reference design from The Things Network, built in close collaboration with ARM, Semtech, Microchip and STMicroelectronics. It gives IoT developers a secure, production-ready starting point covering hardware, firmware and over-the-air updates — and it went the whole way from reference design to a 4,000-unit manufacturing run.",
    highlights: [
      "Taken from reference design through to volume manufacturing, with 4,000 units produced",
      "Featured on Arm's Software Developers channel in the Innovation Coffee series",
      "Featured on Microsoft's IoT Show, in an episode introducing LoRaWAN and The Things Network",
      "Built low-power LoRaWAN IoT reference designs in close collaboration with ARM, Semtech, Microchip and STMicroelectronics",
      "Integrated ATECC608A Microchip secure elements into various LoRaWAN stacks",
      "Designed and implemented firmware updates over the air (bootloader and update client) for Microchip SAMR34 and STMicroelectronics STM32WL",
      "Designed and implemented OS and bare-metal compatible sensor drivers (qtouch, accelerometer, temperature, humidity and time-of-flight sensors)",
      "Integrated the board support package with multiple operating systems (Mbed OS, Azure RTOS (ThreadX), FreeRTOS)"
    ],
    links: [
      { label: "genericnode.com", url: "https://www.genericnode.com" },
      { label: "generic-node-se on GitHub", url: "https://github.com/TheThingsIndustries/generic-node-se" },
      { label: "Microsoft IoT Show episode", url: "https://learn.microsoft.com/en-us/shows/internet-of-things-show/introduction-to-lorawan-and-the-things-network" }
    ],
    video: [
      { url: "https://youtu.be/aHVi-FglC4Y", label: "Getting started with the Generic Node (The Things Industries)" },
      { url: "https://youtu.be/orhg0_kancg", label: "Deep dive: Generic Node firmware features (The Things Industries)" },
      { url: "https://www.youtube.com/watch?v=HiVEFmhJD7g&t=470s", label: "Innovation Coffee (Arm Software Developers), from my introduction" }
    ],
    images: [
      { thumb: "img/generic-node/01-thumb.jpg", full: "img/generic-node/01.jpg", alt: "Three Generic Node boards — the sensor edition, a board next to a two-euro coin for scale, and the tracker PCB beside an AA battery" },
      { thumb: "img/generic-node/02-thumb.jpg", full: "img/generic-node/02.jpg", alt: "Exploded render of the Generic Node Sensor Edition — enclosure, board and battery pack" },
      { thumb: "img/generic-node/03-thumb.jpg", full: "img/generic-node/03.jpg", alt: "Exploded render of the Generic Node Tracker Edition in its black enclosure" },
      { thumb: "img/generic-node/04-thumb.jpg", full: "img/generic-node/04.jpg", alt: "Render of the Generic Node tracker board mounted in a metal bracket" },
      { thumb: "img/generic-node/05-thumb.jpg", full: "img/generic-node/05.jpg", alt: "The Generic Node Sensor Edition v1.1 pinout diagram" },
      { thumb: "img/generic-node/06-thumb.jpg", full: "img/generic-node/06.jpg", alt: "The Generic Node Sensor Edition software architecture — applications, libraries, target drivers and hardware" },
      { thumb: "img/generic-node/07-thumb.jpg", full: "img/generic-node/07.jpg", alt: "A finished Generic Node Sensor Edition in its white enclosure next to rechargeable cells and a development board" },
      { thumb: "img/generic-node/08-thumb.jpg", full: "img/generic-node/08.jpg", alt: "Holding the Generic Node Sensor Edition enclosure, showing the seam between the two halves" },
      { thumb: "img/generic-node/09-thumb.jpg", full: "img/generic-node/09.jpg", alt: "A row of candidate enclosures lined up while choosing the Generic Node housing" },
      { thumb: "img/generic-node/10-thumb.jpg", full: "img/generic-node/10.jpg", alt: "The Generic Node Tracker Edition PCB next to an AA battery for scale, its LoRa antenna etched into the board" },
      { thumb: "img/generic-node/11-thumb.jpg", full: "img/generic-node/11.jpg", alt: "Five Generic Node tracker boards laid out on the desk" },
      { thumb: "img/generic-node/12-thumb.jpg", full: "img/generic-node/12.jpg", alt: "A tracker board powered up inside its translucent enclosure, status LEDs lit" },
      { thumb: "img/generic-node/13-thumb.jpg", full: "img/generic-node/13.jpg", alt: "The tracker enclosure closed up with its battery inside" },
      { thumb: "img/generic-node/14-thumb.jpg", full: "img/generic-node/14.jpg", alt: "Two Generic Node sensor boards connected to an ST-LINK programmer" },
      { thumb: "img/generic-node/15-thumb.jpg", full: "img/generic-node/15.jpg", alt: "A Generic Node sensor board wired to an ST development board and a battery pack" },
      { thumb: "img/generic-node/16-thumb.jpg", full: "img/generic-node/16.jpg", alt: "Bench setup with two boards in their enclosures alongside a development board" },
      { thumb: "img/generic-node/17-thumb.jpg", full: "img/generic-node/17.jpg", alt: "A development board wired through a ribbon cable to a breadboard during driver work" },
      { thumb: "img/generic-node/18-thumb.jpg", full: "img/generic-node/18.jpg", alt: "An ST development board and a Generic Node board wired up for a low-power measurement" },
      { thumb: "img/generic-node/19-thumb.jpg", full: "img/generic-node/19.jpg", alt: "An Atmel Power Debugger measuring the tracker board's current draw" },
      { thumb: "img/generic-node/20-thumb.jpg", full: "img/generic-node/20.jpg", alt: "A stack of Microchip and ST development boards wired together for testing" },
      { thumb: "img/generic-node/21-thumb.jpg", full: "img/generic-node/21.jpg", alt: "A Microchip development board and a LoRa gateway wired through a breadboard" },
      { thumb: "img/generic-node/22-thumb.jpg", full: "img/generic-node/22.jpg", alt: "A LoRaWAN module wired to a programmer" },
      { thumb: "img/generic-node/23-thumb.jpg", full: "img/generic-node/23.jpg", alt: "Working from home on the Generic Node — breadboard, programmer and boards spread across the desk" },
      { thumb: "img/generic-node/24-thumb.jpg", full: "img/generic-node/24.jpg", alt: "A desk setup with a development board and debugger while working on the firmware" },
      { thumb: "img/generic-node/25-thumb.jpg", full: "img/generic-node/25.jpg", alt: "An Arm Mbed conference slide — “One LoRaWAN node, endless use cases” — showing the Generic Node sensor set" },
      { thumb: "img/generic-node/26-thumb.jpg", full: "img/generic-node/26.jpg", alt: "My GitHub profile with the Generic Node repositories pinned" },
      { thumb: "img/generic-node/27-thumb.jpg", full: "img/generic-node/27.jpg", alt: "A tweet from The Things Network about the ATECC608A-TNGLORA secure element example" },
      { thumb: "img/generic-node/28-thumb.jpg", full: "img/generic-node/28.jpg", alt: "A Slack message from a colleague about the Generic Node video series" }
    ]
  }

  ,{
    id: "valeo-adas",
    title: "Valeo ADAS: HIL Test Benches & Radar Validation",
    category: "Automotive ADAS",
    dateLabel: "2015 – 2017 · Valeo",
    tags: ["FPGA", "VHDL", "C", "MicroBlaze", "HIL", "RTOS", "CAN", "FlexRay", "SPI", "UDS ISO 14229", "AUTOSAR", "Diagnostics"],
    blurb: "Test-bench firmware for GM, Audi and Daimler driver-assistance products, and requirements validation for radar sensors shipping in Geely and Volvo cars.",
    description: "Two strands of driver-assistance work at Valeo. The first was a hardware-in-the-loop test bench for Valeo's ADAS products, developed with GM, Audi and Daimler: it simulates vehicle buses and sensor inputs so ADAS firmware can be exercised against realistic scenarios before it reaches a car. The second was validating Valeo radar sensors destined for Geely and Volvo production vehicles, working against the customers' functional requirements and the UDS diagnostics standard.",
    highlights: [
      "Developed the SPI bus protocol used in the testing of Valeo Vision products",
      "Developed multiple CAN diagnostics features for ultrasonic parking-assist systems",
      "Developed quad-core compatible firmware, increasing performance by 30%",
      "Optimized software drivers to take advantage of the quad-core system",
      "Optimized the performance of CAN, FlexRay, SPI and Ethernet drivers",
      "Used the UDS ISO 14229 standard to validate the Geely and Volvo functional requirements",
      "Validated requirements for radar sensors that shipped in production cars"
    ],
    links: [
      { label: "Valeo ADAS domain control units", url: "https://www.valeo.com/en/catalogue/cda/adas-domain-control-units/" }
    ],
    note: "Out of respect for Valeo's intellectual property, this page shows only material that is already publicly available. No confidential or proprietary information is included.",
    video: "",
    images: [
      { thumb: "img/valeo-adas/01-thumb.jpg", full: "img/valeo-adas/01.jpg", alt: "A Valeo automotive electronic control unit in its cast aluminium housing with colour-coded connectors" },
      { thumb: "img/valeo-adas/02-thumb.jpg", full: "img/valeo-adas/02.jpg", alt: "The hardware-in-the-loop test bench — a patch panel of signal terminals wired through to the target board" },
      { thumb: "img/valeo-adas/03-thumb.jpg", full: "img/valeo-adas/03.jpg", alt: "Three oscilloscope probes on the test points of an ADAS control board" },
      { thumb: "img/valeo-adas/04-thumb.jpg", full: "img/valeo-adas/04.jpg", alt: "An oscilloscope decoding an SPI bus, showing the clock, the data lines and the decoded words" },
      { thumb: "img/valeo-adas/05-thumb.jpg", full: "img/valeo-adas/05.jpg", alt: "An oscilloscope capturing an analog sensor signal during radar validation" }
    ]
  }

  ,{
    id: "fun-explorations",
    title: "Fun Explorations",
    category: "Side projects",
    dateLabel: "2015 – 2017 · Cairo",
    tags: ["LED cube", "PIC", "PCB etching", "Toner transfer", "Laser cutting", "Makerspace"],
    blurb: "Evening and weekend builds, made for the fun of it — an LED cube, home-etched PCBs and a laser-cut lamp.",
    description: "Not everything has to ship. These are the things I built for the joy of building: an LED cube soldered together layer by layer with the crew at the ITI Makerspace, circuit boards etched at home from bare copper, and a laser-cut lamp. Evenings and weekends — and some of the most useful practice I ever got.",
    highlights: [
      "Hand-soldered an LED cube one layer at a time, with the ITI Makerspace crew",
      "Etched my own PCBs at home — toner transfer, a ferric chloride bath, single and double-sided boards",
      "Drove an LED dot-matrix display from a PIC development board",
      "Laser-cut a dodecahedron lamp with a Voronoi pattern"
    ],
    links: [],
    video: "",
    images: [
      { thumb: "img/fun-explorations/01-thumb.jpg", full: "img/fun-explorations/01.jpg", alt: "The finished LED cube glowing on its laser-engraved ITI Makerspace base plate" },
      { thumb: "img/fun-explorations/02-thumb.jpg", full: "img/fun-explorations/02.jpg", alt: "Soldered LED columns laid out on the desk during the cube build" },
      { thumb: "img/fun-explorations/03-thumb.jpg", full: "img/fun-explorations/03.jpg", alt: "Soldering an LED layer on a wooden jig, with the LED bins alongside" },
      { thumb: "img/fun-explorations/04-thumb.jpg", full: "img/fun-explorations/04.jpg", alt: "All the LED rows laid out before assembly into the cube" },
      { thumb: "img/fun-explorations/05-thumb.jpg", full: "img/fun-explorations/05.jpg", alt: "An LED dot-matrix display driven from a PIC development board" },
      { thumb: "img/fun-explorations/06-thumb.jpg", full: "img/fun-explorations/06.jpg", alt: "A home-etched PCB in a bath of ferric chloride" },
      { thumb: "img/fun-explorations/07-thumb.jpg", full: "img/fun-explorations/07.jpg", alt: "Rinsing the etched board in water" },
      { thumb: "img/fun-explorations/08-thumb.jpg", full: "img/fun-explorations/08.jpg", alt: "The finished board — copper tracks etched on the front" },
      { thumb: "img/fun-explorations/09-thumb.jpg", full: "img/fun-explorations/09.jpg", alt: "The reverse side of the same home-etched board" },
      { thumb: "img/fun-explorations/10-thumb.jpg", full: "img/fun-explorations/10.jpg", alt: "A laser-cut dodecahedron lamp with a Voronoi pattern, lit from inside" }
    ]
  }

  ,{
    id: "wall-e-autonomous-vehicle",
    title: "Autonomous Vehicle Concept “WALL-E”",
    category: "Graduation project",
    dateLabel: "2014 · ITI",
    tags: ["SLAM", "OpenCV", "Robotics", "BeagleBone Black", "PWM", "UART", "Ultrasonic"],
    blurb: "A self-driving robot car combining computer vision, robotics and sensor fusion.",
    description: "My ITI graduation project: a fully autonomous vehicle concept that brings together AI, robotics, image processing, communication protocols and module integration. It uses SLAM for mapping and localisation, OpenCV for vision, and a BeagleBone Black coordinating servo motors and ultrasonic sensors over PWM and UART.",
    highlights: [
      "Implemented SLAM for mapping and self-localisation",
      "Real-time obstacle detection with OpenCV and ultrasonic sensors",
      "Motor control via PWM and module integration over UART"
    ],
    links: [
      // { label: "GitHub", url: "https://github.com/your/repo" }
    ],
    video: "",   // e.g. "https://www.youtube.com/watch?v=XXXXXXXXXXX"  (embeds a player)
    images: [
      { thumb: "img/wall-e-autonomous-vehicle/01-thumb.jpg", full: "img/wall-e-autonomous-vehicle/01.jpg", alt: "The finished WALL-E robot — a tracked chassis with a weathered body and stereo camera eyes — in the ITI hall" },
      { thumb: "img/wall-e-autonomous-vehicle/02-thumb.jpg", full: "img/wall-e-autonomous-vehicle/02.jpg", alt: "Kneeling with a team-mate beside WALL-E at the Information Technology Institute" },
      { thumb: "img/wall-e-autonomous-vehicle/03-thumb.jpg", full: "img/wall-e-autonomous-vehicle/03.jpg", alt: "Kneeling beside WALL-E with the green ball it was tracking, bench power supplies on the floor" },
      { thumb: "img/wall-e-autonomous-vehicle/04-thumb.jpg", full: "img/wall-e-autonomous-vehicle/04.jpg", alt: "Three of the team with the small WALL-E prototype and the camera-eye assembly" },
      { thumb: "img/wall-e-autonomous-vehicle/05-thumb.jpg", full: "img/wall-e-autonomous-vehicle/05.jpg", alt: "WALL-E in the makerspace with one track module removed for work" },
      { thumb: "img/wall-e-autonomous-vehicle/06-thumb.jpg", full: "img/wall-e-autonomous-vehicle/06.jpg", alt: "In the makerspace where WALL-E was built, machines and the wall mural behind" },
      { thumb: "img/wall-e-autonomous-vehicle/07-thumb.jpg", full: "img/wall-e-autonomous-vehicle/07.jpg", alt: "In the robotics lab, a humanoid robot on display behind us" },
      { thumb: "img/wall-e-autonomous-vehicle/08-thumb.jpg", full: "img/wall-e-autonomous-vehicle/08.jpg", alt: "The small WALL-E prototype with its camera eyes mounted, wired up on the workbench" },
      { thumb: "img/wall-e-autonomous-vehicle/09-thumb.jpg", full: "img/wall-e-autonomous-vehicle/09.jpg", alt: "The prototype on the desk, jumper wires running back to the laptop" },
      { thumb: "img/wall-e-autonomous-vehicle/10-thumb.jpg", full: "img/wall-e-autonomous-vehicle/10.jpg", alt: "Holding the prototype, showing the servo-driven arms and the eye assembly" },
      { thumb: "img/wall-e-autonomous-vehicle/11-thumb.jpg", full: "img/wall-e-autonomous-vehicle/11.jpg", alt: "Assembling the prototype's arms and neck servos" },
      { thumb: "img/wall-e-autonomous-vehicle/12-thumb.jpg", full: "img/wall-e-autonomous-vehicle/12.jpg", alt: "Close-up of the servos driving the prototype's arm and neck" },
      { thumb: "img/wall-e-autonomous-vehicle/13-thumb.jpg", full: "img/wall-e-autonomous-vehicle/13.jpg", alt: "The underside of the prototype's chassis with the motor wiring and sensor board" },
      { thumb: "img/wall-e-autonomous-vehicle/14-thumb.jpg", full: "img/wall-e-autonomous-vehicle/14.jpg", alt: "Parts, tools and a component organiser spread across the build table" },
      { thumb: "img/wall-e-autonomous-vehicle/15-thumb.jpg", full: "img/wall-e-autonomous-vehicle/15.jpg", alt: "The prototype next to other robot cars, in front of a chalkboard sketch of WALL-E" }
    ]
  }

  ,{
    id: "raspberry-pi-cnc",
    title: "Raspberry Pi Controlled CNC Machine",
    category: "Graduation project",
    dateLabel: "2014 · B.Sc., Assiut University",
    tags: ["PIC 18F4550", "Raspberry Pi (BCM2835)", "SPI", "Udev Rules", "USB"],
    blurb: "Replaced the USB control interface of an industrial CNC machine, cutting production cost significantly.",
    description: "My electrical engineering graduation project: replacing the proprietary USB interface of an industrial CNC machine with a Raspberry Pi (BCM2835) and a PIC 18F4550, driving the machine over SPI. The replacement kept the machine fully functional while significantly reducing the cost of production.",
    highlights: [
      "Replaced the USB interface on an industrial CNC machine, significantly reducing production cost",
      "Drove the machine from a Raspberry Pi (BCM2835) over SPI via a PIC 18F4550",
      "Wrote udev rules so the controller was recognised and mounted reliably on boot"
    ],
    links: [],
    video: "",
    images: [
      { thumb: "img/raspberry-pi-cnc/01-thumb.jpg", full: "img/raspberry-pi-cnc/01.jpg", alt: "The Raspberry Pi wired through a breadboard into the CNC machine's driver electronics" },
      { thumb: "img/raspberry-pi-cnc/02-thumb.jpg", full: "img/raspberry-pi-cnc/02.jpg", alt: "The CNC gantry and its stepper motors over a sheet of MDF on the bed" },
      { thumb: "img/raspberry-pi-cnc/03-thumb.jpg", full: "img/raspberry-pi-cnc/03.jpg", alt: "The PIC 18F4550 interface board wired into the machine's control electronics" },
      { thumb: "img/raspberry-pi-cnc/04-thumb.jpg", full: "img/raspberry-pi-cnc/04.jpg", alt: "The Raspberry Pi Model B next to a pen for scale" },
      { thumb: "img/raspberry-pi-cnc/05-thumb.jpg", full: "img/raspberry-pi-cnc/05.jpg", alt: "The Raspberry Pi mounted and wired up with its SD card and network cable" },
      { thumb: "img/raspberry-pi-cnc/06-thumb.jpg", full: "img/raspberry-pi-cnc/06.jpg", alt: "An oscilloscope showing the 50 kHz step pulse train driving the machine" },
      { thumb: "img/raspberry-pi-cnc/07-thumb.jpg", full: "img/raspberry-pi-cnc/07.jpg", alt: "The team holding up an MDF panel engraved with Tinkerbell" },
      { thumb: "img/raspberry-pi-cnc/08-thumb.jpg", full: "img/raspberry-pi-cnc/08.jpg", alt: "The finished Tinkerbell engraving, cut on the machine" },
      { thumb: "img/raspberry-pi-cnc/09-thumb.jpg", full: "img/raspberry-pi-cnc/09.jpg", alt: "Three of us with a lion engraved on an MDF panel" },
      { thumb: "img/raspberry-pi-cnc/10-thumb.jpg", full: "img/raspberry-pi-cnc/10.jpg", alt: "A round MDF panel engraved with the KITES logo" },
      { thumb: "img/raspberry-pi-cnc/11-thumb.jpg", full: "img/raspberry-pi-cnc/11.jpg", alt: "The same KITES panel after the cut-out shapes were painted" },
      { thumb: "img/raspberry-pi-cnc/12-thumb.jpg", full: "img/raspberry-pi-cnc/12.jpg", alt: "An “R ♥ M” motif cut out of MDF" }
    ]
  }

  /* ----------------------------------------------------------------------
   * TEMPLATE — copy this block (uncomment it), give it a unique id, and fill
   * it in to add another project. Shows every field, including a video.
   * ----------------------------------------------------------------------
  ,{
    id: "my-next-project",
    title: "My Next Project",
    category: "Side project",
    dateLabel: "2025",
    tags: ["C++", "ESP32", "BLE"],
    blurb: "One-line teaser shown on the project card.",
    description: "A longer description shown when the card is opened.",
    highlights: [
      "Something I built or learned",
      "Another highlight"
    ],
    links: [
      { label: "GitHub", url: "https://github.com/your/repo" },
      { label: "Write-up", url: "https://example.com/post" }
    ],
    video: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
    images: [
      { thumb: "img/my-next-project/01-thumb.jpg", full: "img/my-next-project/01.jpg", alt: "Describe the photo" }
    ]
  }
  */

];
