export const homeFaq = [
  {
    question: "How do I add an AI chatbot for my website?",
    answer:
      "Create your bot, add your website content, and paste the install snippet into your site. This AI chatbot for website visitors answers from your content and sends leads or appointment requests to your team for follow-up.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Setup takes a few steps: import your docs, match the colors, and add your script snippet.",
  },
  {
    question: "What happens if the bot does not know the answer?",
    answer:
      "It answers from your imported content and politely says it does not know when it is outside the source material. You can review the conversation later and improve the knowledge base.",
  },
  {
    question: "What counts as a conversation?",
    answer:
      "A conversation is one visitor chat session, however many messages it has.",
  },
  {
    question: "Does it work with WordPress, Shopify, Wix and Squarespace?",
    answer:
      "Yes. Tellvira works on WordPress, Shopify, Wix, Squarespace and any other website where you can add a custom script. Follow the setup guide for your platform.",
    links: [
      { label: "WordPress", href: "/wordpress-chatbot" },
      { label: "Shopify", href: "/shopify-chatbot" },
      { label: "Wix", href: "/wix-chatbot" },
      { label: "Squarespace", href: "/squarespace-chatbot" },
    ],
  },
  {
    question: "What happens if I reach my monthly conversation limit?",
    answer:
      "The next new conversation is blocked for the rest of the billing cycle and the message request is rejected with “Monthly conversation limit reached.”, so visitors see that notice in the widget. Conversations already open can continue until their own message cap or the 24-hour inactivity expiry. Your usage count resets at the start of the next billing cycle, and upgrading your plan raises the limit immediately.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Cancel anytime; paid access continues until the end of the current billing period.",
  },
  {
    question: "How is my visitors' data handled?",
    answer:
      "Visitor messages and your content are processed to provide the service, including by our AI provider. The bot owner can view conversations and any contact details visitors submit. See our Privacy Policy for details on data handling and retention.",
  },
  {
    question: "Is Tellvira HIPAA compliant?",
    answer:
      "No. Tellvira is not designed for protected health information, and we do not sign a HIPAA BAA. It is meant for general questions about hours, services, pricing and booking requests, so please do not ask visitors to share medical records or health details in chat.",
  },
];

export const billingFaq = [
  [
    "Can I use an AI chatbot for my website free?",
    "Yes. Tellvira has a Free plan at $0 with 50 conversations per month and one bot. Start without a credit card, test your content, and upgrade when you need a higher monthly limit.",
  ],
  [
    "How does billing work?",
    "Paid plans are billed monthly. The payment provider handles payments and taxes as Merchant of Record; applicable taxes may be added at checkout depending on your location.",
  ],
  [
    "Can I cancel anytime?",
    "Yes. Cancel anytime from the dashboard or billing portal. Your paid access continues until the end of the current billing period.",
  ],
  [
    "What happens when I change plans?",
    "Upgrades take effect immediately with a prorated charge. Downgrades are scheduled for the end of the current billing period.",
  ],
  [
    "Is there a money-back guarantee?",
    "Yes. Request a refund within 30 days of a paid subscription charge. See the Refund Policy for how to request it through the billing portal or our support team.",
  ],
].map(([question, answer]) => ({ question, answer }));
