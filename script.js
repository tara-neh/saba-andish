
document.addEventListener("DOMContentLoaded", function () {

    // Find existing language button
    const languageButton = document.querySelector(".lang-switch");

    if (!languageButton) {
        console.error("Language button was not found!");
        return;
    }

    // Default language
    let currentLanguage = "fa";

    // Change website language
    function changeLanguage(language) {

        currentLanguage = language;

        const elements = document.querySelectorAll("[data-fa][data-en]");

        elements.forEach(function (element) {

            element.textContent = element.getAttribute(
                language === "fa" ? "data-fa" : "data-en"
            );

        });

        // Update page direction
        document.documentElement.lang = language;

        document.documentElement.dir =
            language === "fa" ? "rtl" : "ltr";

        // Update button text
        languageButton.textContent =
            language === "fa" ? "English" : "فارسی";
    }

    // Language button click
    languageButton.addEventListener("click", function () {

        changeLanguage(currentLanguage === "fa" ? "en" : "fa");

    });

    // Start in Persian
    changeLanguage("fa");

});
