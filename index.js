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

const objectName = document.getElementById('objectName')
const ball = document.getElementById('ball')
const tease = document.getElementById('tease')
const intellect = document.getElementById('intellect')
const objectList = document.getElementById('objectList')

function FilterList(){
    return Categor.find((product) => {
        if (ball.checked){
  return product.Categor === "Мяч";
}}).find((product) => {
        if (tease.checked){
  return product.Categor === "Дразнилка";
}}).find((product) => {
        if (intellect.checked){
  return product.Categor === "Интерактивная игрушка";
}})
}

function renderList() {
    objectList.innerHTML = '';

    FilterList.forEach((name, index) => {
        const item = document.createElement('li');
        item.className = "i"

        const poster = document.createElement('img');
        poster.src = Poster[index];
        poster.alt = '';
        poster.width = 64;
        poster.className = "p"

        const title = document.createElement('span');
        title.textContent = name;
        title.className = "t"

        const categori = document.createElement('span');
        categori.textContent = Categor[index];
        categori.className = "c"

        const prise = document.createElement('span');
        prise.textContent = Prise[index];
        prise.className = "pris"

        item.append(poster, title, categori, prise);
        objectList.append(item);

    });

}
renderList()


ball.addEventListener('change', renderList)
tease.addEventListener('change', renderList)
intellect.addEventListener('change', renderList)