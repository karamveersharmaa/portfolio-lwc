import { createElement } from 'lwc';
import App from 'portfolio/app';

const app = createElement('portfolio-app', { is: App });
document.querySelector('#main').appendChild(app);
