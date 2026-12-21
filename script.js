
// OPEN INVITATION

function openInvitation() {

    const envelope = document.getElementById("envelopeScreen");
    const main = document.getElementById("mainContent");

    envelope.style.transition = "opacity 1s ease";
    envelope.style.opacity = "0";

    setTimeout(() => {
        envelope.style.display = "none";
        main.classList.remove("hidden");
        window.scrollTo(0, 0);
    }, 1000);

}


// WEDDING COUNTDOWN

// Change this date to your actual wedding date.
const weddingDate = new Date("2027-03-11T05:00:00+05:30").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        document.querySelector(".countdown").innerHTML =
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

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();


// RSVP FORM


const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjyraebo";

document.getElementById("rsvpForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    const form = this;
    const formMessage = document.getElementById("formMessage");

    const submitButton = form.querySelector('button[type="submit"]');

    const guestData = {
        guestName: document.getElementById("guestName").value.trim(),
        guestPhone: document.getElementById("guestPhone").value.trim(),
        attendance: document.getElementById("attendance").value,
        guestCount: document.getElementById("guestCount").value,
        message: document.getElementById("message").value.trim()
    };

    submitButton.disabled = true;
    submitButton.innerText = "SUBMITTING...";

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

            formMessage.innerText =
                "Thank you! Your RSVP has been submitted successfully. ❤️";

            formMessage.style.color = "green";

            form.reset();

        } else {

            formMessage.innerText =
                "Something went wrong. Please try again.";

            formMessage.style.color = "red";

        }

    } catch (error) {

        formMessage.innerText =
            "Unable to submit. Please check your internet connection.";

        formMessage.style.color = "red";

    } finally {

        submitButton.disabled = false;
        submitButton.innerText = "SUBMIT RSVP";

    }

});


// WHATSAPP INVITATION SHARING


// WEDDING INVITATION SHARING

async function shareInvitation() {

    const invitationURL = "https://vishwa6383.github.io/wedding-invitation/";

    const shareData = {
        title: "Wedding Invitation | Janardhana & Ishwaryaa",

        text:
            "❤️ You are cordially invited to celebrate the wedding of Janardhana & Ishwaryaa!\n\n" +
            "📅 11 March 2027\n" +
            "📍 Sri Sakthi Murugan Mandabam, Karur\n\n" +
            "We look forward to celebrating with you!\n\n",

        url: invitationURL
    };

    try {

        // Check whether native sharing is supported
        if (navigator.share && navigator.canShare(shareData)) {

            await navigator.share(shareData);

        } else {

            // Fallback: Copy invitation link
            await navigator.clipboard.writeText(
                shareData.text + invitationURL
            );

            alert("Invitation link copied! Share it with your friends and family ❤️");

        }

    } catch (error) {

        if (error.name !== "AbortError") {

            console.error("Sharing failed:", error);

            alert("Unable to share the invitation. Please try again.");

        }

    }

}


