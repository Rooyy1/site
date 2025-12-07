const buttons = document.querySelectorAll(".photography-btn");
const blocks = document.querySelectorAll(".images-block");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const country = btn.dataset.country;

        blocks.forEach(block => block.classList.remove("active"));

        document
            .querySelector(".images-block." + country)
            .classList.add("active");
    });
});