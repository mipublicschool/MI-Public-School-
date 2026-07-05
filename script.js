function applyNow() {
    document.getElementById("admission").scrollIntoView({
        behavior: "smooth"
    });
}
function callSchool() {
    window.location.href = "tel:9838426186";
}
function whatsapp() {
    window.open("https://wa.me/919838426186");
}
let images = [
    "school1.jpg",
    "school2.jpg",
    "school3.jpg"
];

let i = 0;

setInterval(function () {

    i++;

    if (i >= images.length) {
        i = 0;
    }

    document.getElementById("slider").src = images[i];

}, 3000);
function toggleMenu() {
    document.getElementById("menu").classList.toggle("show");
}