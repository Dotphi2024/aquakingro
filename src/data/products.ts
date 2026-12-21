export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductData {
  slug: string;
  phpPath: string;
  pageTitle: string;
  breadcrumbLabel: string;
  heading: string;
  galleryImages: ProductImage[];
  description: string;
  specs: string[];
  specNote: string;
  sideImage: ProductImage;
}

export const SIDEBAR_PRODUCTS: { label: string; href: string; slug: string }[] = [
  { label: "Diamond 9 Ltr", href: "/diamond-nine-ltr.php", slug: "diamond-nine-ltr" },
  { label: "Diamond 12 Ltr", href: "/diamond-twelve-ltr.php", slug: "diamond-twelve-ltr" },
  { label: "Diamond Alpha", href: "/diamond-alfa.php", slug: "diamond-alfa" },
  { label: "Diamond Legend", href: "/diamond-legend.php", slug: "diamond-legend" },
  { label: "Diamond Multi Life", href: "/diamond-multi-life.php", slug: "diamond-multi-life" },
  { label: "Diamond Regal", href: "/diamond-regal.php", slug: "diamond-regal" },
  { label: "Daiomnd Duke", href: "/diamond-duck.php", slug: "diamond-duck" },
  { label: "Gold UV + UF", href: "/gold-uv-uf.php", slug: "gold-uv-uf" },
  { label: "Gold Aqua Crux", href: "/gold-aqua-crux.php", slug: "gold-aqua-crux" },
  { label: "Gold Grand +", href: "/gold-grand-plus.php", slug: "gold-grand-plus" },
  { label: "Gold Alfa", href: "/gold-alfa.php", slug: "gold-alfa" },
  { label: "Gold Aqua", href: "/gold-aqua.php", slug: "gold-aqua" },
  { label: "Gold Aqua Eleven", href: "/gold-aqua-eleven.php", slug: "gold-aqua-eleven" },
  { label: "Gold C9", href: "/gold-c9.php", slug: "gold-c9" },
  { label: "25 ltr RO Plant", href: "/25-ltr-ro-plant.php", slug: "25-ltr-ro-plant" },
  { label: "50 lph RO Plant", href: "/50-lph-ro-plant.php", slug: "50-lph-ro-plant" },
];

export const PRODUCTS: ProductData[] = [
  {
    "slug": "gold-uv-uf",
    "phpPath": "/gold-uv-uf.php",
    "pageTitle": "Gold UV + UF",
    "breadcrumbLabel": "Gold UV + UF",
    "heading": "Gold UV + UF",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/gold_uv_banner.jpg",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Gold UV",
      "Power Rating : 24 VDC",
      "Features : UV + UF + CU",
      "MRP : 6500/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold_uv_banner-2.png",
      "alt": ""
    }
  },
  {
    "slug": "gold-aqua-crux",
    "phpPath": "/gold-aqua-crux.php",
    "pageTitle": "Gold Aqua Crux",
    "breadcrumbLabel": "Gold Aqua Crux",
    "heading": "Gold Aqua Crux",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/gold-aqua-crux.jpg",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Gold Aqua Crux",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 12 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted Table Top",
      "Features : UV + UF + UF + CU + TDS + ALK",
      "MRP : 14,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "gold-grand-plus",
    "phpPath": "/gold-grand-plus.php",
    "pageTitle": "Gold Grand Plus",
    "breadcrumbLabel": "Gold Grand Plus",
    "heading": "Gold Grand Plus",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/gold-grand-plus.png",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Gold Grand Plus",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 12 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UV + UF + TDS + ALK",
      "MRP : 11,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "gold-alfa",
    "phpPath": "/gold-alfa.php",
    "pageTitle": "GOld Alfa",
    "breadcrumbLabel": "GOld Alfa",
    "heading": "GOld Alfa",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/gold-alfa.jpg",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : GOld Alfa",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 12 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UV + UF + TDS + ALK",
      "MRP : 13,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "gold-aqua",
    "phpPath": "/gold-aqua.php",
    "pageTitle": "Gold Aqua",
    "breadcrumbLabel": "Gold Aqua",
    "heading": "Gold Aqua",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/gold-aqua.jpg",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Gold Aqua",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 12 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UV + UF + TDS + ALK",
      "MRP : 13,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "gold-aqua-eleven",
    "phpPath": "/gold-aqua-eleven.php",
    "pageTitle": "GOld Aqua Eleven",
    "breadcrumbLabel": "GOld Aqua Eleven",
    "heading": "GOld Aqua Eleven",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/gold-aqua-11.jpg",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : GOld Aqua Eleven",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 12 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UV + UF + TDS + ALK",
      "MRP : 14,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "gold-c9",
    "phpPath": "/gold-c9.php",
    "pageTitle": "Gold C9",
    "breadcrumbLabel": "Gold",
    "heading": "Gold C9",
    "galleryImages": [
      {
        "src": "/assets/img/products/Gold-C9.jpg",
        "alt": "25ltr RO Plant"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 25Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Gold C9",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 25 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UF + TDS + ALK",
      "MRP : 11,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "diamond-nine-ltr",
    "phpPath": "/diamond-nine-ltr.php",
    "pageTitle": "Diamond",
    "breadcrumbLabel": "Diamond",
    "heading": "Diamond",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/diamond-nine-ltr1.jpg",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Diamond",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 9 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UF + TDS + ALK",
      "MRP : 16,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "diamond-alfa",
    "phpPath": "/diamond-alfa.php",
    "pageTitle": "Diamond Alfa",
    "breadcrumbLabel": "Diamond Alfa",
    "heading": "Diamond Alfa",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/diamond/diamond-alfa.png",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Diamond Alfa",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 12 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UV + CU + UF + TDS + ALK",
      "MRP : 14,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "diamond-twelve-ltr",
    "phpPath": "/diamond-twelve-ltr.php",
    "pageTitle": "Diamond 12 ltr",
    "breadcrumbLabel": "Diamond 12 ltr",
    "heading": "Diamond 12 ltr",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/diamond/diamond-12-ltr.png",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Diamond 12 ltr",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 12 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : UV + UF",
      "MRP : 9,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "diamond-legend",
    "phpPath": "/diamond-legend.php",
    "pageTitle": "Diamond Legend",
    "breadcrumbLabel": "Diamond Legend",
    "heading": "Diamond Legend",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/diamond/diamond-legend.png",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Diamond Legend",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 12 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UV + UF + TDS + ALK",
      "MRP : 15,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "diamond-multi-life",
    "phpPath": "/diamond-multi-life.php",
    "pageTitle": "Diamond Multi Life",
    "breadcrumbLabel": "Diamond Multi Life",
    "heading": "Diamond Multi Life",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/diamond/diamond-multi-life.png",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Diamond Multi Life",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 12 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UV + UF + TDS + ALK",
      "MRP : 14,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "diamond-regal",
    "phpPath": "/diamond-regal.php",
    "pageTitle": "Diamond Regal",
    "breadcrumbLabel": "Diamond Regal",
    "heading": "Diamond Regal",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/diamond/diamond-regal.png",
        "alt": "Gold uv"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 12Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Diamond Regal",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 12 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UV + UF + TDS + ALK",
      "MRP : 14,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "diamond-duck",
    "phpPath": "/diamond-duck.php",
    "pageTitle": "Daiomnd Duke",
    "breadcrumbLabel": "Diamond",
    "heading": "Daiomnd Duke",
    "galleryImages": [
      {
        "src": "/assets/img/products/Daiomnd-Duke.jpg",
        "alt": "Daiomnd Duke"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier has a capacity of 25Ltr ,so as to ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : Daiomnd Duke",
      "Purification Capacity : 15 ltr/ hrs",
      "Tank Capacity : 25 Ltr",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UF + TDS + ALK",
      "MRP : 13,999/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "25-ltr-ro-plant",
    "phpPath": "/25-ltr-ro-plant.php",
    "pageTitle": "25 ltr RO Plant",
    "breadcrumbLabel": "Diamond",
    "heading": "25 ltr RO Plant",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/25ltr RO Plant.jpg",
        "alt": "25ltr RO Plant"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : 25 ltr RO Plant",
      "Purification Capacity : 25 ltr/ hrs",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UV + TDS",
      "MRP : 13,500/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  },
  {
    "slug": "50-lph-ro-plant",
    "phpPath": "/50-lph-ro-plant.php",
    "pageTitle": "50 lph RO Plant",
    "breadcrumbLabel": "50 lph RO Plant",
    "heading": "50 lph RO Plant",
    "galleryImages": [
      {
        "src": "/assets/img/products/gold/50-Plant.jpg",
        "alt": "50ltr RO Plant"
      },
      {
        "src": "/assets/img/products/gold/water-banner.jpg",
        "alt": "hope-Image"
      }
    ],
    "description": "This water purifier ensure continuous supply of purified water even when there is no electricity or running tap water. With a fully automatic operation, this purifier begins the purification process when the water level falls below maximum. It automatically stops when the tank is full or when there is no inlet supply of water.The consumables including the pre-sediment filter,pre-carbon filter,ultra violet chamber, RO membrane & filter will not covered under warranty ,Only electric parts covered warranty. Installation charges are 500/-in all over India. TERMS AND CONDITION 1) Installation provided by seller, charges Paid by customer .if customer will install by third party so warranty will avoid (withdrawal) . 2) Membranes and filter is not cover in warranty (Filters are Consumables, Get Blocked or Choked Because of Water Only. If Water Quality is Good Filters Life will be More, If Water Quality is Bad (More Turbidity or More TDS) . 3) RO Membrane will cover standard TDS of water . 4) Water Purifies body color may be differ against Shaw on website. 5) Warranty cover for 6 month (PUMP , SMPS)",
    "specs": [
      "Model : 50 LPH RO Plant",
      "Purification Capacity : 50 ltr/ hrs",
      "Power Rating : 24 V DC",
      "Installation : Well Mounted/Table Top",
      "Features : RO + UV + TDS",
      "MRP : 23,000/-"
    ],
    "specNote": "(Efficient Removal of Bacteria, Viruses & Dust)",
    "sideImage": {
      "src": "/assets/img/products/gold/gold-aqua-crux.png",
      "alt": ""
    }
  }
];

export function getProductBySlug(slug: string): ProductData | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
