document.addEventListener("DOMContentLoaded", function () {

    // Find the navigation bar

    const navbar = document.querySelector(".navbar");

    // Stop if the navigation bar does not exist

    if (!navbar) {

        console.error("Navbar was not found!");

        return;

    }

    // Create the language button

    const languageButton = document.createElement("button");

    languageButton.textContent = "English";

    languageButton.type = "button";

    // Style the language button

    languageButton.style.cssText = `

        padding: 10px 18px;

        border: 1px solid #c5a46d;

        border-radius: 30px;

        background: transparent;

        color: #c5a46d;

        cursor: pointer;

        font-size: 14px;

        margin-inline-start: 12px;

        transition: all 0.3s ease;

    `;

    // Add the button to the navigation bar

    navbar.appendChild(languageButton);

    // Set the default language

    let currentLanguage = "fa";

    // Function to change the website language

    function changeLanguage(language) {

        currentLanguage = language;

        // Find all elements that have Persian and English text

        const elements = document.querySelectorAll("[data-fa][data-en]");

        elements.forEach(function (element) {

            const text = element.getAttribute(

                language === "fa" ? "data-fa" : "data-en"

            );

            element.textContent = text;

        });

        // Change website direction and language

        document.documentElement.lang = language;

        document.documentElement.dir =

            language === "fa" ? "rtl" : "ltr";

        // Update button text

        languageButton.textContent =

            language === "fa" ? "English" : "فارسی";

    }

    // Change language when the button is clicked

    languageButton.addEventListener("click", function () {

        if (currentLanguage === "fa") {

            changeLanguage("en");

        } else {

            changeLanguage("fa");

        }

    });

    // Start the website in Persian

    changeLanguage("fa");

});