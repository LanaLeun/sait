const Name = [
  "Розовый мячик",
  "Дразнилка с перьями",
  "Лабиринт с мячиком",
  "Мячик с перьями",
  "Трек с шариками",
  "Дразнилка с рыбкой"
];

const Poster = [
  'convers/pinkball.jpg',
  'convers/per.jpg',
  'convers/labi.jpg',
  'convers/ballper.jpg',
  'convers/trek.jpg',
  'convers/fish.jpg',
]

const Categor = [
  "Мяч",
  "Дразнилка",
  "Интерактивная игрушка",
  "Мяч",
  "Интерактивная игрушка",
  "Дразнилка"
];

const Prise = [
  "100 руб.",
  "120 руб.",
  "560 руб.",
  "130 руб.",
  "630 руб.",
  "200 руб."
];
const products = Name.map((name, i) => ({
  name: name,
  poster: Poster[i],
  categor: Categor[i],
  prise: Prise[i]
}));
products.className = "products";

const objectName = document.getElementById('objectName')
const ball = document.getElementById('ball')
const tease = document.getElementById('tease')
const intellect = document.getElementById('intellect')
const objectList = document.getElementById('objectList')
const minPrise = document.getElementById('minPrise')
const maxPrise = document.getElementById('maxPrise')
const newName = document.getElementById('newName')
const categoryList = document.getElementById('categoryList')
const newPrise = document.getElementById('newPrise')
const newPoster = document.getElementById('newPoster')
const addTovar = document.getElementById('addTovar')
const messageName = document.getElementById('messageName')
const messageCategor = document.getElementById('messageCategor')
const messagePrise = document.getElementById('messagePrise')
const messagePoster = document.getElementById('messagePoster')


function FilterList() {
  const query = objectName.value.trim().toLowerCase();
  const Min = parseInt(minPrise.value.trim(), 10) || 0;
  const Max = parseInt(maxPrise.value.trim(), 10) || Infinity;
  const anyChecked = ball.checked || tease.checked || intellect.checked;

  return products.filter(product => {
    const price = parseInt(product.prise, 10); // "100 руб." → 100
    const matchName = query === '' || product.name.toLowerCase().includes(query);

    const matchCategory = !anyChecked ||
      (ball.checked && product.categor === 'Мяч') ||
      (tease.checked && product.categor === 'Дразнилка') ||
      (intellect.checked && product.categor === 'Интерактивная игрушка');

    const matchPrice = price >= Min && price <= Max
    return matchName && matchCategory && matchPrice;
  })
}

function renderList() {
  objectList.innerHTML = '';

  FilterList().forEach(product => {
    const item = document.createElement('li');
    item.className = 'i';

    const poster = document.createElement('img');
    poster.src = product.poster;
    poster.alt = '';
    poster.width = 150;
    poster.className = 'p';

    const title = document.createElement('span');
    title.textContent = product.name;
    title.className = 't';

    const categori = document.createElement('span');
    categori.textContent = product.categor;
    categori.className = 'c';

    const prise = document.createElement('span');
    prise.textContent = product.prise;
    prise.className = 'pris';

    item.append(poster, title, categori, prise);
    objectList.append(item);
  });
}
renderList()
ball.addEventListener('change', renderList)
tease.addEventListener('change', renderList)
intellect.addEventListener('change', renderList)
objectName.addEventListener('input', renderList)
minPrise.addEventListener('input', renderList);
maxPrise.addEventListener('input', renderList);


addTovar.addEventListener('click', () => {
  const newNameValue = newName.value.trim()
  const newPriseValue = newPrise.value.trim()
  const newPosterValue = newPoster.value.trim()
  const categoryListValue = categoryList.value.trim()
  messageName.textContent = ""
  messageCategor.textContent = ""
  messagePrise.textContent = ""
  messagePoster.textContent = ""

  if (newNameValue !== "" && newPriseValue !== "" && newPosterValue !== "" && categoryListValue !== "") {
    const newTick = { name: newNameValue, poster: newPosterValue, categor: categoryListValue, prise: newPriseValue }
    products.push(newTick)
    renderList()
    newName.value = "";
    newPrise.value = "";
    newPoster.value = "";
    categoryList.value = "";
  } if (newNameValue === "") {
    messageName.textContent = "Введите название"
  } if (newPriseValue === "") {
    messagePrise.textContent = "Введите цену"
  } if (categoryListValue === "") {
    messageCategor.textContent = "Выберите категорию"
  } if (newPosterValue === "") {
    messagePoster.textContent = "Введите ссылку"
  }
})