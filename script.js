// ========================================
// ELEMENT
// ========================================

const opening =
    document.getElementById("opening");

const mainContent =
    document.getElementById("mainContent");

const openButton =
    document.getElementById("openButton");


// ========================================
// BUKA PESAN
// ========================================

openButton.addEventListener(
    "click",
    function () {

        // Hilangkan opening

        opening.style.display =
            "none";


        // Tampilkan website

        mainContent.style.display =
            "block";


        // Mulai musik

        playMusic();


        // Scroll ke atas

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


// ========================================
// TIMELINE ANIMATION
// ========================================

const timelineItems =
    document.querySelectorAll(
        ".timeline-item"
    );


const observer =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {
            threshold: 0.2
        }

    );


// ========================================
// OBSERVE SETIAP ITEM
// ========================================

timelineItems.forEach(function (item) {

    observer.observe(item);

});

// ========================================
// GALLERY ANIMATION
// ========================================

const photoCards =
    document.querySelectorAll(
        ".photo-card"
    );


const photoObserver =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },

        {
            threshold: 0.2
        }

    );



photoCards.forEach(function (card) {

    photoObserver.observe(card);

});



// ========================================
// PHOTO MODAL
// ========================================

const photoModal =
    document.getElementById(
        "photoModal"
    );


const modalImage =
    document.getElementById(
        "modalImage"
    );


const modalTitle =
    document.getElementById(
        "modalTitle"
    );


const modalDescription =
    document.getElementById(
        "modalDescription"
    );


const closeModal =
    document.getElementById(
        "closeModal"
    );



// ========================================
// BUKA FOTO
// ========================================

photoCards.forEach(function (card) {

    card.addEventListener(
        "click",
        function () {

            const image =
                card.dataset.image;

            const title =
                card.dataset.title;

            const description =
                card.dataset.description;


            modalImage.src = image;

            modalTitle.textContent =
                title;

            modalDescription.textContent =
                description;


            photoModal.classList.add(
                "active"
            );


            document.body.style.overflow =
                "hidden";

        }
    );

});



// ========================================
// TUTUP MODAL
// ========================================

function closePhotoModal() {

    photoModal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";

}



// Tombol X

closeModal.addEventListener(
    "click",
    closePhotoModal
);



// Klik area gelap

photoModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target === photoModal
        ) {

            closePhotoModal();

        }

    }
);



// ========================================
// TUTUP DENGAN ESC
// ========================================

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape"
        ) {

            closePhotoModal();

        }

    }
);

// ========================================
// FINAL SCENE ANIMATION
// ========================================

const finalScene =
    document.getElementById(
        "finalScene"
    );


const finalContent =
    document.querySelector(
        ".final-content"
    );



let confettiShown = false;


const finalObserver =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (
                    entry.isIntersecting
                ) {

                    finalContent.classList.add(
                        "show"
                    );


                    // Confetti hanya sekali

                    if (!confettiShown) {

                        confettiShown = true;

                        setTimeout(
                            function () {

                                createConfetti();

                            },
                            800
                        );

                    }

                }

            });

        },

        {
            threshold: 0.25
        }

    );



finalObserver.observe(
    finalScene
);



// ========================================
// RESTART WEBSITE
// ========================================

const restartButton =
    document.getElementById(
        "restartButton"
    );


restartButton.addEventListener(
    "click",
    function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);

// ========================================
// BACKGROUND MUSIC
// ========================================

const backgroundMusic =
    document.getElementById(
        "backgroundMusic"
    );


const musicButton =
    document.getElementById(
        "musicButton"
    );


// Status musik

let musicPlaying = false;



// ========================================
// PLAY MUSIC
// ========================================

function playMusic() {

    backgroundMusic.volume = 0.35;

    backgroundMusic
        .play()
        .then(function () {

            musicPlaying = true;

            musicButton.textContent =
                "🎵";

            musicButton.classList.add(
                "playing"
            );

        })
        .catch(function (error) {

            console.log(
                "Musik belum dapat diputar:",
                error
            );

        });

}



// ========================================
// PAUSE MUSIC
// ========================================

function pauseMusic() {

    backgroundMusic.pause();

    musicPlaying = false;

    musicButton.textContent =
        "🔇";

    musicButton.classList.remove(
        "playing"
    );

}



// ========================================
// MUSIC BUTTON
// ========================================

musicButton.addEventListener(
    "click",
    function () {

        if (musicPlaying) {

            pauseMusic();

        } else {

            playMusic();

        }

    }
);

// ========================================
// CONFETTI
// ========================================

function createConfetti() {

    const confettiCount = 100;


    for (
        let i = 0;
        i < confettiCount;
        i++
    ) {

        const confetti =
            document.createElement(
                "div"
            );


        confetti.classList.add(
            "confetti"
        );


        // Posisi awal

        confetti.style.left =
            Math.random() * 100 + "vw";


        // Ukuran

        const size =
            Math.random() * 8 + 5;

        confetti.style.width =
            size + "px";

        confetti.style.height =
            size * 0.6 + "px";


        // Durasi

        confetti.style.animationDuration =
            Math.random() * 3 + 2 + "s";


        // Delay

        confetti.style.animationDelay =
            Math.random() * 0.5 + "s";


        // Rotasi awal

        confetti.style.transform =
            "rotate(" +
            Math.random() * 360 +
            "deg)";


        document.body.appendChild(
            confetti
        );


        // Hapus setelah selesai

        setTimeout(
            function () {

                confetti.remove();

            },
            6000
        );

    }

}