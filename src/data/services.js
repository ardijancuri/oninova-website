import strategyPreview from '../assets/services/hover/product-strategy.webp';
import designPreview from '../assets/services/hover/experience-design.webp';
import developmentPreview from '../assets/services/hover/development.webp';
import platformsPreview from '../assets/services/hover/business-platforms.webp';
import commercePreview from '../assets/services/hover/commerce-automation.webp';
import automationPreview from '../assets/services/hover/ai-automation.webp';
import wideStrategyPreview from '../assets/services/wide/product-strategy.webp';
import wideDesignPreview from '../assets/services/wide/experience-design.webp';
import wideCommercePreview from '../assets/services/wide/commerce-automation.webp';
import wideAutomationPreview from '../assets/services/wide/ai-automation.webp';
import developmentDetail from '../assets/services/detail/development.webp';
import platformsDetail from '../assets/services/detail/business-platforms.webp';

export const services = [
  {
    id: 'product-strategy',
    title: 'Product strategy',
    description: 'We help you decide what belongs in the first release and what can wait.',
    capabilities: ['Product discovery and research', 'Feature priorities', 'Technical planning', 'Launch roadmap'],
    image: strategyPreview,
    wideImage: wideStrategyPreview,
    imageAlt: 'A matrix that prioritizes features by impact and effort',
    imageBackground: '#f2f1ed',
  },
  {
    id: 'experience-design',
    title: 'Experience design',
    description: 'We design screens around what people need to do, like finding a product or booking a service.',
    capabilities: ['User flows', 'Website and app design', 'Responsive interfaces', 'Interactive prototypes', 'Brand identity'],
    image: designPreview,
    wideImage: wideDesignPreview,
    imageAlt: 'Desktop and mobile wireframes for the same interface',
    imageBackground: '#a8cdea',
  },
  {
    id: 'software-development',
    title: 'Development',
    description: 'We build your website or app and help you keep it up to date after launch.',
    capabilities: ['Website development', 'Web and mobile apps', 'Custom platforms', 'Performance improvements', 'Updates after launch'],
    image: developmentPreview,
    detailImage: developmentDetail,
    imageAlt: 'React code for a release board beside its app preview',
    imageBackground: '#15191c',
  },
  {
    id: 'business-platforms',
    title: 'Business platforms',
    description: 'We build the software your team uses to manage customers, stock, and sales.',
    capabilities: ['CRM and customer records', 'Team workflows', 'Admin dashboards and reporting', 'Retail software and POS', 'Inventory and invoicing', 'System integrations'],
    image: platformsPreview,
    detailImage: platformsDetail,
    imageAlt: 'An inventory list connected to an order with stock reserved',
    imageBackground: '#e4edf1',
  },
  {
    id: 'commerce-automation',
    title: 'E-commerce',
    description: 'We build online stores where customers can browse and pay, and your team can manage orders.',
    capabilities: ['Retail and wholesale stores', 'Product catalogs', 'Checkout and payment integrations', 'Order and inventory management', 'Customer notifications'],
    image: commercePreview,
    wideImage: wideCommercePreview,
    imageAlt: 'A payment card beside an order confirmation',
    imageBackground: 'linear-gradient(165.56deg, #eae5dc 57.8%, #dad3c8 57.8%)',
  },
  {
    id: 'ai-automation',
    title: 'AI Automation & Services',
    description: 'We build AI assistants that work with the tools you already use. They can sort requests, pull details from documents, and send work to someone for review.',
    capabilities: ['AI assistants', 'Workflow automation', 'Document processing', 'System integrations', 'Human review and approvals', 'Monitoring and reporting'],
    image: automationPreview,
    wideImage: wideAutomationPreview,
    imageAlt: 'An incoming document flows through AI processing into a data table and an approval step',
    imageBackground: '#e1e9f0',
  },
];
