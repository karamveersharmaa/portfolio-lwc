import { LightningElement } from 'lwc';

export default class Footer extends LightningElement {
    get year() {
        return new Date().getFullYear();
    }
}
