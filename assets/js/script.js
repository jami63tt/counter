const decreaseBtn = document.querySelector(".decrease");
const increaseBtn = document.querySelector(".increase");
const input = document.querySelector("input");

increaseBtn.addEventListener("click", () => {
    input.value = Number(input.value) + 1;
});

decreaseBtn.addEventListener("click", () => {
    if (Number(input.value) > 1) {
        input.value = Number(input.value) - 1;
    }
});