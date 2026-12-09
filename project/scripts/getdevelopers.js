import { devs } from '../data/developers.mjs'

const showHere = document.querySelector("#allgames")

function displayItems() {
    showHere.innerHTML = "";
    devs.forEach(x => {
        //build the card element
        const thecard = document.createElement('div')
        thecard.classList.add("card");
        //build the photo element
        const thephoto = document.createElement('img')
        thephoto.src = "images/game-placeholder.webp"
        thephoto.alt = "Developer Logo Image"
        thephoto.loading = "lazy"
        thephoto.decoding = "async"
        thecard.appendChild(thephoto)
        //div for below the image
        const textdiv = document.createElement('div')
        textdiv.classList.add("text-div");
        thecard.appendChild(textdiv)
        const thetitle = document.createElement('h3')
        thetitle.innerText = x.name
        thecard.appendChild(thetitle)
        //build the description element
        const thedesc = document.createElement('p')
        thedesc.innerText = x.description
        thecard.appendChild(thedesc)
        // botao e genero
        const lowerdiv = document.createElement('div')
        lowerdiv.classList.add("lower-div");
        thecard.appendChild(lowerdiv)
        const games = document.createElement('p')
        games.innerText = "Games: " + x.games

        lowerdiv.appendChild(games)
        textdiv.appendChild(thetitle)
        textdiv.appendChild(thedesc)
        textdiv.appendChild(lowerdiv)
        showHere.appendChild(thecard)
    })
}

displayItems();