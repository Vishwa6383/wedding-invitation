
// =====================================================
// JANARDHANAN & ISHWARYA
// WEDDING INVITATION WEBSITE
// COMPLETE UPDATED JAVASCRIPT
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

// Add the organiser's WhatsApp number when confirmed.
// Country code 91, without + or spaces.
const WEDDING_CONTACT_NUMBER = "";

const VENUE =
    "Sri Sakthi Murugan Mandabam, Vennamalai, Karur, Tamil Nadu, India";

const QR_API =
    "https://api.qrserver.com/v1/create-qr-code/";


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

        heroKicker: "WITH THE BLESSINGS OF OUR FAMILIES",
        heroSubtitle: "Together with our families, we invite you to celebrate our wedding.",
        heroLocation: "Karur, Tamil Nadu",
        heroButton: "View Invitation",

        invitationKicker: "THE WEDDING INVITATION",
        invitationTitle: "With Love and Blessings",
        invitationGreeting: "Together with our families",
        invitationMessage: "With immense joy and the blessings of our elders, we cordially invite you to grace the auspicious occasion of our wedding and bless us as we begin our journey together.",
        groomFamily: "Groom's Family",
        brideFamily: "Bride's Family",
        weddingDateLabel: "Wedding Ceremony",
        venueHeldAt: "The celebrations will be held at",
        downloadInvitation: "Download Invitation PDF",

        countdownKicker: "COUNTING THE MOMENTS",
        countdownTitle: 'Until We Say "I Do"',
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",

        itineraryKicker: "SAVE THE DATES",
        itineraryTitle: "Wedding Itinerary",
        itineraryDescription: "Join us for the celebrations and special moments.",

        pandhakkalTitle: "Pandhakkaal Ceremony",
        pandhakkalDescription: "An auspicious beginning to our wedding celebrations.",

        engagementTitle: "Engagement Ceremony",
        engagementDescription: "A beautiful celebration of our togetherness.",

        muhurthamTitle: "Muhurtham",
        muhurthamDescription: "The sacred wedding ceremony as we begin our life together.",

        receptionTitle: "Wedding Reception",
        receptionDescription: "Celebrate our special day with your presence and blessings.",

        eventsKicker: "OUR CELEBRATIONS",
        eventsTitle: "Moments to Remember",
        eventsDescription: "A glimpse of the special moments leading up to our wedding.",
        viewPhoto: "View Photo",

        venueKicker: "JOIN US",
        venueTitle: "The Wedding Venue",

        rsvpKicker: "WE WOULD LOVE TO SEE YOU",
        rsvpTitle: "Kindly Confirm Your Presence",
        rsvpDescription: "Your presence will make our celebration even more special.",

        guestNameLabel: "Your Name",
        guestPhoneLabel: "Phone Number",
        attendanceLabel: "Will you be attending?",
        guestCountLabel: "Number of Guests",
        messageLabel: "Message (Optional)",

        selectAttendance: "Select an option",
        accept: "Joyfully Accept",
        decline: "Regretfully Decline",

        submitRSVP: "Submit RSVP",

        contactTitle: "Your Presence Is Our Greatest Gift",
        contactDescription: "We look forward to celebrating this special occasion with you.",
        whatsappContact: "Contact on WhatsApp",
        shareInvitation: "Share Invitation",

        printKicker: "WITH THE BLESSINGS OF OUR FAMILIES",
        printInvite: "Together with our families, we cordially invite you to grace the auspicious occasion of our wedding and bless us as we begin our journey together.",

        qrTitle: "Scan & Join Us",
        qrDescription: "Scan this QR code to open our wedding invitation."

    },


    ta: {

        navHome: "முகப்பு",
        navInvitation: "அழைப்பிதழ்",
        navItinerary: "நிகழ்ச்சி நிரல்",
        navEvents: "நிகழ்வுகள்",
        navVenue: "திருமண மண்டபம்",
        navRSVP: "வருகையை உறுதிப்படுத்த",

        heroKicker: "எங்கள் குடும்பத்தினரின் ஆசீர்வாதத்துடன்",
        heroSubtitle: "எங்கள் திருமண விழாவில் கலந்து கொண்டு சிறப்பிக்க அன்புடன் அழைக்கிறோம்.",
        heroLocation: "கரூர், தமிழ்நாடு",
        heroButton: "அழைப்பிதழைப் பார்க்க",

        invitationKicker: "திருமண அழைப்பிதழ்",
        invitationTitle: "அன்புடனும் ஆசீர்வாதத்துடனும்",
        invitationGreeting: "எங்கள் குடும்பத்தினருடன்",
        invitationMessage: "எங்கள் பெரியோர்களின் ஆசீர்வாதத்துடன் நடைபெறவுள்ள எங்கள் திருமண விழாவில் கலந்து கொண்டு மணமக்களை வாழ்த்த அன்புடன் அழைக்கிறோம்.",
        groomFamily: "மணமகன் குடும்பத்தினர்",
        brideFamily: "மணமகள் குடும்பத்தினர்",
        weddingDateLabel: "திருமண விழா",
        venueHeldAt: "திருமணம் நடைபெறும் இடம்",
        downloadInvitation: "அழைப்பிதழைப் பதிவிறக்க",

        countdownKicker: "இனிய நாளுக்கான காத்திருப்பு",
        countdownTitle: "திருமணத்திற்கு இன்னும்",
        days: "நாட்கள்",
        hours: "மணிநேரம்",
        minutes: "நிமிடங்கள்",
        seconds: "விநாடிகள்",

        itineraryKicker: "தேதிகளைக் குறித்து வைத்துக் கொள்ளுங்கள்",
        itineraryTitle: "திருமண நிகழ்ச்சி நிரல்",
        itineraryDescription: "எங்கள் திருமணக் கொண்டாட்டங்களில் கலந்து கொள்ளுங்கள்.",

        pandhakkalTitle: "பந்தக்கால் விழா",
        pandhakkalDescription: "எங்கள் திருமணக் கொண்டாட்டங்களின் மங்களகரமான தொடக்கம்.",

        engagementTitle: "நிச்சயதார்த்த விழா",
        engagementDescription: "எங்கள் இணைவைக் கொண்டாடும் அழகான தருணம்.",

        muhurthamTitle: "திருமண முகூர்த்தம்",
        muhurthamDescription: "எங்கள் வாழ்க்கைப் பயணத்தைத் தொடங்கும் புனிதமான திருமண நிகழ்வு.",

        receptionTitle: "திருமண வரவேற்பு",
        receptionDescription: "உங்கள் வருகையாலும் ஆசீர்வாதத்தாலும் எங்கள் மகிழ்ச்சியில் பங்குகொள்ளுங்கள்.",

        eventsKicker: "எங்கள் கொண்டாட்டங்கள்",
        eventsTitle: "நினைவில் நிற்கும் தருணங்கள்",
        eventsDescription: "எங்கள் திருமணத்தை முன்னிட்டு நடைபெறும் சிறப்பான தருணங்கள்.",
        viewPhoto: "புகைப்படத்தைப் பார்க்க",

        venueKicker: "அன்புடன் அழைக்கிறோம்",
        venueTitle: "திருமண மண்டபம்",

        rsvpKicker: "உங்கள் வருகையை எதிர்பார்க்கிறோம்",
        rsvpTitle: "உங்கள் வருகையை உறுதிப்படுத்துங்கள்",
        rsvpDescription: "உங்கள் வருகை எங்கள் கொண்டாட்டத்தை மேலும் சிறப்பாக்கும்.",

        guestNameLabel: "உங்கள் பெயர்",
        guestPhoneLabel: "தொலைபேசி எண்",
        attendanceLabel: "நிகழ்ச்சியில் கலந்து கொள்வீர்களா?",
        guestCountLabel: "விருந்தினர்களின் எண்ணிக்கை",
        messageLabel: "செய்தி (விருப்பத்திற்கேற்ப)",

        selectAttendance: "ஒரு விருப்பத்தைத் தேர்ந்தெடுக்கவும்",
        accept: "மகிழ்ச்சியுடன் வருகிறோம்",
        decline: "வர இயலாததற்கு வருந்துகிறோம்",

        submitRSVP: "பதிவைச் சமர்ப்பிக்க",

        contactTitle: "உங்கள் வருகையே எங்களுக்குப் பெரும் பரிசு",
        contactDescription: "இந்தச் சிறப்பான நாளை உங்களுடன் கொண்டாட ஆவலுடன் காத்திருக்கிறோம்.",
        whatsappContact: "WhatsApp மூலம் தொடர்பு கொள்ள",
        shareInvitation: "அழைப்பிதழைப் பகிரவும்",

        printKicker: "எங்கள் குடும்பத்தினரின் ஆசீர்வாதத்துடன்",
        printInvite: "எங்கள் திருமண விழாவில் கலந்து கொண்டு மணமக்களை வாழ்த்த அன்புடன் அழைக்கிறோம்.",

        qrTitle: "ஸ்கேன் செய்து அழைப்பிதழைப் பார்க்கவும்",
        qrDescription: "எங்கள் திருமண அழைப்பிதழைப் பார்க்க இந்த QR குறியீட்டை ஸ்கேன் செய்யவும்."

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

        updateScrollProgress();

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

    const params = new URLSearchParams({

        action: "TEMPLATE",

        text: event.title,

        dates: `${event.start}/${event.end}`,

        ctz: "Asia/Kolkata",

        details:
            "Janardhanan & Ishwarya Wedding Celebration",

        location: VENUE

    });


    return (
        "https://calendar.google.com/calendar/render?" +
        params.toString()
    );

}


// Only Google Calendar buttons use this handler.

document.querySelectorAll(
    "[data-calendar-type='google']"
).forEach(button => {

    button.addEventListener("click", () => {

        const eventKey =
            button.dataset.calendar;

        const event =
            EVENTS[eventKey];

        if (!event) return;

        window.open(
            googleCalendarURL(event),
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


    const timestamp =
        new Date().toISOString()
            .replace(/[-:]/g, "")
            .replace(/\.\d{3}/, "");


    const icsContent = [

        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Janardhanan and Ishwarya//Wedding//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",

        `UID:${key}-wedding-2027@wedding-invitation`,

        `DTSTAMP:${timestamp}`,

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

    setTimeout(() => URL.revokeObjectURL(url), 1000);

}


// Only ICS buttons use this handler.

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

    // Matches the updated CSS selector #lightbox.open
    lightbox.classList.add("open");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("open");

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
// 10. QR CODE GENERATION AND DOWNLOAD
// =====================================================

function getQRCodeURL(size = 300) {

    return (
        QR_API +
        "?size=" + size + "x" + size +
        "&format=png" +
        "&data=" +
        encodeURIComponent(INVITATION_URL)
    );

}


function generateQRCode() {

    const qrImage =
        document.getElementById("invitationQR");

    const printQR =
        document.getElementById("printQR");

    const qrURL =
        getQRCodeURL(300);


    if (qrImage) {

        qrImage.src = qrURL;

        qrImage.alt =
            "QR code for Janardhanan and Ishwarya's wedding invitation";

    }


    if (printQR) {

        printQR.src = qrURL;

        printQR.alt =
            "Wedding invitation QR code";

    }

}


// Download QR code

const downloadQRButton =
    document.getElementById("downloadQR");


if (downloadQRButton) {

    downloadQRButton.addEventListener("click", async () => {

        const qrURL =
            getQRCodeURL(600);

        try {

            const response =
                await fetch(qrURL);

            if (!response.ok) {
                throw new Error("QR image could not be downloaded.");
            }

            const blob =
                await response.blob();

            const downloadURL =
                URL.createObjectURL(blob);

            const link =
                document.createElement("a");

            link.href = downloadURL;

            link.download =
                "Janardhanan-Ishwarya-Wedding-QR.png";

            document.body.appendChild(link);

            link.click();

            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(downloadURL);
            }, 1000);

        } catch (error) {

            // Fallback if the QR service blocks direct downloading.
            window.open(qrURL, "_blank", "noopener,noreferrer");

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
                        size: A5 portrait;
                        margin: 8mm;
                    }

                    html,
                    body {
                        background: #ffffff !important;
                        margin: 0 !important;
                        padding: 0 !important;
                    }

                    body {
                        min-height: auto !important;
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

                </style>

            </head>

            <body>

                ${printCard.outerHTML}

                <script>

                    window.onload = function() {

                        const qr = document.getElementById("printQR");

                        function startPrint() {

                            setTimeout(function() {
                                window.print();
                            }, 500);

                        }

                        if (qr && !qr.complete) {

                            qr.onload = startPrint;

                            qr.onerror = startPrint;

                        } else {

                            startPrint();

                        }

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

            submitButton.textContent =
                currentLanguage === "ta"
                    ? "சமர்ப்பிக்கப்படுகிறது..."
                    : "Submitting...";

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

let revealObserver;


function revealElements() {

    const revealItems =
        document.querySelectorAll(".reveal");


    if (!("IntersectionObserver" in window)) {

        revealItems.forEach(element => {
            element.classList.add("is-visible");
        });

        return;

    }


    if (!revealObserver) {

        revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

    }


    revealItems.forEach(element => {

        if (!element.classList.contains("is-visible")) {
            revealObserver.observe(element);
        }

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

    generateQRCode();

    updateWhatsAppLink();

    updateScrollProgress();

    updateBackToTop();

    revealElements();

});


// =====================================================
// END OF SCRIPT
// =====================================================
