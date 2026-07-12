import { LightningElement } from 'lwc';

export default class App extends LightningElement {
    handleNavigate(event) {
        const targetSection = event.detail.target;
        const el = this.template.querySelector(`[data-section="${targetSection}"]`);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}
