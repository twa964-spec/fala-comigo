// =====================================
// FALA COMIGO V5 ALPHA
// APP NAVIGATION
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    initApp();

});

function initApp() {

    showScreen("home-screen");

    setupNavigation();

}

function setupNavigation() {

    // Start Conversation

    const startButton =
        document.getElementById(
            "start-conversation"
        );

    if (startButton) {

        startButton.addEventListener(
            "click",
            () => showScreen("conversation-screen")
        );

    }

    // Memory Card

    const memoryCard =
        document.getElementById(
            "memory-card"
        );

    if (memoryCard) {

        memoryCard.style.cursor = "pointer";

        memoryCard.addEventListener(
            "click",
            () => showScreen("memory-detail-screen")
        );

    }

    // Relationship Card

    const relationshipCard =
        document.getElementById(
            "relationship-card"
        );

    if (relationshipCard) {

        relationshipCard.style.cursor = "pointer";

        relationshipCard.addEventListener(
            "click",
            () => showScreen("relationship-hub")
        );

    }

    // Alle Zurück Buttons

    document
        .querySelectorAll("header button")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => showScreen("home-screen")
            );

        });

}

function showScreen(screenId) {

    const screens = [

        "home-screen",
        "conversation-screen",
        "relationship-hub",
        "memory-detail-screen"

    ];

    screens.forEach(id => {

        const screen =
            document.getElementById(id);

        if (!screen) return;

        screen.style.display = "none";

    });

    const activeScreen =
        document.getElementById(screenId);

    if (activeScreen) {

        activeScreen.style.display = "block";

    }

}
