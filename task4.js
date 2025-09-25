const section = document.querySelector('#container');

const seconds = document.querySelectorAll('.second');

const thirdInOl = document.querySelector('ol .third');

section.textContent = 'Hello!';

const footer = document.querySelector('.footer');
footer.classList.add('main');

footer.classList.remove('main');

const newLi = document.createElement('li');

newLi.textContent = 'four';

const ul = document.querySelector('ul');
ul.appendChild(newLi);

console.log({ section, seconds, thirdInOl, footer, newLi, ul });
