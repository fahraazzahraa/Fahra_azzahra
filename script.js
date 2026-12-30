
// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Tutup menu" : "Buka menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Tutup menu setelah salah satu link diklik
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Buka menu");
            menuToggle.textContent = "☰";
        });
    });

    // Tutup menu jika pengguna mengeklik di luar navigasi
    document.addEventListener("click", function (event) {
        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Buka menu");
            menuToggle.textContent = "☰";
        }
    });
}


// ========================================
// 2. AUTOMATIC FOOTER YEAR
// ========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ========================================
// 3. CHECK PROFILE PHOTO
// ========================================

const profileImage = document.getElementById("profileImage");
const photoError = document.getElementById("photoError");

if (profileImage) {
    profileImage.addEventListener("error", function () {
        profileImage.style.display = "none";

        if (photoError) {
            photoError.style.display = "flex";
        }

        console.error("Foto profil gagal dimuat:", profileImage.src);
    });

    profileImage.addEventListener("load", function () {
        profileImage.style.display = "block";

        if (photoError) {
            photoError.style.display = "none";
        }

        console.log("Foto profil berhasil dimuat!");
    });
}


// ========================================
// 4. CHECK GALLERY PHOTOS
// ========================================

const galleryImages = document.querySelectorAll(".gallery-item img");

galleryImages.forEach(function (image) {
    image.addEventListener("error", function () {
        console.error("Foto galeri gagal dimuat:", image.src);
        image.classList.add("image-error");
        image.parentElement.classList.add("gallery-image-error");
    });

    image.addEventListener("load", function () {
        image.classList.remove("image-error");
        image.parentElement.classList.remove("gallery-image-error");
    });
});


// ========================================
// 5. WEBSITE READY
// ========================================

console.log("Fahra's Portfolio is ready! 💚");
