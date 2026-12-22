
// =============================================
// PRINT / SAVE ONLY THE INVITATION AS PDF
// =============================================

document.getElementById("downloadInvitation")
    .addEventListener("click", async function () {

        const button = this;
        const invitation = document.getElementById("invitation");

        if (!invitation) {
            alert("Wedding invitation section not found. Please check the invitation ID in index.html.");
            return;
        }

        button.disabled = true;

        let printWindow = null;

        try {
            // Open a separate window
            printWindow = window.open("", "_blank");

            if (!printWindow) {
                throw new Error("Popup blocked");
            }

            // Copy the website stylesheets
            const stylesheets = Array.from(
                document.querySelectorAll('link[rel="stylesheet"]')
            ).map(function (link) {
                return `<link rel="stylesheet" href="${link.href}">`;
            }).join("");

            // Clone only the invitation section
            const invitationClone = invitation.cloneNode(true);

            // Remove interactive elements from the printed invitation
            invitationClone.querySelectorAll(
                "button, .no-print"
            ).forEach(function (element) {
                element.remove();
            });

            printWindow.document.open();

            printWindow.document.write(`
                <!DOCTYPE html>
                <html lang="${document.documentElement.lang}">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">

                    <title>Janardhanan & Ishwarya - Wedding Invitation</title>

                    ${stylesheets}

                    <style>
                        @page {
                            size: A4 portrait;
                            margin: 0;
                        }

                        html, body {
                            margin: 0 !important;
                            padding: 0 !important;
                            width: 210mm !important;
                            min-height: 0 !important;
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
                            overflow: hidden;
                            display: flex;
                            justify-content: center;
                            align-items: flex-start;
                        }

                        #printInvitation {
                            width: 190mm !important;
                            max-width: none !important;
                            margin: 0 !important;
                            position: relative !important;
                            visibility: visible !important;
                            opacity: 1 !important;
                            transform-origin: top center;
                            flex-shrink: 0;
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

                        @media print {
                            html, body {
                                width: 210mm !important;
                                height: 297mm !important;
                                margin: 0 !important;
                                padding: 0 !important;
                            }

                            #printPage {
                                width: 210mm;
                                height: 297mm;
                                page-break-after: avoid !important;
                                break-after: avoid !important;
                            }
                        }
                    </style>
                </head>

                <body>
                    <div id="printPage">
                        <div id="printInvitation">
                            ${invitationClone.outerHTML}
                        </div>
                    </div>
                </body>
                </html>
            `);

            printWindow.document.close();

            // Wait for stylesheets, images and fonts
            await new Promise(function (resolve) {
                printWindow.addEventListener("load", resolve, {
                    once: true
                });

                setTimeout(resolve, 3000);
            });

            if (printWindow.document.fonts) {
                await printWindow.document.fonts.ready;
            }

            const images = Array.from(
                printWindow.document.images
            );

            await Promise.all(
                images.map(function (image) {
                    if (image.complete) {
                        return Promise.resolve();
                    }

                    return new Promise(function (resolve) {
                        image.onload = resolve;
                        image.onerror = resolve;
                    });
                })
            );

            // Fit the invitation inside one A4 page
            const printElement = printWindow.document.getElementById(
                "printInvitation"
            );

            const availableHeight = 277 * 96 / 25.4;
            const contentHeight = printElement.scrollHeight;

            const scale = Math.min(
                1,
                availableHeight / contentHeight
            );

            printElement.style.transform = `scale(${scale})`;

            printWindow.focus();

            printWindow.print();

        } catch (error) {

            if (printWindow && !printWindow.closed) {
                printWindow.close();
            }

            alert(
                currentLanguage === "ta"
                    ? "அழைப்பிதழைத் தயாரிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
                    : "The invitation PDF could not be prepared. Please allow pop-ups and try again."
            );

        } finally {
            button.disabled = false;
        }
    });
