import { displayItems, getGames } from "./getgames.js";

const games = await getGames();

const filterButtons = document.querySelectorAll(".filter-buttons")
const searchBtn = document.querySelector("#search-button")
const searchBar = document.querySelector("#site-search")

// works only on main page for safety
if (filterButtons != null && searchBtn != null && searchBar != null) {

    // USE LOCAL STORAGE TO GET THE LAST FILTER SELECTED
    const selectedFilter = localStorage.getItem("selectedfilter");
    filterButtons.forEach((button) => {
        if (button.innerHTML == selectedFilter) {
            filterButtons.forEach((button) => {
                button.classList.remove('show');
            });
            button.classList.toggle('show');
            filterGames(games, button);
        }
    });

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            filterButtons.forEach((button) => {
                button.classList.remove('show');
            });
            button.classList.toggle('show');
            filterGames(games, button);
            localStorage.setItem("selectedfilter", button.innerHTML);
        });
    });

    function filterGames(games, filterButton) {
        const list = []
        const filter = filterButton.innerHTML;
        if (filter != "All") {
            games.forEach(x => {
                if (filter == x.category) {
                    list.push(x)
                }
            });
            displayItems(list)
        }
        else { displayItems(games) }
    }

    searchBtn.addEventListener("click", () => {
        const searchTxt = searchBar.value.toLowerCase();
        const list = games.filter(x =>
            x.name.toLowerCase().includes(searchTxt)
        );
        displayItems(list)

        // OLD METHOD WITHOUT FILTER
        // games.forEach(x => {
        //     if (x.name.toLowerCase().includes(searchTxt)) {
        //         list.push(x)
        //     }
        // });
    })
}
