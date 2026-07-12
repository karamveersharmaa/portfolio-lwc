import { LightningElement } from 'lwc';

export default class Skills extends LightningElement {
    categories = [
        {
            id: 'core',
            title: 'Salesforce Core',
            skills: ['Apex', 'Lightning Web Components', 'Flow', 'SOQL / SOSL', 'Triggers', 'Aura']
        },
        {
            id: 'specialized',
            title: 'Specialized',
            skills: ['OmniStudio', 'Salesforce AI / Einstein', 'Experience Cloud', 'Integrations & REST APIs']
        },
        {
            id: 'growing',
            title: 'Growing Into',
            skills: ['JavaScript (ES6+)', 'React', 'Flutter', 'Node.js']
        }
    ];
}
