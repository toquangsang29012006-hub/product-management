// Button Status
const buttonListStatus = document.querySelector(".card-body");

buttonListStatus.addEventListener("click", (e) => {
    const buttonStatus = e.target.closest("[button-status]");
    let url = new URL(window.location.href);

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

// Form Search
const formSearch = document.querySelector("#form-search");
if(formSearch) {
    let url = new URL(window.location.href);
    formSearch.addEventListener("submit", (e) => {
        e.preventDefault();

        const keyword = e.target.elements.keyword.value;

        if(keyword) {
            url.searchParams.set("keyword", keyword);
        } else {
            url.searchParams.delete("keyword");
        }

        window.location.href = url.href;
    })
}

// End Form Search