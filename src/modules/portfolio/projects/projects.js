import { LightningElement } from 'lwc';

export default class Projects extends LightningElement {
    projects = [
        {
            id: 'this-portfolio',
            title: 'LWC Portfolio (this site)',
            role: 'Frontend Developer',
            description:
                'This portfolio, built entirely with LWC Open Source and webpack, deployed as a static site on GitHub Pages.',
            fullDescription:
                'This portfolio was built entirely with LWC Open Source and webpack and deployed as a static site on GitHub Pages. It serves as a modern presentation of my experience, projects, and technical strengths in a lightweight and responsive format.',
            tags: ['LWC OSS', 'Webpack', 'GitHub Pages'],
            link: '#'
        },
        {
            id: 'health-insurance-model',
            title: 'Build a Business Model for Health Insurance System',
            role: 'OmniStudio Developer',
            description:
                'Built a complete health-insurance business model using OmniStudio tools, integrations, and a custom file upload experience.',
            fullDescription:
                'In this project, I designed and built a complete data model and business workflow using OmniScripts, FlexCards, Data Mappers, and Integration Procedures. I also created a custom file upload feature with restricted file types to match the business requirement. To improve the user experience, I customized the interface by integrating Lightning Web Components (LWC) into the OmniScript styling on an Experience Cloud site. I also managed deployments and version control using Azure DevOps.',
            tags: ['OmniStudio', 'Data Model', 'Azure DevOps'],
            link: '#'
        },
        {
            id: 'enhanced-features-business-requirements',
            title: 'Enhanced Features with Business Requirements',
            role: 'Senior Salesforce Developer',
            description:
                'Enhanced Sales and Health Cloud capabilities with security, custom UI components, and intelligent routing improvements.',
            fullDescription:
                'In this project, I worked on Sales and Health Cloud, focusing on permissions and security at the profile, object, and field levels. I primarily worked on LWC and Aura components for the application, creating custom logic to meet business requirements efficiently. I also worked on Conga Templates, designing them with conditional logic and enhancing the way templates were opened and sent to clients with the latest corrected version. I introduced a new automated functionality using LWC and custom metadata for customers and agents, improving real-time patient detail capture and long-term configurability. I also introduced Intelligent Case Routing (ICR) by integrating a new vendor using eBV and ABV processes and routing proper case details back to the vendor.',
            tags: ['Health Cloud', 'LWC', 'Aura', 'Conga'],
            link: '#'
        },
        {
            id: 'salesforce-integration-development',
            title: 'Salesforce Integration & Development',
            role: 'Salesforce Developer',
            description:
                'Integrated Salesforce Sales Cloud with third-party tools to streamline financial transactions, document handling, and marketing automation.',
            fullDescription:
                'In this project, I integrated several third-party tools with Salesforce Sales Cloud to streamline financial transactions, document handling, and marketing activities. I built automation for contracts, e-signatures, and document workflows using tools like PDF Butler, DocuSign, and PandaDoc. I also set up systems to handle invoices, payments, and order tracking. Additionally, I connected Swift Digital for marketing automation and created REST APIs to enable smooth data exchange between Salesforce and other platforms, helping improve client communication and order processing.',
            tags: ['Integration', 'REST API', 'Sales Cloud'],
            link: '#'
        },
        {
            id: 'enhanced-business-hierarchy-approvals',
            title: 'Enhanced Business Hierarchy for Approvals',
            role: 'Senior Salesforce Developer',
            description:
                'Set up approval processes and hierarchy-based approvals with documentation support and Azure DevOps delivery.',
            fullDescription:
                'In this project, I worked on Approval Processes, custom metadata, global picklist values, and queues to set up the proper business hierarchy of approvers on the objects. I used Azure DevOps as the development tool throughout the project. I also prepared many documents and uploaded them to Confluence. My role and responsibilities included approval processes, picklist value sets, documentation, and Azure DevOps.',
            tags: ['Approval Process', 'Metadata', 'Azure DevOps'],
            link: '#'
        },
        {
            id: 'enhanced-account-hierarchy-solution',
            title: 'Enhanced Account Hierarchical Solution',
            role: 'Salesforce Developer',
            description:
                'Implemented a hierarchical Account solution with Apex classes, bulkification, and Conga-based document delivery.',
            fullDescription:
                'In this project, I worked on a hierarchical solution within Accounts. I built custom solutions and explored Map features within Apex classes. I created many Apex classes according to business requirements and focused on bulkifying the code and following best practices. I worked on the Account hierarchy and resolved many conditions for self-parenting issues. I also integrated Conga to send the required documents with information about products and their details.',
            tags: ['Apex', 'Account Hierarchy', 'Conga'],
            link: '#'
        }
    ];

    selectedProject = null;
    isModalOpen = false;

    openProjectDetails(event) {
        const projectId = event.currentTarget.dataset.id;
        this.selectedProject = this.projects.find((project) => project.id === projectId) || null;
        this.isModalOpen = Boolean(this.selectedProject);
    }

    closeModal() {
        this.isModalOpen = false;
        this.selectedProject = null;
    }

    stopPropagation(event) {
        event.stopPropagation();
    }
}
