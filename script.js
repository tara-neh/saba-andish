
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

/* =====================================
   MEMBERSHIP REQUEST SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("membershipModal");
    const closeButton = document.getElementById("closeMembershipModal");
    const overlay = document.querySelector(".membership-modal-overlay");
    const packageDisplay = document.getElementById("selectedPackage");
    const form = document.getElementById("membershipForm");

    if (!modal || !form) return;

    let selectedPackage = "";

    // Open modal
    document.querySelectorAll(".package-button[data-package]")
        .forEach(function (button) {

            button.addEventListener("click", function (event) {

                event.preventDefault();

                selectedPackage = button.dataset.package;

                packageDisplay.textContent = selectedPackage;

                modal.classList.add("active");
                document.body.classList.add("modal-open");

            });

        });

    // Close modal
    function closeModal() {
        modal.classList.remove("active");
        document.body.classList.remove("modal-open");
    }

    closeButton.addEventListener("click", closeModal);
    overlay.addEventListener("click", closeModal);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    // Submit form to WhatsApp
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();

        if (!name || !phone || !selectedPackage) {
            alert("لطفاً تمام اطلاعات را تکمیل کنید.");
            return;
        }

        // Official Saba Andish WhatsApp number
    
const whatsappNumber = "989127126729";

const isEnglish = document.documentElement.lang === "en";

const message = isEnglish
    ? `Hello Saba Andish,

I would like to request membership.

Full Name: ${name}
Phone Number: ${phone}
Selected Package: ${selectedPackage}

Please contact me regarding the membership process.`
    : `سلام، وقت بخیر.

درخواست عضویت در مجموعه صبا اندیش را دارم.

نام و نام خانوادگی: ${name}
شماره تماس: ${phone}
پکیج انتخابی: ${selectedPackage}

لطفاً جهت ادامه مراحل عضویت با من تماس بگیرید.`;

const whatsappURL =
    "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(message);

window.open(whatsappURL, "_blank");



    });

});

