
// =====================================================
// JANARDHANAN & ISHWARYA
// WEDDING INVITATION WEBSITE
// COMPLETE JAVASCRIPT
// =====================================================


// =====================================================
// 1. WEBSITE SETTINGS
// =====================================================

const INVITATION_URL =
    "https://vishwa6383.github.io/wedding-invitation/";

const WEDDING_DATE =
    new Date("2027-03-11T05:00:00+05:30").getTime();

const FORMSPREE_ENDPOINT =
    "https://formspree.io/f/mjyraebo";

// Leave blank until you confirm the organiser's number.
// Include country code 91 without + or spaces.
const WEDDING_CONTACT_NUMBER = "";

const VENUE =
    "Sri Sakthi Murugan Mandabam, Vennamalai, Karur, Tamil Nadu, India";


// =====================================================
// 2. WEDDING EVENTS
// =====================================================

const EVENTS = {
    pandhakkal: {
        title: "Pandhakkaal Ceremony",
        start: "20270308T063000",
        end: "20270308T073000"
    },

    engagement: {
        title: "Engagement Ceremony",
        start: "20270310T190000",
        end: "20270310T210000"
    },

    muhurtham: {
        title: "Wedding Muhurtham",
        start: "20270311T050000",
        end: "20270311T063000"
    },

    reception: {
        title: "Wedding Reception",
        start: "20270311T110000",
        end: "20270311T133000"
    }
};


// =====================================================
// 3. TRANSLATIONS
// =====================================================

const translations = {

    en: {
        navHome: "Home",
        navInvitation: "Invitation",
        navItinerary: "Itinerary",
        navEvents: "Events",
        navVenue: "Venue",
        navRSVP: "RSVP",

        heroLocation: "Karur, Tamil Nadu",

        countdownTitle: "Counting Down to Forever",
        countdownDays: "Days",
        countdownHours: "Hours",
        countdownMinutes: "Minutes",
        countdownSeconds: "Seconds",

        invitationTitle: "Together With Our Families",
        invitationDescription:
            "We joyfully invite you to celebrate our wedding.",

        addCalendar: "Add to Calendar",

        eventsDescription:
            "A collection of beautiful moments and celebrations.",

        viewPhoto: "View Photo",
        weddingDay: "Wedding Day",

        venueHeldAt: "The celebration will be held at",
        venueAddress: VENUE,

        guestCountLabel: "Number of Guests",
        attendanceLabel: "Will you attend?",

        whatsappContact: "Contact Us on WhatsApp",

        printKicker: "Wedding Invitation",
        printInvite: "Together With Our Families",

        withLove: "With Love",

        submitButton: "Submit RSVP",
        attending: "Joyfully Accepts",
        notAttending: "Regretfully Declines"
    },

    ta: {
        navHome: "முகப்பு",
        navInvitation: "அழைப்பிதழ்",
        navItinerary: "நிகழ்ச்சி நிரல்",
        navEvents: "நிகழ்வுகள்",
        navVenue: "திருமண மண்டபம்",
        navRSVP: "வருகையை உறுதிப்படுத்த",

        heroLocation: "கரூர், தமிழ்நாடு",

        countdownTitle: "திருமணத்திற்கு இன்னும்",
        countdownDays: "நாட்கள்",
        countdownHours: "மணிநேரம்",
        countdownMinutes: "நிமிடங்கள்",
        countdownSeconds: "விநாடிகள்",

        invitationTitle: "எங்கள் குடும்பத்தினருடன்",
        invitationDescription:
            "எங்கள் திருமண விழாவில் கலந்து கொண்டு சிறப்பிக்க அன்புடன் அழைக்கிறோம்.",

        addCalendar: "நாட்காட்டியில் சேர்க்க",

        eventsDescription:
            "எங்கள் அழகான தருணங்களும் கொண்டாட்டங்களும்.",

        viewPhoto: "புகைப்படத்தைப் பார்க்க",
        weddingDay: "திருமண நாள்",

        venueHeldAt: "திருமணம் நடைபெறும் இடம்",
        venueAddress: VENUE,

        guestCountLabel: "விருந்தினர்களின் எண்ணிக்கை",
        attendanceLabel: "நிகழ்ச்சியில் கலந்து கொள்வீர்களா?",

        whatsappContact: "WhatsApp மூலம் தொடர்பு கொள்ள",

        printKicker: "திருமண அழைப்பிதழ்",
        printInvite: "எங்கள் குடும்பத்தினருடன்",

        withLove: "அன்புடன்",

        submitButton: "பதிவை சமர்ப்பிக்க",
        attending: "மகிழ்ச்சியுடன் வருகிறோம்",
        notAttending: "வர இயலாததற்கு வருந்துகிறோம்"
    }
};


// =====================================================
// 4. LANGUAGE SWITCHING
// =====================================================

let currentLanguage = "en";

function translatePage(language) {

    if (!translations[language]) return;

    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        const translatedText = translations[language][key];

        if (translatedText !== undefined) {
            element.textContent = translatedText;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

        const key = element.dataset.i18nPlaceholder;

        const translatedText = translations[language][key];

        if (translatedText !== undefined) {
            element.placeholder = translatedText;
        }
    });

    const languageButton =
        document.getElementById("languageToggle");

    if (languageButton) {
        languageButton.textContent =
            language === "en" ? "தமிழ்" : "English";
    }

    document.body.classList.toggle(
        "tamil-language",
        language === "ta"
    );

    updateWhatsAppLink();
}


const languageToggle =
    document.getElementById("languageToggle");

if (languageToggle) {

    languageToggle.addEventListener("click", () => {

        const nextLanguage =
            currentLanguage === "en" ? "ta" : "en";

        translatePage(nextLanguage);
    });
}


// =====================================================
// 5. OPEN WEDDING INVITATION
// =====================================================

function openInvitation() {

    const envelope =
        document.getElementById("envelopeScreen");

    const mainContent =
        document.getElementById("mainContent");

    if (!envelope || !mainContent) return;

    envelope.classList.add("opened");

    setTimeout(() => {

        envelope.style.display = "none";

        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

        revealElements();

    }, 700);
}


const openInvitationButton =
    document.getElementById("openInvitationButton");

if (openInvitationButton) {

    openInvitationButton.addEventListener(
        "click",
        openInvitation
    );
}


// =====================================================
// 6. WEDDING COUNTDOWN
// =====================================================

function updateCountdown() {

    const distance =
        WEDDING_DATE - Date.now();

    const daysElement =
        document.getElementById("days");

    const hoursElement =
        document.getElementById("hours");

    const minutesElement =
        document.getElementById("minutes");

    const secondsElement =
        document.getElementById("seconds");

    if (
        !daysElement ||
        !hoursElement ||
        !minutesElement ||
        !secondsElement
    ) return;

    if (distance <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        return;
    }

    const days =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours =
        Math.floor((distance / (1000 * 60 * 60)) % 24);

    const minutes =
        Math.floor((distance / (1000 * 60)) % 60);

    const seconds =
        Math.floor((distance / 1000) % 60);

    daysElement.textContent =
        String(days).padStart(2, "0");

    hoursElement.textContent =
        String(hours).padStart(2, "0");

    minutesElement.textContent =
        String(minutes).padStart(2, "0");

    secondsElement.textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);


// =====================================================
// 7. GOOGLE CALENDAR
// =====================================================

function googleCalendarURL(event) {

    const start =
        event.start + "Z";

    const end =
        event.end + "Z";

    const params = new URLSearchParams({

        action: "TEMPLATE",

        text: event.title,

        dates: `${start}/${end}`,

        details:
            "Janardhanan & Ishwarya Wedding Celebration",

        location: VENUE

    });

    return (
        "https://calendar.google.com/calendar/render?" +
        params.toString()
    );
}


document.querySelectorAll("[data-calendar]").forEach(button => {

    button.addEventListener("click", () => {

        const eventKey =
            button.dataset.calendar;

        const event =
            EVENTS[eventKey];

        if (!event) return;

        const calendarURL =
            googleCalendarURL(event);

        window.open(
            calendarURL,
            "_blank",
            "noopener,noreferrer"
        );
    });
});


// =====================================================
// 8. DOWNLOAD CALENDAR FILE (.ICS)
// =====================================================

function downloadCalendarFile(key) {

    const event = EVENTS[key];

    if (!event) return;

    const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Janardhanan and Ishwarya//Wedding//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        `UID:${key}-wedding-2027@wedding-invitation`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
        `DTSTART;TZID=Asia/Kolkata:${event.start}`,
        `DTEND;TZID=Asia/Kolkata:${event.end}`,
        `SUMMARY:${event.title}`,
        `LOCATION:${VENUE.replace(/,/g, "\\,")}`,
        "DESCRIPTION:Janardhanan and Ishwarya Wedding Celebration",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob(
        [icsContent],
        { type: "text/calendar;charset=utf-8" }
    );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;

    link.download =
        `${key}-wedding-event.ics`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);
}


// Supports optional ICS buttons if you add
// data-calendar-type="ics" to your HTML.

document.querySelectorAll(
    "[data-calendar-type='ics']"
).forEach(button => {

    button.addEventListener("click", () => {

        downloadCalendarFile(
            button.dataset.calendar
        );
    });
});


// =====================================================
// 9. WEDDING PHOTO LIGHTBOX
// =====================================================

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxClose =
    document.getElementById("lightboxClose");


function openLightbox(imagePath) {

    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = imagePath;

    lightbox.classList.add("active");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}


function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("active");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (lightboxImage) {
        lightboxImage.src = "";
    }
}


document.querySelectorAll("[data-lightbox]").forEach(button => {

    button.addEventListener("click", () => {

        openLightbox(button.dataset.lightbox);
    });
});


if (lightboxClose) {

    lightboxClose.addEventListener(
        "click",
        closeLightbox
    );
}


if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }
    });
}


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeLightbox();
    }
});


// =====================================================
// 10. QR CODE GENERATION
// =====================================================

const qrContainer =
    document.getElementById("invitationQR");

const qrDownloadButton =
    document.getElementById("downloadQR");


const QR_IMAGE_URL =
    "https://api.qrserver.com/v1/create-qr-code/?" +
    "size=300x300&data=" +
    encodeURIComponent(INVITATION_URL);


if (qrContainer) {

    const qrImage =
        document.createElement("img");

    qrImage.src = QR_IMAGE_URL;

    qrImage.alt =
        "Janardhanan and Ishwarya Wedding Invitation QR Code";

    qrImage.loading = "lazy";

    qrImage.onerror = () => {

        qrImage.alt =
            "QR code could not be loaded. Please check your internet connection.";
    };

    qrContainer.replaceChildren(qrImage);
}


if (qrDownloadButton) {

    qrDownloadButton.addEventListener("click", async () => {

        try {

            const response =
                await fetch(QR_IMAGE_URL);

            if (!response.ok) {
                throw new Error("QR image download failed.");
            }

            const blob =
                await response.blob();

            const url =
                URL.createObjectURL(blob);

            const link =
                document.createElement("a");

            link.href = url;

            link.download =
                "Janardhanan-Ishwarya-Wedding-QR.png";

            document.body.appendChild(link);

            link.click();

            link.remove();

            URL.revokeObjectURL(url);

        } catch (error) {

            window.open(
                QR_IMAGE_URL,
                "_blank",
                "noopener,noreferrer"
            );
        }
    });
}


// =====================================================
// 11. PRINT / DOWNLOAD INVITATION AS PDF
// =====================================================

const downloadInvitation =
    document.getElementById("downloadInvitation");


if (downloadInvitation) {

    downloadInvitation.addEventListener("click", () => {

        const printCard =
            document.getElementById("printInvitation");

        if (!printCard) {

            window.print();

            return;
        }

        const printWindow =
            window.open("", "_blank");

        if (!printWindow) {

            alert(
                "Please allow pop-ups to download the invitation PDF."
            );

            return;
        }

        const stylesheets = Array.from(
            document.querySelectorAll('link[rel="stylesheet"]')
        ).map(link => {

            return `<link rel="stylesheet" href="${link.href}">`;

        }).join("\n");

        const printHTML = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">

                <title>Janardhanan & Ishwarya Wedding Invitation</title>

                ${stylesheets}

                <style>
                    @page {
                        size: A4;
                        margin: 12mm;
                    }

                    body {
                        background: #ffffff !important;
                        margin: 0 !important;
                        padding: 0 !important;
                    }

                    body * {
                        visibility: hidden !important;
                    }

                    #printInvitation,
                    #printInvitation * {
                        visibility: visible !important;
                    }

                    #printInvitation {
                        display: block !important;
                        position: absolute !important;
                        left: 0 !important;
                        top: 0 !important;
                        width: 100% !important;
                        margin: 0 !important;
                        padding: 0 !important;
                        background: #ffffff !important;
                        color: #3b1720 !important;
                        box-sizing: border-box !important;
                    }

                    * {
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }

                    @media print {
                        body {
                            margin: 0 !important;
                        }
                    }
                </style>
            </head>

            <body>

                ${printCard.outerHTML}

                <script>
                    window.onload = function() {
                        setTimeout(function() {
                            window.print();
                        }, 800);
                    };
                <\/script>

            </body>
            </html>
        `;

        printWindow.document.open();

        printWindow.document.write(printHTML);

        printWindow.document.close();

    });
}


// =====================================================
// 12. RSVP FORM SUBMISSION
// =====================================================

const rsvpForm =
    document.getElementById("rsvpForm");

const formMessage =
    document.getElementById("formMessage");


if (rsvpForm) {

    rsvpForm.addEventListener("submit", async event => {

        event.preventDefault();

        const submitButton =
            rsvpForm.querySelector("button[type='submit']");

        const originalButtonText =
            submitButton ? submitButton.textContent : "";

        if (submitButton) {

            submitButton.disabled = true;

            submitButton.textContent = "Submitting...";
        }

        if (formMessage) {

            formMessage.textContent = "";

            formMessage.className = "";
        }

        try {

            const formData =
                new FormData(rsvpForm);

            const response = await fetch(
                FORMSPREE_ENDPOINT,
                {
                    method: "POST",
                    body: formData,
                    headers: {
                        Accept: "application/json"
                    }
                }
            );

            if (!response.ok) {

                const result =
                    await response.json().catch(() => ({}));

                throw new Error(
                    result.errors?.map(error => error.message).join(", ") ||
                    "Unable to submit your RSVP."
                );
            }

            if (formMessage) {

                formMessage.textContent =
                    currentLanguage === "ta"
                        ? "நன்றி! உங்கள் வருகை பதிவு செய்யப்பட்டது."
                        : "Thank you! Your RSVP has been submitted successfully.";

                formMessage.className = "success-message";
            }

            rsvpForm.reset();

        } catch (error) {

            if (formMessage) {

                formMessage.textContent =
                    currentLanguage === "ta"
                        ? "சமர்ப்பிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
                        : "Something went wrong. Please try again.";

                formMessage.className = "error-message";
            }

            console.error("RSVP Error:", error);

        } finally {

            if (submitButton) {

                submitButton.disabled = false;

                submitButton.textContent =
                    originalButtonText;
            }
        }
    });
}


// =====================================================
// 13. WHATSAPP CONTACT
// =====================================================

function updateWhatsAppLink() {

    const whatsappButton =
        document.getElementById("whatsappContact");

    if (!whatsappButton) return;

    const message =
        currentLanguage === "ta"
            ? "வணக்கம்! ஜனார்த்தனன் மற்றும் ஐஸ்வர்யாவின் திருமணத்தைப் பற்றி தொடர்பு கொள்கிறேன்."
            : "Hello! I would like to know more about Janardhanan and Ishwarya's wedding.";

    const encodedMessage =
        encodeURIComponent(message);

    if (WEDDING_CONTACT_NUMBER.trim() !== "") {

        whatsappButton.href =
            `https://wa.me/${WEDDING_CONTACT_NUMBER}?text=${encodedMessage}`;

    } else {

        whatsappButton.href =
            `https://wa.me/?text=${encodedMessage}`;
    }

    whatsappButton.target = "_blank";

    whatsappButton.rel = "noopener noreferrer";
}

updateWhatsAppLink();


// =====================================================
// 14. SHARE WEDDING INVITATION
// =====================================================

const shareButton =
    document.getElementById("shareButton");


if (shareButton) {

    shareButton.addEventListener("click", async () => {

        const shareData = {

            title: "Janardhanan & Ishwarya Wedding",

            text:
                "You are warmly invited to celebrate Janardhanan and Ishwarya's wedding!",

            url: INVITATION_URL
        };

        try {

            if (navigator.share) {

                await navigator.share(shareData);

            } else {

                await navigator.clipboard.writeText(
                    INVITATION_URL
                );

                alert(
                    "Wedding invitation link copied successfully!"
                );
            }

        } catch (error) {

            if (error.name !== "AbortError") {

                try {

                    await navigator.clipboard.writeText(
                        INVITATION_URL
                    );

                    alert(
                        "Wedding invitation link copied!"
                    );

                } catch {

                    window.prompt(
                        "Copy your wedding invitation link:",
                        INVITATION_URL
                    );
                }
            }
        }
    });
}


// =====================================================
// 15. SCROLL REVEAL ANIMATIONS
// =====================================================

function revealElements() {

    const revealItems =
        document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {

        revealItems.forEach(element => {
            element.classList.add("is-visible");
        });

        return;
    }

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    currentObserver.unobserve(entry.target);
                }
            });

        },
        {
            threshold: 0.12
        }
    );

    revealItems.forEach(element => {

        observer.observe(element);
    });
}

revealElements();


// =====================================================
// 16. SCROLL PROGRESS BAR
// =====================================================

const scrollProgress =
    document.getElementById("scrollProgress");


function updateScrollProgress() {

    if (!scrollProgress) return;

    const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    if (scrollableHeight <= 0) {

        scrollProgress.style.width = "0%";

        return;
    }

    const progress =
        (window.scrollY / scrollableHeight) * 100;

    scrollProgress.style.width =
        `${Math.min(progress, 100)}%`;
}


// =====================================================
// 17. BACK TO TOP BUTTON
// =====================================================

const backToTop =
    document.getElementById("backToTop");


function updateBackToTop() {

    if (!backToTop) return;

    if (window.scrollY > 400) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");
    }
}


if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// =====================================================
// 18. SCROLL EVENT
// =====================================================

window.addEventListener("scroll", () => {

    updateScrollProgress();

    updateBackToTop();

}, { passive: true });


// =====================================================
// 19. INITIAL PAGE SETUP
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    translatePage("en");

    updateCountdown();

    updateScrollProgress();

    updateBackToTop();

    revealElements();

});


// =====================================================
// END OF SCRIPT
// =====================================================
