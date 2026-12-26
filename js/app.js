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

    renderMemoryCard();

    renderRelationshipCard();

    renderRelationshipMemories();

    setupMemoryInput();

    setupConversationInput();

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

    if(screenId === "conversation-screen"){
        renderConversation();
    }

}

}

// =====================================
// CONVERSATION RENDERING
// =====================================

function renderMemoryCard() {

    const memoryElement =
        document.getElementById(
            "memory-card-text"
        );

    if (!memoryElement) return;

    const topMemory =
        getTopMemory();

    memoryElement.textContent =
        buildMemorySentence(topMemory)
            .replace(
                "Du hast mir erzählt, dass ",
                ""
            );

}

function renderConversation() {

    const container =
        document.getElementById(
            "conversation-history"
        );

    if (!container) return;

if (typeof conversationFlow === "undefined") {
   
    return;
}

function renderMemoryCard() {

    const memoryElement =
        document.getElementById(
            "memory-card-text"
        );

    if (!memoryElement) return;

    const topMemory =
        getTopMemory();

    memoryElement.textContent =
        topMemory.sentence;

}
    
    container.innerHTML = "";

    conversationFlow.forEach(message => {

        const bubble =
            document.createElement("article");

        bubble.classList.add(
            message.speaker === "camila"
            ? "camila-message"
            : "user-message"
        );

        bubble.innerHTML = `
            <p>${message.text}</p>
        `;

        container.appendChild(
            bubble
        );

    });

}

function renderRelationshipCard() {

    const levelElement =
        document.getElementById(
            "relationship-level"
        );

    const memoryElement =
        document.getElementById(
            "relationship-memories"
        );

    const conversationElement =
        document.getElementById(
            "relationship-conversations"
        );

    if (
        !levelElement ||
        !memoryElement ||
        !conversationElement
    ) {
        return;
    }

    levelElement.textContent =
        "😊 " +
        getRelationshipLevel(
            relationship.score
        );

    memoryElement.textContent =
        "💭 " +
         memories.length +
        " Erinnerungen";

    conversationElement.textContent =
        "🎙️ " +
        relationship.conversations +
        " Gespräche";

}

function renderRelationshipMemories() {

    const memoryList =
        document.getElementById(
            "relationship-memory-list"
        );

    if (!memoryList) return;

    memoryList.innerHTML = "";

    const sortedMemories =
        [...memories]
        .sort(
            (a, b) =>
            b.score - a.score
        );

    sortedMemories.forEach(
        (memory, index) => {

        const item =
            document.createElement(
                "li"
            );

        const badge =
            index === 0
            ? "⭐ "
            : "";

        item.textContent =
    badge +
    memory.value;

        memoryList.appendChild(
            item
        );

    });

}

function setupMemoryInput() {

    const button =
        document.getElementById(
            "save-memory-button"
        );

    const input =
        document.getElementById(
            "memory-input"
        );

    if (!button || !input) return;

    button.addEventListener(
    "click",
    () => {

        const text =
            input.value.trim();

        if (!text) return;

        createMemoryFromInput(text);

        renderMemoryCard();

        renderRelationshipCard();

        renderRelationshipMemories();

        input.value = "";

    }
);
}

function createMemoryFromInput(text) {

    const lower =
        text.toLowerCase();

    if (
        lower.startsWith("ich mag ")
    ) {

        const memoryValue =
            text.replace(
                /ich mag /i,
                ""
            );

        addMemory(

            memoryValue,

            "du " +
            memoryValue +
            " magst",

            "interest"

        );

        return;

    }

    if (
        lower.startsWith("ich möchte ")
    ) {

        const memoryValue =
            text.replace(
                /ich möchte /i,
                ""
            );

        addMemory(

            memoryValue,

            "du " +
            memoryValue +
            " möchtest",

            "wish"

        );

        return;

    }

    addMemory(

        text,

        "du " + text,

        "memory"

    );

}

// =====================================
// CONVERSATION INPUT
// Sprint 11.1
// =====================================

function setupConversationInput() {

    const form =
        document.getElementById("conversation-form");

    const input =
        document.getElementById("conversation-text");

    const container =
        document.getElementById("conversation-history");

    if (!form || !input || !container) return;

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const text = input.value.trim();

        if (!text) return;

        // Nutzerantwort anzeigen
        const userBubble =
            document.createElement("article");

        userBubble.className = "user-message";

        userBubble.textContent = text;

        container.appendChild(userBubble);

        // Camila antwortet
        const camilaBubble =
            document.createElement("article");

        camilaBubble.className = "camila-message";

        camilaBubble.textContent =
            generateCamilaResponse(text);

        container.appendChild(camilaBubble);

        // Eingabe leeren
        input.value = "";

        // Zum neuesten Beitrag scrollen
        camilaBubble.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });

}
