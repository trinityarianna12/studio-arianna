/* ==========================================================================
   PORTFOLIO CONTACT & MULTI-BRAND CONFIGURATION
   --------------------------------------------------------------------------
   Edit PORTFOLIO_CONFIG.contactUrl to point to your own contact page,
   Instagram DM, email (mailto:...), or booking link.

   To add a new business niche later:
   1. Copy any object inside the BRANDS array below.
   2. Give it a unique `id` (used for ?brand=<id> deep links).
   3. Update its colors, menu items, booking options, loyalty reward, and FAQ.
   ========================================================================== */

const PORTFOLIO_CONFIG = {
  ctaPrompt: "Want a custom ordering, booking, or automation system built for your brand?",
  ctaLinkText: "Contact me",
  contactUrl: "https://instagram.com/studioarianna_",
  defaultBrandId: "cafe"
};

const BRANDS = [
  {
    id: "cafe",
    shortName: "Cafe",
    niche: "Boba & Cafe",
    name: "Blush Boba & Tea",
    tagline: "Small-batch milk teas, fresh fruit layers & pickup rewards",
    badgeText: "Mobile Order · Tasting Bar · 5-Cup Club",
    location: "Short North Tea Bar · Pickup & Patio",
    hours: "Tue–Sun · 11:00 AM – 9:30 PM",
    orderPrefix: "BB",
    bookingPrefix: "BT",
    iconKey: "boba",
    theme: {
      colorScheme: "light",
      accent: "#B53861",
      accentHover: "#9A2C50",
      accentSoft: "#FBE6EE",
      accentText: "#9E2A50",
      bannerBg: "linear-gradient(135deg, #FDE8EF 0%, #F7D3E0 100%)",
      bannerText: "#2C1620",
      bannerMuted: "#6B3D4E",
      bannerBorder: "rgba(181, 56, 97, 0.22)",
      bg: "#FDF7F8",
      surface: "#FFFFFF",
      surfaceSubtle: "#F9EEF1",
      text: "#2A1A20",
      textMuted: "#694E58",
      border: "rgba(122, 61, 82, 0.16)",
      pageBg: "#F4E7EB",
      swatch: "#D9668B",
      radiusCard: "18px"
    },
    shop: {
      heading: "Drink Menu & Flights",
      subheading: "Tap + to build a pickup order. Every order earns +1 boba stamp.",
      ctaLabel: "Place Demo Order",
      fulfillmentNote: "Ready for counter pickup in ~8 minutes",
      items: [
        {
          id: "brown-sugar-boba",
          name: "Okinawa Brown Sugar Boba",
          desc: "Warm caramelized tapioca pearls, Hokkaido cream & roasted black milk tea.",
          price: 6.75,
          tag: "Bestseller",
          meta: "16 oz · Iced or Warm"
        },
        {
          id: "strawberry-matcha",
          name: "Strawberry Matcha Cloud",
          desc: "Ceremonial Uji matcha whisked over house-macerated berries & oat milk.",
          price: 7.25,
          tag: "Seasonal",
          meta: "16 oz · Dairy-Free"
        },
        {
          id: "lychee-rose-tea",
          name: "Lychee Rose Jasmine Tea",
          desc: "Cold-brewed jasmine green tea infused with rosewater & chilled lychee jelly.",
          price: 6.25,
          tag: "Light & Floral",
          meta: "16 oz · Refreshing"
        },
        {
          id: "tasting-flight",
          name: "Signature Boba Tasting Flight",
          desc: "Four curated 8 oz house pours in a chilled carrier with extra brown sugar pearls.",
          price: 18.50,
          tag: "Shareable",
          meta: "4 × 8 oz · Value Pack"
        }
      ]
    },
    booking: {
      heading: "Pickup & Tasting Bookings",
      subheading: "Reserve a tasting bar seat or schedule a timed group pickup.",
      ctaLabel: "Confirm Demo Booking",
      serviceLabel: "Experience or Pickup Type",
      customerPlaceholder: "e.g., Maya Lin",
      slotLabel: "Select a Time Slot",
      services: [
        { id: "tasting-bar", label: "Private Boba Tasting Bar (30 min · $24)" },
        { id: "group-pickup", label: "Timed Group Pickup (6+ Drinks · Free)" },
        { id: "matcha-pairing", label: "Matcha & Pastry Pairing (45 min · $32)" },
        { id: "event-cart", label: "Pop-Up Boba Cart Inquiry (20 min · Free)" }
      ],
      slots: [
        "Today · 1:30 PM",
        "Today · 3:00 PM",
        "Today · 5:15 PM",
        "Tomorrow · 11:30 AM",
        "Tomorrow · 2:00 PM",
        "Tomorrow · 4:30 PM"
      ]
    },
    loyalty: {
      cardTitle: "Blush Boba Club",
      cardSubtitle: "Collect 5 stamps from orders to unlock a free signature drink",
      stampTarget: 5,
      stampUnit: "stamps",
      rewardTitle: "Free Large Signature Drink + Topping",
      rewardDescription: "Present this reward code at pickup or apply it to your next mobile order.",
      rewardCode: "BLUSH-FREE-BOBA",
      simulateLabel: "Simulate Verified Purchase (+1 Stamp)"
    },
    chat: {
      botName: "Blush Boba Assistant",
      botRole: "Automated Order & Rewards Concierge",
      welcomeMessage:
        "Welcome to Blush Boba & Tea. Your mobile receipts, tasting confirmations, and 5-stamp rewards appear right here automatically.",
      faqReply:
        "Blush Boba & Tea — Hours & Menu FAQ:\n• Hours: Tue–Sun, 11:00 AM – 9:30 PM (Closed Mondays)\n• Drinks: $6.00 – $7.50 | Tasting Flights: $18.50\n• Milk Options: Whole, Oat, Almond & Hokkaido Cream (+$0.75)\n• Pickup: Average prep time is 8 minutes from order confirmation.",
      antiSpamChallengePrompt:
        "Anti-Spam Gate Active: Your session is currently MUTED until you complete a 1-tap human verification check.",
      antiSpamVerifiedReply:
        "Human check passed. Account status changed to VERIFIED — ordering, booking replies, and rewards lookup are unlocked.",
      antiSpamMutedReply:
        "Verification failed. Status remains MUTED — automated link blocking and chat rate-limits are enforced to stop spam bots."
    },
    admin: {
      groupName: "Blush Boba — Owner & Barista Ops",
      groupSubtitle: "Private live feed for mobile orders, tasting bookings & rewards",
      seedMessage: "Owner tracking feed ready. Try placing a demo drink order or tasting booking."
    }
  },
  {
    id: "services",
    shortName: "Services",
    niche: "Home Services & Contractors",
    name: "Built Right Painting & Remodel",
    tagline: "Architectural painting, cabinet refinishing & on-site estimates",
    badgeText: "Project Deposits · Site Quotes · Client Credits",
    location: "Metro Service Area · Licensed & Insured",
    hours: "Mon–Sat · 7:30 AM – 6:00 PM",
    orderPrefix: "BR",
    bookingPrefix: "ES",
    iconKey: "roller",
    theme: {
      colorScheme: "light",
      accent: "#2A3D52",
      accentHover: "#1D2C3D",
      accentSoft: "#E3E9F0",
      accentText: "#233447",
      bannerBg: "linear-gradient(135deg, #1B232D 0%, #324152 100%)",
      bannerText: "#F8FAFC",
      bannerMuted: "#C9D4E0",
      bannerBorder: "rgba(203, 213, 225, 0.24)",
      bg: "#F1F3F6",
      surface: "#FFFFFF",
      surfaceSubtle: "#E7ECF1",
      text: "#171F29",
      textMuted: "#4B5868",
      border: "rgba(23, 31, 41, 0.14)",
      pageBg: "#E4E8EE",
      swatch: "#64748B",
      radiusCard: "12px"
    },
    shop: {
      heading: "Packages & Project Deposits",
      subheading: "Reserve a crew slot or order a prep package. Deposits credit toward final invoice.",
      ctaLabel: "Place Demo Order",
      fulfillmentNote: "Project coordinator confirms crew dates within 2 business hours",
      items: [
        {
          id: "color-consult",
          name: "Architectural Color & Sheen Spec",
          desc: "In-home lighting review, 6 large-format paint drawdowns & trim finish schedule.",
          price: 95.00,
          tag: "Popular Start",
          meta: "On-Site · 60 min"
        },
        {
          id: "room-deposit",
          name: "Single-Room Refresh Deposit",
          desc: "Locks crew date for walls, ceiling & baseboard prep (100% credited to final bill).",
          price: 150.00,
          tag: "Credited Deposit",
          meta: "Walls & Trim"
        },
        {
          id: "cabinet-deposit",
          name: "Cabinet Refinishing Slot Deposit",
          desc: "Reserves off-site spray booth & catalyzed 2K enamel finish for kitchen cabinetry.",
          price: 250.00,
          tag: "Most Booked",
          meta: "Factory Finish"
        },
        {
          id: "entry-package",
          name: "Front Entry & Casing Restore",
          desc: "Sanding, bonding primer & two weather-shield topcoats on entry door and trim.",
          price: 320.00,
          tag: "Turnkey Package",
          meta: "1-Day Service"
        }
      ]
    },
    booking: {
      heading: "On-Site Estimate Bookings",
      subheading: "Book a walkthrough with an estimator for a written line-item proposal.",
      ctaLabel: "Confirm Demo Booking",
      serviceLabel: "Estimate Walkthrough Type",
      customerPlaceholder: "e.g., Jordan Vance",
      slotLabel: "Choose Estimate Window",
      services: [
        { id: "interior-est", label: "Interior Painting Estimate (45 min · Free)" },
        { id: "cabinet-est", label: "Cabinet Refinishing Assessment (45 min · Free)" },
        { id: "remodel-est", label: "Drywall & Trim Remodel Quote (60 min · Free)" },
        { id: "exterior-est", label: "Exterior Paint & Wood Repair Quote (45 min · Free)" }
      ],
      slots: [
        "Tomorrow · 8:30 AM",
        "Tomorrow · 11:00 AM",
        "Tomorrow · 2:30 PM",
        "Thu · 9:00 AM",
        "Thu · 1:00 PM",
        "Fri · 10:30 AM"
      ]
    },
    loyalty: {
      cardTitle: "Repeat Client & Referral Tracker",
      cardSubtitle: "Earn 5 project or referral stamps to unlock a $150 remodel credit",
      stampTarget: 5,
      stampUnit: "credits",
      rewardTitle: "$150 Off Next Painting or Remodel Project",
      rewardDescription: "Share this code on your next written proposal or gift it to a referred homeowner.",
      rewardCode: "BUILTRIGHT-150",
      simulateLabel: "Simulate Verified Purchase (+1 Stamp)"
    },
    chat: {
      botName: "Built Right Dispatch Desk",
      botRole: "Automated Estimate & Deposit Coordinator",
      welcomeMessage:
        "Welcome to Built Right Painting & Remodel. Deposit receipts, estimator arrival windows, and referral credits are logged here automatically.",
      faqReply:
        "Built Right Painting & Remodel — Hours & Pricing FAQ:\n• Hours: Mon–Sat, 7:30 AM – 6:00 PM\n• On-Site Estimates: Free written proposals within 24 hours\n• Scheduling Deposits: $150–$250 (100% applied to project balance)\n• Warranty: 3-year workmanship guarantee on all interior & cabinet finishes.",
      antiSpamChallengePrompt:
        "Lead Intake Anti-Spam Check: New inquiries start MUTED until a 1-tap human check verifies you are a real homeowner.",
      antiSpamVerifiedReply:
        "Human verification confirmed. Status updated to VERIFIED — direct estimate requests and dispatch replies are now active.",
      antiSpamMutedReply:
        "Human check failed. Status remains MUTED — unsolicited promo bots are automatically blocked from reaching the contractor inbox."
    },
    admin: {
      groupName: "Built Right — Estimator & Office Feed",
      groupSubtitle: "Private contractor log for deposits, walkthroughs & referral credits",
      seedMessage: "Contractor dispatch log online. Place a demo deposit or schedule an estimate to test live tracking."
    }
  },
  {
    id: "lounge",
    shortName: "Lounge",
    niche: "Lounge & Hospitality",
    name: "Velvet Room Lounge",
    tagline: "Late-night cocktail sanctuary, bottle service & VIP booths",
    badgeText: "Bottle Service · VIP Tables · Black Card",
    location: "Downtown Arts District · 21+ Cocktail Lounge",
    hours: "Wed–Sun · 6:00 PM – 2:00 AM",
    orderPrefix: "VR",
    bookingPrefix: "VP",
    iconKey: "cocktail",
    theme: {
      colorScheme: "dark",
      accent: "#C81E3A",
      accentHover: "#A81730",
      accentSoft: "#3B141D",
      accentText: "#FF7088",
      bannerBg: "linear-gradient(135deg, #5D0B1B 0%, #92132B 58%, #22080E 100%)",
      bannerText: "#FFFFFF",
      bannerMuted: "#F4CED6",
      bannerBorder: "rgba(255, 255, 255, 0.16)",
      bg: "#110F11",
      surface: "#1B181B",
      surfaceSubtle: "#272125",
      text: "#FAF8F9",
      textMuted: "#C2B6BC",
      border: "rgba(255, 255, 255, 0.12)",
      pageBg: "#090809",
      swatch: "#C81E3A",
      radiusCard: "16px"
    },
    shop: {
      heading: "Bottle & Table Packages",
      subheading: "Pre-order evening hospitality packages for express VIP host arrival.",
      ctaLabel: "Place Demo Order",
      fulfillmentNote: "VIP host confirms table setup prior to doors opening",
      items: [
        {
          id: "cocktail-pitcher",
          name: "Smoked Cherry Cocktail Carafe",
          desc: "Four tableside smoked old fashioneds or velvet espresso martinis with garnish tray.",
          price: 68.00,
          tag: "Tableside Pour",
          meta: "Serves 4 Guests"
        },
        {
          id: "banquette-deposit",
          name: "Velvet Booth Table Deposit",
          desc: "Guarantees plush main-floor banquette seating; 100% applied toward evening tab.",
          price: 100.00,
          tag: "Applied to Tab",
          meta: "Up to 4 Guests"
        },
        {
          id: "champagne-caviar",
          name: "Reserve Brut & Caviar Service",
          desc: "Chilled vintage champagne paired with Kaluga caviar, warm blini & crème fraîche.",
          price: 220.00,
          tag: "Signature Pair",
          meta: "Chilled Presentation"
        },
        {
          id: "vip-bottle-pkg",
          name: "Crimson VIP Bottle Package",
          desc: "Select premium spirit, artisanal mixers, cold-sparkler service & dedicated host.",
          price: 375.00,
          tag: "VIP Favorite",
          meta: "Up to 6 Guests"
        }
      ]
    },
    booking: {
      heading: "VIP Table Reservations",
      subheading: "Lock in your evening booth, mezzanine lounge, or private suite.",
      ctaLabel: "Confirm Demo Booking",
      serviceLabel: "Seating Tier",
      customerPlaceholder: "e.g., Devon Mercer",
      slotLabel: "Select Arrival Window",
      services: [
        { id: "velvet-booth", label: "Main Floor Velvet Booth (2–4 Guests · $100 Deposit)" },
        { id: "vip-mezzanine", label: "VIP Mezzanine Table (5–8 Guests · Bottle Min.)" },
        { id: "crimson-suite", label: "Private Crimson Suite (Up to 14 Guests · Host)" },
        { id: "cocktail-bar", label: "Late-Night Bar Seating (2 Guests · Complimentary)" }
      ],
      slots: [
        "Tonight · 7:30 PM",
        "Tonight · 9:00 PM",
        "Tonight · 10:30 PM",
        "Fri · 8:00 PM",
        "Fri · 10:00 PM",
        "Sat · 9:30 PM"
      ]
    },
    loyalty: {
      cardTitle: "Velvet VIP Rewards",
      cardSubtitle: "5 verified nights or bottle orders unlock priority VIP perks",
      stampTarget: 5,
      stampUnit: "visits",
      rewardTitle: "Complimentary Cocktail Round + Priority VIP Entry",
      rewardDescription: "Show this private reward code to the door host or your dedicated table server.",
      rewardCode: "VELVET-VIP-COMP",
      simulateLabel: "Simulate Verified Purchase (+1 Stamp)"
    },
    chat: {
      botName: "Velvet Room Concierge",
      botRole: "Automated VIP Host & Bottle Service Desk",
      welcomeMessage:
        "Welcome to Velvet Room Lounge. Bottle package receipts, VIP table confirmations, and guestlist status updates are delivered here.",
      faqReply:
        "Velvet Room Lounge — Hours & VIP FAQ:\n• Hours: Wed–Sun, 6:00 PM – 2:00 AM (21+ with valid ID)\n• Dress Code: Elevated evening attire\n• Table Deposits: Start at $100 (fully credited to your evening spend)\n• Bottle Service: Packages from $375 with dedicated host escort.",
      antiSpamChallengePrompt:
        "VIP Guestlist Gate: New guests are placed in MUTED status until a 1-tap human check verifies the reservation inquiry.",
      antiSpamVerifiedReply:
        "Guest verified. Status switched to VERIFIED — direct VIP table confirmations and bottle concierge access are unlocked.",
      antiSpamMutedReply:
        "Verification failed. Status stays MUTED — spam messages and promoter links are automatically filtered out."
    },
    admin: {
      groupName: "Velvet Room — Host Stand & VIP Ops",
      groupSubtitle: "Private hospitality feed for bottle pre-orders, tables & VIP redemptions",
      seedMessage: "Host stand tracker live. Trigger a demo bottle package or VIP table booking to watch live updates."
    }
  },
  {
    id: "beauty",
    shortName: "Beauty",
    niche: "Beauty & Appointments",
    name: "Glow Studio Nails & Lashes",
    tagline: "Structured gel manicures, wispy lash artistry & glazed pearl care",
    badgeText: "Studio Add-Ons · Appointments · 5-Visit Card",
    location: "Pearl District Suite 204 · By Appointment",
    hours: "Tue–Sat · 9:30 AM – 7:00 PM",
    orderPrefix: "GS",
    bookingPrefix: "AP",
    iconKey: "sparkle",
    theme: {
      colorScheme: "light",
      accent: "#A83B6E",
      accentHover: "#8D2E5B",
      accentSoft: "#FCE8F2",
      accentText: "#962E5F",
      bannerBg: "linear-gradient(135deg, #FFF7FB 0%, #F8DFEC 58%, #F4CFE2 100%)",
      bannerText: "#251A22",
      bannerMuted: "#65495C",
      bannerBorder: "rgba(168, 59, 110, 0.22)",
      bg: "#FAF8FA",
      surface: "#FFFFFF",
      surfaceSubtle: "#F6EDF2",
      text: "#241B22",
      textMuted: "#63535F",
      border: "rgba(116, 67, 94, 0.16)",
      pageBg: "#F1E9EE",
      swatch: "#E28BB5",
      radiusCard: "20px"
    },
    shop: {
      heading: "Studio Add-Ons & Sets",
      subheading: "Reserve aftercare essentials or custom press-ons to pair with your next visit.",
      ctaLabel: "Place Demo Order",
      fulfillmentNote: "Bagged at the front desk for appointment pickup",
      items: [
        {
          id: "cuticle-serum",
          name: "Glazed Pearl Cuticle Oil Serum",
          desc: "Cold-pressed jojoba, squalane & rose-quartz botanical drop pen for glossy hydration.",
          price: 18.00,
          tag: "Client Favorite",
          meta: "10 ml · Brush Pen"
        },
        {
          id: "chrome-addon",
          name: "Chrome & Micro-Pearl Art Add-On",
          desc: "Glazed pearl powder, fine chrome French tips, or delicate 3D pearl accents.",
          price: 22.00,
          tag: "Add to Set",
          meta: "15 min · All 10 Nails"
        },
        {
          id: "lash-bath-kit",
          name: "Silk Lash Bath & Cleansing Brush",
          desc: "Oil-free pH-balanced foaming wash that extends wispy lash retention by 2+ weeks.",
          price: 26.00,
          tag: "Retention Care",
          meta: "60 ml + Brush"
        },
        {
          id: "custom-presson",
          name: "Bespoke Gel-X Press-On Set",
          desc: "Hand-painted salon gel nails custom-sized to your measurements with prep kit.",
          price: 48.00,
          tag: "Made to Order",
          meta: "Reusable · 10 Nails"
        }
      ]
    },
    booking: {
      heading: "Book an Appointment",
      subheading: "Choose your nail or lash service and tap an open chair slot.",
      ctaLabel: "Confirm Demo Booking",
      serviceLabel: "Nail or Lash Service",
      customerPlaceholder: "e.g., Chloe Bennett",
      slotLabel: "Open Studio Time Slots",
      services: [
        { id: "gelx-set", label: "Structured BIAB / Gel-X Full Set (75 min · $75)" },
        { id: "hybrid-lashes", label: "Wispy Hybrid Lash Extensions (90 min · $135)" },
        { id: "lash-brow-duo", label: "Lash Lift + Tint & Brow Lamination (60 min · $110)" },
        { id: "russian-mani", label: "Russian Manicure & Glazed Chrome (60 min · $65)" }
      ],
      slots: [
        "Today · 12:00 PM",
        "Today · 2:15 PM",
        "Today · 4:45 PM",
        "Tomorrow · 10:00 AM",
        "Tomorrow · 1:00 PM",
        "Tomorrow · 3:30 PM"
      ]
    },
    loyalty: {
      cardTitle: "Glow 5-Visit Beauty Card",
      cardSubtitle: "Earn 5 studio stamps to unlock a complimentary luxury add-on",
      stampTarget: 5,
      stampUnit: "visits",
      rewardTitle: "Free Chrome Art Add-On or Lash Fill Upgrade",
      rewardDescription: "Mention this studio code when checking out or confirming your next appointment.",
      rewardCode: "GLOW-PEARL-25",
      simulateLabel: "Simulate Verified Purchase (+1 Stamp)"
    },
    chat: {
      botName: "Glow Studio Concierge",
      botRole: "Automated Booking & Client Care Desk",
      welcomeMessage:
        "Welcome to Glow Studio Nails & Lashes. Appointment confirmations, aftercare receipts, and 5-visit beauty rewards arrive right here.",
      faqReply:
        "Glow Studio Nails & Lashes — Hours & Policy FAQ:\n• Hours: Tue–Sat, 9:30 AM – 7:00 PM\n• Nails: Structured Gel from $65 | Gel-X Full Set $75\n• Lashes: Lash Lift $110 | Wispy Hybrid Full Set $135\n• Prep & Policy: Arrive with bare lashes; 24-hour notice for rescheduling.",
      antiSpamChallengePrompt:
        "Client Booking Filter: New chat threads start MUTED until a 1-tap human check verifies you are a real client.",
      antiSpamVerifiedReply:
        "Verification complete. Status is now VERIFIED — instant slot confirmations and beauty loyalty tracking are active.",
      antiSpamMutedReply:
        "Human check unsuccessful. Status remains MUTED — spam messages are held so artists stay focused on studio clients."
    },
    admin: {
      groupName: "Glow Studio — Front Desk & Artists",
      groupSubtitle: "Private studio log for bookings, add-on sales & loyalty redemptions",
      seedMessage: "Front desk feed ready. Book a demo appointment or add a studio set to see live owner updates."
    }
  }
];
