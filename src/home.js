export default function createHomePage() {
const content = document.querySelector('#content'); 
 const h1 = document.createElement('h1');
 const h2 = document.createElement('h2');
 const p1 = document.createElement('p');
 const h5 = document.createElement('h5');
 const p2 = document.createElement('p');

h1.textContent = 'The Ember Table';
h2.textContent = 'Where eEvery Meal Becomes a Memory';
p1.textContent = 'Welcome to The Ember Table, where fresh ingredients, bold flavors, and warm hospitality come together. Every dish is carefully prepared to create an unforgettable dining experience.';
h5.textContent = 'Why Guests Love Us';
p2.textContent = 'From handcrafted recipes to locally sourced ingredients, we believe great food starts with quality. Whether youre joining us for lunch or celebrating a special occasion, were dedicated to making every visit exceptional.';
content.append(h1, h2, p1, h5, p2);
}
const brandname = document.querySelector('.brand-name');
export const h1except = document.createElement('h1');
h1except.textContent = 'THE ITALIAN TOUCH';
brandname.appendChild(h1except);