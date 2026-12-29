// Switch the cat and dog guesses between the two networks.
document.querySelectorAll(".guesses").forEach(function (demo) {
    var buttons = demo.querySelectorAll(".net-switch button");
    var score = demo.querySelector(".net-switch p");
    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            demo.dataset.net = button.dataset.net;
            buttons.forEach(function (other) {
                other.setAttribute("aria-pressed", String(other === button));
            });
            score.textContent = score.dataset[button.dataset.net];
        });
    });
});
