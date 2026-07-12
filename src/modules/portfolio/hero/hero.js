import { LightningElement } from 'lwc';

export default class Hero extends LightningElement {
    linkedInUrl = 'https://linkedin.com/in/sfdckaramveersharma';

    handleProjectsClick(event) {
        event.preventDefault();
        this.dispatchEvent(new CustomEvent('navigate', { detail: { target: 'projects' } }));
    }
}
