
document.addEventListener("DOMContentLoaded", function () {

    /* =================================
       HERO TERMINAL TYPING EFFECT
    ================================= */

    const messages = [
        "exploring cybersecurity...",
        "learning new technologies...",
        "building secure solutions...",
        "welcome to my portfolio!"
    ];

    const typingElement = document.querySelector(".typing");

    if (typingElement) {
        let messageIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeMessage() {
            const currentMessage = messages[messageIndex];

            if (!deleting) {
                typingElement.textContent =
                    currentMessage.substring(0, characterIndex + 1);

                characterIndex++;

                if (characterIndex === currentMessage.length) {
                    deleting = true;
                    setTimeout(typeMessage, 1700);
                    return;
                }
            } else {
                typingElement.textContent =
                    currentMessage.substring(0, characterIndex - 1);

                characterIndex--;

                if (characterIndex === 0) {
                    deleting = false;
                    messageIndex =
                        (messageIndex + 1) % messages.length;
                }
            }

            setTimeout(typeMessage, deleting ? 45 : 85);
        }

        typeMessage();
    }


    /* =================================
       ABOUT - READ MORE
    ================================= */

    const readMoreBtn =
        document.getElementById("readMoreBtn");

    const extraDetails =
        document.getElementById("extraDetails");

    if (readMoreBtn && extraDetails) {
        readMoreBtn.addEventListener("click", function () {

            extraDetails.classList.toggle("show");

            readMoreBtn.textContent =
                extraDetails.classList.contains("show")
                    ? "Read Less −"
                    : "Read More +";
        });
    }


    /* =================================
       SCROLL REVEAL ANIMATIONS
    ================================= */

    const revealElements = document.querySelectorAll(
        ".about-container, .skill-category, .project-card, " +
        ".education-container, .certificates-container, " +
        ".contact-card, .contact-form-container, .skills-footer"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("reveal", "visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }


    /* =================================
       PROJECT DETAILS
    ================================= */

    const projectButtons =
        document.querySelectorAll(".project-btn");

    projectButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const projectId = this.dataset.project;

            const projectDetails =
                document.getElementById(projectId);

            if (!projectDetails) return;

            projectDetails.classList.toggle("show");

            this.textContent =
                projectDetails.classList.contains("show")
                    ? "Close Details −"
                    : "Explore Project ↗";
        });

    });


    /* =================================
       CERTIFICATE SEARCH
    ================================= */

    const certificateSearch =
        document.getElementById("certificateSearch");

    const certificateCards =
        document.querySelectorAll(".certificate-card");

    const noCertificates =
        document.getElementById("noCertificates");

    if (certificateSearch) {

        certificateSearch.addEventListener("input", function () {

            const searchValue =
                this.value.toLowerCase().trim();

            let visibleCount = 0;

            certificateCards.forEach(function (card) {

                const title =
                    (card.dataset.title || "").toLowerCase();

                const content =
                    card.textContent.toLowerCase();

                const matches =
                    title.includes(searchValue) ||
                    content.includes(searchValue);

                card.style.display = matches ? "" : "none";

                if (matches) visibleCount++;
            });

            if (noCertificates) {
                noCertificates.style.display =
                    visibleCount === 0 ? "block" : "none";
            }

        });
    }


    /* =================================
       CERTIFICATE PDF PREVIEW
    ================================= */

    const certificateModal =
        document.getElementById("certificateModal");

    const certificateFrame =
        document.getElementById("certificateFrame");

    const closeCertificateModal =
        document.getElementById("closeCertificateModal");

    const modalDownload =
        document.getElementById("modalDownload");


    document.querySelectorAll(".view-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            if (!certificateModal ||
                !certificateFrame ||
                !modalDownload) return;

            const pdfFile = this.dataset.pdf;

            certificateFrame.src = pdfFile;
            modalDownload.href = pdfFile;

            certificateModal.classList.add("active");

            document.body.style.overflow = "hidden";
        });

    });


    function closeCertificatePreview() {

        if (!certificateModal || !certificateFrame) return;

        certificateModal.classList.remove("active");

        certificateFrame.src = "";

        document.body.style.overflow = "";
    }


    if (closeCertificateModal) {
        closeCertificateModal.addEventListener(
            "click",
            closeCertificatePreview
        );
    }


    if (certificateModal) {

        certificateModal.addEventListener("click", function (event) {

            if (event.target === certificateModal) {
                closeCertificatePreview();
            }

        });
    }


    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            certificateModal &&
            certificateModal.classList.contains("active")
        ) {
            closeCertificatePreview();
        }

    });


    /* =================================
       CONTACT FORM
    ================================= */

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name =
                document.getElementById("contactName").value.trim();

            const email =
                document.getElementById("contactEmail").value.trim();

            const subject =
                document.getElementById("contactSubject").value.trim();

            const message =
                document.getElementById("contactMessage").value.trim();

            const body =
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message;

            const mailtoLink =
                "mailto:hasaralenmini622@gmail.com" +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);

            window.location.href = mailtoLink;
        });
    }

});
// CUSTOM CURSOR ANIMATION

const customCursor = document.querySelector(".custom-cursor");
const cursorDot = document.querySelector(".cursor-dot");

if (
    customCursor &&
    cursorDot &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
    document.addEventListener("mousemove", (e) => {
        customCursor.style.left = e.clientX + "px";
        customCursor.style.top = e.clientY + "px";

        cursorDot.style.left = e.clientX + "px";
        cursorDot.style.top = e.clientY + "px";
    });

    document.querySelectorAll("a, button").forEach((element) => {
        element.addEventListener("mouseenter", () => {
            customCursor.classList.add("hover");
        });

        element.addEventListener("mouseleave", () => {
            customCursor.classList.remove("hover");
        });
    });

    document.addEventListener("click", (e) => {
        const ripple = document.createElement("span");

        ripple.className = "click-ripple";
        ripple.style.left = e.clientX + "px";
        ripple.style.top = e.clientY + "px";

        document.body.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}
