import { LightningElement } from 'lwc';

export default class Projects extends LightningElement {
    projects = [
        {
            id: 'this-portfolio',
            title: 'LWC Portfolio (this site)',
            description:
                'This portfolio, built entirely with LWC Open Source and webpack, deployed as a static site on GitHub Pages.',
            tags: ['LWC OSS', 'Webpack', 'GitHub Pages'],
            link: '#'
        },
        {
            id: 'project-placeholder-1',
            title: 'Add your project title',
            description:
                'Replace this with a short description of a Salesforce project you built — objects, automation, or integrations involved.',
            tags: ['Apex', 'Flow'],
            link: '#'
        },
        {
            id: 'project-placeholder-2',
            title: 'Add another project',
            description:
                'Replace this with another project — could be an OmniStudio build, an Experience Cloud site, or a personal app.',
            tags: ['OmniStudio', 'Experience Cloud'],
            link: '#'
        }
    ];
}
