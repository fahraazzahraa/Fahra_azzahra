
// ==============================
// 1. NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});


// ==============================
// 2. FOOTER YEAR
// ==============================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==============================
// 3. IMAGE PROCESSING
// ==============================

function processImage(file) {

    return new Promise(function(resolve, reject) {

        if (!file || !file.type.startsWith("image/")) {
            reject(new Error("File harus berupa gambar."));
            return;
        }

        const reader = new FileReader();

        reader.onload = function(event) {

            const image = new Image();

            image.onload = function() {

                const canvas = document.createElement("canvas");

                const maxWidth = 1200;
                const maxHeight = 1200;

                let width = image.width;
                let height = image.height;

                const scale = Math.min(
                    1,
                    maxWidth / width,
                    maxHeight / height
                );

                width = Math.round(width * scale);
                height = Math.round(height * scale);

                canvas.width = width;
                canvas.height = height;

                const context = canvas.getContext("2d");

                context.drawImage(
                    image,
                    0,
                    0,
                    width,
                    height
                );

                const result = canvas.toDataURL(
                    "image/jpeg",
                    0.8
                );

                resolve(result);
            };

            image.onerror = reject;
            image.src = event.target.result;
        };

        reader.onerror = reject;

        reader.readAsDataURL(file);
    });
}


// ==============================
// 4. PROFILE PHOTO
// ==============================

const profileUpload = document.getElementById("profileUpload");

const profileImage = document.getElementById("profileImage");

const profilePlaceholder =
    document.getElementById("profilePlaceholder");


// Load saved profile

const savedProfile = localStorage.getItem("fahraProfile");

if (savedProfile) {

    profileImage.src = savedProfile;

    profileImage.style.display = "block";

    profilePlaceholder.style.display = "none";
}


// Upload new profile

profileUpload.addEventListener("change", async function(event) {

    const file = event.target.files[0];

    if (!file) return;

    try {

        const imageData = await processImage(file);

        localStorage.setItem("fahraProfile", imageData);

        profileImage.src = imageData;

        profileImage.style.display = "block";

        profilePlaceholder.style.display = "none";

        alert("Foto profil berhasil diperbarui! 💚");

    } catch (error) {

        alert("Foto gagal diunggah. Coba gunakan foto lain.");

    }

    event.target.value = "";
});


// ==============================
// 5. GALLERY
// ==============================

const galleryUpload = document.getElementById("galleryUpload");

const galleryGrid = document.getElementById("galleryGrid");

let galleryPhotos = [];


// Load saved gallery

try {

    galleryPhotos = JSON.parse(
        localStorage.getItem("fahraGallery") || "[]"
    );

} catch (error) {

    galleryPhotos = [];

}


// Save gallery

function saveGallery() {

    try {

        localStorage.setItem(
            "fahraGallery",
            JSON.stringify(galleryPhotos)
        );

        return true;

    } catch (error) {

        alert(
            "Penyimpanan browser penuh. " +
            "Coba gunakan foto yang lebih kecil."
        );

        return false;
    }
}


// Display gallery

function displayGallery() {

    galleryGrid.innerHTML = "";

    if (galleryPhotos.length === 0) {

        galleryGrid.innerHTML = `
            <div class="gallery-item empty-gallery">
                <div class="gallery-placeholder">
                    <span>🌿</span>
                    <p>Your memories go here</p>
                </div>
            </div>

            <div class="gallery-item empty-gallery">
                <div class="gallery-placeholder">
                    <span>📸</span>
                    <p>Upload your photos</p>
                </div>
            </div>

            <div class="gallery-item empty-gallery">
                <div class="gallery-placeholder">
                    <span>💚</span>
                    <p>Little moments</p>
                </div>
            </div>

            <div class="gallery-item empty-gallery">
                <div class="gallery-placeholder">
                    <span>🦋</span>
                    <p>Beautiful memories</p>
                </div>
            </div>
        `;

        return;
    }


    galleryPhotos.forEach(function(photo, index) {

        const item = document.createElement("div");

        item.className = "gallery-item";

        const image = document.createElement("img");

        image.src = photo;

        image.alt = "Foto galeri " + (index + 1);


        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-photo";

        deleteButton.textContent = "×";

        deleteButton.type = "button";

        deleteButton.title = "Hapus foto";


        deleteButton.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Yakin ingin menghapus foto ini?"
            );

            if (confirmDelete) {

                galleryPhotos.splice(index, 1);

                if (saveGallery()) {

                    displayGallery();

                } else {

                    galleryPhotos.splice(index, 0, photo);

                }
            }
        });


        item.appendChild(image);

        item.appendChild(deleteButton);

        galleryGrid.appendChild(item);

    });

}


// Upload gallery photos

galleryUpload.addEventListener("change", async function(event) {

    const files = Array.from(event.target.files);

    if (files.length === 0) return;

    for (const file of files) {

        if (galleryPhotos.length >= 12) {

            alert("Galeri maksimal 12 foto ya!");

            break;
        }

        try {

            const imageData = await processImage(file);

            galleryPhotos.push(imageData);

            if (!saveGallery()) {

                galleryPhotos.pop();

                break;
            }

        } catch (error) {

            alert("Ada foto yang gagal diunggah.");
        }
    }

    displayGallery();

    event.target.value = "";

});


// ==============================
// 6. INITIALIZE WEBSITE
// ==============================

displayGallery();

console.log("Fahra's Portfolio is ready! 💚");
