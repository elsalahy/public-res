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
    title: "Falqon Series (MQX4000, MQT4000, MQS4000)",
    category: "Product line",
    dateLabel: "2023 – present · Q*Bird",
    tags: ["Rust", "FPGA", "Embedded Linux", "Yocto", "PetaLinux", "Vivado", "CAN", "I2C", "SPI", "SFP", "mTLS", "Tokio", "Jenkins", "Azure"],
    blurb: "Q*Bird's quantum-secure communication product line: centre hub, user node and optical switch.",
    description: "The Falqon series is Q*Bird's quantum key distribution product line, deployed with customers across Europe. I architected the embedded software shared by all three products — a Rust and embedded Linux platform on Xilinx RFSoC hardware, built with Yocto and PetaLinux on a RAM-based filesystem — and led the firmware for each product in the chain.",
    highlights: [
      "MQX4000 Center Hub: architected and built firmware that runs 24/7 with zero downtime, continuously fetching high-speed ADC data sampled on the FPGA and keeping the optical chain accurately calibrated",
      "MQT4000 User Node: designed a microservice calibration system for precise, real-time control of multiple high-speed DACs and ADCs, with coordinated control of the laser",
      "MQS4000 Optical Switch: designed and implemented a high-density optical-splice path switcher driven over an Ethernet interface",
      "Shared platform: one architecture and design language across the line, with kernel drivers and Rust services on Tokio, Tonic, gRPC and Protocol Buffers",
      "Link monitoring: an SFP transceiver driver built on the SFF-8472 digital diagnostics interface over I2C, reading optical power and transceiver health straight from the module so deployed systems raise alarms on signal loss or a degrading link instead of failing silently",
      "Distributed clock: drivers for the LMK04828B jitter cleaner and LMX2594 PLL/synthesizer, aligning clocks across systems so Q*Bird's patented distributed-clock scheme stays stable in 24/7 operation"
    ],
    links: [
      { label: "Q*Bird products", url: "https://www.q-bird.com/products/" }
    ],
    video: "",
    images: [
      Object.assign({}, PLACEHOLDER, { alt: "Placeholder — add a photo of the Falqon series hardware" })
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
      Object.assign({}, PLACEHOLDER, { alt: "Placeholder — add a photo of the Lightyear Zero or the inverter" })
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
      { label: "Microsoft IoT Show episode", url: "https://learn.microsoft.com/en-us/shows/internet-of-things-show/introduction-to-lorawan-and-the-things-network" }
    ],
    video: [
      { url: "https://youtu.be/aHVi-FglC4Y", label: "Getting started with the Generic Node (The Things Industries)" },
      { url: "https://youtu.be/orhg0_kancg", label: "Deep dive: Generic Node firmware features (The Things Industries)" },
      { url: "https://www.youtube.com/watch?v=HiVEFmhJD7g&t=470s", label: "Innovation Coffee (Arm Software Developers), from my introduction" }
    ],
    images: [
      Object.assign({}, PLACEHOLDER, { alt: "Placeholder — add a photo of the Generic Node device" })
    ]
  }

  ,{
    id: "valeo-hil-test-bench",
    title: "Valeo Hardware-in-the-Loop Test Bench (GM, Audi & Daimler ADAS)",
    category: "Test system",
    dateLabel: "2015 – 2017 · Valeo",
    tags: ["FPGA", "VHDL", "C", "MicroBlaze", "Quad-core", "HIL", "RTOS", "CAN", "FlexRay", "SPI"],
    blurb: "HIL test-bench firmware used to validate driver-assistance products for GM, Audi and Daimler.",
    description: "A hardware-in-the-loop test bench for Valeo's driver-assistance products, developed with GM, Audi and Daimler. The bench simulates vehicle buses and sensor inputs so ADAS firmware can be exercised against realistic scenarios before it reaches a car.",
    highlights: [
      "Developed the SPI bus protocol used in the testing of Valeo Vision products",
      "Developed multiple CAN diagnostics features for ultrasonic parking-assist systems",
      "Developed quad-core compatible firmware, increasing performance by 30%",
      "Optimized software drivers to take advantage of the quad-core system",
      "Optimized the performance of CAN, FlexRay, SPI and Ethernet drivers"
    ],
    links: [],
    video: "",
    images: [
      Object.assign({}, PLACEHOLDER, { alt: "Placeholder — add a photo of the HIL test bench" })
    ]
  }

  ,{
    id: "valeo-radar-sensor",
    title: "Valeo Radar Sensor (Geely & Volvo ADAS)",
    category: "Production ADAS",
    dateLabel: "2015 – 2017 · Valeo",
    tags: ["Java", "CAN", "Diagnostics", "UDS ISO 14229", "AUTOSAR", "HIL", "MCDC"],
    blurb: "Requirements validation for radar sensors shipping in Geely and Volvo production cars.",
    description: "Validation of Valeo radar sensors destined for Geely and Volvo production vehicles, working against the customers' functional requirements and the UDS diagnostics standard.",
    highlights: [
      "Used the UDS ISO 14229 standard to validate the Geely and Volvo functional requirements",
      "Validated requirements for radar sensors that shipped in production cars"
    ],
    links: [],
    video: "",
    images: [
      Object.assign({}, PLACEHOLDER, { alt: "Placeholder — add a photo related to the radar sensor work" })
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
      Object.assign({}, PLACEHOLDER, { alt: "Placeholder — add a photo of the WALL-E robot car" }),
      Object.assign({}, PLACEHOLDER, { alt: "Placeholder — add another WALL-E photo" })
    ]
  }

  ,{
    id: "wims-where-is-my-stuff",
    title: "WIMS (Where Is My Stuff)",
    category: "Hackathon",
    dateLabel: "2015 · Cairo Maker Hackathon",
    tags: ["nRF24L01", "HC-05", "Bluetooth", "Low power"],
    blurb: "Low-cost wireless tags that remind you where your belongings are — 4th place at the Cairo Maker Hackathon.",
    description: "WIMS (short for “Where Is My Stuff”) is a set of low-cost, low-power wireless tags you attach to everyday belongings. Three transceiver modules talk to each other to keep track of the tags, alerting you with a sound or a phone notification when something is left behind. It placed 4th at the Cairo Maker Hackathon.",
    highlights: [
      "Used three wireless transceiver modules communicating with each other to track tagged belongings",
      "Kept the tags low-cost and low-power so they could run unattended on everyday items",
      "Alerted the user by sounding an alarm or notifying them on mobile over Bluetooth",
      "4th place, Cairo Maker Hackathon (2015)"
    ],
    links: [],
    video: "",
    images: [
      Object.assign({}, PLACEHOLDER, { alt: "Placeholder — add a photo of the WIMS tags or the hackathon" })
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
      Object.assign({}, PLACEHOLDER, { alt: "Placeholder — add a photo of the CNC machine or controller" })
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
