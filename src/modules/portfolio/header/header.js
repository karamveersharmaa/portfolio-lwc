import { LightningElement, track } from 'lwc';

export default class Header extends LightningElement {
    @track isMenuOpen = false;

    navItems = [
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'certifications', label: 'Certifications' },
        { id: 'projects', label: 'Projects' },
        { id: 'contact', label: 'Contact' }
    ];

    get menuClass() {
        return this.isMenuOpen ? 'nav-links open' : 'nav-links';
    }

    toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
    }

    handleNavClick(event) {
        event.preventDefault();
        const target = event.currentTarget.dataset.target;
        this.isMenuOpen = false;
        this.dispatchEvent(new CustomEvent('navigate', { detail: { target } }));
    }

    handleLogoClick(event) {
        event.preventDefault();
        this.dispatchEvent(new CustomEvent('navigate', { detail: { target: 'home' } }));
    }
}
