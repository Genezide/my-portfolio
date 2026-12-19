
function showPage(pageName) {
    let pages = document.querySelectorAll(".page");

    pages.forEach(function (page) {
        page.classList.remove("active");
    });

    let selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo(0, 0);
}

function showMessage() {
    alert("Thank you for visiting my portfolio!");
}

function exitPortfolio() {
    let confirmExit = confirm("Are you sure you want to leave my portfolio?");

    if (confirmExit) {
        showPage('exit');
    }
}


document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let message = document.getElementById("message").value.trim();

            if (name && email && message) {
                alert("Thank you! Your message has been sent successfully.");

                contactForm.reset();
            }
        });
    }
});
