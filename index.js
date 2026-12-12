
const cardName = [{ id: 1, title: 'fytbolka', prise:'100ru', img:'image/Futbolka.jpg',},
{ id: 2, title: 'shtani', prise:'50ru', img:'image/shtani.jpg'},
{ id: 3, title: 'krassovka', prise:'10ru', img:'image/krossovok.jpg'},
]

const K1 = document.getElementById('K1')
const K2 = document.getElementById('K2')
const K3 = document.getElementById('K3')
const cardList = document.getElementById('cardList')

function Createdlist() {
    cardList.innerHTML = ""

    cardName.forEach((cardName, index) => {
        const item = document.createElement('li');

        const poster = document.createElement('img');
        poster.src = cardName.img;
        poster.alt = '';
        poster.width = 64;

        const title = document.createElement('span');
        title.textContent = cardName.title;

        const prise = document.createElement('span');
        prise.textContent = cardName.prise;

        item.append(poster, title, prise)
        cardList.append(item)
    })
}
Createdlist()