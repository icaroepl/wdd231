const showHere = document.querySelector("#allgames")
const modal = document.querySelector("#description-modal");
const closeModal = document.querySelector(".close-button");
const modalDescription = document.querySelector("#modal-p");


export function displayItems(games) {
    showHere.innerHTML = "";
    games.forEach(x => {
        //build the card element
        const thecard = document.createElement('div')
        thecard.classList.add("card");
        //build the photo element
        const thephoto = document.createElement('img')
        thephoto.src = "images/game-placeholder.webp"
        thephoto.alt = "Game Cover Image"
        thephoto.loading = "lazy"
        thephoto.decoding = "async"
        thephoto.width = 400
        thephoto.height = 300
        thecard.appendChild(thephoto)
        //div for below the image
        const textdiv = document.createElement('div')
        textdiv.classList.add("text-div");
        thecard.appendChild(textdiv)
        const thetitle = document.createElement('h2')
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
        const category = document.createElement('p')
        category.innerText = x.category
        // botao
        const thebutton = document.createElement('button')
        thebutton.innerText = "Full Description"
        lowerdiv.appendChild(thebutton)
        lowerdiv.appendChild(category)
        textdiv.appendChild(thetitle)
        textdiv.appendChild(thedesc)
        textdiv.appendChild(lowerdiv)
        showHere.appendChild(thecard)

        thebutton.classList.add("fulldesc-button");

        thebutton.addEventListener("click", () => {
            openGameModal(x.fullDescription)
        });
    })
}

let Promise = null;

async function fetchGames() {
    const response = await fetch('data/games.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
}

export function getGames() {
    if (!Promise) Promise = fetchGames();
    return Promise;
}

async function findModals() {
    try {
        if (!showHere || !modal || !closeModal || !modalDescription) {
            throw new Error('Cannot find elements');
        }
        const games = await getGames();
        displayItems(games);

        closeModal.addEventListener("click", () => modal.close());
        modal.addEventListener('click', (event) => {
            if (event.target === modal) modal.close();
        });
    } catch (error) {
        console.error(error);
        showHere.innerHTML = "<p>Could not load games. Please try again later.</p>";
    }
}

function openGameModal(description) {
    modalDescription.innerText = description;
    modal.showModal();
}

if (modal != null) {
    findModals()
}
