// Welcome message
window.onload = function () {
    alert("Welcome to Saraswati College 🎓");
};

// Change heading color on click
document.querySelectorAll("h2").forEach(item => {
    item.addEventListener("click", function () {
        this.style.color = "orange";
    });
});

// Highlight clicked list item
document.querySelectorAll("ul li").forEach(item => {
    item.addEventListener("click", function () {
        this.style.fontWeight = "bold";
    });
});