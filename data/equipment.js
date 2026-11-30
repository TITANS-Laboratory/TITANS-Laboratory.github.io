// Auto-generated data file — Lab equipment
// Each entry: { name, thumbnail, specs (object), notes, quantity }
// specs is optional and only shown if provided; use whichever keys apply.

window.EQUIPMENT = [
  {
    "category": "AI Computing & Servers",
    "items": [
      {
        "name": "Dell Precision 7875 Tower Workstation",
        "thumbnail": "dell-precision-7875.png",
        "quantity": 1,
        "specs": {
          "CPU": "AMD Ryzen Threadripper PRO 7955WX (16C / 32T, up to 5.3 GHz)",
          "RAM": "256 GB DDR5 ECC (8 × 32 GB Kingston DIMM, 5600 MHz / PC5-44800)",
          "GPU": "2 × NVIDIA RTX PRO 6000 Blackwell Max-Q (96 GB GDDR7 each)",
          "Storage": "4 TB NVMe SSD"
        },
        "notes": "Primary AI computing server."
      },
      {
        "name": "NSF NAIRR Pilot Allocation — NCSA Delta",
        "thumbnail": "nairr-delta.jpg",
        "quantity": 1,
        "specs": {
          "Compute": "10,000 GPU-hours on NCSA Delta"
        },
        "notes": "National high-performance computing resource for large-scale transformer training, adversarial privacy testing, and foundation model evaluation."
      },
      {
        "name": "Mac Studio (Z1U4)",
        "thumbnail": "mac_studio.png",   // ← add the image to images/equipmentpic/, then uncomment
        "quantity": 2,
        "specs": {
          "CPU": "Apple M5 Max (18-core CPU / 40-core GPU)",
          "RAM": "128 GB unified memory",
          "Storage": "1 TB SSD"
        },
        "notes": "Software development, on-device model experimentation, and cybersecurity analysis."
      }
    ]
  },
  {
    "category": "Blockchain & Distributed Systems Testbed",
    "items": [
      {
        "name": "Synology DiskStation DS223j NAS",
        "thumbnail": "synology-ds223j.png",
        "quantity": 1,
        "specs": {
          "Storage": "2 × 4 TB Synology HAT3300 Plus enterprise HDDs"
        },
        "notes": "Centralized research data storage and dataset management."
      },
      {
        "name": "Raspberry Pi 4 (8 GB)",
        "thumbnail": "raspberry-pi-4.png",
        "quantity": 3,
        "notes": "Blockchain networks, distributed consensus, edge computing."
      },
      {
        "name": "Raspberry Pi 5 (4 GB)",
        "thumbnail": "raspberry-pi-5.png",
        "quantity": 2,
        "notes": "Blockchain networks, distributed consensus, edge computing."
      },
      {
        "name": "Raspberry Pi Zero W",
        "thumbnail": "raspberry-pi-zero-w.png",
        "quantity": 5,
        "notes": "Embedded compute nodes for IoT security research."
      }
    ]
  },
  {
    "category": "Embedded & IoT Platforms",
    "items": [
      {
        "name": "Arduino Nano 33 BLE Sense Rev2 (with Headers)",
        "thumbnail": "arduino-nano-33-ble.png",
        "quantity": 2,
        "notes": "AI microcontroller with onboard sensors and Bluetooth — supports wearables, gesture and voice recognition. MFG #ABX00070."
      },
      {
        "name": "Arduino Nano ESP32 (without Headers)",
        "thumbnail": "arduino-nano-esp32.png",
        "quantity": 1,
        "specs": {
          "MCU": "ESP32-S3"
        },
        "notes": "USB-C, Wi-Fi, Bluetooth, HID support, MicroPython compatible. MFG #ABX00092."
      },
      {
        "name": "EEG Neurofeedback Headband",
        "thumbnail": "eeg-headband.png",
        "quantity": 1,
        "notes": "Brain-computer interface research and cognitive state assessment."
      },
      {
        "name": "Freenove 4WD Autonomous Vehicle Development Kit",
        "thumbnail": "freenove-4wd.png",
        "quantity": 1,
        "notes": "Programmable wireless control, ultrasonic sensing, line tracking, obstacle avoidance."
      }
    ]
  },
  {
    "category": "Personal Computing & Peripherals",
    "items": [
      {
        "name": "Dell Pro Max 16 Laptop (MC16255)",
        "thumbnail": "dell-pro-max-16.png",
        "quantity": 1,
        "specs": {
          "CPU": "AMD Ryzen AI 9 HX PRO 370 (45W)",
          "RAM": "32 GB LPDDR5x 8000 MT/s",
          "GPU": "NVIDIA RTX PRO 1000 Blackwell (8 GB GDDR7)",
          "Storage": "1 TB Performance SSD (SED Ready)"
        },
      },
      {
        "name": "Dell Performance Dock (WD19DCS)",
        "thumbnail": "dell-wd19dcs.png",
        "quantity": 2,
        "notes": "210 W power delivery with 3-year hardware service."
      },
      {
        "name": "Lenovo Legion R34w-30 Curved LED Monitor",
        "thumbnail": "lenovo-r34w.png",
        "quantity": 2,
        "notes": "34\" curved display with HDR support. MFG #67C7GACBUS."
      },
    //   {
    //     "name": "Dell Webcam WB3023 (2K QHD)",
    //     "thumbnail": "dell-wb3023.jpg",
    //     "quantity": 2,
    //     "notes": "2K QHD video for research meetings and demonstrations."
    //   },
    //   {
    //     "name": "Dell Premier Collaboration Keyboard & Mouse (KM900)",
    //     "thumbnail": "dell-km900.jpg",
    //     "quantity": 1,
    //     "notes": "Wireless keyboard and mouse set for research workstation."
    //   },
      {
        "name": "Apple iPad Pro 12.9\" (256 GB) with Apple Pencil",
        "thumbnail": "ipad-pro.png",
        "quantity": 1,
        "notes": "Mobile app development, interactive visualization, HCI studies."
      }
    ]
  },
  {
    "category": "Lab Infrastructure",
    "items": [
      {
        "name": "HAPPRUN Smart Projector",
        "thumbnail": "happrun-projector.png",
        "quantity": 1,
        "notes": "1500 ANSI lumens, 4K decoding, Wi-Fi 6, Bluetooth 5.2, auto focus, Dolby Audio."
      },
      {
        "name": "Epson EcoTank ET-4800 Multifunction Printer",
        "thumbnail": "epson-et4800.png",
        "quantity": 1,
        "notes": "Research documentation and instructional materials."
      },
      {
        "name": "Fellowes 99Ci Cross-Cut Shredder",
        "thumbnail": "fellowes-99ci.png",
        "quantity": 1,
        "notes": "Secure disposal of confidential research documents."
      },
      {
        "name": "Quntis Monitor Light Bar",
        "thumbnail": "quntis-lamp.png",
        "quantity": 1,
        "notes": "Auto-dimming light bar with touch control. MFG #LI-HY-0214-BK."
      }
    //   {
    //     "name": "Akeshan 9L Ultrasonic Cool Mist Humidifier",
    //     "thumbnail": "akeshan-humidifier.jpg",
    //     "quantity": 1,
    //     "notes": "Maintains stable humidity to protect sensitive electronics."
    //   },
    //   {
    //     "name": "Peg Board",
    //     "thumbnail": "peg-board.jpg",
    //     "quantity": 1,
    //     "notes": "Lab organization for cables, tools, and accessories."
    //   }
    ]
  }
];