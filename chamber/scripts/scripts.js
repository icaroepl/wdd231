import { places } from '../data/places.mjs'
console.log(places);

const showHere = document.querySelector("#allplaces")

function displayItems(places) {
    places.forEach(x => {
        //build the card element
        const thecard = document.createElement('div')
        //build the photo element
        const thephoto = document.createElement('img')
        thephoto.src = `images/${x.photo_url}`
        thephoto.alt = x.name
        thephoto.width = 400
        thephoto.height = 225
        thephoto.loading = "lazy"
        thephoto.decoding = "async"
        thecard.appendChild(thephoto)
        //build the title element
        const thetitle = document.createElement('h2')
        thetitle.innerText = x.name
        thecard.appendChild(thetitle)
        //build the adress element
        const theaddress = document.createElement('address')
        theaddress.innerText = x.address
        thecard.appendChild(theaddress)
        //build the description element
        const thedesc = document.createElement('p')
        thedesc.innerText = x.description
        thecard.appendChild(thedesc)
        const thebutton = document.createElement('button')
        thebutton.innerText = "Learn more"
        thecard.appendChild(thebutton)
        showHere.appendChild(thecard)
    })
}

displayItems(places)