/**
 * Everything you'd want to reword on the public site lives here.
 * Edit this file, push, and the site updates — no need to touch the layout.
 */

interface SiteConfig {
  businessName: string;
  tagline: string;
  email: string;
  phone: string;
  instagram: string;
  location: string;
  hero: {
    image: string;
    imageAlt: string;
    heading: string;
    subheading: string;
    primaryCta: string;
  };
  work: {
    heading: string;
    sub: string;
    /** image is a file in /public. Replace the file to change the photo. */
    items: { title: string; body: string; image: string; imageAlt: string }[];
  };
  gallery: { heading: string; sub: string };
  process: {
    heading: string;
    sub: string;
    steps: { title: string; body: string }[];
  };
  contact: { heading: string; sub: string };
  shop: { heading: string; sub: string };
  /** The "Ask a question" pop-up. */
  ask: {
    button: string;
    heading: string;
    sub: string;
    placeholder: string;
    sentHeading: string;
    sentBody: string;
  };
  commerce: {
    /**
     * Combined Georgia sales-tax rate as a percentage, e.g. 8.9.
     * ZERO MEANS NO TAX IS COLLECTED, and no state selector is shown at
     * checkout. Set this only once your accountant confirms the rate.
     */
    gaTaxRatePercent: number;
    /** Shown under the Buy button. */
    shippingNote: string;
  };
  custom: {
    /**
     * The Google Form embed URL. Get it from the form:
     * Send -> the < > tab -> copy the src="..." value. Keep ?embedded=true
     * on the end; it strips Google's page chrome.
     * Leave as an empty string to hide the form and show a fallback notice.
     */
    formEmbedUrl: string;
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: { title: string; body: string }[];
  };
}

export const site: SiteConfig = {
  businessName: "OTL Woodwork",
  tagline: "Custom Builds",
  email: "olleeoli@gmail.com",

  // Optional — leave as empty strings to hide these lines
  phone: "",
  instagram: "", // e.g. "@otlwoodwork"
  location: "", // e.g. "Serving the Hudson Valley, NY"

  hero: {
    image: "/images/hero.jpg",
    imageAlt:
      "A 40 inch striped lazy Susan served with crackers, grapes, almonds and honey",
    heading: "Custom woodwork, built to last.",
    subheading:
      "Cutting boards, furniture, signs, and home decor — designed with you and built one piece at a time. Browse the work below, then tell me what you have in mind.",
    primaryCta: "See the Gallery",
  },

  work: {
    heading: "What I build",
    sub: "Every piece is made to order. If you don't see it here, ask — most projects start as a conversation.",
    // The first item is the tall card, the second is the wide one.
    items: [
      {
        title: "Furniture",
        body: "Tables, benches, shelving, and built-ins sized to your space and finished to match what you already own.",
        image: "/images/work-furniture.jpg",
        imageAlt: "Farmhouse kitchen table with a matching bench",
      },
      {
        title: "Cutting & Charcuterie Boards",
        body: "End-grain and edge-grain boards in walnut, maple, and cherry. Food-safe finish, built to survive daily use.",
        image: "/images/work-boards.jpg",
        imageAlt: "Walnut pumpkin-shaped cutting board",
      },
      {
        title: "Signs & Engraving",
        body: "CNC-carved signs and lettering for homes, businesses, weddings, and gifts.",
        image: "/images/work-signs.jpg",
        imageAlt: "Pair of engraved catch-all trays",
      },
      {
        title: "Home Decor & Gifts",
        body: "Smaller custom pieces — trays, coasters, keepsakes, and one-off commissions.",
        image: "/images/work-decor.jpg",
        imageAlt: "Framed elephant wall art",
      },
    ],
  },

  gallery: {
    heading: "Recent work",
    sub: "A look at finished pieces. Use them as inspiration — yours can be sized, stained, and detailed however you like.",
  },

  process: {
    heading: "How it works",
    sub: "Straightforward, no surprises.",
    steps: [
      {
        title: "Tell me about it",
        body: "Send over your idea, rough dimensions, and any photos for reference. We'll talk wood species, finish, and budget.",
      },
      {
        title: "Quote & deposit",
        body: "You get a written quote with a clear price. A 50% deposit reserves your spot in the build queue.",
      },
      {
        title: "Build & deliver",
        body: "I build it, send progress photos along the way, and arrange pickup or delivery when it's done.",
      },
    ],
  },

  contact: {
    heading: "Let's build something",
    sub: "Have a project in mind? Send a note with what you're thinking and I'll get back to you.",
  },

  commerce: {
    gaTaxRatePercent: 0,
    shippingNote:
      "Free shipping within the US. Most pieces go out within 2-3 business days.",
  },

  ask: {
    button: "Ask a question",
    heading: "Ask me anything",
    sub: "Not ready for a full quote? Send a quick question and I'll reply by email.",
    placeholder: "Can you match the stain on my kitchen table?",
    sentHeading: "Got it, thank you",
    sentBody: "Your question is on its way to me. I'll reply to your email.",
  },

  shop: {
    heading: "Ready to ship",
    sub: "Finished pieces, in hand and ready to go out. Most are one of a kind \u2014 when one sells, it's gone.",
  },

  custom: {
    formEmbedUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSf6e_nCoW-bvfbIAeUvyOYZXJc3E4crftjJcZYvyoUFsggCgg/viewform?embedded=true",

    eyebrow: "Custom work",
    heading: "Tell me what you have in mind.",
    subheading:
      "Furniture, built-ins, signs, and one-off commissions all start here. Fill out the form below with dimensions, wood species, and finish, and I'll get back to you with a quote.",

    steps: [
      {
        title: "You send the details",
        body: "Product, rough dimensions, wood species, finish, and any personalization. Photos help if you have them.",
      },
      {
        title: "I follow up with a quote",
        body: "Usually within 1-2 business days, with a clear price and a build timeline.",
      },
      {
        title: "A deposit reserves your spot",
        body: "50% up front puts your project in the build queue. The balance is due before delivery.",
      },
    ],
  },
};
