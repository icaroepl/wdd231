const visitMessageSection = document.querySelector('#last-visit-message');
const timestamp = Date.now();
const lastVisited = localStorage.getItem("last-visited") || timestamp;
let visitMessageText = 'Welcome! Let us know if you have any questions!';
if (lastVisited != timestamp) {
    const daysLastVisited = Math.trunc((timestamp - lastVisited) / 86400000);
    if (daysLastVisited < 1) {
        visitMessageText = 'Back so soon! Awesome!';
    } else if (daysLastVisited == 1) {
        visitMessageText = 'You last visited 1 day ago.'
    } else {
        visitMessageText = `You last visited ${daysLastVisited} days ago.`;
    }
}
visitMessageSection.innerHTML = visitMessageText;
localStorage.setItem("last-visited", timestamp);
