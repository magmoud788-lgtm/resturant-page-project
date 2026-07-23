import './style.css';
import createHomePage from "./home.js";
import createContact from "./contact.js";
import createMenu from "./menu.js";
import { h1except } from './home.js';


const content = document.querySelector('#content');

const homebtn = document.querySelector('#homebtn');
const menubtn = document.querySelector('#menubtn');
const contactbtn = document.querySelector('#contactbtn');

homebtn.addEventListener('click', () => {
    content.innerHTML = '';
    createHomePage();
});

menubtn.addEventListener('click', () => {
    content.innerHTML = '';
    createMenu();
});

contactbtn.addEventListener('click', () => {
    content.innerHTML = '';
    createContact();
});


