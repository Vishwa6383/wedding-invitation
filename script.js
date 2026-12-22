
// =============================================
// JANARDHANAN & ISHWARYA
// WEDDING INVITATION WEBSITE
// =============================================

// WEBSITE DETAILS
const INVITATION_URL =
    "https://vishwa6383.github.io/wedding-invitation/";

const WEDDING_DATE =
    new Date("2027-03-11T05:00:00+05:30").getTime();

const FORMSPREE_ENDPOINT =
    "https://formspree.io/f/mjyraebo";

// Add organiser's WhatsApp number with country code.
// Example: 919876543210
const WEDDING_CONTACT_NUMBER = "";

const VENUE =
    "Sri Sakthi Murugan Mandabam, Vennamalai, Karur, Tamil Nadu, India";


// =============================================
// WEDDING EVENTS
// =============================================

const EVENTS = {
    pandhakkal: {
        title: "Pandhakkaal Function",
        start: "20270308T063000",
        end: "20270308T073000",
        description: "Wedding celebration of Janardhanan & Ishwarya."
    },

    engagement: {
        title: "Engagement — Janardhanan & Ishwarya",
        start: "20270310T190000",
        end: "20270310T210000",
        description: "Engagement ceremony of Janardhanan & Ishwarya."
    },

    muhurtham: {
        title: "Wedding Muhurtham — Janardhanan & Ishwarya",
        start: "20270311T050000",
        end: "20270311T063000",
        description: "Wedding muhurtham of Janardhanan & Ishwarya."
    },

    reception: {
        title: "Wedding Reception — Janardhanan & Ishwarya",
        start: "20270311T110000",
        end: "20270311T133000",
        description: "Wedding reception of Janardhanan & Ishwarya."
    }
};


// =============================================
// ENGLISH AND TAMIL TRANSLATIONS
// =============================================

const translations = {

    en: {
        envelopeLabel: "A WEDDING INVITATION",
        envelopeTitle: "Wedding Invitation",
        envelopeMessage: "Heartily inviting you to celebrate our special day.",
        openInvitation: "OPEN INVITATION",

        navInvitation: "Invitation",
        navItinerary: "Itinerary",
        navVenue: "Venue",
        navRSVP: "RSVP",

        heroEyebrow: "TOGETHER WITH OUR FAMILIES",
        heroDescription: "We cordially invite you to celebrate the beginning of our forever.",
        exploreInvitation: "VIEW INVITATION",

        invitationKicker: "WITH THE BLESSINGS OF THE ALMIGHTY",
        invitationTitle: "Wedding Invitation",
        invitationCopy: "With immense joy and the blessings of our elders, we cordially invite you to grace the auspicious occasion of the wedding of",

        groomFamily: "Son of Mr. Annadurai & Late Mrs. Abirami",
        brideFamily: "Daughter of Late Mr. K. Murugesan & Mrs. M. Vasanthi",

        invitationDay: "Thursday, 11 March 2027",
        invitationTime: "5:00 AM onwards",
        invitationClosing: "Your gracious presence and blessings will make our special day memorable.",

        downloadPDF: "Download Invitation PDF",

        countdownKicker: "THE BIG DAY",
        countdownTitle: "Counting Down to Forever",

        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",

        itineraryKicker: "SAVE THE DATES",
        itineraryTitle: "Wedding Itinerary",
        itineraryDescription: "Join us as we celebrate these special moments together.",

        eventPandhakkal: "Pandhakkaal Function",
        eventEngagement: "Engagement",
        eventMuhurtham: "Muhurtham",
        eventReception: "Reception",

        pandhakkalDate: "Monday, 8 March 2027",
        engagementDate: "Wednesday, 10 March 2027",
        muhurthamDate: "Thursday, 11 March 2027",
        receptionDate: "Thursday, 11 March 2027",

        googleCalendar: "Google Calendar",
        downloadICS: "Download .ICS",

        calendarNote: "Choose Google Calendar to add an event online, or download the .ICS file for Apple Calendar, Outlook and other calendar apps.",

        eventsKicker: "A FEW SPECIAL MOMENTS",
        eventsTitle: "Wedding Celebrations",

        venueKicker: "CELEBRATE WITH US",
        venueTitle: "Wedding Venue",
        getDirections: "GET DIRECTIONS",

        qrKicker: "SHARE THE JOY",
        qrTitle: "Invitation QR Code",
        qrDescription: "Scan this code to open the wedding invitation website.",
        downloadQR: "Download QR Code",

        rsvpKicker: "KINDLY RESPOND",
        rsvpTitle: "Will You Join Us?",
        rsvpDescription: "We would be delighted by your presence.",

        guestNameLabel: "Your Full Name",
        guestPhoneLabel: "Phone Number",
        selectAttendance: "Will you attend?",
        accept: "Joyfully Accept",
        decline: "Regretfully Decline",
        messageLabel: "Your wishes for the couple",
        submitRSVP: "SUBMIT RSVP",

        contactPrompt: "Have a question? Get in touch with us.",

        closingLine: "Two hearts. One beautiful journey.",
        thankYou: "Thank you for being part of our special day.",
        shareInvitation: "SHARE INVITATION",

        rsvpSuccess: "Thank you! Your RSVP has been submitted successfully.",
        rsvpError: "Something went wrong. Please try again.",
        rsvpNetworkError: "Unable to submit. Please check your internet connection.",
        rsvpRequired: "Please complete the required fields.",
        calendarError: "Your calendar file could not be created. Please try again."
    },

    ta: {
        envelopeLabel: "திருமண அழைப்பிதழ்",
        envelopeTitle: "திருமண அழைப்பிதழ்",
        envelopeMessage: "எங்கள் இனிய திருமண நாளைக் கொண்டாட உங்களை அன்புடன் அழைக்கிறோம்.",
        openInvitation: "அழைப்பிதழைத் திறக்கவும்",

        navInvitation: "அழைப்பிதழ்",
        navItinerary: "நிகழ்ச்சி நிரல்",
        navVenue: "திருமண மண்டபம்",
        navRSVP: "வருகையை உறுதிப்படுத்த",

        heroEyebrow: "எங்கள் குடும்பத்தினருடன்",
        heroDescription: "எங்கள் வாழ்வின் இனிய தொடக்கத்தைக் கொண்டாட உங்களை அன்புடன் அழைக்கிறோம்.",
        exploreInvitation: "அழைப்பிதழைப் பார்க்க",

        invitationKicker: "இறைவன் திருவருளுடன்",
        invitationTitle: "திருமண அழைப்பிதழ்",
        invitationCopy: "எங்கள் பெரியோர்களின் ஆசியுடன் நடைபெறும் திருமண விழாவில் தாங்கள் குடும்பத்துடன் கலந்து கொண்டு மணமக்களை வாழ்த்த அன்புடன் அழைக்கிறோம்.",

        groomFamily: "திரு. அண்ணாதுரை மற்றும் அமரர் திருமதி அபிராமி அவர்களின் மகன்",
        brideFamily: "அமரர் திரு. கே. முருகேசன் மற்றும் திருமதி எம். வசந்தி அவர்களின் மகள்",

        invitationDay: "வியாழக்கிழமை, 11 மார்ச் 2027",
        invitationTime: "காலை 5:00 மணி முதல்",
        invitationClosing: "தங்களின் வருகையும் வாழ்த்துகளும் எங்கள் நாளை மேலும் சிறப்பாக்கும்.",

        downloadPDF: "அழைப்பிதழ் PDF பதிவிறக்கம்",

        countdownKicker: "திருமணத் திருநாள்",
        countdownTitle: "திருமண நாளை நோக்கி",

        days: "நாட்கள்",
        hours: "மணிநேரம்",
        minutes: "நிமிடங்கள்",
        seconds: "விநாடிகள்",

        itineraryKicker: "தேதிகளைக் குறித்துக் கொள்ளுங்கள்",
        itineraryTitle: "திருமண நிகழ்ச்சி நிரல்",
        itineraryDescription: "எங்கள் வாழ்வின் இனிய தருணங்களில் எங்களுடன் இணைந்து மகிழுங்கள்.",

        eventPandhakkal: "பந்தக்கால் விழா",
        eventEngagement: "நிச்சயதார்த்தம்",
        eventMuhurtham: "திருமாங்கல்ய நிகழ்வு",
        eventReception: "வரவேற்பு",

        pandhakkalDate: "திங்கட்கிழமை, 8 மார்ச் 2027",
        engagementDate: "புதன்கிழமை, 10 மார்ச் 2027",
        muhurthamDate: "வியாழக்கிழமை, 11 மார்ச் 2027",
        receptionDate: "வியாழக்கிழமை, 11 மார்ச் 2027",

        googleCalendar: "Google Calendar",
        downloadICS: "ICS பதிவிறக்கம்",

        calendarNote: "Google Calendar மூலம் நிகழ்வைச் சேர்க்கலாம் அல்லது Apple Calendar, Outlook போன்ற செயலிகளுக்காக ICS கோப்பைப் பதிவிறக்கலாம்.",

        eventsKicker: "இனிய நினைவுத் தருணங்கள்",
        eventsTitle: "திருமணக் கொண்டாட்டங்கள்",

        venueKicker: "எங்களுடன் கொண்டாடுங்கள்",
        venueTitle: "திருமண மண்டபம்",
        getDirections: "வழித்தடம் காண",

        qrKicker: "மகிழ்ச்சியைப் பகிருங்கள்",
        qrTitle: "அழைப்பிதழ் QR குறியீடு",
        qrDescription: "திருமண அழைப்பிதழ் இணையதளத்தைத் திறக்க இந்தக் குறியீட்டை ஸ்கேன் செய்யுங்கள்.",
        downloadQR: "QR குறியீட்டைப் பதிவிறக்க",

        rsvpKicker: "வருகையைத் தெரிவிக்கவும்",
        rsvpTitle: "தாங்கள் வருகை தருவீர்களா?",
        rsvpDescription: "தங்களின் வருகையை மகிழ்ச்சியுடன் எதிர்பார்க்கிறோம்.",

        guestNameLabel: "தங்கள் முழுப் பெயர்",
        guestPhoneLabel: "தொலைபேசி எண்",
        selectAttendance: "தாங்கள் வருகை தருவீர்களா?",
        accept: "மகிழ்ச்சியுடன் வருகிறோம்",
        decline: "வர இயலாமைக்கு வருந்துகிறோம்",
        messageLabel: "மணமக்களுக்கு தங்கள் வாழ்த்துகள்",
        submitRSVP: "பதிவைச் சமர்ப்பிக்க",

        contactPrompt: "ஏதேனும் கேள்விகள் உள்ளதா? எங்களைத் தொடர்பு கொள்ளுங்கள்.",

        closingLine: "இரு இதயங்கள். ஓர் அழகிய பயணம்.",
        thankYou: "எங்கள் இனிய நாளில் பங்கேற்பதற்கு நன்றி.",
        shareInvitation: "அழைப்பிதழைப் பகிரவும்",

        rsvpSuccess: "நன்றி! தங்கள் வருகைப் பதிவு வெற்றிகரமாகப் பெறப்பட்டது.",
        rsvpError: "சிக்கல் ஏற்பட்டுள்ளது. மீண்டும் முயற்சிக்கவும்.",
        rsvpNetworkError: "பதிவு செய்ய முடியவில்லை. இணைய இணைப்பைச் சரிபார்க்கவும்.",
        rsvpRequired: "தேவையான விவரங்களை நிரப்பவும்.",
        calendarError: "நாட்காட்டி கோப்பை உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
    }
};


// =============================================
// LANGUAGE SYSTEM
// =============================================

let currentLanguage = "en";

function translatePage(language) {

    currentLanguage = language;

    document.documentElement.lang =
        language === "ta" ? "ta" : "en";

    document.body.classList.toggle(
        "tamil",
        language === "ta"
    );

    document.querySelectorAll("[data-i18n]").forEach(el => {

        const key = el.dataset.i18n;

        if (translations[language][key]) {
            el.textContent = translations[language][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {

        const key = el.dataset.i18nPlaceholder;

        if (translations[language][key]) {
            el.placeholder = translations[language][key];
        }
    });

    const toggle = document.getElementById("languageToggle");

    if (toggle) {

        toggle.textContent =
            language === "en" ? "தமிழ்" : "English";

        toggle.setAttribute(
            "aria-label",
            language === "en" ? "Switch to Tamil" : "Switch to English"
        );
    }

    updateWhatsAppContact();
}


// =============================================
// OPEN INVITATION
// =============================================

function openInvitation() {

    const envelope =
        document.getElementById("envelopeScreen");

    const main =
        document.getElementById("mainContent");

    if (!envelope || !main) return;

    envelope.style.transition = "opacity 0.8s ease";
    envelope.style.opacity = "0";

    window.setTimeout(() => {

        envelope.classList.add("hidden");
        main.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 800);
}


// =============================================
// COUNTDOWN TIMER
// =============================================

function updateCountdown() {

    const countdown = document.getElementById("countdown");

    if (!countdown) return;

    const distance = WEDDING_DATE - Date.now();

    if (distance <= 0) {

        countdown.innerHTML =
            "<p>Today is the beautiful beginning of forever!</p>";

        clearInterval(countdownInterval);

        return;
    }

    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");

    if (days) {
        days.textContent = Math.floor(distance / 86400000);
    }

    if (hours) {
        hours.textContent =
            Math.floor((distance % 86400000) / 3600000);
    }

    if (minutes) {
        minutes.textContent =
            Math.floor((distance % 3600000) / 60000);
    }

    if (seconds) {
        seconds.textContent =
            Math.floor((distance % 60000) / 1000);
    }
}

const countdownInterval =
    setInterval(updateCountdown, 1000);

updateCountdown();


// =============================================
// GOOGLE CALENDAR
// =============================================

function googleCalendarURL(event) {

    const params = new URLSearchParams({

        action: "TEMPLATE",

        text: event.title,

        dates: `${event.start}/${event.end}`,

        details:
            `${event.description}\n\n${INVITATION_URL}`,

        location: VENUE,

        ctz: "Asia/Kolkata"
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

document.querySelectorAll(
    "[data-calendar][data-calendar-type='google']"
).forEach(link => {

    const event = EVENTS[link.dataset.calendar];

    if (event) {
        link.href = googleCalendarURL(event);
    }
});


// =============================================
// DOWNLOAD CALENDAR FILE (.ICS)
// =============================================

function escapeICS(value) {

    return String(value)
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
}

function downloadCalendarFile(key) {

    const event = EVENTS[key];

    if (!event) return;

    const stamp = new Date()
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");

    const content = [

        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Janardhanan and Ishwarya//Wedding Invitation//EN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",

        `UID:${key}-${event.start}@janardhanan-ishwarya`,

        `DTSTAMP:${stamp}`,

        `DTSTART;TZID=Asia/Kolkata:${event.start}`,

        `DTEND;TZID=Asia/Kolkata:${event.end}`,

        `SUMMARY:${escapeICS(event.title)}`,

        `DESCRIPTION:${escapeICS(event.description + " " + INVITATION_URL)}`,

        `LOCATION:${escapeICS(VENUE)}`,

        "END:VEVENT",
        "END:VCALENDAR"

    ].join("\r\n");

    const blob = new Blob(
        [content],
        { type: "text/calendar;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = `janardhanan-ishwarya-${key}.ics`;

    document.body.appendChild(a);

    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.querySelectorAll(
    "[data-calendar-type='ics']"
).forEach(button => {

    button.addEventListener("click", () => {

        downloadCalendarFile(button.dataset.calendar);

    });
});


// =============================================
// BUTTON EVENTS
// =============================================

const openButton =
    document.getElementById("openInvitationButton");

if (openButton) {
    openButton.addEventListener("click", openInvitation);
}

const languageButton =
    document.getElementById("languageToggle");

if (languageButton) {

    languageButton.addEventListener("click", () => {

        translatePage(
            currentLanguage === "en" ? "ta" : "en"
        );

    });
}


// =============================================
// PRINT / SAVE ONLY THE PRINT INVITATION AS PDF
// =============================================

const downloadButton =
    document.getElementById("downloadInvitation");

if (downloadButton) {

    downloadButton.addEventListener("click", function () {

        const button = this;

        // Use the separate print-ready invitation card.
        // Do not use the main website section with ID "invitation".
        const printInvitation =
            document.getElementById("printInvitation");

        if (!printInvitation) {

            alert(
                "Print invitation card not found. Please check that index.html contains the section with id='printInvitation'."
            );

            return;
        }

        // Open the print window immediately during the button click.
        const printWindow = window.open("", "_blank");

        if (!printWindow) {

            alert(
                "Please allow pop-ups for this website and try again."
            );

            return;
        }

        button.disabled = true;

        try {

            // Copy the website's stylesheet links.
            const stylesheets = Array.from(
                document.querySelectorAll('link[rel="stylesheet"]')
            ).map(link => {

                return `<link rel="stylesheet" href="${link.href}">`;

            }).join("");

            // Clone ONLY the print-ready invitation card.
            const invitationClone =
                printInvitation.cloneNode(true);

            invitationClone.style.display = "block";
            invitationClone.style.visibility = "visible";

            // Remove buttons and elements not needed in the PDF.
            invitationClone.querySelectorAll(
                "button, .no-print"
            ).forEach(element => element.remove());

            printWindow.document.open();

            printWindow.document.write(`

                <!DOCTYPE html>

                <html lang="${document.documentElement.lang}">

                <head>

                    <meta charset="UTF-8">

                    <meta name="viewport"
                        content="width=device-width, initial-scale=1.0">

                    <title>
                        Janardhanan & Ishwarya - Wedding Invitation
                    </title>

                    ${stylesheets}

                    <style>

                        @page {
                            size: A4 portrait;
                            margin: 0;
                        }

                        html,
                        body {
                            margin: 0 !important;
                            padding: 0 !important;
                            width: 210mm !important;
                            min-height: 297mm !important;
                            background: #ffffff !important;
                        }

                        body {
                            display: flex !important;
                            justify-content: center !important;
                            align-items: flex-start !important;
                            overflow: visible !important;
                        }

                        #printPage {
                            width: 210mm;
                            height: 297mm;
                            padding: 10mm;
                            box-sizing: border-box;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            overflow: hidden;
                        }

                        #printInvitation {
                            display: block !important;
                            position: relative !important;
                            width: 190mm !important;
                            max-width: 190mm !important;
                            margin: 0 auto !important;
                            padding: 0 !important;
                            opacity: 1 !important;
                            visibility: visible !important;
                            transform: none !important;
                            box-sizing: border-box !important;
                        }

                        #printInvitation,
                        #printInvitation * {
                            visibility: visible !important;
                            animation: none !important;
                            transition: none !important;
                        }

                        #printInvitation .reveal {
                            opacity: 1 !important;
                            transform: none !important;
                        }

                        #printInvitation button,
                        #printInvitation .no-print {
                            display: none !important;
                        }

                        img {
                            max-width: 100%;
                        }

                        @media print {

                            html,
                            body {
                                width: 210mm !important;
                                height: 297mm !important;
                                margin: 0 !important;
                                padding: 0 !important;
                            }

                            #printPage {
                                page-break-after: avoid !important;
                                break-after: avoid !important;
                            }

                        }

                    </style>

                </head>

                <body>

                    <div id="printPage">

                        ${invitationClone.outerHTML}

                    </div>

                </body>

                </html>

            `);

            printWindow.document.close();

            // Wait until the new document is ready.
            const waitForLoad = new Promise(resolve => {

                if (printWindow.document.readyState === "complete") {

                    resolve();

                } else {

                    printWindow.addEventListener(
                        "load",
                        resolve,
                        { once: true }
                    );

                }

            });

            Promise.race([

                waitForLoad,

                new Promise(resolve => {
                    setTimeout(resolve, 5000);
                })

            ]).then(async () => {

                if (printWindow.closed) return;

                try {

                    // Wait for fonts.
                    if (printWindow.document.fonts) {

                        await printWindow.document.fonts.ready;

                    }

                    // Wait for images.
                    const images = Array.from(
                        printWindow.document.images
                    );

                    await Promise.all(

                        images.map(image => {

                            if (image.complete) {
                                return Promise.resolve();
                            }

                            return new Promise(resolve => {

                                image.onload = resolve;
                                image.onerror = resolve;

                            });

                        })

                    );

                    const printElement =
                        printWindow.document.getElementById(
                            "printInvitation"
                        );

                    if (!printElement) {

                        throw new Error(
                            "Print invitation element is missing."
                        );

                    }

                    // Fit the invitation card within the printable A4 area.
                    const availableHeight =
                        277 * 96 / 25.4;

                    const contentHeight =
                        printElement.scrollHeight;

                    if (contentHeight > availableHeight) {

                        const scale =
                            availableHeight / contentHeight;

                        printElement.style.transform =
                            `scale(${scale})`;

                        printElement.style.transformOrigin =
                            "top center";

                    }

                    printWindow.focus();

                    printWindow.print();

                } catch (error) {

                    console.error(
                        "PDF preparation error:",
                        error
                    );

                    alert(
                        "Unable to prepare the invitation PDF. Please try again."
                    );

                } finally {

                    button.disabled = false;

                }

            });

        } catch (error) {

            console.error("PDF error:", error);

            printWindow.close();

            button.disabled = false;

            alert(
                "The invitation PDF could not be prepared. Please try again."
            );

        }

    });

}


// =============================================
// QR CODE GENERATION
// =============================================

const qrImage =
    document.getElementById("invitationQR");

const printQR =
    document.getElementById("printQR");

const qrURL =
    `https://api.qrserver.com/v1/create-qr-code/?size=420x420&format=png&data=${encodeURIComponent(INVITATION_URL)}`;

if (qrImage) {
    qrImage.src = qrURL;
}

if (printQR) {
    printQR.src = qrURL;
}


// =============================================
// DOWNLOAD QR CODE
// =============================================

const downloadQRButton =
    document.getElementById("downloadQR");

if (downloadQRButton && qrImage) {

    downloadQRButton.addEventListener("click", async () => {

        try {

            const response = await fetch(qrImage.src);

            if (!response.ok) {
                throw new Error("QR download failed");
            }

            const blob = await response.blob();

            const objectURL =
                URL.createObjectURL(blob);

            const link =
                document.createElement("a");

            link.href = objectURL;

            link.download =
                "janardhanan-ishwarya-invitation-qr.png";

            document.body.appendChild(link);

            link.click();

            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(objectURL);
            }, 1000);

        } catch (error) {

            window.open(
                qrImage.src,
                "_blank",
                "noopener"
            );

        }

    });

}


// =============================================
// WHATSAPP CONTACT
// =============================================

function updateWhatsAppContact() {

    const link =
        document.getElementById("whatsappContact");

    if (!link) return;

    const number =
        WEDDING_CONTACT_NUMBER.replace(/\D/g, "");

    const message =
        currentLanguage === "ta"

            ? "வணக்கம்! Janardhanan & Ishwarya திருமண அழைப்பிதழ் குறித்து தொடர்பு கொள்கிறேன்."

            : "Hello! I am contacting you regarding the wedding invitation of Janardhanan & Ishwarya.";

    if (number) {

        link.href =
            `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

        link.removeAttribute("aria-disabled");

        link.style.opacity = "1";

    } else {

        link.href =
            "https://wa.me/?text=" +
            encodeURIComponent(
                message + "\n" + INVITATION_URL
            );

        link.title =
            "Add the organiser's WhatsApp number in script.js to make this a direct contact button.";

    }

}

updateWhatsAppContact();


// =============================================
// WHATSAPP / NATIVE SHARE
// =============================================

const shareButton =
    document.getElementById("shareButton");

if (shareButton) {

    shareButton.addEventListener("click", async () => {

        const message =

            `❤️ You are cordially invited to the wedding of Janardhanan & Ishwarya!

📅 11 March 2027
⏰ 5:00 AM onwards
📍 ${VENUE}

We look forward to celebrating with you!

${INVITATION_URL}`;

        if (navigator.share) {

            try {

                await navigator.share({

                    title:
                        "Janardhanan & Ishwarya — Wedding Invitation",

                    text: message,

                    url: INVITATION_URL

                });

            } catch (error) {

                if (error.name !== "AbortError") {

                    window.open(
                        `https://wa.me/?text=${encodeURIComponent(message)}`,
                        "_blank"
                    );

                }

            }

        } else {

            window.open(
                `https://wa.me/?text=${encodeURIComponent(message)}`,
                "_blank"
            );

        }

    });

}


// =============================================
// RSVP FORM - FORMSPREE
// =============================================

const rsvpForm =
    document.getElementById("rsvpForm");

if (rsvpForm) {

    rsvpForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const form = this;

        const messageEl =
            document.getElementById("formMessage");

        const submit =
            form.querySelector('button[type="submit"]');

        if (!form.reportValidity()) return;

        const guestData = {

            guestName:
                document.getElementById("guestName").value.trim(),

            guestPhone:
                document.getElementById("guestPhone").value.trim(),

            attendance:
                document.getElementById("attendance").value,

            guestCount:
                document.getElementById("guestCount").value,

            message:
                document.getElementById("message").value.trim()

        };

        submit.disabled = true;

        submit.textContent =
            currentLanguage === "ta"
                ? "சமர்ப்பிக்கிறது..."
                : "SUBMITTING...";

        messageEl.textContent = "";

        try {

            const response = await fetch(
                FORMSPREE_ENDPOINT,
                {

                    method: "POST",

                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(guestData)

                }
            );

            if (!response.ok) {
                throw new Error("Form submission failed");
            }

            messageEl.textContent =
                translations[currentLanguage].rsvpSuccess;

            messageEl.style.color = "green";

            form.reset();

        } catch (error) {

            messageEl.textContent =
                translations[currentLanguage].rsvpNetworkError;

            messageEl.style.color = "darkred";

        } finally {

            submit.disabled = false;

            submit.textContent =
                translations[currentLanguage].submitRSVP;

        }

    });

}


// =============================================
// INITIAL PAGE LANGUAGE
// =============================================

translatePage("en");
