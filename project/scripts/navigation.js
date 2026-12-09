const navbutton = document.querySelector('#ham-btn');
const navlinks = document.querySelector('#nav-bar');

navbutton.addEventListener('click', () => {
    navbutton.classList.toggle('show');
    navlinks.classList.toggle('show');

    if (navigation.classList.contains("show")) {
        hamButton.setAttribute("aria-expanded", "true");
    } else {
        hamButton.setAttribute("aria-expanded", "false");
    }
});


