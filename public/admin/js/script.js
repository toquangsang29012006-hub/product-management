// Button Status
const buttonListStatus = document.querySelector(".card-body");

buttonListStatus.addEventListener("click", (e) => {
    const buttonStatus = e.target.closest("[button-status]");
    const url = new URL(window.location.href);

    if(buttonStatus) {
        const status = buttonStatus.getAttribute("button-status");

        if(status) {
            url.searchParams.set("status", status);
        } else {
            url.searchParams.delete("status");
        }

        window.location.href = url.href;
    }
})
// End Button Status