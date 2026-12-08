export type Locale = "en" | "sr";

export interface NavItem {
  label: string;
  href: string;
}

export interface StoryStep {
  step: string;
  eyebrow: string;
  heading: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface NearbyPlace {
  id: string;
  name: string;
  category: string;
  description: string;
  walkMinutes: number;
  driveMinutes: number;
}

export interface TeaserBlock {
  id: string;
  label: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
}

export interface GallerySlide {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface InstallmentStep {
  percentage: string;
  title: string;
  milestone: string;
}

export interface SiteContent {
  brand: {
    name: string;
    tagline: string;
    phone: string;
    email: string;
    address: string;
  };
  preloader: {
    label: string;
  };
  header: {
    inquireLabel: string;
    menuLabel: string;
    closeLabel: string;
    menuItems: NavItem[];
  };
  hero: {
    title: string;
    subtitle: string;
    scrollCue: string;
    desktopImage: string;
    mobileImage: string;
    imageAlt: string;
    /** Optional looping hero video. Missing files fall back to the image. */
    videoDesktop: string;
    videoMobile: string;
    /** "light" = pale video (dark text, no dark overlay); "dark" = dark video. */
    videoTone: "light" | "dark";
  };
  story: {
    backgroundImage: string;
    imageAlt: string;
    steps: StoryStep[];
  };
  location: {
    sectionLabel: string;
    heading: string;
    intro: string;
    desktopImage: string;
    mobileImage: string;
    imageAlt: string;
    walkLabel: string;
    driveLabel: string;
    minutesUnit: string;
    places: NearbyPlace[];
  };
  teasers: {
    residences: TeaserBlock;
    business: TeaserBlock;
  };
  roots: {
    heading: string;
    line: string;
    ctaLabel: string;
    ctaHref: string;
    images: [
      { src: string; alt: string },
      { src: string; alt: string },
    ];
  };
  amenities: {
    sectionLabel: string;
    heading: string;
    body: string;
    highlights: string[];
    desktopImage: string;
    mobileImage: string;
    imageAlt: string;
  };
  viewFromAbove: {
    sectionLabel: string;
    heading: string;
    backgroundImage: string;
    backgroundAlt: string;
    slides: GallerySlide[];
  };
  installmentPlan: {
    sectionLabel: string;
    heading: string;
    intro: string;
    desktopImage: string;
    mobileImage: string;
    imageAlt: string;
    permitLabel: string;
    permitHref: string;
    steps: InstallmentStep[];
  };
  newsletter: {
    sectionLabel: string;
    heading: string;
    intro: string;
    firstNameLabel: string;
    firstNamePlaceholder: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    consentText: string;
    submitLabel: string;
    submittingLabel: string;
    successMessage: string;
    validation: {
      firstNameRequired: string;
      lastNameRequired: string;
      emailInvalid: string;
      consentRequired: string;
    };
  };
  footer: {
    navHeading: string;
    socialHeading: string;
    contactHeading: string;
    navLinks: NavItem[];
    socialLinks: NavItem[];
    legalDisclaimer: string;
    copyright: string;
    courtyardImage: string;
    courtyardAlt: string;
    treeLeftImage: string;
    treeRightImage: string;
  };
}

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  en: {
    brand: {
      name: "Arbor Residence",
      tagline: "Architecture framed by living canopy.",
      phone: "+381 11 000 0140",
      email: "concierge@arbor-residence.example",
      address: "Botanical Quarter, Emerald Boulevard",
    },
    preloader: {
      label: "Arbor Residence",
    },
    header: {
      inquireLabel: "Inquire",
      menuLabel: "Menu",
      closeLabel: "Close",
      menuItems: [
        { label: "Home", href: "#hero" },
        { label: "3D Experience", href: "#view-from-above" },
        { label: "Residences", href: "#residences" },
        { label: "Business", href: "#business" },
        { label: "Retail Spaces", href: "#business" },
        { label: "Location", href: "#location" },
        { label: "Amenities", href: "#amenities" },
        { label: "Contact", href: "#newsletter" },
        { label: "About", href: "#story" },
        { label: "FAQ", href: "#installment-plan" },
      ],
    },
    hero: {
      title: "Arbor Residence",
      subtitle: "Calm architectural living beneath an unbroken urban canopy.",
      scrollCue: "Scroll to explore",
      desktopImage: "/home/introduction/hero-building.webp",
      mobileImage: "/home/introduction/hero-building.webp",
      imageAlt: "Arbor Residence facade with columns and planted balconies",
      videoDesktop: "/home/hero/hero.mp4",
      videoMobile: "/home/hero/hero-mobile.mp4",
      videoTone: "light",
    },
    story: {
      backgroundImage: "/home/introduction/leafs.webp",
      imageAlt: "Leaf canopy and architectural facade at Arbor Residence",
      steps: [
        {
          step: "01",
          eyebrow: "Design Statement",
          heading: "Proportionate calm in stone, timber, and filtered daylight.",
          body: "Placeholder copy: Every elevation is calibrated to welcome morning light across deep loggias while shielding interiors from city noise.",
        },
        {
          step: "02",
          eyebrow: "Vision Statement",
          heading: "A residential sanctuary that grows richer with every season.",
          body: "Placeholder copy: Landscaped courtyards, rainwater gardens, and low-energy building envelopes anchor daily life in quiet permanence.",
        },
        {
          step: "03",
          eyebrow: "The Collection",
          heading: "Tailored floorplans from garden suites to sky penthouses.",
          body: "Placeholder copy: Generous ceiling heights, acoustic glazing, and private terraces designed for unhurried contemporary living.",
          ctaLabel: "Explore Our Apartments",
          ctaHref: "#residences",
        },
      ],
    },
    location: {
      sectionLabel: "Location",
      heading: "Connected to the city, anchored in stillness.",
      intro:
        "Placeholder copy: Positioned along a tree-lined boulevard with immediate access to transit, international schools, and cultural landmarks.",
      desktopImage: "/home/location/location.webp",
      mobileImage: "/home/location/location.webp",
      imageAlt: "Aerial perspective of the Arbor Residence neighborhood",
      walkLabel: "Walk",
      driveLabel: "Drive",
      minutesUnit: "min",
      places: [
        {
          id: "station",
          name: "Central Rail Station",
          category: "Transit Hub",
          description:
            "Placeholder copy: Direct regional rail and high-speed links connect Arbor Residence to the metropolitan core and neighboring capitals.",
          walkMinutes: 7,
          driveMinutes: 3,
        },
        {
          id: "school",
          name: "Botanical International School",
          category: "Education",
          description:
            "Placeholder copy: Accredited bilingual campus set beside the parklands, offering a safe, tree-shaded morning walk for families.",
          walkMinutes: 5,
          driveMinutes: 2,
        },
        {
          id: "mall",
          name: "Galleria Pavilion",
          category: "Shopping",
          description:
            "Placeholder copy: Curated design boutiques, bookstores, and everyday essentials housed inside a daylight-filled glass atrium.",
          walkMinutes: 9,
          driveMinutes: 4,
        },
        {
          id: "business-park",
          name: "Riverfront Business Park",
          category: "Commerce",
          description:
            "Placeholder copy: Grade-A offices, diplomatic missions, and architectural studios within effortless commuting distance.",
          walkMinutes: 14,
          driveMinutes: 6,
        },
        {
          id: "food-market",
          name: "Heritage Food Market",
          category: "Gastronomy",
          description:
            "Placeholder copy: Daily growers' stalls, artisan bakeries, and seasonal produce sourced directly from regional farms.",
          walkMinutes: 6,
          driveMinutes: 3,
        },
        {
          id: "airport",
          name: "International Airport",
          category: "Aviation",
          description:
            "Placeholder copy: Seamless ring-road access places international departures less than twenty minutes from your private garage.",
          walkMinutes: 45,
          driveMinutes: 18,
        },
      ],
    },
    teasers: {
      residences: {
        id: "residences",
        label: "Private Homes",
        heading: "Residences",
        body: "Placeholder copy: One- to four-bedroom residences featuring oak millwork, limestone baths, and wraparound planted terraces.",
        ctaLabel: "View Residences",
        ctaHref: "#newsletter",
        desktopImage: "/home/residences/residences-hero.webp",
        mobileImage: "/home/residences/residences-hero.webp",
        imageAlt: "Interior living room at Arbor Residence",
      },
      business: {
        id: "business",
        label: "Ground-Floor Commerce",
        heading: "Business & Retail Spaces",
        body: "Placeholder copy: Double-height street-level ateliers and boutique offices designed for galleries, clinics, and flagship showrooms.",
        ctaLabel: "Explore Spaces",
        ctaHref: "#newsletter",
        desktopImage: "/home/business/business.webp",
        mobileImage: "/home/business/business.webp",
        imageAlt: "Ground-floor retail colonnade at Arbor Residence",
      },
    },
    roots: {
      heading: "Your roots",
      line: "Placeholder copy: Built around mature oaks so architecture and landscape age together in quiet harmony.",
      ctaLabel: "Explore residences",
      ctaHref: "#residences",
      images: [
        {
          src: "/home/roots/image2.webp",
          alt: "Courtyard oak canopy in morning light",
        },
        {
          src: "/home/roots/image3.webp",
          alt: "Timber and stone facade overlooking the garden",
        },
      ],
    },
    amenities: {
      sectionLabel: "Amenities",
      heading: "Elevated rituals for body, focus, and gathering.",
      body: "Placeholder copy: Residents enjoy private wellness studios and movement gyms, landscaped rooftop parks with native flora, and a sunlit top-floor café reserved for quiet mornings and evening conversation.",
      highlights: [
        "Private Wellness & Movement Gyms",
        "Landscaped Rooftop Parks",
        "Top-Floor Conservatory Café",
      ],
      desktopImage: "/home/amenities/amenities-bg.webp",
      mobileImage: "/home/amenities/amenities-bg.webp",
      imageAlt: "Rooftop park and conservatory café at Arbor Residence",
    },
    viewFromAbove: {
      sectionLabel: "Perspective",
      heading: "View from above",
      backgroundImage: "/home/horizontal/horizontal.webp",
      backgroundAlt: "Aerial backdrop of Arbor Residence",
      slides: [
        {
          id: "courtyard-canopy",
          title: "Canopy Courtyard",
          caption: "Placeholder copy: Central landscaped sanctuary linking both residential wings.",
          image: "/home/horizontal/1.webp",
          imageAlt: "Aerial view of the central courtyard",
        },
        {
          id: "terrace-step",
          title: "Stepped Terraces",
          caption: "Placeholder copy: Cascading private gardens oriented toward afternoon sun.",
          image: "/home/horizontal/2.webp",
          imageAlt: "Aerial view of stepped residential terraces",
        },
        {
          id: "rooftop-crown",
          title: "Rooftop Crown",
          caption: "Placeholder copy: Panoramic running path and conservatory café above the treetops.",
          image: "/home/horizontal/3.webp",
          imageAlt: "Aerial view of the rooftop park and café",
        },
      ],
    },
    installmentPlan: {
      sectionLabel: "Acquisition",
      heading: "Installment plan",
      intro:
        "Placeholder copy: Transparent milestone-based payment structure aligned with verified construction stages.",
      desktopImage: "/home/installment/image.webp",
      mobileImage: "/home/installment/image-t.webp",
      imageAlt: "Architectural detail of Arbor Residence",
      permitLabel: "Building permit (PDF)",
      permitHref: "/docs/building-permit.pdf",
      steps: [
        {
          percentage: "20%",
          title: "Reservation & Contract",
          milestone: "Upon signing the preliminary agreement",
        },
        {
          percentage: "20%",
          title: "Substructure Complete",
          milestone: "Completion of underground levels",
        },
        {
          percentage: "20%",
          title: "Structural Frame",
          milestone: "Topping out of main reinforced frame",
        },
        {
          percentage: "30%",
          title: "Facade & Interiors",
          milestone: "Glazing, stone cladding, and MEP fit-out",
        },
        {
          percentage: "10%",
          title: "Key Handover",
          milestone: "Final inspection and occupancy permit",
        },
      ],
    },
    newsletter: {
      sectionLabel: "Private Registry",
      heading: "Request the private dossier.",
      intro:
        "Placeholder copy: Register to receive floorplans, availability updates, and invitations to private site viewings.",
      firstNameLabel: "First name",
      firstNamePlaceholder: "Elena",
      lastNameLabel: "Last name",
      lastNamePlaceholder: "Markovic",
      emailLabel: "Email address",
      emailPlaceholder: "elena@domain.example",
      consentText:
        "I consent to receive architectural updates and private availability notices from Arbor Residence.",
      submitLabel: "Let's begin",
      submittingLabel: "Sending…",
      successMessage:
        "Thank you. Your inquiry has been registered with our private advisory desk.",
      validation: {
        firstNameRequired: "Please enter your first name.",
        lastNameRequired: "Please enter your last name.",
        emailInvalid: "Please enter a valid email address.",
        consentRequired: "Please confirm your consent to continue.",
      },
    },
    footer: {
      navHeading: "Navigation",
      socialHeading: "Channels",
      contactHeading: "Advisory",
      navLinks: [
        { label: "Residences", href: "#residences" },
        { label: "Business & Retail", href: "#business" },
        { label: "Location", href: "#location" },
        { label: "Amenities", href: "#amenities" },
        { label: "Installment Plan", href: "#installment-plan" },
      ],
      socialLinks: [
        { label: "Instagram", href: "https://instagram.com" },
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "Architectural Press", href: "#story" },
      ],
      legalDisclaimer:
        "Placeholder legal notice: All architectural visuals, dimensions, and milestone schedules are illustrative and subject to final technical documentation.",
      copyright: "© 2026 Arbor Residence. All rights reserved.",
      courtyardImage: "/home/footer/front.webp",
      courtyardAlt: "Dusk view of Arbor Residence courtyard",
      treeLeftImage: "/home/footer/tree-l.webp",
      treeRightImage: "/home/footer/tree-r.webp",
    },
  },
  sr: {
    brand: {
      name: "Arbor Residence",
      tagline: "Arhitektura uokvirena živom krošnjom.",
      phone: "+381 11 000 0140",
      email: "concierge@arbor-residence.example",
      address: "Botanička četvrt, Smaragdni bulevar",
    },
    preloader: {
      label: "Arbor Residence",
    },
    header: {
      inquireLabel: "Upit",
      menuLabel: "Meni",
      closeLabel: "Zatvori",
      menuItems: [
        { label: "Početna", href: "#hero" },
        { label: "3D Iskustvo", href: "#view-from-above" },
        { label: "Rezidencije", href: "#residences" },
        { label: "Poslovni prostor", href: "#business" },
        { label: "Maloprodaja", href: "#business" },
        { label: "Lokacija", href: "#location" },
        { label: "Sadržaji", href: "#amenities" },
        { label: "Kontakt", href: "#newsletter" },
        { label: "O projektu", href: "#story" },
        { label: "Česta pitanja", href: "#installment-plan" },
      ],
    },
    hero: {
      title: "Arbor Residence",
      subtitle: "Smireno arhitektonsko stanovanje pod neprekinutom gradskom krošnjom.",
      scrollCue: "Skrolujte za istraživanje",
      desktopImage: "/home/introduction/hero-building.webp",
      mobileImage: "/home/introduction/hero-building.webp",
      imageAlt: "Fasada Arbor Residence sa stubovima i zasađenim balkonima",
      videoDesktop: "/home/hero/hero.mp4",
      videoMobile: "/home/hero/hero-mobile.mp4",
      videoTone: "light",
    },
    story: {
      backgroundImage: "/home/introduction/leafs.webp",
      imageAlt: "Arhitektonska fasada uokvirena drvećem",
      steps: [
        {
          step: "01",
          eyebrow: "Izjava dizajna",
          heading: "Odmeren mir u kamenu, drvetu i filtriranom dnevnom svetlu.",
          body: "Placeholder tekst: Svaka fasada je projektovana tako da primi jutarnje svetlo preko dubokih lođa i zakloni enterijer od gradske buke.",
        },
        {
          step: "02",
          eyebrow: "Vizija",
          heading: "Stambena oaza koja dobija na vrednosti sa svakim godišnjim dobom.",
          body: "Placeholder tekst: Uređena dvorišta, kišni vrtovi i energetski efikasni omotači zgrade daju svakodnevici trajnu stabilnost.",
        },
        {
          step: "03",
          eyebrow: "Kolekcija",
          heading: "Pažljivo osmišljene osnove od vrtnih apartmana do penthausa.",
          body: "Placeholder tekst: Visoki plafoni, akustična stolarija i privatne terase za nenametljiv savremeni život.",
          ctaLabel: "Istražite naše stanove",
          ctaHref: "#residences",
        },
      ],
    },
    location: {
      sectionLabel: "Lokacija",
      heading: "Povezani sa gradom, usidreni u tišini.",
      intro:
        "Placeholder tekst: Smešten na bulevaru pod drvoredima, sa brzim pristupom prevozu, međunarodnim školama i kulturnim sadržajima.",
      desktopImage: "/home/location/location.webp",
      mobileImage: "/home/location/location.webp",
      imageAlt: "Pogled iz vazduha na okruženje Arbor Residence",
      walkLabel: "Peške",
      driveLabel: "Kolima",
      minutesUnit: "min",
      places: [
        {
          id: "station",
          name: "Glavna železnička stanica",
          category: "Saobraćaj",
          description:
            "Placeholder tekst: Direktne regionalne i brze linije povezuju Arbor Residence sa centrom grada i susednim prestonicama.",
          walkMinutes: 7,
          driveMinutes: 3,
        },
        {
          id: "school",
          name: "Botanička međunarodna škola",
          category: "Obrazovanje",
          description:
            "Placeholder tekst: Akreditovani dvojezični kampus uz park, idealan za bezbednu jutarnju šetnju kroz hladovinu.",
          walkMinutes: 5,
          driveMinutes: 2,
        },
        {
          id: "mall",
          name: "Paviljon Galerija",
          category: "Kupovina",
          description:
            "Placeholder tekst: Odabrani butici dizajna, knjižare i svakodnevne potrepštine u osvetljenom staklenom atrijumu.",
          walkMinutes: 9,
          driveMinutes: 4,
        },
        {
          id: "business-park",
          name: "Poslovni park na reci",
          category: "Poslovanje",
          description:
            "Placeholder tekst: Kancelarije A klase, diplomatska predstavništva i arhitektonski studiji na nekoliko minuta vožnje.",
          walkMinutes: 14,
          driveMinutes: 6,
        },
        {
          id: "food-market",
          name: "Gradska pijaca",
          category: "Gastronomija",
          description:
            "Placeholder tekst: Svakodnevna ponuda lokalnih proizvođača, zanatskih pekara i sezonskih namirnica.",
          walkMinutes: 6,
          driveMinutes: 3,
        },
        {
          id: "airport",
          name: "Međunarodni aerodrom",
          category: "Avio-saobraćaj",
          description:
            "Placeholder tekst: Brz izlaz na obilaznicu omogućava dolazak do terminala za manje od dvadeset minuta iz podzemne garaže.",
          walkMinutes: 45,
          driveMinutes: 18,
        },
      ],
    },
    teasers: {
      residences: {
        id: "residences",
        label: "Privatni domovi",
        heading: "Rezidencije",
        body: "Placeholder tekst: Jednosobni do četvorosobni stanovi sa hrastovom stolarijom, kamenim kupatilima i ozelenjenim terasama.",
        ctaLabel: "Pogledajte rezidencije",
        ctaHref: "#newsletter",
        desktopImage: "/home/residences/residences-hero.webp",
        mobileImage: "/home/residences/residences-hero.webp",
        imageAlt: "Dnevni boravak u Arbor Residence",
      },
      business: {
        id: "business",
        label: "Prizemna zona",
        heading: "Poslovni i maloprodajni prostori",
        body: "Placeholder tekst: Dvostruko visoki lokali i butik kancelarije namenjene galerijama, ordinacijama i izložbenim salonima.",
        ctaLabel: "Istražite prostore",
        ctaHref: "#newsletter",
        desktopImage: "/home/business/business.webp",
        mobileImage: "/home/business/business.webp",
        imageAlt: "Prizemna kolonada u Arbor Residence",
      },
    },
    roots: {
      heading: "Vaši koreni",
      line: "Placeholder tekst: Projektovano oko zrelih hrastova kako bi arhitektura i pejzaž starili u tihom skladu.",
      ctaLabel: "Istražite rezidencije",
      ctaHref: "#residences",
      images: [
        {
          src: "/home/roots/image2.webp",
          alt: "Krošnja hrasta u jutarnjem svetlu",
        },
        {
          src: "/home/roots/image3.webp",
          alt: "Fasada od drveta i kamena okrenuta ka vrtu",
        },
      ],
    },
    amenities: {
      sectionLabel: "Sadržaji",
      heading: "Uzvišeni rituali za telo, fokus i susrete.",
      body: "Placeholder tekst: Stanarima su na raspolaganju privatne teretane i studiji za pokret, uređeni krovni parkovi sa autohtonim biljem i kafić na poslednjem spratu za mirna jutra.",
      highlights: [
        "Privatne teretane i velnes studiji",
        "Uređeni krovni parkovi",
        "Kafić na poslednjem spratu",
      ],
      desktopImage: "/home/amenities/amenities-bg.webp",
      mobileImage: "/home/amenities/amenities-bg.webp",
      imageAlt: "Krovni park i kafić u Arbor Residence",
    },
    viewFromAbove: {
      sectionLabel: "Perspektiva",
      heading: "Pogled odozgo",
      backgroundImage: "/home/horizontal/horizontal.webp",
      backgroundAlt: "Pozadinski pogled iz vazduha na Arbor Residence",
      slides: [
        {
          id: "courtyard-canopy",
          title: "Unutrašnje dvorište",
          caption: "Placeholder tekst: Centralni ozelenjeni prostor koji povezuje oba stambena krila.",
          image: "/home/horizontal/1.webp",
          imageAlt: "Pogled odozgo na centralno dvorište",
        },
        {
          id: "terrace-step",
          title: "Stepenaste terase",
          caption: "Placeholder tekst: Kaskadni privatni vrtovi okrenuti ka popodnevnom suncu.",
          image: "/home/horizontal/2.webp",
          imageAlt: "Pogled odozgo na stepenaste terase",
        },
        {
          id: "rooftop-crown",
          title: "Krovna kruna",
          caption: "Placeholder tekst: Panoramska staza i kafić iznad krošnji drveća.",
          image: "/home/horizontal/3.webp",
          imageAlt: "Pogled odozgo na krovni park",
        },
      ],
    },
    installmentPlan: {
      sectionLabel: "Kupovina",
      heading: "Plan plaćanja",
      intro:
        "Placeholder tekst: Transparentna dinamika plaćanja po fazama usklađena sa potvrđenim stepenom izgradnje.",
      desktopImage: "/home/installment/image.webp",
      mobileImage: "/home/installment/image-t.webp",
      imageAlt: "Arhitektonski detalj Arbor Residence",
      permitLabel: "Građevinska dozvola (PDF)",
      permitHref: "/docs/building-permit.pdf",
      steps: [
        {
          percentage: "20%",
          title: "Rezervacija i ugovor",
          milestone: "Po potpisivanju predugovora",
        },
        {
          percentage: "20%",
          title: "Podzemne etaže",
          milestone: "Završetak temelja i garaža",
        },
        {
          percentage: "20%",
          title: "Konstrukcija",
          milestone: "Završetak grube armiranobetonske konstrukcije",
        },
        {
          percentage: "30%",
          title: "Fasada i enterijer",
          milestone: "Stolarija, kamen i instalaterski radovi",
        },
        {
          percentage: "10%",
          title: "Primopredaja",
          milestone: "Tehnički prijem i upotrebna dozvola",
        },
      ],
    },
    newsletter: {
      sectionLabel: "Privatni registar",
      heading: "Zatražite privatni dosije.",
      intro:
        "Placeholder tekst: Prijavite se za osnove stanova, informacije o dostupnosti i pozivnice za obilazak lokacije.",
      firstNameLabel: "Ime",
      firstNamePlaceholder: "Elena",
      lastNameLabel: "Prezime",
      lastNamePlaceholder: "Marković",
      emailLabel: "Imejl adresa",
      emailPlaceholder: "elena@domen.example",
      consentText:
        "Saglasan/na sam da primam arhitektonske novosti i obaveštenja o dostupnosti od Arbor Residence.",
      submitLabel: "Započnimo",
      submittingLabel: "Slanje…",
      successMessage:
        "Hvala vam. Vaš upit je zabeležen u našem savetodavnom timu.",
      validation: {
        firstNameRequired: "Unesite vaše ime.",
        lastNameRequired: "Unesite vaše prezime.",
        emailInvalid: "Unesite ispravnu imejl adresu.",
        consentRequired: "Potvrdite saglasnost za nastavak.",
      },
    },
    footer: {
      navHeading: "Navigacija",
      socialHeading: "Kanali",
      contactHeading: "Savetovanje",
      navLinks: [
        { label: "Rezidencije", href: "#residences" },
        { label: "Poslovni prostor", href: "#business" },
        { label: "Lokacija", href: "#location" },
        { label: "Sadržaji", href: "#amenities" },
        { label: "Plan plaćanja", href: "#installment-plan" },
      ],
      socialLinks: [
        { label: "Instagram", href: "https://instagram.com" },
        { label: "LinkedIn", href: "https://linkedin.com" },
        { label: "Arhitektonska štampa", href: "#story" },
      ],
      legalDisclaimer:
        "Placeholder pravna napomena: Svi prikazi, dimenzije i rokovi su ilustrativni i podložni finalnoj tehničkoj dokumentaciji.",
      copyright: "© 2026 Arbor Residence. Sva prava zadržana.",
      courtyardImage: "/home/footer/front.webp",
      courtyardAlt: "Večernji prikaz dvorišta Arbor Residence",
      treeLeftImage: "/home/footer/tree-l.webp",
      treeRightImage: "/home/footer/tree-r.webp",
    },
  },
};
