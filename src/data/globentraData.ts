import { BusinessSector, ProjectOpportunityRecord, SiteSettingsRecord } from '../types/globentra';

export const APPLICANT_TYPES = [
  'Buyer',
  'Seller',
  'Manufacturer',
  'Supplier',
  'Trader',
  'Service Provider',
  'Project Owner',
  'Investor',
  'Business Partner',
  'Other',
] as const;

export const APPLICATION_STATUSES = [
  'New',
  'Under Review',
  'Contacted',
  'Matching in Progress',
  'Connected',
  'Closed',
] as const;

export const CORE_CAPABILITIES = [
  {
    index: '01',
    title: 'Business Facilitation',
    titleHi: 'बिजनेस फैसिलिटेशन',
    description:
      'Structured coordination between corporate buyers, producers, institutional stakeholders, and commercial counterparties across domestic and cross-border markets.',
    descriptionHi:
      'घरेलू और अंतरराष्ट्रीय बाजारों में कॉर्पोरेट खरीदारों, उत्पादकों, संस्थागत हितधारकों और व्यापारिक साझेदारों के बीच संरचित समन्वय।',
  },
  {
    index: '02',
    title: 'Buyer-Seller Connections',
    titleHi: 'बायर-सेलर कनेक्शन',
    description:
      'Targeted partner matching driven by material grades, capacity requirements, regional logistics, and verified commercial intent.',
    descriptionHi:
      'मटेरियल ग्रेड, उत्पादन क्षमता, क्षेत्रीय लॉजिस्टिक्स और वास्तविक व्यापारिक आवश्यकता के आधार पर सटीक पार्टनर मैचिंग।',
  },
  {
    index: '03',
    title: 'Sourcing & Procurement',
    titleHi: 'सोर्सिंग और प्रोक्योरमेंट',
    description:
      'End-to-end requirement scoping and supplier identification across industrial metals, agricultural commodities, healthcare supplies, and capital equipment.',
    descriptionHi:
      'धातु, कृषि उत्पाद, हेल्थकेयर सामग्री और औद्योगिक उपकरणों के लिए विश्वसनीय आपूर्तिकर्ताओं की पहचान व सोर्सिंग सहायता।',
  },
  {
    index: '04',
    title: 'Project Coordination',
    titleHi: 'प्रोजेक्ट समन्वय',
    description:
      'Operational alignment across EPC contractors, institutional project owners, technical specialists, and consortium partners.',
    descriptionHi:
      'EPC ठेकेदारों, संस्थागत प्रोजेक्ट मालिकों, तकनीकी विशेषज्ञों और कंसोर्टियम पार्टनर्स के बीच संचालन समन्वय।',
  },
  {
    index: '05',
    title: 'Technical & Implementation Support',
    titleHi: 'तकनीकी और कार्यान्वयन सहायता',
    description:
      'Feasibility evaluation, specification review, engineering coordination, and digital deployment oversight through specialized network partners.',
    descriptionHi:
      'विशेषज्ञ नेटवर्क पार्टनर्स के माध्यम से तकनीकी मूल्यांकन, स्पेसिफिकेशन समीक्षा और कार्यान्वयन सहायता।',
  },
  {
    index: '06',
    title: 'Documentation & Compliance',
    titleHi: 'डॉक्यूमेंटेशन और अनुपालन',
    description:
      'Guidance across MSME/Udyam, GST, Import Export Code (IEC), licensing frameworks, and institutional tender documentation.',
    descriptionHi:
      'MSME/उद्यम, GST, इम्पोर्ट-एक्सपोर्ट कोड (IEC), लाइसेंस और टेंडर डॉक्यूमेंटेशन में मार्गदर्शन।',
  },
  {
    index: '07',
    title: 'Commercial & Financial Facilitation',
    titleHi: 'कमर्शियल और फाइनेंशियल सहायता',
    description:
      'Advisory alignment for working capital, machinery finance, project funding structures, and institutional investment readiness.',
    descriptionHi:
      'वर्किंग कैपिटल, मशीनरी लोन, प्रोजेक्ट फाइनेंस और निवेश की तैयारी हेतु परामर्श सहायता।',
  },
];

export const BUSINESS_SECTORS: BusinessSector[] = [
  {
    slug: 'metals-scrap',
    indexNumber: '01',
    name: 'Metals & Scrap',
    shortTitle: 'Metals & Scrap',
    tagline: 'Ferrous, Non-Ferrous & Industrial Scrap Supply Networks',
    summary:
      'Structured trade facilitation across refined metals, alloys, semi-finished metal forms, and industrial scrap procurement for foundries, manufacturers, and recyclers.',
    extendedOverview:
      'Globentra connects smelters, rolling mills, stockists, scrap processors, and industrial end-buyers across domestic hubs and international trade corridors. Whether sourcing cathode-grade copper, aluminium ingots, stainless steel coils, or recurring HMS/industrial scrap streams, our network aligns specification compliance with reliable supply.',
    categories: [
      'Copper and Copper Alloys',
      'Aluminium and Aluminium Alloys',
      'Brass',
      'Iron and Steel',
      'Stainless Steel',
      'Industrial Metal Scrap',
      'Recycling and Scrap Procurement',
    ],
    capabilities: [
      'Grade-matched buyer and seller introductions across ferrous and non-ferrous commodities',
      'Recurring industrial scrap off-take and foundry procurement coordination',
      'Domestic dispatch and import-export trade documentation coordination',
      'Access to administrator-updated daily metal rate updates for Copper, Aluminium, Iron, and Brass',
    ],
    targetParticipants: ['Foundries & Smelters', 'Metal Traders & Importers', 'Scrap Yards & Recyclers', 'OEM Manufacturers'],
    dynamicFields: [
      { key: 'metalAndGrade', label: 'Metal Type & Grade', placeholder: 'e.g., Copper Millberry / Aluminium 6063 / HMS 1&2', type: 'text', required: true },
      { key: 'quantityMtKg', label: 'Quantity (MT / KG)', placeholder: 'e.g., 50 MT / Month or 2,000 KG', type: 'text', required: true },
      {
        key: 'requirementMode',
        label: 'Buy or Supply?',
        placeholder: 'Select requirement direction',
        type: 'select',
        options: ['Want to Buy (Buyer)', 'Want to Supply / Sell', 'Both Buy & Supply'],
        required: true,
      },
      { key: 'deliveryLocation', label: 'Delivery City / Port', placeholder: 'e.g., Nhava Sheva, Mundra, Delhi NCR', type: 'text', required: true },
    ],
  },
  {
    slug: 'agriculture-food',
    indexNumber: '02',
    name: 'Agriculture & Food',
    shortTitle: 'Agriculture & Food',
    tagline: 'Commodities, Food Processing & Protected Cultivation Projects',
    summary:
      'Connecting FPOs, agri-processors, exporters, and institutional buyers across staple grains, spices, value-added food products, and modern polyhouse infrastructure.',
    extendedOverview:
      'From bulk commodity sourcing to turnkey protected cultivation and agri-input distribution, Globentra bridges primary agricultural ecosystems with domestic retail chains, food processors, and international export markets.',
    categories: [
      'Cereals and Grains',
      'Pulses and Legumes',
      'Spices and Condiments',
      'Oilseeds and Feed',
      'Fruits and Vegetables',
      'Food Processing',
      'Value-Added Agricultural Products',
      'Polyhouse and Net-house Projects',
      'Agri Inputs and Crop Solutions',
      'Bio-stimulants, Pesticides and Soil Applications',
    ],
    capabilities: [
      'Bulk sourcing of graded grains, pulses, oilseeds, and spices',
      'Turnkey polyhouse and net-house project partner identification',
      'Distribution tie-ups for bio-stimulants, crop nutrition, and soil applications',
      'Export packaging, phytosanitary coordination, and food processing plant sourcing',
    ],
    targetParticipants: ['Agri Exporters', 'Food Processing Units', 'FPOs & Distributors', 'Polyhouse EPC Contractors'],
    dynamicFields: [
      { key: 'productAndGrade', label: 'Crop / Food Product & Grade', placeholder: 'e.g., Basmati Rice / Turmeric / Polyhouse Setup', type: 'text', required: true },
      { key: 'quantity', label: 'Quantity / Project Scale', placeholder: 'e.g., 25 MT or 1 Acre Polyhouse', type: 'text', required: true },
      {
        key: 'tradeScope',
        label: 'Domestic or Export?',
        placeholder: 'Select trade scope',
        type: 'select',
        options: ['Domestic India', 'International Export', 'Import into India', 'Both Domestic & Export'],
        required: true,
      },
      { key: 'packagingTimeline', label: 'Packaging & Delivery Window', placeholder: 'e.g., 50kg PP bags, Immediate dispatch', type: 'text', required: false },
    ],
  },
  {
    slug: 'infrastructure-construction',
    indexNumber: '03',
    name: 'Infrastructure & Construction',
    shortTitle: 'Infrastructure',
    tagline: 'Civil Engineering, Warehousing & Turnkey EPC Execution',
    summary:
      'Facilitating connections across civil contractors, material suppliers, warehousing developers, and turnkey EPC project stakeholders.',
    extendedOverview:
      'Globentra supports residential, commercial, industrial, and civil infrastructure delivery by uniting project owners with qualified EPC contractors, structural material suppliers, warehousing developers, and institutional execution partners.',
    categories: [
      'Residential and Commercial Construction',
      'Roads, Bridges and Civil Infrastructure',
      'Industrial Construction',
      'Warehousing',
      'Institutional Infrastructure',
      'Industrial Facility Development',
      'EPC Projects',
    ],
    capabilities: [
      'EPC partner identification and subcontractor alignment',
      'Bulk construction material and structural steel procurement support',
      'Industrial facility and modern warehousing development coordination',
      'Institutional campus and commercial complex execution tie-ups',
    ],
    targetParticipants: ['Real Estate & Industrial Developers', 'Civil & EPC Contractors', 'Material Manufacturers', 'Warehousing Operators'],
    dynamicFields: [
      { key: 'projectType', label: 'Project Type & Size', placeholder: 'e.g., 1,00,000 sq.ft Warehouse / Commercial EPC', type: 'text', required: true },
      { key: 'projectLocation', label: 'Site Location', placeholder: 'City / Industrial Corridor', type: 'text', required: true },
      {
        key: 'projectStage',
        label: 'Current Stage',
        placeholder: 'Select project stage',
        type: 'select',
        options: ['Planning / Feasibility', 'Tender / Partner Selection', 'Active Construction', 'Material Supply Only'],
        required: true,
      },
    ],
  },
  {
    slug: 'government-institutional',
    indexNumber: '04',
    name: 'Government & Institutional Projects',
    shortTitle: 'Govt & Institutional',
    tagline: 'PPP Frameworks, Tender Support & Institutional Execution',
    summary:
      'Structured support for public sector initiatives, Public-Private Partnerships (PPP), institutional infrastructure, feasibility structuring, and execution coordination.',
    extendedOverview:
      'Public and institutional undertakings demand rigorous documentation, technical eligibility, and aligned consortium partners. Globentra facilitates project identification, feasibility preparation, tender coordination, and multi-party execution readiness.',
    categories: [
      'Government Projects',
      'Public-Private Partnerships (PPP)',
      'Institutional Projects',
      'Government Tender Support',
      'Project Identification and Feasibility',
      'Project Structuring and Documentation',
      'Funding and Investment Facilitation',
      'Execution Coordination',
    ],
    capabilities: [
      'Consortium and joint-venture partner identification for institutional tenders',
      'Project feasibility studies, DPR alignment, and compliance documentation',
      'PPP structuring support and institutional funding coordination',
      'Vendor and implementation coordination for public-sector mandates',
    ],
    targetParticipants: ['Institutional Bodies', 'PPP Consortium Bidders', 'Public Sector Contractors', 'Infrastructure Consultants'],
    dynamicFields: [
      { key: 'departmentOrg', label: 'Department / Institution Name', placeholder: 'PSU, University, Municipal or Consortium name', type: 'text', required: true },
      { key: 'projectLocation', label: 'Project Location & Estimated Value', placeholder: 'e.g., Madhya Pradesh · INR 10 Cr', type: 'text', required: true },
      { key: 'requiredSupport', label: 'Support Needed', placeholder: 'Tender prep, JV partner, documentation, or supply', type: 'text', required: true },
    ],
  },
  {
    slug: 'finance-business-solutions',
    indexNumber: '05',
    name: 'Finance & Business Solutions',
    shortTitle: 'Finance & Advisory',
    tagline: 'Growth Capital, Project Finance & Commercial Structuring',
    summary:
      'Connecting enterprises with working capital, machinery loans, project finance structures, investor networks, and financial modelling advisory.',
    extendedOverview:
      'Sustainable trade and industrial expansion require structured capital. Globentra helps businesses articulate bankable project profiles and connect with appropriate lending, institutional finance, and strategic growth advisory channels.',
    categories: [
      'Business Loans',
      'Working Capital',
      'Machinery and Equipment Loans',
      'Agriculture and Allied Loans',
      'Project Finance',
      'Investment and Funding Support',
      'Business Growth Advisory',
      'Financial Planning and Modelling',
    ],
    capabilities: [
      'Requirement alignment for working capital, term loans, and equipment financing',
      'Project finance structuring and financial model preparation',
      'Agri-allied credit and expansion funding coordination',
      'Strategic growth advisory and investor readiness documentation',
    ],
    targetParticipants: ['MSMEs & Mid-Market Corporates', 'Project Developers', 'Agri Enterprises', 'Private Investors & Advisors'],
    dynamicFields: [
      {
        key: 'financialAssistanceType',
        label: 'Type of Financial Assistance',
        placeholder: 'Select financing type',
        type: 'select',
        options: [
          'Working Capital / Business Loan',
          'Machinery & Equipment Loan',
          'Agriculture & Allied Loan',
          'Project Finance / Investment',
          'Financial Planning & Advisory',
        ],
        required: true,
      },
      { key: 'fundingAmount', label: 'Required Loan / Funding Amount', placeholder: 'e.g., INR 50 Lakhs / 2 Cr', type: 'text', required: true },
      { key: 'fundingPurpose', label: 'Purpose & Entity Type', placeholder: 'e.g., Pvt Ltd · Plant expansion or inventory', type: 'text', required: true },
    ],
  },
  {
    slug: 'healthcare-wellness',
    indexNumber: '06',
    name: 'Healthcare & Wellness',
    shortTitle: 'Healthcare',
    tagline: 'Hospital Infrastructure, Diagnostics & Wellness Supply Chains',
    summary:
      'Procurement and project facilitation across medical consumables, diagnostic devices, hospital setups, laboratory supplies, and natural wellness products.',
    extendedOverview:
      'Globentra connects hospitals, diagnostic chains, institutional buyers, and international distributors with compliant manufacturers of medical consumables, hospital furniture, PPE, laboratory equipment, and herbal/preventive wellness lines.',
    categories: [
      'Medical Consumables',
      'Hospital Equipment and Furniture',
      'Diagnostic and Monitoring Devices',
      'PPE and Safety Supplies',
      'Laboratory Supplies',
      'Healthcare Projects',
      'Preventive Healthcare',
      'Nutrition and Wellness Products',
      'Herbal and Natural Products',
    ],
    capabilities: [
      'Hospital equipment and turnkey healthcare project procurement',
      'Bulk medical consumables, PPE, and laboratory supply matching',
      'Diagnostic and patient monitoring equipment sourcing',
      'Contract manufacturing and distribution for nutrition and herbal products',
    ],
    targetParticipants: ['Hospitals & Clinics', 'Diagnostic Centers', 'Medical Device Manufacturers', 'Wellness & Nutraceutical Brands'],
    dynamicFields: [
      { key: 'equipmentOrProduct', label: 'Equipment / Consumable / Product Name', placeholder: 'e.g., Diagnostic Device, Hospital Beds, Herbal Line', type: 'text', required: true },
      { key: 'quantity', label: 'Quantity / Facility Scale', placeholder: 'e.g., 50 Beds or 10,000 Packs', type: 'text', required: true },
      { key: 'requiredCertifications', label: 'Required Certifications (Optional)', placeholder: 'e.g., ISO 13485, CDSCO, FSSAI, GMP', type: 'text', required: false },
    ],
  },
  {
    slug: 'it-digital-solutions',
    indexNumber: '07',
    name: 'IT & Digital Solutions',
    shortTitle: 'IT & Digital',
    tagline: 'Enterprise Software, ERP, Cloud & Digital Transformation',
    summary:
      'Bridging enterprises with engineering teams for custom software, ERP/CRM implementation, e-commerce platforms, cloud modernization, and cybersecurity.',
    extendedOverview:
      'Modern trade and industrial operations depend on reliable digital systems. Globentra matches organizations seeking custom software, mobile platforms, BI analytics, ERP deployments, and security hardening with vetted technology implementation partners.',
    categories: [
      'Software Development',
      'Website and Web Application Development',
      'Mobile Application Development',
      'E-commerce Platforms',
      'CRM and Business Automation',
      'Data and Business Intelligence',
      'ERP Systems',
      'Cloud Solutions',
      'Cybersecurity',
      'Digital Transformation and Consulting',
    ],
    capabilities: [
      'Custom web, mobile, and B2B commerce platform delivery',
      'Enterprise ERP, CRM, and workflow automation implementation',
      'Business intelligence dashboards and data pipeline architecture',
      'Cloud infrastructure migration and cybersecurity assessments',
    ],
    targetParticipants: ['Enterprise IT Buyers', 'Software & Engineering Firms', 'Manufacturing & Retail Brands', 'Digital Consultancies'],
    dynamicFields: [
      {
        key: 'requiredSolution',
        label: 'Required Digital Solution',
        placeholder: 'Select solution type',
        type: 'select',
        options: [
          'Website / Web App',
          'Mobile App (Android / iOS)',
          'E-commerce Platform',
          'ERP / CRM & Automation',
          'Custom Software / Cloud / Security',
        ],
        required: true,
      },
      { key: 'estimatedBudget', label: 'Estimated Budget & Timeline', placeholder: 'e.g., INR 3L – 10L · 2 Months', type: 'text', required: false },
    ],
  },
  {
    slug: 'industrial-energy-projects',
    indexNumber: '08',
    name: 'Industrial & Energy Projects',
    shortTitle: 'Industrial & Energy',
    tagline: 'Plant Modernization, Solar EPC & Sustainable Infrastructure',
    summary:
      'Supporting industrial plant setup, engineering execution, solar and renewable energy systems, electrical EPC, and waste recycling facilities.',
    extendedOverview:
      'From greenfield manufacturing plants to captive solar installations and waste-to-resource infrastructure, Globentra coordinates equipment vendors, electrical EPC specialists, and engineering execution partners.',
    categories: [
      'Industrial Plants',
      'Plant Setup and Modernisation',
      'Engineering and Project Execution',
      'Power and Energy',
      'Solar and Renewable Energy',
      'Electrical and EPC Solutions',
      'Warehousing and Logistics',
      'Waste Management and Recycling',
      'Sustainable Infrastructure',
    ],
    capabilities: [
      'Greenfield industrial plant setup and machinery modernization sourcing',
      'Captive solar, power distribution, and electrical EPC partner matching',
      'Industrial waste management and material recycling plant coordination',
      'End-to-end engineering, utilities, and logistics hub alignment',
    ],
    targetParticipants: ['Industrial Manufacturers', 'Solar & Power EPC Firms', 'Plant Engineering Consultants', 'Recycling & Sustainability Ventures'],
    dynamicFields: [
      { key: 'capacityScale', label: 'Plant / Solar Capacity & Type', placeholder: 'e.g., 5 MW Solar EPC or 100 TPD Recycling Plant', type: 'text', required: true },
      { key: 'siteLocation', label: 'Site Location', placeholder: 'Industrial Estate / State', type: 'text', required: true },
      {
        key: 'projectStage',
        label: 'Project Stage',
        placeholder: 'Select stage',
        type: 'select',
        options: ['Planning / DPR', 'Vendor / EPC Selection', 'Modernisation', 'Active Execution'],
        required: true,
      },
    ],
  },
  {
    slug: 'business-support-documentation',
    indexNumber: '09',
    name: 'Business Support & Documentation',
    shortTitle: 'Business Support',
    tagline: 'Registrations, Regulatory Compliance & Subsidy Advisory',
    summary:
      'Structured facilitation for MSME/Udyam, GST, Import Export Code (IEC), licensing, subsidy guidance, and strategic commercial tie-ups.',
    extendedOverview:
      'Expanding into new markets or qualifying for institutional procurement requires clean regulatory foundations. Globentra connects businesses with experienced compliance professionals and business consultants across India and cross-border jurisdictions.',
    categories: [
      'MSME / Udyam Registration Assistance',
      'GST Registration and Compliance Support',
      'Import Export Code (IEC) Assistance',
      'Business Registrations and Licences',
      'Government Subsidy Guidance',
      'Documentation and Compliance',
      'Business Consultancy',
      'Strategic Business Tie-ups',
    ],
    capabilities: [
      'MSME / Udyam, GST, and DGFT Import Export Code (IEC) assistance',
      'Sector-specific statutory licences and commercial registrations',
      'State and central industrial subsidy applicability guidance',
      'Corporate structuring and strategic joint-venture documentation',
    ],
    targetParticipants: ['Startups & Emerging Exporters', 'Manufacturing Units', 'Trading Houses', 'Foreign Entrants'],
    dynamicFields: [
      { key: 'registrationType', label: 'Registration / Licence Needed', placeholder: 'e.g., IEC, MSME/Udyam, GST, Subsidy Guidance', type: 'text', required: true },
      { key: 'entityStructure', label: 'Business Entity & State', placeholder: 'e.g., Proprietorship / Pvt Ltd · Gujarat', type: 'text', required: true },
    ],
  },
  {
    slug: 'logistics-supply-chain',
    indexNumber: '10',
    name: 'Logistics & Supply Chain',
    shortTitle: 'Logistics',
    tagline: 'Domestic Freight, Cross-Border Trade & Warehousing Coordination',
    summary:
      'Coordinating reliable sourcing, warehousing, distribution, freight movement, and supply chain execution across domestic and international trade lanes.',
    extendedOverview:
      'Seamless fulfillment turns trade agreements into realized revenue. Globentra connects shippers, importers, exporters, and manufacturers with warehousing operators, freight forwarders, and multi-modal distribution partners.',
    categories: [
      'Sourcing and Procurement',
      'Warehousing',
      'Distribution',
      'Logistics Coordination',
      'Domestic Trade',
      'International Trade',
      'Supply Chain Support',
    ],
    capabilities: [
      'Domestic multi-modal surface transport and regional distribution networks',
      'Ocean and air freight coordination for international import-export cargo',
      'Bonded, ambient, and industrial warehousing partner sourcing',
      'End-to-end procurement and supply chain bottleneck resolution',
    ],
    targetParticipants: ['Exporters & Importers', 'Industrial Shippers', '3PL & Warehousing Providers', 'FMCG & Commodity Distributors'],
    dynamicFields: [
      {
        key: 'logisticsMode',
        label: 'Logistics Mode',
        placeholder: 'Select mode',
        type: 'select',
        options: ['Domestic Transport / Distribution', 'Ocean / Air International Freight', 'Warehousing Space', 'End-to-End Supply Chain'],
        required: true,
      },
      { key: 'routeAndCargo', label: 'Origin → Destination & Cargo Volume', placeholder: 'e.g., Indore to Mundra · 2x 40ft Containers', type: 'text', required: true },
    ],
  },
  {
    slug: 'project-business-connections',
    indexNumber: '11',
    name: 'Project & Business Connections',
    shortTitle: 'Business Connections',
    tagline: 'Strategic Alliances, Institutional Tie-Ups & Long-Term Trade',
    summary:
      'Dedicated matchmaking for joint ventures, investment opportunities, institutional tie-ups, project sourcing, and enduring B2B commercial alliances.',
    extendedOverview:
      'Beyond single transactions, Globentra builds multi-year commercial bridges—connecting project owners with investors, regional distributors with manufacturers, and institutions with technical execution partners.',
    categories: [
      'Buyer-Supplier Networking',
      'Project Sourcing',
      'Investment Opportunities',
      'Business Partnerships',
      'Institutional Tie-ups',
      'Execution and Project Coordination',
      'Long-Term Trade Partnerships',
    ],
    capabilities: [
      'Structured buyer-supplier introductions for recurring annual contracts',
      'Strategic partnership, dealership, and regional distribution matchmaking',
      'Investment and co-development partner sourcing for viable projects',
      'Institutional and cross-border trade delegation coordination',
    ],
    targetParticipants: ['Strategic Investors', 'Project Sponsors', 'National & Global Manufacturers', 'Institutional Trade Partners'],
    dynamicFields: [
      { key: 'partnershipObjective', label: 'Partnership / Investment Goal', placeholder: 'e.g., Joint Venture, Dealership, Co-Investment', type: 'text', required: true },
      { key: 'geographicFocus', label: 'Target Region & Scope', placeholder: 'e.g., PAN India or Export Markets', type: 'text', required: true },
    ],
  },
];

export const OUR_SERVICES = [
  {
    index: '01',
    title: 'Business Opportunities and Lead Generation',
    description:
      'Structured identification of verified buyer inquiries, industrial mandates, and cross-sector commercial leads aligned to your operational capacity.',
    deliverables: ['Qualified requirement briefs', 'Sector-specific opportunity routing', 'Direct counterparty introductions'],
  },
  {
    index: '02',
    title: 'Sourcing and Procurement',
    description:
      'Multi-sector sourcing coordination connecting procurement teams with vetted manufacturers, primary producers, and industrial suppliers.',
    deliverables: ['Specification alignment', 'Supplier shortlisting', 'Commercial term coordination'],
  },
  {
    index: '03',
    title: 'Project Coordination and Execution',
    description:
      'End-to-end alignment across project owners, EPC contractors, material vendors, and execution stakeholders from feasibility through delivery.',
    deliverables: ['Consortium alignment', 'Milestone coordination', 'Stakeholder communication'],
  },
  {
    index: '04',
    title: 'Technical and Implementation Support',
    description:
      'Access to engineering, plant setup, IT systems, and domain specialists to evaluate technical feasibility and streamline implementation.',
    deliverables: ['Technical specification review', 'Plant & digital architecture alignment', 'Implementation partner matching'],
  },
  {
    index: '05',
    title: 'Documentation and Compliance',
    description:
      'Guidance on statutory business registrations, MSME/Udyam, GST, IEC, licensing frameworks, and institutional tender documentation.',
    deliverables: ['Registration & licensing roadmap', 'Export-import readiness', 'Tender & subsidy documentation support'],
  },
  {
    index: '06',
    title: 'Commercial and Financial Facilitation',
    description:
      'Structuring commercial frameworks and connecting businesses with working capital, machinery loans, project finance, and funding channels.',
    deliverables: ['Funding requirement scoping', 'Financial modelling support', 'Lender & investor channel introductions'],
  },
  {
    index: '07',
    title: 'Buyer-Supplier Connections',
    description:
      'Direct, human-reviewed matchmaking between active buyers and reliable sellers across domestic Indian corridors and global markets.',
    deliverables: ['5-step verified matching workflow', 'Requirement validation', 'Bilateral business onboarding'],
  },
  {
    index: '08',
    title: 'Logistics and Supply Chain Coordination',
    description:
      'Coordinating domestic freight, warehousing, port handling, and cross-border shipping workflows through trusted supply chain partners.',
    deliverables: ['Freight & warehousing matching', 'Domestic & export lane planning', 'Dispatch coordination'],
  },
  {
    index: '09',
    title: 'Business Growth Advisory',
    description:
      'Strategic guidance for market expansion, new sector diversification, dealership networks, and sustainable long-term B2B partnerships.',
    deliverables: ['Market entry strategy', 'Partnership structuring', 'Multi-sector expansion planning'],
  },
];

export const BUYER_SELLER_STEPS = [
  {
    step: 'STEP 1',
    title: 'Submit Your Requirement',
    titleHi: 'आवश्यकता दर्ज करें',
    description: 'A buyer or seller submits the product, material, service, or project requirement with technical specifications.',
    descriptionHi: 'बायर या सेलर उत्पाद, सामग्री, सेवा या प्रोजेक्ट की मुख्य जानकारी सबमिट करता है।',
  },
  {
    step: 'STEP 2',
    title: 'Requirement Review',
    titleHi: 'आवश्यकता की समीक्षा',
    description: 'The Globentra team reviews the requirement, commercial parameters, and relevant quality or compliance specifications.',
    descriptionHi: 'ग्लोबेंट्रा टीम आपकी आवश्यकता, गुणवत्ता मानकों और व्यावसायिक मापदंडों की समीक्षा करती है।',
  },
  {
    step: 'STEP 3',
    title: 'Partner Matching',
    titleHi: 'पार्टनर मैचिंग',
    description: 'Globentra identifies potentially suitable suppliers, sellers, manufacturers, buyers, or service providers across its network.',
    descriptionHi: 'ग्लोबेंट्रा अपने नेटवर्क में उपयुक्त सप्लायर्स, निर्माताओं, खरीदारों या सेवा प्रदाताओं की पहचान करता है।',
  },
  {
    step: 'STEP 4',
    title: 'Business Connection',
    titleHi: 'बिजनेस कनेक्शन',
    description: 'The relevant parties are introduced and connected for structured commercial and technical discussion.',
    descriptionHi: 'व्यापारिक और तकनीकी चर्चा के लिए दोनों पक्षों को आपस में जोड़ा जाता है।',
  },
  {
    step: 'STEP 5',
    title: 'Trade & Project Support',
    titleHi: 'ट्रेड व प्रोजेक्ट सहायता',
    description: 'Globentra may facilitate sourcing, procurement, logistics, documentation, and execution coordination as applicable.',
    descriptionHi: 'आवश्यकतानुसार ग्लोबेंट्रा सोर्सिंग, लॉजिस्टिक्स, डॉक्यूमेंटेशन और प्रोजेक्ट निष्पादन में सहयोग करता है।',
  },
];

export const WHY_CHOOSE_GLOBENTRA = [
  {
    title: 'Multi-Sector Expertise',
    titleHi: 'मल्टी-सेक्टर विशेषज्ञता',
    description: 'Dedicated operational coverage spanning 11 core industrial, agricultural, infrastructure, healthcare, technology, and financial verticals.',
    descriptionHi: 'धातु, कृषि, इन्फ्रास्ट्रक्चर, हेल्थकेयर, IT और फाइनेंस सहित 11 प्रमुख क्षेत्रों में सक्रिय कवरेज।',
  },
  {
    title: 'Strong Partner Network',
    titleHi: 'मजबूत पार्टनर नेटवर्क',
    description: 'Connecting verified buyers with manufacturers, traders, EPC contractors, service providers, and project collaborators.',
    descriptionHi: 'सत्यापित खरीदारों को निर्माताओं, ट्रेडर्स, EPC ठेकेदारों और सेवा प्रदाताओं से जोड़ना।',
  },
  {
    title: 'PAN India Presence',
    titleHi: 'पैन इंडिया उपस्थिति',
    description: 'Facilitation spanning major industrial belts, agricultural mandis, manufacturing clusters, and port gateways across India.',
    descriptionHi: 'भारत के प्रमुख औद्योगिक क्षेत्रों, कृषि मंडियों और बंदरगाहों तक व्यावसायिक पहुँच।',
  },
  {
    title: 'Domestic and Global Trade Opportunities',
    titleHi: 'घरेलू और वैश्विक व्यापार अवसर',
    description: 'Bridging domestic supply requirements with international export-import corridors and cross-border commercial partnerships.',
    descriptionHi: 'घरेलू व्यापार को अंतरराष्ट्रीय आयात-निर्यात और वैश्विक साझेदारियों से जोड़ना।',
  },
  {
    title: 'End-to-End Project Support',
    titleHi: 'संपूर्ण प्रोजेक्ट सहायता',
    description: 'Coordination beyond introductions—supporting feasibility, documentation, financial facilitation, logistics, and execution.',
    descriptionHi: 'डॉक्यूमेंटेशन, फाइनेंशियल सहायता, लॉजिस्टिक्स और प्रोजेक्ट निष्पादन तक पूरा सहयोग।',
  },
  {
    title: 'Business Networking',
    titleHi: 'बिजनेस नेटवर्किंग',
    description: 'Structured B2B networking environments designed for decision-makers, procurement heads, and enterprise founders.',
    descriptionHi: 'निर्णयकर्ताओं, प्रोक्योरमेंट प्रमुखों और उद्यमियों के लिए संरचित B2B नेटवर्किंग।',
  },
  {
    title: 'Reliable Business Facilitation',
    titleHi: 'विश्वसनीय बिजनेस फैसिलिटेशन',
    description: 'Every requirement undergoes structured team review before partner matching to ensure commercial relevance and clarity.',
    descriptionHi: 'पार्टनर मैचिंग से पहले हर आवश्यकता की स्पष्टता और प्रासंगिकता की जाँच।',
  },
  {
    title: 'Long-Term Partnerships',
    titleHi: 'दीर्घकालिक साझेदारियाँ',
    description: 'Focused on recurring supply contracts, joint ventures, and sustainable commercial relationships rather than one-off listings.',
    descriptionHi: 'नियमित सप्लाई कॉन्ट्रैक्ट्स, जॉइंट वेंचर और स्थायी व्यापारिक संबंधों पर केंद्रित।',
  },
];

export const MEMBERSHIP_BENEFITS = [
  {
    title: 'Buyer-Supplier Network',
    description: 'Priority access to curated buyer requirements and vetted supplier introductions across 11 industry sectors.',
  },
  {
    title: 'Daily Metal Market Rates (Monday–Saturday)',
    description: 'Access exclusive member rate updates and market insights for Copper, Aluminium, Iron, and Brass published Monday through Saturday.',
  },
  {
    title: 'Business Support and Guidance',
    description: 'Dedicated assistance across compliance documentation, MSME/IEC processes, and commercial trade structuring.',
  },
  {
    title: 'Trade and Project Opportunities',
    description: 'Early visibility into verified domestic and international procurement mandates, EPC collaborations, and project enquiries.',
  },
  {
    title: 'Knowledge and Market Updates',
    description: 'Structured sector updates, regulatory developments, and commodity market briefs relevant to your business verticals.',
  },
  {
    title: 'Exclusive Member Community',
    description: 'Connect within a trusted community of verified manufacturers, traders, service providers, and project owners.',
  },
  {
    title: 'Business Networking',
    description: 'Facilitated introductions designed to expand regional distribution, sourcing depth, and commercial reach.',
  },
  {
    title: 'Global Trade Opportunities',
    description: 'Cross-border trade facilitation connecting Indian enterprises with international importers, exporters, and project partners.',
  },
];

export const MEMBERSHIP_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Express Your Interest',
    description: 'Submit the Trade Partner Membership enquiry form with your company profile and target business sectors.',
  },
  {
    step: '02',
    title: 'Receive Membership Details',
    description: 'The Globentra membership desk reviews your enquiry and shares the official onboarding brief.',
  },
  {
    step: '03',
    title: 'Review Terms and Benefits',
    description: 'Examine the 3-year Trade Partner scope, member-only services, and commercial guidelines.',
  },
  {
    step: '04',
    title: 'Complete Payment via Official Channel',
    description: 'Remit the ₹15,000 membership fee exclusively through the officially configured Globentra payment channel.',
  },
  {
    step: '05',
    title: 'Receive Your Trade Partner ID',
    description: 'Upon payment verification by the Globentra team, your unique Trade Partner ID is issued.',
  },
  {
    step: '06',
    title: 'Access Applicable Member Benefits',
    description: 'Begin leveraging buyer-seller introductions, Monday–Saturday metal rate updates, and trade facilitation.',
  },
];

export const DEFAULT_ILLUSTRATIVE_PROJECTS: ProjectOpportunityRecord[] = [
  {
    id: 'illustrative-infra-01',
    title: 'Industrial Warehousing & Logistics Park Collaboration',
    category: 'Infrastructure Projects',
    shortDescription:
      'Illustrative opportunity format: Connecting industrial landholders, PEB EPC contractors, and institutional logistics operators for modern multi-modal warehousing hubs.',
    location: 'Western / Central Industrial Corridor (Illustrative)',
    projectStatus: 'Illustrative Example',
    isIllustrative: true,
    isPublished: true,
    estimatedScale: 'Illustrative · Multi-Acre Facility',
  },
  {
    id: 'illustrative-industrial-02',
    title: 'Non-Ferrous Metal Processing & Scrap Recycling Line',
    category: 'Industrial Projects',
    shortDescription:
      'Illustrative opportunity format: Matching scrap feedstock suppliers, furnace technology vendors, and off-take industrial buyers for secondary aluminium and copper processing.',
    location: 'PAN India Industrial Cluster (Illustrative)',
    projectStatus: 'Illustrative Example',
    isIllustrative: true,
    isPublished: true,
    estimatedScale: 'Illustrative · Industrial Scale',
  },
  {
    id: 'illustrative-govt-03',
    title: 'Institutional Campus & Public Infrastructure Tender Consortium',
    category: 'Government Projects',
    shortDescription:
      'Illustrative opportunity format: Forming technical-financial consortia for public works, civil infrastructure, and institutional turnkey contracts.',
    location: 'India — State / Central Mandates (Illustrative)',
    projectStatus: 'Illustrative Example',
    isIllustrative: true,
    isPublished: true,
    estimatedScale: 'Illustrative · Institutional Tender',
  },
  {
    id: 'illustrative-energy-04',
    title: 'Captive Solar & Industrial Renewable Power EPC',
    category: 'Renewable Energy Projects',
    shortDescription:
      'Illustrative opportunity format: Connecting industrial power consumers with solar EPC firms, electrical balance-of-plant suppliers, and project finance advisors.',
    location: 'High-Irradiance Industrial Zones (Illustrative)',
    projectStatus: 'Illustrative Example',
    isIllustrative: true,
    isPublished: true,
    estimatedScale: 'Illustrative · Captive MW Scale',
  },
  {
    id: 'illustrative-agri-05',
    title: 'Protected Polyhouse Cultivation & Export Grade Packhouse',
    category: 'Agricultural Projects',
    shortDescription:
      'Illustrative opportunity format: Turnkey polyhouse setup paired with agri-input sourcing and domestic/export buyer off-take linkages.',
    location: 'Agri Export Zones (Illustrative)',
    projectStatus: 'Illustrative Example',
    isIllustrative: true,
    isPublished: true,
    estimatedScale: 'Illustrative · Protected Cultivation',
  },
  {
    id: 'illustrative-food-06',
    title: 'Value-Added Grain, Spice & Pulse Processing Facility',
    category: 'Food Processing Projects',
    shortDescription:
      'Illustrative opportunity format: Connecting food processing machinery manufacturers, cold-chain providers, and wholesale commodity exporters.',
    location: 'Food Park Cluster (Illustrative)',
    projectStatus: 'Illustrative Example',
    isIllustrative: true,
    isPublished: true,
    estimatedScale: 'Illustrative · Processing Line',
  },
  {
    id: 'illustrative-health-07',
    title: 'Multi-Specialty Hospital Equipment & Lab Supply Procurement',
    category: 'Healthcare Infrastructure',
    shortDescription:
      'Illustrative opportunity format: Consolidated medical furniture, diagnostic device, and clinical consumable sourcing for expanding healthcare facilities.',
    location: 'Tier 1 & Tier 2 Urban Centers (Illustrative)',
    projectStatus: 'Illustrative Example',
    isIllustrative: true,
    isPublished: true,
    estimatedScale: 'Illustrative · Turnkey Healthcare',
  },
  {
    id: 'illustrative-it-08',
    title: 'Enterprise ERP, Supply Chain BI & B2B Portal Modernization',
    category: 'IT and Digital Transformation',
    shortDescription:
      'Illustrative opportunity format: Linking manufacturing and trading enterprises with software engineering teams for integrated ERP, CRM, and analytics.',
    location: 'Remote / Global Delivery (Illustrative)',
    projectStatus: 'Illustrative Example',
    isIllustrative: true,
    isPublished: true,
    estimatedScale: 'Illustrative · Enterprise Digital',
  },
  {
    id: 'illustrative-ppp-09',
    title: 'Public-Private Partnership (PPP) Civic & Utility Structuring',
    category: 'PPP and Institutional Projects',
    shortDescription:
      'Illustrative opportunity format: Feasibility alignment, documentation structuring, and consortium partner matching for long-horizon PPP mandates.',
    location: 'Regional / Municipal Authorities (Illustrative)',
    projectStatus: 'Illustrative Example',
    isIllustrative: true,
    isPublished: true,
    estimatedScale: 'Illustrative · PPP Mandate',
  },
  {
    id: 'illustrative-invest-10',
    title: 'Strategic Manufacturing Expansion & Joint Venture Tie-Up',
    category: 'Business Expansion and Investment Opportunities',
    shortDescription:
      'Illustrative opportunity format: Introducing domestic manufacturers seeking capital or technology partners to strategic investors and global trade allies.',
    location: 'India & Global Trade Hubs (Illustrative)',
    projectStatus: 'Illustrative Example',
    isIllustrative: true,
    isPublished: true,
    estimatedScale: 'Illustrative · Strategic JV',
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettingsRecord = {
  officialEmail: 'globentra.globaltradenetwork@gmail.com',
  contactNumber: '+91 62600-79430',
  whatsappNumber: '916260079430',
  officeAddress: 'India & Global Trade Operations — Configurable via Admin Dashboard',
  socialLinkedIn: '',
  socialTwitter: '',
  paymentChannelInfo:
    'Official bank transfer / payment link details are shared directly by the Globentra Membership Desk after enquiry verification. Fee: ₹15,000 · Validity: 3 Years.',
};
