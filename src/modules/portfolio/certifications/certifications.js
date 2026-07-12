import { LightningElement } from 'lwc';

export default class Certifications extends LightningElement {
    certifications = [
        { id: 'pd1', initials: 'PD1', name: 'Platform Developer I' },
        { id: 'omni', initials: 'OS', name: 'OmniStudio Developer' },
        { id: 'ai', initials: 'AI', name: 'Salesforce AI Associate' },
        { id: 'assoc', initials: 'SA', name: 'Salesforce Associate' }
    ];
}
