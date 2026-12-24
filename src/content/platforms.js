export const platforms = [
    {
        slug: "shopify-chatbot",
        platform: "Shopify",
        published: true,
        updatedAt: "2026-12-13",
        metaTitle: "AI Chatbot for Shopify Stores | Tellvira",
        metaDescription:
            "Add an AI chatbot to your Shopify storefront in minutes. Answer shipping, returns, sizing and product FAQs 24/7 and send order inquiries to your team.",
        name: "Shopify",
        h1: "AI chatbot for Shopify stores",
        highlight: "Shopify stores",
        intro:
            "Shoppers often leave a Shopify store when they cannot find shipping times, return rules, or sizing details. Tellvira answers those questions 24/7 from your store pages and FAQs, then emails order-specific inquiries to your support team. It installs with one script tag and does not require access to your Shopify admin or orders.",
        summary:
            "Answer shipping, returns, and sizing questions on your Shopify storefront and route order issues to support.",
        painPointsHeading: "Stop losing shoppers to policy questions",
        useCasesHeading: "What your Shopify assistant can handle",
        howItWorksHeading: "Add Tellvira to Shopify in 3 steps",
        safetyNote:
            "Tellvira does not connect to Shopify orders, live inventory, or checkout. Never ask shoppers to share payment card details or passwords in chat.",
        painPoints: [
            {
                title: "Shipping and delivery questions before checkout",
                body: "Buyers often check dispatch times, international shipping rates, and carrier estimates before adding to cart. Surface your published policy right on product pages.",
            },
            {
                title: "Sizing and material uncertainty on mobile",
                body: "Size charts and care instructions are easy to miss on small screens. Let visitors ask about fit or materials directly instead of leaving the page.",
            },
            {
                title: "Order-status requests clogging your inbox",
                body: "When a customer has an order question, the assistant collects their email and a short note to send to your team.",
            },
        ],
        useCases: [
            {
                title: "Shipping, returns, and exchange policies",
                body: "Explain dispatch timelines, return windows, and exchange steps from your published store pages.",
            },
            {
                title: "Product specs, sizing, and care",
                body: "Answer questions using your product descriptions, size guides, and care instructions.",
            },
            {
                title: "Support and wholesale lead capture",
                body: "Collect contact details for custom orders, bulk inquiries, or order-specific help and send them straight to your team inbox.",
            },
        ],
        howItWorks: [
            {
                title: "Import your store content",
                body: "Add your shipping policy, returns page, size guides, and product FAQs in the Tellvira dashboard.",
            },
            {
                title: "Allow your Shopify domain",
                body: "In Bot Settings, add your storefront hostname. Its www version is included. Add your .myshopify.com preview domain separately if testing.",
            },
            {
                title: "Paste the snippet in theme.liquid",
                body: "Duplicate your active Shopify theme as a backup, open theme.liquid, and paste your Tellvira script tag right before the closing </body> tag.",
            },
        ],
        faq: [
            {
                question: "Does Tellvira connect to Shopify orders or live inventory?",
                answer:
                    "No. Installing the storefront script does not grant access to Shopify orders, customer accounts, or inventory. For order questions, Tellvira collects an email and a short note for your team.",
            },
            {
                question: "Will the chatbot appear on Shopify checkout pages?",
                answer:
                    "The script runs on storefront pages; it does not cover Shopify's hosted checkout.",
            },
            {
                question: "Will adding the script slow down my Shopify store?",
                answer:
                    "The snippet includes the defer attribute. Check your storefront after installation to see how it behaves with your theme and other scripts.",
            },
            {
                question: "What happens if I switch or update my Shopify theme?",
                answer:
                    "Theme code edits stay in the theme you edited. When publishing a new theme, paste the Tellvira snippet before </body> in the new theme's theme.liquid file.",
            },
        ],
        sampleConversation: [
            {
                from: "visitor",
                text: "How long does shipping take and what is your return window?",
            },
            {
                from: "bot",
                text: "Orders ship within 1–2 business days, and you can request a return within 30 days of delivery for unworn items. Would you like help with a specific order?",
            },
            {
                from: "visitor",
                text: "Yes, I need to check order #4821.",
            },
            {
                from: "bot",
                text: "I cannot look up live order status directly, but I can send your request to our support team. Please share your email and a short note—do not include card details.",
            },
        ],
        knowledgeChecklist: [
            "Dispatch times, shipping zones, and rates",
            "Return window, condition rules, and exchange steps",
            "Size charts with clear measurement units",
            "Material care and warranty FAQs",
            "Accepted payment methods and gift card rules",
        ],
        relatedSlugs: ["wix-chatbot", "webflow-chatbot"],
    },
    {
        slug: "wix-chatbot",
        platform: "Wix",
        published: true,
        updatedAt: "2026-12-13",
        metaTitle: "AI Chatbot for Wix Websites | Tellvira",
        metaDescription:
            "Add an AI chatbot to your Wix site without coding. Answer visitor questions 24/7 from your pages and capture leads by email. Start free with Tellvira.",
        name: "Wix",
        h1: "AI chatbot for Wix websites",
        highlight: "Wix websites",
        intro:
            "Turn your Wix website into a 24/7 front desk without rebuilding your pages. Tellvira learns from your Wix site content and uploaded FAQs, answers routine visitor questions, and emails leads or booking requests directly to your team.",
        summary:
            "Answer visitor questions on your Wix site 24/7 and capture leads via Wix Custom Code.",
        painPointsHeading: "Built for small business Wix sites",
        useCasesHeading: "How Wix site owners use Tellvira",
        howItWorksHeading: "Install on Wix without touching theme files",
        safetyNote:
            "Your Wix site needs an option for custom code or code injection. Test on your published URL, as editor previews may restrict third-party scripts.",
        painPoints: [
            {
                title: "Visitors leave instead of filling out long forms",
                body: "Someone looking for hours, pricing, or service details wants a quick answer before sending a message.",
            },
            {
                title: "Missed inquiries outside business hours",
                body: "Keep capturing names, emails, and appointment requests at night and on weekends so your team can follow up.",
            },
            {
                title: "Give visitors another way to get answers",
                body: "Let visitors ask questions about the information in your site content and FAQs.",
            },
        ],
        useCases: [
            {
                title: "Service and pricing FAQs",
                body: "Explain packages, starting prices, hours, and directions using your published Wix pages.",
            },
            {
                title: "Appointment and quote requests",
                body: "Collect visitor contact details and preferred dates, then send them to your inbox for confirmation.",
            },
            {
                title: "Consistent branding",
                body: "Match your Wix palette, font family, border radius, and launcher label from the Tellvira Appearance tab.",
            },
        ],
        howItWorks: [
            {
                title: "Add your Wix pages and FAQs",
                body: "Paste your site content or upload brochures and price lists in the Tellvira Knowledge Base.",
            },
            {
                title: "Whitelist your Wix domain",
                body: "Add your live domain under Allowed domains in Tellvira Settings. Its www version is included.",
            },
            {
                title: "Paste in Wix Custom Code",
                body: "In your Wix dashboard, go to Settings > Custom Code, add your Tellvira snippet to Body - end on all pages, and publish.",
            },
        ],
        faq: [
            {
                question: "Do I need Wix Velo or a developer to install Tellvira?",
                answer:
                    "No. Use Wix's built-in Custom Code settings (Body - end) to paste the script snippet once across all pages.",
            },
            {
                question: "Why doesn't the widget show in the Wix Editor preview?",
                answer:
                    "Wix often blocks or limits external scripts inside the editor preview. Publish your site and check your live domain.",
            },
            {
                question: "Does Tellvira book directly into Wix Bookings?",
                answer:
                    "No. Tellvira collects the visitor's contact info and preferred date/time and emails the request to your team to confirm.",
            },
            {
                question: "Can I use Tellvira alongside Wix Forms?",
                answer:
                    "Yes. Visitors who prefer browsing can use the chatbot for quick questions and submit a lead right inside the chat.",
            },
        ],
        sampleConversation: [
            {
                from: "visitor",
                text: "Do you offer weekend consultations and where do I park?",
            },
            {
                from: "bot",
                text: "We are open Saturdays from 9 AM to 2 PM, with free street parking right outside the main entrance. Would you like to request a Saturday callback?",
            },
            {
                from: "visitor",
                text: "Yes, please.",
            },
            {
                from: "bot",
                text: "Leave your name, phone or email, and preferred time—our team will confirm availability directly.",
            },
        ],
        knowledgeChecklist: [
            "Business hours, holiday closures, and parking details",
            "Service descriptions and starting prices",
            "Booking request and cancellation policies",
            "Team contact instructions for urgent questions",
        ],
        relatedSlugs: ["squarespace-chatbot", "shopify-chatbot"],
    },
    {
        slug: "squarespace-chatbot",
        platform: "Squarespace",
        published: true,
        updatedAt: "2026-12-13",
        metaTitle: "AI Chatbot for Squarespace Websites | Tellvira",
        metaDescription:
            "Add an AI chatbot to your Squarespace site. Answer visitor questions from your content and collect leads by email. Start free.",
        name: "Squarespace",
        h1: "AI chatbot for Squarespace websites",
        highlight: "Squarespace websites",
        intro:
            "Keep your Squarespace design minimal while giving visitors instant answers. Tellvira blends into your site's colors and typography, answers questions from your published pages, and emails qualified leads to your team.",
        summary:
            "Embed a brand-matched AI assistant on Squarespace using Footer Code Injection.",
        painPointsHeading: "Clean answers without cluttering your design",
        useCasesHeading: "What Tellvira handles on Squarespace",
        howItWorksHeading: "Add to Squarespace in minutes",
        safetyNote:
            "Your Squarespace site needs an option for custom code or code injection.",
        painPoints: [
            {
                title: "Minimalist pages leave details out",
                body: "Squarespace sites look great with clean layouts, which means detailed FAQs are often tucked away on separate pages.",
            },
            {
                title: "Visitors hesitate before emailing",
                body: "Give prospective clients a quick way to check pricing, availability process, or service scope before they commit to an inquiry.",
            },
            {
                title: "Generic widgets clash with your brand",
                body: "Customize your primary color, light/dark mode, border radius, and font family so the launcher fits your template.",
            },
        ],
        useCases: [
            {
                title: "Client and consultation inquiries",
                body: "Capture project details, preferred dates, and contact info for agencies, studios, and local services.",
            },
            {
                title: "24/7 FAQ coverage",
                body: "Answer repeat questions about location, pricing tiers, policies, and onboarding steps from your docs.",
            },
            {
                title: "Lead notifications to your inbox",
                body: "Receive structured lead emails and optional visitor confirmation emails automatically.",
            },
        ],
        howItWorks: [
            {
                title: "Add your Squarespace pages or files",
                body: "Train your Tellvira bot on your Squarespace pages or uploaded files (PDF, DOCX, TXT).",
            },
            {
                title: "Match your Squarespace style",
                body: "Pick your brand hex color, font, and widget position in Appearance, and add your domain in Settings.",
            },
            {
                title: "Paste in Footer Code Injection",
                body: "In Squarespace, open Settings > Developer Tools > Code Injection, paste the snippet in Footer, and save.",
            },
        ],
        faq: [
            {
                question: "Where do I paste the Tellvira script in Squarespace?",
                answer:
                    "Open your Squarespace Code Injection settings, paste the snippet into the Footer box, and save.",
            },
            {
                question: "Can I hide the chatbot on specific Squarespace pages?",
                answer:
                    "If you only want the assistant on certain pages, use a Code Block or per-page Header/Footer Injection instead of site-wide injection.",
            },
            {
                question: "Does it work on Squarespace mobile views?",
                answer:
                    "The widget adapts to mobile viewports. You can adjust horizontal and bottom offsets to place it on the page.",
            },
        ],
        sampleConversation: [
            {
                from: "visitor",
                text: "What is included in your starter consultation package?",
            },
            {
                from: "bot",
                text: "Our starter consultation covers a 45-minute discovery call and a written scope summary. Would you like to request a time with our team?",
            },
            {
                from: "visitor",
                text: "Sure, how do I book?",
            },
            {
                from: "bot",
                text: "Share your name, email, and preferred day here—I will forward your request and our team will follow up to confirm.",
            },
        ],
        knowledgeChecklist: [
            "Service packages and consultation process",
            "Office hours, studio address, and contact options",
            "Published pricing or starting rates",
            "Policies, timelines, and onboarding FAQs",
        ],
        relatedSlugs: ["webflow-chatbot", "wix-chatbot"],
    },
    {
        slug: "webflow-chatbot",
        platform: "Webflow",
        published: true,
        updatedAt: "2026-12-13",
        metaTitle: "AI Chatbot for Webflow Sites | Tellvira",
        metaDescription:
            "Add an AI chatbot to your Webflow site with one script tag. Answer visitor questions from your content and collect leads by email. Start free.",
        name: "Webflow",
        h1: "AI chatbot for Webflow sites",
        highlight: "Webflow sites",
        intro:
            "Tellvira keeps widget styles inside its own Shadow DOM. Add the script through Webflow custom code settings, then use your site content and knowledge base to answer visitor questions and collect leads.",
        summary:
            "Add a chatbot with isolated widget styles to Webflow through custom code settings.",
        painPointsHeading: "Made for Webflow sites and agencies",
        useCasesHeading: "Why Webflow teams choose Tellvira",
        howItWorksHeading: "Deploy on Webflow in 3 steps",
        safetyNote:
            "Your Webflow site needs an option for custom code or code injection. Add the hostnames you use for testing and production to Allowed domains.",
        painPoints: [
            {
                title: "Keep widget styles separate from your site styles",
                body: "Tellvira renders its widget inside a Shadow DOM to isolate widget styles from your Webflow page styles.",
            },
            {
                title: "Help visitors find answers across your pages",
                body: "Add relevant Webflow pages and FAQs to your knowledge base so visitors can ask about them in one place.",
            },
            {
                title: "Make it easy to send an inquiry",
                body: "Visitors can share their contact details and a short note, which Tellvira sends to your team by email.",
            },
        ],
        useCases: [
            {
                title: "SaaS and agency lead qualification",
                body: "Answer product or service questions from your docs and capture qualified visitor requests by email.",
            },
            {
                title: "Client handoff for freelance Webflow builds",
                body: "Set up the knowledge base, add the snippet through Webflow custom code settings, and route visitor inquiries to your team by email.",
            },
            {
                title: "Custom JavaScript API control",
                body: "Trigger open/close actions from your own Webflow buttons using Tellvira's JavaScript API.",
            },
        ],
        howItWorks: [
            {
                title: "Configure your bot and knowledge",
                body: "Add your Webflow site pages, docs, or FAQs and customize the widget look in Appearance.",
            },
            {
                title: "Set Allowed domains",
                body: "Add your custom domain (and your .webflow.io staging domain while testing) in Tellvira Settings.",
            },
            {
                title: "Paste in Webflow Footer Code",
                body: "Open Webflow Site Settings > Custom Code > Footer Code, paste the Tellvira script tag, save, and publish.",
            },
        ],
        faq: [
            {
                question: "Will Tellvira conflict with my Webflow CSS or interactions?",
                answer:
                    "The widget uses a Shadow DOM to isolate its styles from your Webflow stylesheet.",
            },
            {
                question: "Can I open the chatbot from a custom Webflow button?",
                answer:
                    "Yes. Use Tellvira's JavaScript API methods documented in the Install guides to open or control the widget from any button.",
            },
            {
                question: "Can I test on my .webflow.io staging URL first?",
                answer:
                    "Yes—just include your .webflow.io hostname in Allowed domains in Bot Settings before publishing.",
            },
        ],
        sampleConversation: [
            {
                from: "visitor",
                text: "Do you build custom Webflow sites and what is your typical timeline?",
            },
            {
                from: "bot",
                text: "Yes, most marketing sites take 3–5 weeks from kickoff to launch depending on page count. Would you like to share your project details for a quote?",
            },
            {
                from: "visitor",
                text: "Yes, where should I send them?",
            },
            {
                from: "bot",
                text: "Drop your name, email, and a quick summary here—I will email it straight to the team.",
            },
        ],
        knowledgeChecklist: [
            "Service scope, timelines, and starting budgets",
            "Product features, integrations, and pricing FAQs",
            "Support hours and inquiry response process",
            "Staging and production domain hostnames",
        ],
        relatedSlugs: ["shopify-chatbot", "squarespace-chatbot"],
    },
];

export const publishedPlatforms = platforms.filter((p) => p.published === true);
