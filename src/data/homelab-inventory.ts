export interface StorageDevice {
  model: string;
  capacity: string;
  type: string;
}

export interface HomelabMachine {
  name: string;
  type: string;
  role: string;
  status: "Operational" | "Planned" | "[Add status]";
  processor: string;
  memory: string;
  motherboard: string;
  graphics: string;
  operatingSystem: string;
  storage: StorageDevice[];
  services: string[];
  networking?: string[];
  interfaces?: string[];
}

// Values are based on each device's information dump. Bracketed values are
// placeholders for details the owner has not supplied yet.
export const homelabMachines: HomelabMachine[] = [
  {
    name: "LUCIA",
    type: "Headless Server",
    role: "Development",
    processor: "AMD Ryzen 5 2600 Six-Core Processor (6 cores / 12 threads)",
    memory: "16 GB (2 × 8 GB) DDR4-2133",
    motherboard: "ASRock B450M Pro4 Micro ATX AM4",
    graphics: "Sapphire Radeon RX 470 4 GB NITRO+",
    operatingSystem: "Ubuntu 26.04.1 LTS",
    storage: [
      { model: "SanDisk SDSSDA24", capacity: "240 GB", type: "SSD" },
      { model: "ST500DM002-1BD14", capacity: "500 GB", type: "HDD" },
      { model: "WDC WD5000AAKS-0", capacity: "500 GB", type: "HDD" },
    ],
    status: "Operational",
    services: [],
  },
  {
    name: "DIVONA",
    type: "Desktop PC",
    role: "Gaming",
    status: "Operational",
    processor: "AMD Ryzen 7 5800X3D 8-Core Processor (8 cores / 16 threads)",
    memory: "32 GB (4 × 8 GB) DDR4-3200",
    motherboard: "ASUSTeK ROG CROSSHAIR VIII DARK HERO",
    graphics: "AMD Radeon RX 7900 XTX",
    operatingSystem: "Windows 11 Home",
    storage: [
      { model: "Samsung SSD 970 EVO Plus 1TB", capacity: "1 TB", type: "SSD" },
      { model: "KINGSTON SA400S37960G", capacity: "960 GB", type: "SSD" },
      { model: "KINGSTON SA400S37240G", capacity: "240 GB", type: "SSD" },
    ],
    services: [],
  },
  {
    name: "ACIONNA",
    type: "Desktop PC",
    role: "Gaming",
    status: "Operational",
    processor: "AMD Ryzen 7 3700X 8-Core Processor (8 cores / 16 threads)",
    memory: "16 GB (2 × 8 GB) Corsair DDR4-2133",
    motherboard: "ASUSTeK ROG STRIX X570-E GAMING",
    graphics: "AMD Radeon RX 5700 XT",
    operatingSystem: "Windows 11 Home",
    storage: [
      { model: "Samsung SSD 980 1TB", capacity: "1 TB", type: "SSD" },
    ],
    services: [],
  },
  {
    name: "KERRISSA",
    type: "Desktop PC",
    role: "Gaming",
    status: "Operational",
    processor: "AMD Ryzen 5 5500 (6 cores / 12 threads)",
    memory: "16 GB (2 × 8 GB) DDR4-3200, configured at 3200 MT/s",
    motherboard: "Gigabyte B550M AORUS ELITE",
    graphics: "AMD Radeon RX 9060 XT",
    operatingSystem: "Windows 11 Home",
    storage: [
      { model: "KINGSTON SNV3S1000G", capacity: "1 TB", type: "SSD" },
      { model: "CT240BX500SSD1", capacity: "240 GB", type: "SSD" },
    ],
    services: [],
  },
  {
    name: "ATHENA",
    type: "Headless Server",
    role: "Storage Server",
    status: "Planned",
    processor: "AMD Ryzen 3 3200G (4 cores / 4 threads)",
    memory: "1 × Corsair Vengeance LPX 16 GB DDR4-2666",
    motherboard: "Gigabyte B450I AORUS PRO WIFI",
    graphics: "Integrated AMD Radeon Vega 8 Graphics",
    operatingSystem: "TrueNAS Community Edition",
    storage: [
      { model: "Samsung 980", capacity: " 500 GB", type: "SSD" },
      { model: "Seagate IronWolf", capacity: "4 TB", type: "HDD" },
      { model: "Seagate IronWolf", capacity: "4 TB", type: "HDD" },
      { model: "Seagate IronWolf", capacity: "4 TB", type: "HDD" },
      { model: "Seagate IronWolf", capacity: "4 TB", type: "HDD" },
    ],
    services: [
      "RAIDZ2",
      "SMB Filesharing",
      "ZFS Snapshots",
    ],
  },
  {
    name: "ELODIE",
    type: "Headless Server",
    role: "Application Server",
    status: "Planned",
    processor: "Intel Core Ultra 5 245K (6 cores / 12 threads)",
    memory: "2 x 32 GB",
    motherboard: "Gigabyte B860M DS3H WIFI6E",
    graphics: "Integrated Intel UHD Graphics",
    operatingSystem: "",
    storage: [
      { model: "NVMe, 1TB", capacity: "1 TB", type: "SSD" },
      { model: "NVMe, 2TB", capacity: "2 TB", type: "SSD" },
    ],
    services: [
      "Immich",
      "Nextcloud",
      "Bitwarden",
      "2FAS",
      "Forgejo",
      "Joplin",
      "Jellyfin",
      "Paperless-ngx",
      "Vikunja",
      "Mealie",
      "Home Assistant",
      "Caddy",
      "Docker",
    ],
  },
  {
    name: "PIHOLE",
    type: "Raspberry Pi 3 Model B",
    role: "DNS Server/Monitoring",
    status: "Operational",
    processor: "Broadcom BCM2837 64-bit quad-core CPU (ARM Cortex-A53) @ 1.2 GHz",
    memory: "1 GB LPDDR2 SDRAM",
    motherboard: "Raspberry Pi 3 Model B",
    graphics: "Broadcom VideoCore IV",
    operatingSystem: "Debian 13 (Trixie)",
    storage: [],
    services: [
      "Pi-hole",
      "Prometheus",
      "Grafana",
      "Node Exporter",
      "Uptime Kuma",
    ],
    networking: [
      "2.4 GHz 802.11b/g/n Wi-Fi",
      "10/100 Mbps Ethernet",
      "Bluetooth 4.1 and Bluetooth Low Energy",
    ],
    interfaces: [
      "4 × USB 2.0 ports",
      "40-pin GPIO header",
      "Full-size HDMI",
      "CSI camera port",
      "DSI display port",
      "MicroSD card slot",
      "Micro-USB power",
    ],
  },
  {
    name: "Synology DS220j",
    type: "2-bay NAS",
    role: "Backup/Archive",
    status: "Operational",
    processor: "Realtek RTD1296 (4-core, 1.4 GHz)",
    memory: "512 MB DDR4 non-ECC",
    motherboard: "",
    graphics: "",
    operatingSystem: "Synology DiskStation Manager (DSM)",
    storage: [
      { model: "Seagate IronWolf", capacity: "2 TB", type: "HDD" },
      { model: "Seagate IronWolf", capacity: "2 TB", type: "HDD" },
    ],
    services: [
      "RAID 1",
      "Photos"
    ],
    networking: ["1 × Gigabit Ethernet (RJ-45)"],
    interfaces: [
      "2 × USB 3.2 Gen 1 ports",
      "2 × SATA drive bays for 3.5-inch HDDs or 2.5-inch HDDs/SSDs",
    ],
  },
];
