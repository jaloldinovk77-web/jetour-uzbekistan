
document.addEventListener("DOMContentLoaded", () => {

    // CAROUSEL
    const slides = [
        {
            title: "JETOUR T1",
            description: "Har bir yo‘l — yangi imkoniyat.",
            image: "https://www.jetour.com.uz/uploads/model-show/6965c1cc02e96_1768276428.webp"
        },
        {
            title: "JETOUR T2",
            description: "Sarguzashtlar uchun yaratilgan avtomobil.",
            image: "https://www.jetour.com.uz/uploads/model-show/6965c1c47cfe5_1768276420.webp"
        },
        {
            title: "DASHING",
            description: "Zamonaviy dizayn. Yangi texnologiyalar.",
            image: "https://www.jetour.com.uz/uploads/model-show/6a7d621369927_1786602003.png"
        },
        {
            title: "X70 PLUS",
            description: "Oilangiz uchun qulaylik va kenglik.",
            image: "https://www.jetour.com.uz/uploads/model-show/6a7d624d45390_1786602061.png"
        },
        {
            title: "X50 PLUS",
            description: "Shahar hayotining yangi uslubi.",
            image: "https://www.jetour.com.uz/uploads/model-show/6a7af5f4d3f63_1786443252.webp"
        }
    ];

    let currentSlide = 0;

    const heroTitle = document.getElementById("heroTitle");
    const heroDescription = document.getElementById("heroDescription");
    const heroImage = document.getElementById("heroImage");
    const slideNumber = document.getElementById("slideNumber");

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;

        const slide = slides[currentSlide];

        heroImage.style.opacity = "0";

        setTimeout(() => {
            heroTitle.textContent = slide.title;
            heroDescription.textContent = slide.description;
            heroImage.src = slide.image;
            heroImage.alt = slide.title + " avtomobili";
            heroImage.style.opacity = "1";

            slideNumber.textContent =
                String(currentSlide + 1).padStart(2, "0") +
                " / " +
                String(slides.length).padStart(2, "0");
        }, 200);
    }

    document.getElementById("nextSlide").addEventListener("click", () => {
        showSlide(currentSlide + 1);
    });

    document.getElementById("prevSlide").addEventListener("click", () => {
        showSlide(currentSlide - 1);
    });

    // AUTO SLIDE
    let autoSlide = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 6000);

    document.querySelector(".carousel-controls").addEventListener("mouseenter", () => {
        clearInterval(autoSlide);
    });

    document.querySelector(".carousel-controls").addEventListener("mouseleave", () => {
        clearInterval(autoSlide);
        autoSlide = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 6000);
    });

    // MOBILE MENU
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        menuBtn.textContent =
            navLinks.classList.contains("active") ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuBtn.textContent = "☰";
        });
    });

    // TOAST MESSAGE
    const toast = document.getElementById("toast");
    let toastTimer;

    function showMessage(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3500);
    }

    // REGISTER FORM
    document.getElementById("registerForm").addEventListener("submit", function(e) {
        e.preventDefault();

        if (!this.reportValidity()) return;

        showMessage("Ro‘yxatdan o‘tish namunaviy rejimda bajarildi!");
        this.reset();
    });

    // ORDER FORM
    document.getElementById("orderForm").addEventListener("submit", function(e) {
        e.preventDefault();

        if (!this.reportValidity()) return;

        const model = document.getElementById("orderModel").value;

        showMessage(model + " uchun so‘rovingiz tayyor!");
        this.reset();
    });

    // TEST DRIVE FORM
    const driveDate = document.getElementById("driveDate");

    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    driveDate.min = localToday;

    document.getElementById("testDriveForm").addEventListener("submit", function(e) {
        e.preventDefault();

        if (!this.reportValidity()) return;

        showMessage("Test Drive so‘rovingiz tayyor!");
        this.reset();
        driveDate.min = localToday;
    });

    // MODEL ORDER BUTTONS
    document.querySelectorAll(".order-btn").forEach(button => {
        button.addEventListener("click", () => {
            const selectedModel = button.dataset.model;

            document.getElementById("orderModel").value = selectedModel;

            document.getElementById("order").scrollIntoView({
                behavior: "smooth"
            });
        });
    });

    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function(e) {
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});
