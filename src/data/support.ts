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
        heading: "How can I place an order?",
        body: "Save your preferred pieces in your bag. Online checkout on this website is not available yet; contact Shriji Art or shop on the existing store at shrijiart.com.",
      },
      {
        heading: "Where can I ask about shipping or returns?",
        body: "Cash on Delivery, free delivery, 7-day easy returns and delivery in 4–7 days are available. Contact shrijiart108@gmail.com or +91 88105 44623 for help with your order.",
      },
      {
        heading: "Do you accept gifting or bulk enquiries?",
        body: "The Shriji Art team can help with gifting and bulk order enquiries. Use the contact page to prepare an email or call the team.",
      },
      {
        heading: "Where are my bag and wishlist saved?",
        body: "Your shopping bag and wishlist are saved in this browser’s local storage. They stay on this device and are not synced to an account.",
      },
      {
        heading: "How do I track an existing order?",
        body: "Contact Shriji Art with your order reference for delivery updates. Online tracking on this website is not available yet.",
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
    description: "Free delivery. Get it delivered in 4–7 days.",
    type: "legal",
    sections: [
      {
        heading: "Delivery and payment",
        body: "Free Delivery and Cash on Delivery are available. Get it delivered in 4–7 days.",
      },
      {
        heading: "Help with your delivery",
        body: "For delivery to a particular address or an update on your order, contact Shriji Art at shrijiart108@gmail.com or +91 88105 44623 with your order reference.",
      },
    ],
  },
  "returns-policy": {
    title: "Returns & Refunds",
    description:
      "7-day easy returns. Speak with our team for help with your purchase.",
    type: "legal",
    sections: [
      {
        heading: "7-day easy returns",
        body: "Shriji Art offers 7-day easy returns. Contact our team with your order reference to request a return and receive the instructions for your order.",
      },
      {
        heading: "Return assistance",
        body: "Email shrijiart108@gmail.com or call +91 88105 44623. The team will guide you through return handling and refund information for your purchase.",
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy & Preferences",
    description: "How your saved preferences work on this website.",
    type: "legal",
    sections: [
      {
        heading: "Privacy information",
        body: "For questions about your personal information, contact Shriji Art at shrijiart108@gmail.com. A complete legal privacy policy is being finalized; the information below describes current website behavior.",
      },
      {
        heading: "What this website stores",
        body: "Your bag and wishlist are saved in this browser. Enquiry forms prepare a draft in your email app; they do not submit information automatically. Optional analytics is off. Account access and payment collection are unavailable on this website.",
      },
      {
        heading: "Your preferences",
        body: "You can withdraw a saved analytics preference below. Accepting terms does not grant analytics consent. Your browser settings can clear your saved bag and wishlist.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    description: "Information about shopping with Shriji Art.",
    type: "legal",
    sections: [
      {
        heading: "Terms of purchase",
        body: "Complete terms of purchase are being finalized. Please contact Shriji Art before placing an order if you have questions about pricing, delivery, returns or the terms applying to your purchase.",
      },
      {
        heading: "Orders and enquiries",
        body: "Saving items in your bag or preparing an enquiry does not place an order. Orders and payment must be arranged through Shriji Art or the existing store until online checkout is available here.",
      },
    ],
  },
};
