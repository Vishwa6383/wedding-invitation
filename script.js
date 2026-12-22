
// =============================================
// JANARDHANAN & ISHWARYA
// WEDDING WEBSITE INTERACTIONS
// =============================================


// WEDDING DETAILS

const INVITATION_URL =
    "https://vishwa6383.github.io/wedding-invitation/";

const WEDDING_DATE =
    new Date("2027-03-11T05:00:00+05:30").getTime();


// =============================================
// OPEN INVITATION
// =============================================

const openButton = document.getElementById("openInvitationButton");

openButton.addEventListener("click", function () {
    const envelope = document.getElementById("envelopeScreen");
    const main = document.getElementById("mainContent");

    envelope.style.transition = "opacity 1s ease";
    envelope.style.opacity = "0";

    setTimeout(function () {
        envelope.style.display = "none";
        main.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

        initializeRevealAnimations();
    }, 1000);
});


// =============================================
// WEDDING COUNTDOWN
// =============================================

function updateCountdown() {
    const now = Date.now();
    const distance = WEDDING_DATE - now;

    const countdown = document.getElementById("countdown");

    if (distance <= 0) {
        countdown.innerHTML =
            "<h3>Today is the beautiful beginning of forever! ❤️</h3>";

        clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

const countdownInterval = setInterval(updateCountdown, 1000);


// =============================================
// SCROLL PROGRESS + BACK TO TOP
// =============================================

const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

function updateScrollFeatures() {
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercentage = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    scrollProgress.style.width = scrollPercentage + "%";

    if (window.scrollY > 450) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
}

window.addEventListener("scroll", updateScrollFeatures, {
    passive: true
});

updateScrollFeatures();

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// =============================================
// SCROLL REVEAL ANIMATIONS
// =============================================

function initializeRevealAnimations() {
    const revealElements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(function (element) {
            element.classList.add("is-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });
}


// =============================================
// EVENT CALENDAR DOWNLOADS
// =============================================

const weddingEvents = {
    pandhakkal: {
        title: "Pandhakkaal Function - Janardhanan & Ishwarya",
        start: "2027-03-08T06:30:00+05:30"
    },

    engagement: {
        title: "Engagement - Janardhanan & Ishwarya",
        start: "2027-03-10T19:00:00+05:30"
    },

    muhurtham: {
        title: "Wedding Muhurtham - Janardhanan & Ishwarya",
        start: "2027-03-11T05:00:00+05:30"
    },

    reception: {
        title: "Wedding Reception - Janardhanan & Ishwarya",
        start: "2027-03-11T11:00:00+05:30"
    }
};

function formatCalendarDate(date) {
    return date.toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");
}

function escapeCalendarText(value) {
    return String(value)
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
}

function downloadCalendarEvent(eventKey) {
    const event = weddingEvents[eventKey];

    if (!event) {
        return;
    }

    const startDate = new Date(event.start);
    const start = formatCalendarDate(startDate);

    const description =
        "Wedding celebration of Janardhanan & Ishwarya.";

    const location =
        "Sri Sakthi Murugan Mandabam, Vennamalai, Karur, Tamil Nadu, India";

    const calendarContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Janardhanan and Ishwarya//Wedding Invitation//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        "UID:" + eventKey + "-janardhanan-ishwarya-2027@wedding-invitation",
        "DTSTAMP:" + formatCalendarDate(new Date()),
        "DTSTART:" + start,
        "DURATION:PT1H",
        "SUMMARY:" + escapeCalendarText(event.title),
        "DESCRIPTION:" + escapeCalendarText(description),
        "LOCATION:" + escapeCalendarText(location),
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob(
        [calendarContent],
        { type: "text/calendar;charset=utf-8" }
    );

    const fileURL = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");

    downloadLink.href = fileURL;
    downloadLink.download = eventKey + "-wedding-event.ics";

    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    URL.revokeObjectURL(fileURL);
}

document.querySelectorAll("[data-calendar]").forEach(function (button) {
    button.addEventListener("click", function () {
        const eventKey = button.dataset.calendar;
        downloadCalendarEvent(eventKey);
    });
});


// =============================================
// EVENT PHOTO LIGHTBOX
// =============================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

let previousFocusedElement = null;

function openLightbox(imageSource, imageAlt) {
    previousFocusedElement = document.activeElement;

    lightboxImage.src = imageSource;
    lightboxImage.alt = imageAlt;

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
    lightboxClose.focus();
}

function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");

    lightboxImage.src = "";
    document.body.style.overflow = "";

    if (previousFocusedElement) {
        previousFocusedElement.focus();
    }
}

document.querySelectorAll("[data-lightbox]").forEach(function (button) {
    button.addEventListener("click", function () {
        openLightbox(
            button.dataset.lightbox,
            button.dataset.alt
        );
    });
});

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
    }
});


// =============================================
// RSVP FORM - FORMSPREE
// =============================================

const FORMSPREE_ENDPOINT =
    "https://formspree.io/f/mjyraebo";

const rsvpForm = document.getElementById("rsvpForm");
const formMessage = document.getElementById("formMessage");

rsvpForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton =
        rsvpForm.querySelector('button[type="submit"]');

    const guestData = {
        guestName: document.getElementById("guestName").value.trim(),
        guestPhone: document.getElementById("guestPhone").value.trim(),
        attendance: document.getElementById("attendance").value,
        guestCount: document.getElementById("guestCount").value,
        message: document.getElementById("message").value.trim()
    };

    if (!guestData.guestName || !guestData.guestPhone ||
        !guestData.attendance) {

        formMessage.textContent =
            "Please complete all required fields.";

        formMessage.className = "form-message error";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "SUBMITTING...";

    formMessage.textContent = "";
    formMessage.className = "form-message";

    try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
            method: "POST",

            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },

            body: JSON.stringify(guestData)
        });

        if (response.ok) {
            formMessage.textContent =
                "Thank you! Your RSVP has been submitted successfully. ❤️";

            formMessage.className = "form-message success";

            rsvpForm.reset();

        } else {
            formMessage.textContent =
                "We could not submit your RSVP. Please try again.";

            formMessage.className = "form-message error";
        }

    } catch (error) {
        formMessage.textContent =
            "Unable to submit. Please check your internet connection.";

        formMessage.className = "form-message error";

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "SUBMIT RSVP";
    }
});


// =============================================
// WHATSAPP / NATIVE SHARING
// =============================================

async function shareInvitation() {
    const message =
        "❤️ You are cordially invited to the wedding of Janardhanan & Ishwarya!\n\n" +
        "📅 11 March 2027\n" +
        "⏰ Muhurtham: 5:00 AM onwards\n" +
        "📍 Sri Sakthi Murugan Mandabam, Vennamalai, Karur\n\n" +
        "We look forward to celebrating with you!\n\n" +
        INVITATION_URL;

    if (navigator.share) {
        try {
            await navigator.share({
                title: "Janardhanan & Ishwarya - Wedding Invitation",
                text: message,
                url: INVITATION_URL
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Sharing failed:", error);
            }
        }
    } else {
        const whatsappURL =
            "https://wa.me/?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    }
}

document.getElementById("shareButton").addEventListener(
    "click",
    shareInvitation
);
