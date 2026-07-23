export default function createMenu() {
const content = document.querySelector('#content'); 
const h1 = document.createElement('h1');
const h2n1 = document.createElement('h2');
const p = document.createElement('p');
const p1 = document.createElement('p');
const h2n2 = document.createElement('h2');
const p2 = document.createElement('p');
const p3 = document.createElement('p');
const p4 = document.createElement('p');
const p5 = document.createElement('p');
const p6 = document.createElement('p');
const h2n3 = document.createElement('h2')

h1.textContent = 'The Ember Table Menu';

h2n1.textContent = 'Starters';
p.textContent = 'Fresh Garden Salad - $8';
p1.textContent = 'Creamy Tomato Soup - $7';

h2n2.textContent = 'Main Courses';
p2.textContent = 'Grilled Ribeye Steak - $28';
p3.textContent = 'Herb Roasted Chicken - $22';
p4.textContent = 'Classic Margherita Pizza - $16';

h2n3.textContent = 'Desserts';
p5.textContent = 'Chocolate Lava Cake - $9';
p6.textContent = 'Homemade cheesecake - $8';

content.append(h1, h2n1, p, p1, h2n2, p2, p3, p4, h2n3, p5, p6);
}