export default function createContact() {
    const content = document.querySelector('#content');

    const h1 = document.createElement('h1');
    h1.textContent = 'Contact Us';
    
    const p = document.createElement('p');
    p.textContent = 'We would love to welcome you to The Ember Table. Visit us, call us, or reserve your table today.';

    const h2n1 = document.createElement('h2');
    h2n1.textContent = 'Address';

    const p1 = document.createElement('p');
    p1.textContent = '125 Ember Street, Downtown, New York';

    const h2n2 = document.createElement('h2');
    h2n2.textContent = 'Phone';

    const p2 = document.createElement('p');
    p1.textContent = '+1 (555) 123-4567';

    const h2n3 = document.createElement('h2');
    h2n3.textContent = 'Opening Hours';

    const p3 = document.createElement('p');
    p2.textContent = 'Monday - Thursday: 11:00  AM - 10:00 PM';

    const p4 = document.createElement('p');
    p3.textContent = 'Friday - Saturday: 11:00 AM - 11:30 PM';

    const p5 = document.createElement('p');
    p4.textContent = 'Sunday: 12:00 PM - 9:00 PM';


    content.append(h1, p, h2n1, p1, h2n2, p2, h2n3, p3, p4, p5);
}