const secretTrigger = document.querySelector("#secret-trigger");
const surpriseDialog = document.querySelector("#surprise-dialog");
const surpriseClose = document.querySelector("#surprise-close");

secretTrigger.addEventListener("click", () => {
    surpriseDialog.showModal();
    surpriseDialog.classList.remove("is-opening");
    void surpriseDialog.offsetWidth;
    surpriseDialog.classList.add("is-opening");
    surpriseClose.focus();
});

surpriseClose.addEventListener("click", () => surpriseDialog.close());

surpriseDialog.addEventListener("click", (event) => {
    if (event.target === surpriseDialog) surpriseDialog.close();
});

surpriseDialog.addEventListener("close", () => {
    surpriseDialog.classList.remove("is-opening");
});
