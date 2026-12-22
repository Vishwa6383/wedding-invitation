
// =============================================
// PRINT / SAVE ONLY THE INVITATION AS PDF
// =============================================

document.getElementById("downloadInvitation")
    .addEventListener("click", function () {

        const button = this;
        const invitation = document.getElementById("invitation");

        if (!invitation) {
            alert("Wedding invitation section not found. Please check the invitation ID in index.html.");
            return;
        }

        // Open window immediately to avoid popup blocking
        const printWindow = window.open("", "_blank");

        if (!printWindow) {
            alert("Please allow pop-ups for this website and try again.");
            return;
        }

        button.disabled = true;

        try {

            // Copy website stylesheets
            const stylesheets = Array.from(
                document.querySelectorAll('link[rel="stylesheet"]')
            ).map(function (link) {
                return `<link rel="stylesheet" href="${link.href}">`;
            }).join("");

            // Clone only the wedding invitation
            const invitationClone = invitation.cloneNode(true);

            invitationClone.id = "printInvitation";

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
                            height: 297mm !important;
                            background: #ffffff !important;
                        }

                        body {
                            display: block !important;
                            overflow: hidden !important;
                        }

                        #printPage {
                            width: 210mm;
                            height: 297mm;
                            padding: 10mm;
                            box-sizing: border-box;
                            overflow: hidden;
                        }

                        #printInvitation {
                            display: block !important;
                            width: 190mm !important;
                            max-width: none !important;
                            margin: 0 auto !important;
                            position: relative !important;
                            opacity: 1 !important;
                            visibility: visible !important;
                            transform-origin: top center;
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

                        @media print {
                            html, body {
                                width: 210mm !important;
                                height: 297mm !important;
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

            // Wait for the print document to load
            const waitForLoad = new Promise(function (resolve) {
                if (printWindow.document.readyState === "complete") {
                    resolve();
                } else {
                    printWindow.addEventListener("load", resolve, {
                        once: true
                    });
                }
            });

            Promise.race([
                waitForLoad,
                new Promise(resolve => setTimeout(resolve, 5000))
            ]).then(async function () {

                if (printWindow.closed) return;

                try {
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

                    const printElement =
                        printWindow.document.getElementById("printInvitation");

                    // Fit invitation within one A4 page
                    const availableHeight = 277 * 96 / 25.4;
                    const contentHeight = printElement.scrollHeight;

                    const scale = Math.min(
                        1,
                        availableHeight / contentHeight
                    );

                    printElement.style.transform =
                        `scale(${scale})`;

                    printWindow.focus();
                    printWindow.print();

                } catch (error) {
                    console.error("PDF preparation error:", error);

                    alert("Unable to prepare the invitation PDF. Please try again.");

                } finally {
                    button.disabled = false;
                }
            });

        } catch (error) {

            console.error("PDF error:", error);

            printWindow.close();
            button.disabled = false;

            alert("The invitation PDF could not be prepared. Please try again.");
        }
    });
