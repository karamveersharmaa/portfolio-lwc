import { LightningElement } from 'lwc';

export default class Contact extends LightningElement {
    linkedInUrl = 'https://linkedin.com/in/sfdckaramveersharma';
    emailAddress = 'your.email@example.com';

    get mailtoLink() {
        return `mailto:${this.emailAddress}`;
    }
}
