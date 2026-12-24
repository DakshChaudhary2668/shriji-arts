export const supportPages: Record<
  string,
  {
    title: string;
    description: string;
    type: "legal" | "faq" | "contact" | "track";
    sections?: { heading: string; body: string }[];
  }
> = {
  contact: {
    title: "Let’s Talk",
    description: "A little guidance makes finding the right piece easier.",
    type: "contact",
  },
  faq: {
    title: "A Little Guidance",
    description: "Answers to help you find your next meaningful piece.",
    type: "faq",
    sections: [
      {
        heading: "How can I confirm a product’s material and size?",
        body: "Confirmed material information is shown on the product page when available. If dimensions or materials are not listed, please contact Shriji Art with the product reference before purchasing.",
      },
      {
        heading: "Can I place an order on this preview?",
        body: "You can explore the full shopping journey and create a clearly labelled demo order. No real order or payment is created.",
      },
      {
        heading: "Where can I ask about shipping or returns?",
        body: "Approved shipping and returns terms are pending. Contact shrijiart108@gmail.com or +91 88105 44623 to confirm the terms for an actual purchase.",
      },
      {
        heading: "Do you accept gifting or bulk enquiries?",
        body: "The Shriji Art team can help with gifting and bulk order enquiries. Use the contact page to prepare an email or call the team.",
      },
      {
        heading: "Where are my bag and wishlist saved?",
        body: "Your shopping bag and wishlist are saved in this browser’s local storage. They are not synced to an account during this frontend phase.",
      },
      {
        heading: "How do I track an existing order?",
        body: "The tracking page shows local demo orders only. For an order placed on the existing store, please contact Shriji Art directly.",
      },
    ],
  },
  "track-order": {
    title: "Track Your Order",
    description: "A little closer to home.",
    type: "track",
  },
  "shipping-policy": {
    title: "Shipping & Delivery",
    description:
      "Approved delivery information will appear here before live checkout launches.",
    type: "legal",
    sections: [
      {
        heading: "Policy content awaiting approval",
        body: "Shipping coverage, charges, dispatch times, delivery estimates and courier handling have not yet been supplied for this new storefront. The existing website advertises free shipping on orders over ₹499; eligibility and the complete terms must be confirmed before launch.",
      },
      {
        heading: "Need information about a real order?",
        body: "Please contact Shriji Art at shrijiart108@gmail.com or +91 88105 44623. No shipment is created by this preview.",
      },
    ],
  },
  "returns-policy": {
    title: "Returns & Refunds",
    description:
      "Clear terms matter. This policy is awaiting approved content.",
    type: "legal",
    sections: [
      {
        heading: "Policy content awaiting approval",
        body: "Return eligibility, cancellation rules, damaged-item procedures, time limits, return postage and refund timelines have not yet been approved. Illustrative return claims from the design presentation are not used as a store policy.",
      },
      {
        heading: "Speak with Shriji Art",
        body: "For a purchase made on the existing store, please contact shrijiart108@gmail.com or +91 88105 44623 to confirm the applicable terms.",
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy & Preferences",
    description:
      "Approved privacy policy content is required before production launch.",
    type: "legal",
    sections: [
      {
        heading: "Policy content awaiting approval",
        body: "The final privacy policy must describe the legal entity, data handling, processing purposes, retention, customer rights, third parties and contact procedures. This placeholder is not an approved legal policy.",
      },
      {
        heading: "What this preview stores",
        body: "Your bag, wishlist, optional demo profile, demo addresses and demo orders are stored locally in this browser. No authentication, payment or analytics provider is connected. Optional analytics and attribution collection are off while no analytics provider is configured. Avoid using real personal information in the demo.",
      },
      {
        heading: "Your preferences",
        body: "You can withdraw any previously saved analytics preference below. Analytics opt-in is unavailable until a provider and its consent flow are configured. Terms acceptance does not grant analytics consent. Browser settings can clear locally saved demo data.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    description:
      "The terms for this storefront are awaiting review and approval.",
    type: "legal",
    sections: [
      {
        heading: "Terms awaiting approval",
        body: "The business identity, conditions of sale, pricing terms, order acceptance, intellectual property, liability, disputes and jurisdiction must be provided by Shriji Art and reviewed before launch. This page does not establish commercial terms.",
      },
      {
        heading: "Development preview",
        body: "Orders created here are demos stored on your device. They do not create a sales contract, collect payment or trigger fulfilment.",
      },
    ],
  },
};
