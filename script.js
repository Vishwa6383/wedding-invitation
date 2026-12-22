
// =============================================
// JANARDHANAN & ISHWARYA
// WEDDING INVITATION WEBSITE
// =============================================

const INVITATION_URL =
    "https://vishwa6383.github.io/wedding-invitation/";

const WEDDING_DATE =
    new Date("2027-03-11T05:00:00+05:30").getTime();


// IMPORTANT:
// Replace this placeholder with the organiser's WhatsApp number.
// Use country code 91, without +, spaces or dashes.
// Example format: 919876543210

const WEDDING_CONTACT_NUMBER = "916383555040";


// =============================================
// ENGLISH AND TAMIL TRANSLATIONS
// =============================================

const translations = {
    en: {
        envelopeLabel: "A WEDDING INVITATION",
        envelopeMessage: "Together with our families, we invite you to share in our happiness and blessings.",
        openInvitation: "OPEN INVITATION",
        withLove: "WITH LOVE AND BLESSINGS",

        navHome: "Home",
        navInvitation: "Invitation",
        navItinerary: "Itinerary",
        navEvents: "Events",
        navVenue: "Venue",
        navRSVP: "RSVP",

        heroEyebrow: "TOGETHER WITH OUR FAMILIES",
        heroDescription: "Two hearts, one beautiful journey. We cordially invite you to celebrate the beginning of our forever.",
        heroLocation: "KARUR · TAMIL NADU",
        exploreInvitation: "EXPLORE INVITATION",

        invitationKicker: "A DAY OF LOVE AND BLESSINGS",
        invitationTitle: "Wedding Invitation",
        invitationCopy: "With immense joy and the blessings of our elders, we cordially invite you to grace the auspicious occasion of the wedding of",
        groomFamily: "Son of Mr. Annadurai & Late Mrs. Abirami",
        brideFamily: "Daughter of Late Mr. K. Murugesan & Mrs. M. Vasanthi",
        invitationDay: "THURSDAY",
        invitationTime: "5:00 AM ONWARDS",
        invitationClosing: "Your gracious presence and blessings will make our special day memorable.",
        downloadPDF: "DOWNLOAD INVITATION PDF",

        countdownKicker: "THE BIG DAY IS APPROACHING",
        countdownTitle: "Counting Down to Forever",
        days: "DAYS",
        hours: "HOURS",
        minutes: "MINUTES",
        seconds: "SECONDS",

        itineraryKicker: "SAVE THESE SPECIAL MOMENTS",
        itineraryTitle: "Wedding Itinerary",
        itineraryDescription: "Join us for every beautiful moment of the celebration.",

        eventPandhakkal: "Pandhakkaal Function",
        eventEngagement: "Engagement",
        eventMuhurtham: "Muhurtham",
        eventReception: "Reception",
        addCalendar: "+ ADD TO CALENDAR",

        eventsKicker: "CELEBRATING TOGETHER",
        eventsTitle: "Wedding Celebrations",
        eventsDescription: "Four special moments. One beautiful celebration.",
        viewPhoto: "VIEW PHOTO ⤢",
        weddingDay: "THE WEDDING DAY",

        venueKicker: "WE LOOK FORWARD TO WELCOMING YOU",
        venueTitle: "Wedding Venue",
        venueHeldAt: "THE CELEBRATION WILL BE HELD AT",
        venueAddress: "Vennamalai, Karur, Tamil Nadu, India",
        getDirections: "GET DIRECTIONS",

        qrKicker: "SHARE OUR HAPPINESS",
        qrTitle: "Scan Our Invitation",
        qrDescription: "Scan this QR code to open our wedding invitation.",
        downloadQR: "DOWNLOAD QR CODE",

        rsvpKicker: "YOUR PRESENCE IS OUR PRESENT",
        rsvpTitle: "Will You Join Us?",
        rsvpDescription: "Please let us know if you can celebrate with us.",
        guestNameLabel: "Your Full Name",
        guestPhoneLabel: "Phone Number",
        attendanceLabel: "Will you attend?",
        selectAttendance: "Please select",
        accept: "Joyfully Accept",
        decline: "Regretfully Decline",
        guestCountLabel: "Number of Guests",
        messageLabel: "Your Wishes for the Couple",
        submitRSVP: "SUBMIT RSVP",

        closingLine: "Two hearts. One beautiful journey.",
        thankYou: "Thank you for being part of our special day.",
        whatsappContact: "CONTACT US ON WHATSAPP",
        shareInvitation: "SHARE INVITATION",

        printKicker: "WEDDING INVITATION",
        printInvite: "Together with our families, we cordially invite you to celebrate our wedding.",

        rsvpSuccess: "Thank you! Your RSVP has been submitted successfully. ❤️",
        rsvpError: "We could not submit your RSVP. Please try again.",
        rsvpNetworkError: "Unable to submit. Please check your internet connection.",
        rsvpRequired: "Please complete all required fields.",
        calendarError: "Unable to download the calendar event. Please try again."
    },

    ta: {
        envelopeLabel: "திருமண அழைப்பிதழ்",
        envelopeMessage: "எங்கள் குடும்பத்தினருடன் இணைந்து, எங்களின் மகிழ்ச்சியிலும் ஆசீர்வாதத்திலும் பங்கேற்க உங்களை அன்புடன் அழைக்கிறோம்.",
        openInvitation: "அழைப்பிதழைத் திறக்கவும்",
        withLove: "அன்புடனும் ஆசீர்வாதங்களுடனும்",

        navHome: "முகப்பு",
        navInvitation: "அழைப்பிதழ்",
        navItinerary: "நிகழ்ச்சி நிரல்",
        navEvents: "நிகழ்வுகள்",
        navVenue: "திருமண இடம்",
        navRSVP: "வருகை பதிவு",

        heroEyebrow: "எங்கள் குடும்பத்தினருடன் இணைந்து",
        heroDescription: "இரு இதயங்கள், ஓர் அழகான பயணம். எங்கள் வாழ்வின் இனிய தொடக்கத்தில் பங்கேற்க உங்களை அன்புடன் அழைக்கிறோம்.",
        heroLocation: "கரூர் · தமிழ்நாடு",
        exploreInvitation: "அழைப்பிதழைக் காண்க",

        invitationKicker: "அன்பும் ஆசீர்வாதமும் நிறைந்த நாள்",
        invitationTitle: "திருமண அழைப்பிதழ்",
        invitationCopy: "எங்கள் பெரியோர்களின் ஆசீர்வாதத்துடன், இனிதே நடைபெறவுள்ள எங்கள் திருமண விழாவில் தாங்கள் குடும்பத்துடன் கலந்து கொண்டு மணமக்களை வாழ்த்த அன்புடன் அழைக்கிறோம்.",
        groomFamily: "திரு. அண்ணாதுரை மற்றும் காலஞ்சென்ற திருமதி. அபிராமி அவர்களின் மகன்",
        brideFamily: "காலஞ்சென்ற திரு. கே. முருகேசன் மற்றும் திருமதி. எம். வசந்தி அவர்களின் மகள்",
        invitationDay: "வியாழக்கிழமை",
        invitationTime: "காலை 5:00 மணி முதல்",
        invitationClosing: "தங்களின் வருகையும் வாழ்த்துகளும் எங்கள் இனிய நாளை மேலும் சிறப்பாக்கும்.",
        downloadPDF: "அழைப்பிதழ் PDF பதிவிறக்கம்",

        countdownKicker: "திருமண நாள் நெருங்குகிறது",
        countdownTitle: "இனிய நாளை நோக்கி",
        days: "நாட்கள்",
        hours: "மணிநேரம்",
        minutes: "நிமிடங்கள்",
        seconds: "விநாடிகள்",

        itineraryKicker: "சிறப்பு நிகழ்வுகளை நினைவில் கொள்ளுங்கள்",
        itineraryTitle: "திருமண நிகழ்ச்சி நிரல்",
        itineraryDescription: "எங்கள் திருமணக் கொண்டாட்டத்தின் ஒவ்வொரு நிகழ்விலும் கலந்து கொள்ளுங்கள்.",

        eventPandhakkal: "பந்தக்கால் விழா",
        eventEngagement: "நிச்சயதார்த்தம்",
        eventMuhurtham: "திருமாங்கல்யம்",
        eventReception: "வரவேற்பு",
        addCalendar: "+ நாட்காட்டியில் சேர்க்கவும்",

        eventsKicker: "ஒன்றாகக் கொண்டாடுவோம்",
        eventsTitle: "திருமணக் கொண்டாட்டங்கள்",
        eventsDescription: "நான்கு சிறப்பு நிகழ்வுகள். ஒரே அழகான கொண்டாட்டம்.",
        viewPhoto: "புகைப்படத்தைப் பார்க்கவும் ⤢",
        weddingDay: "திருமண நாள்",

        venueKicker: "உங்களை அன்புடன் வரவேற்கிறோம்",
        venueTitle: "திருமண மண்டபம்",
        venueHeldAt: "திருமண விழா நடைபெறும் இடம்",
        venueAddress: "வெண்ணைமலை, கரூர், தமிழ்நாடு, இந்தியா",
        getDirections: "வழித்தடத்தைப் பார்க்கவும்",

        qrKicker: "எங்கள் மகிழ்ச்சியைப் பகிருங்கள்",
        qrTitle: "அழைப்பிதழை ஸ்கேன் செய்யுங்கள்",
        qrDescription: "எங்கள் திருமண அழைப்பிதழைப் பார்க்க இந்த QR குறியீட்டை ஸ்கேன் செய்யுங்கள்.",
        downloadQR: "QR குறியீட்டைப் பதிவிறக்கவும்",

        rsvpKicker: "தங்களின் வருகையே எங்களுக்கு பரிசு",
        rsvpTitle: "நீங்கள் வருவீர்களா?",
        rsvpDescription: "திருமண விழாவில் தாங்கள் கலந்து கொள்வதைத் தெரியப்படுத்துங்கள்.",
        guestNameLabel: "உங்கள் முழுப் பெயர்",
        guestPhoneLabel: "தொலைபேசி எண்",
        attendanceLabel: "நீங்கள் வருவீர்களா?",
        selectAttendance: "தேர்வு செய்யவும்",
        accept: "மகிழ்ச்சியுடன் வருகிறோம்",
        decline: "வர இயலாததற்கு வருந்துகிறோம்",
        guestCountLabel: "வருகை தரும் நபர்களின் எண்ணிக்கை",
        messageLabel: "மணமக்களுக்கு உங்கள் வாழ்த்துகள்",
        submitRSVP: "வருகையைப் பதிவு செய்யவும்",

        closingLine: "இரு இதயங்கள். ஓர் அழகான பயணம்.",
        thankYou: "எங்கள் சிறப்பு நாளில் பங்கேற்பதற்கு நன்றி.",
        whatsappContact: "வாட்ஸ்அப்பில் தொடர்பு கொள்ளவும்",
        shareInvitation: "அழைப்பிதழைப் பகிரவும்",

        printKicker: "திருமண அழைப்பிதழ்",
        printInvite: "எங்கள் குடும்பத்தினருடன் இணைந்து, எங்கள் திருமண விழாவில் தாங்கள் கலந்து கொள்ள அன்புடன் அழைக்கிறோம்.",

        rsvpSuccess: "நன்றி! தங்களின் வருகைப் பதிவு வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது. ❤️",
        rsvpError: "வருகைப் பதிவைச் சமர்ப்பிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
        rsvpNetworkError: "இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
        rsvpRequired: "தேவையான அனைத்து விவரங்களையும் நிரப்பவும்.",
        calendarError: "நாட்காட்டி நிகழ்வைப் பதிவிறக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
    }
};

let currentLanguage = "en";

function translatePage(language) {
    currentLanguage = language;

    document.documentElement.lang =
        language === "ta" ? "ta" : "en";

    document.body.classList.toggle("tamil", language === "ta");

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
        const key = element.dataset.i18n;

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    document.getElementById("languageToggle").textContent =
        language === "en" ? "தமிழ்" : "English";

    document.getElementById("languageToggle").setAttribute(
        "aria-label",
        language === "en" ? "தமிழில் மாற்றவும்" : "Switch to English"
    );

    document.getElementById("guestName").placeholder =
        language === "en" ? "Enter your full name" : "உங்கள் முழுப் பெயரை உள்ளிடவும்";

    document.getElementById("guestPhone").placeholder =
        language === "en" ? "Enter your phone number" : "தொலைபேசி எண்ணை உள்ளிடவும்";

    document.getElementById("message").placeholder =
        language === "en" ? "Write your wishes here..." : "உங்கள் வாழ்த்துகளை இங்கே எழுதவும்...";

    const guestCount = document.getElementById("guestCount");

    Array.from(guestCount.options).forEach(function (option) {
        const count = option.value;
        option.textContent = language === "en"
            ? count + (count === "1" ? " Guest" : " Guests")
            : count + " நபர்கள்";
    });

    document.getElementById("attendance").options[0].textContent =
        translations[language].selectAttendance;

    document.getElementById("attendance").options[1].textContent =
        translations[language].accept;

    document.getElementById("attendance").options[2].textContent =
        translations[language].decline;

    document.title = language === "en"
        ? "Janardhanan & Ishwarya | Wedding Invitation"
        : "ஜனார்த்தனன் & ஐஸ்வர்யா | திருமண அழைப்பிதழ்";

    document.getElementById("formMessage").textContent = "";
}

document.getElementById("languageToggle").addEventListener("click", function () {
    translatePage(currentLanguage === "en" ? "ta" : "en");
});


// =============================================
// OPEN INVITATION
// =============================================

document.getElementById("openInvitationButton")
    .addEventListener("click", function () {

        const envelope = document.getElementById("envelopeScreen");
        const main = document.getElementById("mainContent");

        envelope.style.transition = "opacity 1s ease";
        envelope.style.opacity = "0";

        setTimeout(function () {
            envelope.style.display = "none";
            main.classList.remove("hidden");

            window.scrollTo(0, 0);

            initializeRevealAnimations();
            updateScrollFeatures();
        }, 1000);
    });


// =============================================
// COUNTDOWN
// =============================================

function updateCountdown() {
    const distance = WEDDING_DATE - Date.now();

    const countdown = document.getElementById("countdown");

    if (distance <= 0) {
        countdown.innerHTML = currentLanguage === "ta"
            ? "<h3>இன்று நம் வாழ்வின் இனிய தொடக்கம்! ❤️</h3>"
            : "<h3>Today is the beautiful beginning of forever! ❤️</h3>";

        clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();

const countdownInterval = setInterval(updateCountdown, 1000);


// =============================================
// SCROLL PROGRESS AND BACK TO TOP
// =============================================

const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

function updateScrollFeatures() {
    const total = document.documentElement.scrollHeight - window.innerHeight;

    const percentage = total > 0
        ? (window.scrollY / total) * 100
        : 0;

    scrollProgress.style.width = percentage + "%";

    backToTop.classList.toggle("visible", window.scrollY > 450);
}

window.addEventListener("scroll", updateScrollFeatures, {
    passive: true
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// =============================================
// SCROLL REVEAL
// =============================================

function initializeRevealAnimations() {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
        elements.forEach(element =>
            element.classList.add("is-visible")
        );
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

    elements.forEach(element => observer.observe(element));
}


// =============================================
// CALENDAR DOWNLOADS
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

    if (!event) return;

    const startDate = new Date(event.start);

    const calendarContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Janardhanan and Ishwarya//Wedding Invitation//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        "UID:" + eventKey + "-janardhanan-ishwarya-2027@wedding-invitation",
        "DTSTAMP:" + formatCalendarDate(new Date()),
        "DTSTART:" + formatCalendarDate(startDate),
        "DURATION:PT1H",
        "SUMMARY:" + escapeCalendarText(event.title),
        "DESCRIPTION:Wedding celebration of Janardhanan and Ishwarya.",
        "LOCATION:Sri Sakthi Murugan Mandabam\\, Vennamalai\\, Karur\\, Tamil Nadu",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob(
        [calendarContent],
        { type: "text/calendar;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = eventKey + "-wedding-event.ics";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.querySelectorAll("[data-calendar]").forEach(function (button) {
    button.addEventListener("click", function () {
        downloadCalendarEvent(button.dataset.calendar);
    });
});


// =============================================
// PHOTO LIGHTBOX
// =============================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

let previousFocusedElement = null;

function openLightbox(src, alt) {
    previousFocusedElement = document.activeElement;

    lightboxImage.src = src;
    lightboxImage.alt = alt;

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
    if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
    }
});


// =============================================
// QR CODE GENERATION
// =============================================

const qrImage = document.getElementById("invitationQR");
const printQR = document.getElementById("printQR");
const downloadQR = document.getElementById("downloadQR");

const qrAPI =
    "https://api.qrserver.com/v1/create-qr-code/?size=400x400&format=png&data=" +
    encodeURIComponent(INVITATION_URL);

qrImage.src = qrAPI;
printQR.src = qrAPI;

downloadQR.addEventListener("click", async function (event) {
    event.preventDefault();

    try {
        const response = await fetch(qrAPI);

        if (!response.ok) {
            throw new Error("QR download failed");
        }

        const blob = await response.blob();
        const objectURL = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = objectURL;
        link.download = "Janardhanan-Ishwarya-Wedding-QR.png";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(objectURL), 1000);

    } catch (error) {
        window.open(qrAPI, "_blank", "noopener");
    }
});


// =============================================
// PRINT / SAVE INVITATION AS PDF
// =============================================

document.getElementById("downloadInvitation")
    .addEventListener("click", async function () {

        const button = this;

        button.disabled = true;

        try {
            if (!printQR.complete || printQR.naturalWidth === 0) {
                await new Promise(function (resolve, reject) {
                    printQR.onload = resolve;
                    printQR.onerror = reject;
                });
            }

            window.print();

        } catch (error) {
            alert(
                currentLanguage === "ta"
                    ? "அழைப்பிதழைத் தயாரிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
                    : "The invitation could not be prepared. Please try again."
            );

        } finally {
            button.disabled = false;
        }
    });


// =============================================
// RSVP - FORMSPREE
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

    if (!guestData.guestName ||
        !guestData.guestPhone ||
        !guestData.attendance) {

        formMessage.textContent =
            translations[currentLanguage].rsvpRequired;

        formMessage.className = "form-message error";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent =
        currentLanguage === "ta" ? "சமர்ப்பிக்கப்படுகிறது..." : "SUBMITTING...";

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
                translations[currentLanguage].rsvpSuccess;

            formMessage.className = "form-message success";
            rsvpForm.reset();

        } else {
            formMessage.textContent =
                translations[currentLanguage].rsvpError;

            formMessage.className = "form-message error";
        }

    } catch (error) {
        formMessage.textContent =
            translations[currentLanguage].rsvpNetworkError;

        formMessage.className = "form-message error";

    } finally {
        submitButton.disabled = false;
        submitButton.textContent =
            translations[currentLanguage].submitRSVP;
    }
});


// =============================================
// WHATSAPP CONTACT BUTTON
// =============================================

const whatsappContact = document.getElementById("whatsappContact");

function updateWhatsAppContact() {
    const message = currentLanguage === "ta"
        ? "வணக்கம்! ஜனார்த்தனன் மற்றும் ஐஸ்வர்யாவின் திருமண அழைப்பிதழ் தொடர்பாகத் தொடர்பு கொள்கிறேன்."
        : "Hello! I am contacting you regarding the wedding invitation of Janardhanan & Ishwarya.";

    whatsappContact.href =
        "https://wa.me/" + WEDDING_CONTACT_NUMBER +
        "?text=" + encodeURIComponent(message);
}

updateWhatsAppContact();

whatsappContact.addEventListener("click", function (event) {
    if (WEDDING_CONTACT_NUMBER.includes("X")) {
        event.preventDefault();

        alert(
            currentLanguage === "ta"
                ? "முதலில் WhatsApp தொடர்பு எண்ணை JavaScript கோப்பில் சேர்க்கவும்."
                : "Please add the wedding contact number in script.js first."
        );
    }
});


// =============================================
// WHATSAPP / NATIVE INVITATION SHARING
// =============================================

async function shareInvitation() {
    const message = currentLanguage === "ta"
        ? "❤️ ஜனார்த்தனன் மற்றும் ஐஸ்வர்யாவின் திருமணத்திற்கு தங்களை அன்புடன் அழைக்கிறோம்!\n\n📅 11 மார்ச் 2027\n⏰ காலை 5:00 மணி\n📍 ஸ்ரீ சக்தி முருகன் மண்டபம், வெண்ணைமலை, கரூர்\n\nஎங்கள் மகிழ்ச்சியில் பங்கேற்க அன்புடன் அழைக்கிறோம்!\n\n"
        : "❤️ You are cordially invited to the wedding of Janardhanan & Ishwarya!\n\n📅 11 March 2027\n⏰ Muhurtham: 5:00 AM onwards\n📍 Sri Sakthi Murugan Mandabam, Vennamalai, Karur\n\nWe look forward to celebrating with you!\n\n";

    const fullMessage = message + INVITATION_URL;

    if (navigator.share) {
        try {
            await navigator.share({
                title: "Janardhanan & Ishwarya - Wedding Invitation",
                text: fullMessage,
                url: INVITATION_URL
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Sharing failed:", error);
            }
        }
    } else {
        const whatsappURL =
            "https://wa.me/?text=" + encodeURIComponent(fullMessage);

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    }
}

document.getElementById("shareButton")
    .addEventListener("click", shareInvitation);


// INITIAL LANGUAGE
translatePage("en");
