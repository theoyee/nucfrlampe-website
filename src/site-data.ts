export const unionName =
  "National Union of Chemical, Footwear, Rubber, Leather and Non-Metallic Products Employees";

// export const sectors = [
//   {
//     slug: "chemical",
//     name: "Chemical",
//     icon: "flask",
//     description:
//       "Workers and workplaces across the chemical products industry.",
//   },
//   {
//     slug: "footwear",
//     name: "Footwear",
//     icon: "shoe",
//     description: "The people and workplaces involved in footwear production.",
//   },
//   {
//     slug: "rubber",
//     name: "Rubber",
//     icon: "rubber",
//     description: "Workers and enterprises within the rubber products industry.",
//   },
//   {
//     slug: "leather",
//     name: "Leather",
//     icon: "leather",
//     description: "The workforce and activities within the leather industry.",
//   },
//   {
//     slug: "non-metallic-products",
//     name: "Non-metallic products",
//     icon: "layers",
//     description: "Workers across the non-metallic products industry.",
//   },
// ] as const;

export const sectors = [
  {
    slug: "chemical",
    name: "Chemical",
    icon: "flask",
    description:
      "Workers and workplaces across Nigeria's chemical manufacturing and allied products industry.",
    overview:
      "The chemical sector supports manufacturing, agriculture, construction, pharmaceuticals, household products and other industrial activities. It includes the production and processing of industrial chemicals, paints, detergents, resins and chemical raw materials.",
    activities: [
      "Industrial and specialty chemical production",
      "Paints, coatings and resins manufacturing",
      "Soap, detergent and household chemical production",
      "Fertilizer and agricultural chemical production",
      "Industrial gases and chemical raw materials",
    ],
    companies: [
      {
        name: "African Industries Group",
        location: "Lagos, Nigeria",
        products:
          "Sulphuric acid, sodium silicate, aluminium sulphate and industrial gases",
        website: "https://www.africanindustries.com/businesses/chemicals/",
      },
      {
        name: "Chemical and Allied Products Plc (CAP)",
        location: "Ikeja, Lagos",
        products: "Decorative paints, coatings and allied chemical products",
      },
      {
        name: "Integrated Chemical Industries Limited",
        location: "Emene, Enugu",
        products: "Resins and chemicals for the paint industry",
        website: "https://www.intecil.com/about.php",
      },
      {
        name: "BASF West Africa Limited",
        location: "Ilupeju, Lagos",
        products: "Industrial and specialty chemical products",
      },
      {
        name: "Ekwoda Chemicals Nigeria Limited",
        location: "Okota, Lagos",
        products: "Industrial acids, solvents and chemical raw materials",
      },
    ],
  },
  {
    slug: "footwear",
    name: "Footwear",
    icon: "shoe",
    description:
      "The people and workplaces involved in footwear production and related manufacturing activities.",
    overview:
      "The footwear sector covers the design, processing, manufacture and finishing of shoes, sandals, slippers, boots and other footwear products. It involves leather, textiles, EVA, rubber, plastics and other footwear materials.",
    activities: [
      "Industrial and safety footwear production",
      "Leather shoe manufacturing",
      "Sandals, slippers and flip-flops production",
      "Footwear design and finishing",
      "Shoe components and sole manufacturing",
    ],
    companies: [
      {
        name: "APIN Footwear Limited",
        location: "Jogana, Kano",
        products: "EVA slippers, sandals and flip-flops",
        website: "https://www.apin-footwear.com/",
      },
      {
        name: "Yikodeen Footwear Limited",
        location: "Ejigbo, Lagos",
        products:
          "Safety boots, combat boots, formal shoes and industrial footwear",
        website: "https://yikodeen.com/",
      },
      {
        name: "Global Smartfit Nigeria Limited",
        location: "Ojo, Lagos",
        products: "Sneakers, loafers, heels, school shoes and other footwear",
      },
      {
        name: "Alooms Shoe Production",
        location: "Ketu, Lagos",
        products: "Bespoke shoes, slippers and sandals",
      },
      {
        name: "AnselFac Manufacturing Company",
        location: "Magodo, Lagos",
        products: "Sandals and slippers",
      },
    ],
  },
  {
    slug: "rubber",
    name: "Rubber",
    icon: "rubber",
    description:
      "Workers and enterprises involved in natural rubber processing and rubber products manufacturing.",
    overview:
      "The rubber sector encompasses natural rubber cultivation, processing and the manufacture of rubber-based products. Its activities support automotive, construction, healthcare, footwear and other industrial value chains.",
    activities: [
      "Natural rubber cultivation and processing",
      "Rubber sheets and crumb rubber production",
      "Rubber foam and related products",
      "Industrial rubber components",
      "Rubber-based consumer and industrial goods",
    ],
    companies: [
      {
        name: "Enghuat Industries Limited",
        location: "Sapele, Delta State",
        products: "Natural rubber, crumb rubber and rubber wood products",
        website: "https://www.enghuatindustries.com/",
      },
      {
        name: "Okomu Oil Palm Company Plc",
        location: "Edo State",
        products: "Natural rubber and technically specified rubber",
        website: "https://okomunigeria.com/rubber-products/",
      },
      {
        name: "Imoniyame Holdings Limited",
        location: "Nigeria",
        products: "Natural rubber processing, crumb rubber and rubber exports",
        website: "https://imoniyame.com/about/",
      },
      {
        name: "Vitafoam Nigeria Plc",
        location: "Ikeja, Lagos",
        products: "Flexible, reconstituted and rigid foam products",
        website: "https://www.vitafoamng.com/",
      },
      {
        name: "Sacvin (Nigeria) Limited",
        location: "Lagos",
        products: "Rubber products manufacturing",
      },
    ],
  },
  {
    slug: "leather",
    name: "Leather",
    icon: "leather",
    description:
      "The workforce and industrial activities within Nigeria's leather processing and manufacturing industry.",
    overview:
      "The leather sector covers the processing of animal hides and skins into usable leather, alongside the manufacture of leather goods and related products. It supports footwear, fashion, upholstery and other manufacturing industries.",
    activities: [
      "Raw hide and skin processing",
      "Leather tanning and finishing",
      "Leather treatment and dyeing",
      "Leather footwear production",
      "Leather bags, accessories and other goods",
    ],
    companies: [
      {
        name: "Z-Tannery Limited",
        location: "Challawa Industrial Estate, Kano",
        products: "Semi-processed leather, wet blue leather and crust leather",
        website: "https://www.ztannery.net/",
      },
      {
        name: "Akkad Tanning Company Limited",
        location: "Sharada Industrial Estate, Kano",
        products: "Leather tanning and processing",
      },
      {
        name: "Leather Techniques Limited",
        location: "Kumbotso, Kano",
        products:
          "Processed leather, including full-grain, lining and suede leather",
        website: "https://www.leatherworkinggroup.com/",
      },
      {
        name: "Imam Poly Products",
        location: "Sharada, Kano",
        products: "Leather and hide tanning and finishing",
      },
      {
        name: "Captain & Adam Leather Craftsmen",
        location: "Kano",
        products: "Leather craftsmanship and leather goods",
      },
    ],
  },
  {
    slug: "non-metallic-products",
    name: "Non-metallic products",
    icon: "layers",
    description:
      "Workers across Nigeria's cement, glass, ceramics and other non-metallic mineral products industries.",
    overview:
      "The non-metallic products sector includes manufacturing activities that transform mineral-based raw materials into cement, glass, ceramics, tiles and other construction and industrial materials.",
    activities: [
      "Cement and concrete-related manufacturing",
      "Glass production and processing",
      "Ceramic tiles and sanitary ware",
      "Building and construction materials",
      "Industrial mineral processing",
    ],
    companies: [
      {
        name: "Dangote Cement Plc",
        location: "Lagos and multiple production locations",
        products: "Cement and related building materials",
        website: "https://www.dangotecement.com/",
      },
      {
        name: "BUA Cement Plc",
        location: "Lagos and multiple production locations",
        products: "Cement and related products",
        website: "https://www.buacement.com/",
      },
      {
        name: "Lafarge Africa Plc",
        location: "Lagos and multiple production locations",
        products: "Cement and building solutions",
        website: "https://www.lafarge.com.ng/",
      },
      {
        name: "Beta Glass Plc",
        location: "Lagos",
        products: "Glass containers and packaging",
        website: "https://www.betaglass.com/",
      },
      {
        name: "Ardagh Glass Packaging Nigeria Limited",
        location: "Aba, Abia State",
        products: "Glass packaging manufacturing",
      },
      {
        name: "HBM Nigeria Plc",
        location: "Sagamu, Ewekoro, Ashaka and Mfamosing",
        products: "Cement and building materials",
        website: "https://www.hbmngplc.com/",
      },
    ],
  },
] as const;

export const nav = [
  { label: "About", href: "/about/" },
  { label: "Sectors", href: "/#sectors" },
  { label: "Member services", href: "/member-services/" },
  { label: "Branches & zones", href: "/branches/" },
  { label: "Newsroom", href: "/newsroom/" },
  { label: "Resources", href: "/resources/" },
];

export const actions = [
  {
    label: "Verify membership",
    href: "/verify/",
    icon: "shield",
    text: "Check your union membership status.",
  },
  {
    label: "Find my branch",
    href: "/branches/",
    icon: "pin",
    text: "Find local branch and zone contacts.",
  },
  {
    label: "Report a workplace issue",
    href: "/report/",
    icon: "alert",
    text: "Find out how to raise a concern.",
  },
  {
    label: "Circulars & agreements",
    href: "/resources/",
    icon: "files",
    text: "Find official notices and documents.",
  },
] as const;

export const routes = [
  ...nav,
  ...actions.filter(
    (action) => action.href !== "/branches/" && action.href !== "/resources/",
  ),
  ...sectors.map((sector) => ({
    label: sector.name,
    href: `/sectors/${sector.slug}/`,
  })),
  { label: "Member login", href: "/member-login/" },
  { label: "Featured article", href: "/newsroom/featured/" },
  { label: "Contact", href: "/contact/" },
  { label: "Accessibility", href: "/accessibility/" },
  { label: "Privacy", href: "/privacy/" },
];

export const notices = [
  {
    type: "Circular",
    title: "[PLACEHOLDER] Circular title",
    date: "[PLACEHOLDER] Date",
  },
  {
    type: "Notice",
    title: "[PLACEHOLDER] Notice title",
    date: "[PLACEHOLDER] Date",
  },
  {
    type: "Agreement",
    title: "[PLACEHOLDER] Agreement title",
    date: "[PLACEHOLDER] Date",
  },
];

export const newsCategories = [
  "All",
  "Union News",
  "Press Releases",
  "Industrial Relations",
  "Events",
  "Announcements",
] as const;

export const newsArticles = [
  {
    slug: "featured-union-update",
    category: "Union News",
    title: "[PLACEHOLDER] Latest national union development",
    excerpt:
      "[PLACEHOLDER] Add a concise introduction to the latest development, explaining what happened and why it matters to union members.",
    date: "[PUBLICATION DATE]",
    author: "NUCFRLANMPE Secretariat",
    image: "/union-news.webp",
    featured: true,
    content: [
      "[PLACEHOLDER] Introduce the development and provide the relevant background.",
      "[PLACEHOLDER] Explain the union's position, actions and any relevant outcomes.",
      "[PLACEHOLDER] Include verified statements, dates, locations and information for members.",
    ],
  },
  {
    slug: "national-secretariat-announcement",
    category: "Announcements",
    title: "[PLACEHOLDER] Announcement from the National Secretariat",
    excerpt:
      "[PLACEHOLDER] Summary of an official announcement issued by the National Secretariat.",
    date: "[PUBLICATION DATE]",
    author: "NUCFRLANMPE Secretariat",
    image: "/union-news.webp",
    featured: false,
    content: [
      "[PLACEHOLDER] Official announcement details.",
      "[PLACEHOLDER] Further information and instructions for members.",
    ],
  },
  {
    slug: "industrial-relations-update",
    category: "Industrial Relations",
    title: "[PLACEHOLDER] Industrial relations and workers' welfare update",
    excerpt:
      "[PLACEHOLDER] Report on a verified industrial relations development affecting workers.",
    date: "[PUBLICATION DATE]",
    author: "NUCFRLANMPE Secretariat",
    image: "/union-news.webp",
    featured: false,
    content: [
      "[PLACEHOLDER] Background to the industrial relations development.",
      "[PLACEHOLDER] Verified information about the union's involvement.",
    ],
  },
  {
    slug: "union-press-statement",
    category: "Press Releases",
    title: "[PLACEHOLDER] Official union press statement",
    excerpt:
      "[PLACEHOLDER] A short introduction to an official statement released by the union.",
    date: "[PUBLICATION DATE]",
    author: "NUCFRLANMPE Secretariat",
    image: "/union-news.webp",
    featured: false,
    content: [
      "[PLACEHOLDER] Full press statement.",
      "[PLACEHOLDER] Additional verified context.",
    ],
  },
  {
    slug: "union-event-report",
    category: "Events",
    title: "[PLACEHOLDER] Union meeting, conference or event report",
    excerpt:
      "[PLACEHOLDER] A report covering an official union event, its activities and outcomes.",
    date: "[PUBLICATION DATE]",
    author: "NUCFRLANMPE Secretariat",
    image: "/union-news.webp",
    featured: false,
    content: [
      "[PLACEHOLDER] Event overview, location and date.",
      "[PLACEHOLDER] Key discussions and verified outcomes.",
    ],
  },
];

// search data

export const searchIndex = [
  // Main pages
  {
    label: "Home",
    href: "/",
    keywords: "homepage welcome union NUCFRLANMPE",
    content:
      "National Union of Chemical Footwear Rubber Leather and Non-Metallic Products Employees",
  },
  {
    label: "About the Union",
    href: "/about/",
    keywords: "history background organisation mission",
    content:
      "Founded in 1996 through the merger of unions. Peace and Labour Justice.",
  },
  {
    label: "Leadership",
    href: "/leadership/",
    keywords: "president general secretary executives officials",
    content: "Union leadership and national officers.",
  },
  {
    label: "Newsroom",
    href: "/newsroom/",
    keywords: "news announcements press releases notices",
    content: "Latest union news official statements and announcements.",
  },
  {
    label: "Contact",
    href: "/contact/",
    keywords: "email phone address location enquiries",
    content: "Contact the union secretariat.",
  },

  // Sectors
  {
    label: "Chemical Sector",
    href: "/sectors/chemical/",
    keywords: "chemical industry manufacturing factories workers",
    content: "Workers in Nigeria's chemical manufacturing industry.",
  },
  {
    label: "Footwear Sector",
    href: "/sectors/footwear/",
    keywords: "footwear shoes leather manufacturing",
    content: "Footwear production and manufacturing employees.",
  },
  {
    label: "Rubber Sector",
    href: "/sectors/rubber/",
    keywords: "rubber tyres industrial products manufacturing",
    content: "Rubber processing and industrial production.",
  },
  {
    label: "Leather Sector",
    href: "/sectors/leather/",
    keywords: "leather processing tanning products",
    content: "Leather processing and manufacturing employees.",
  },
  {
    label: "Non-Metallic Products Sector",
    href: "/sectors/non-metallic-products/",
    keywords: "cement glass ceramics minerals",
    content: "Non-metallic products and related industries.",
  },

  // Services
  {
    label: "Membership",
    href: "/membership/",
    keywords: "join register membership workers",
    content: "Union membership and worker representation.",
  },
  {
    label: "Branches",
    href: "/branches/",
    keywords: "state branches locations offices",
    content: "Union branches and their locations.",
  },
];
