import { LightningElement } from 'lwc';

export default class Skills extends LightningElement {
    categories = [
        {
            id: 'core',
            title: 'Salesforce Core',
            skills: ['Apex', 'Lightning Web Components', 'Integration', 'SOQL / SOSL', 'Triggers', 'Aura']
        },
        {
            id: 'clouds',
            title: 'Other Clouds',
            skills: ['Sales Cloud', 'OmniStudio', 'Experience Cloud', 'Service Cloud', 'Health Cloud', 'Field Service Lightning']
        },
        {
            id: 'development tools',
            title: 'Development Tools',
            skills: ['Copado', 'Azure DevOps', 'Change Sets', 'Salesforce CLI', 'VS Code', 'Git']
        },
        {
            id: 'exploring',
            title: 'Exploring Clouds',
            skills: ['Salesforce CPQ', 'Revenue Cloud']
        }
    ];
}
