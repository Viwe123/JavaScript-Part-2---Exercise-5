// TODO: Create a multiline string using template literals

const message = `This is a multiline string.
It can span several lines.`;

// TODO: Create a function that uses template literals for HTML generation
const createCard = (title, description) => `
  <article class="card">
    <h2>${title}</h2>
    <p>${description}</p>
  </article>
  `;
// TODO: Convert regular functions to arrow functions
const add = (a, b) => a + b;

// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(number => number * 2);
const evens = numbers.filter(number => number % 2 === 0);
const total = numbers.reduce((sum, number) => sum + number, 0);