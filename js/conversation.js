const topMemory = getTopMemory();

const memoryOpeners = [

    "Du hast mir erzählt, dass ",

    "Ich habe daran gedacht, dass ",

    "Neulich hast du erwähnt, dass ",

    "Das erinnert mich daran, dass "

];

const randomOpener =

    memoryOpeners[
        Math.floor(
            Math.random() *
            memoryOpeners.length
        )
    ];

const followUpQuestions = [

    "Magst du mir mehr darüber erzählen?",

    "Was gefällt dir daran besonders?",

    "Wie bist du dazu gekommen?",

    "Was bedeutet das für dich?",

    "Erzähl mir mehr darüber."

];

const randomQuestion =

    followUpQuestions[
        Math.floor(
            Math.random() *
            followUpQuestions.length
        )
    ];

const conversationFlow = [

    {
        speaker: "camila",
        text:
        "Oi! 😊 Que bom te ver."
    },

  {
    speaker: "camila",

    text:
    randomOpener +
    topMemory.sentence +
    "."

},

  {
    speaker: "camila",

    text:
    randomQuestion

}

];

// =====================================
// FALA COMIGO
// SPRINT 11.2
// CONVERSATION CONTEXT V1
// =====================================

// Aktuelles Gesprächsthema
let currentConversationTopic = null;

// Letztes erkanntes Detail
let lastConversationDetail = null;

function generateCamilaResponse(userText) {

    const text = userText.toLowerCase().trim();

    // =====================================
// SPRINT 11.4
// RELEVANTE ERINNERUNG VERWENDEN
// =====================================

const relevantMemory =
    findRelevantMemory(userText);

if (relevantMemory) {

    const value =
        relevantMemory.value.toLowerCase();

    // Musik
    if (value.includes("bossa nova")) {

        currentConversationTopic = "music";

        return (
            "War das vielleicht Bossa Nova? 😊 " +
            "Du hast mir erzählt, dass du diese Musik magst."
        );

    }

    // Reisen
    if (
        value.includes("rio") ||
        value.includes("salvador")
    ) {

        currentConversationTopic = "brazil";

        return (
            "Denkst du dabei an " +
            relevantMemory.value +
            "? 🇧🇷 " +
            "Du hast mir erzählt, dass dich dieser Ort interessiert."
        );

    }

    // Wandern
    if (value.includes("wandern")) {

        currentConversationTopic = "outdoor";

        return (
            "Que legal! 😊 " +
            "Du hast mir erzählt, dass du gerne wanderst. " +
            "Wo warst du diesmal unterwegs?"
        );

    }

}

    // =====================================
// SPRINT 11.3
// MEMORY CONTEXT
// =====================================

// Prüfen, ob Camila Julia bereits kennt
const juliaMemory = memories.find(memory => {

    const value = memory.value.toLowerCase();

    return value.includes("julia");

});

// Portugiesischunterricht + Julia-Erinnerung
if (
    juliaMemory &&
    (
        text.includes("unterricht") ||
        text.includes("portugiesischstunde") ||
        text.includes("sprachstunde")
    )
) {

    currentConversationTopic = "portuguese";

    lastConversationDetail = "julia";

    return (
        "Ah, ist das wieder deine Stunde mit Julia aus Rio? 😊 " +
        "Was besprecht ihr diesmal?"
    );

}

    // =====================================
    // 1. JULIA
    // =====================================

    if (text.includes("julia")) {

        currentConversationTopic = "portuguese";

        lastConversationDetail = "julia";

        return (
            "Ah, Julia aus Rio! 😊 " +
            "Was gefällt dir an euren Gesprächen besonders?"
        );
    }

    // =====================================
    // 2. PORTUGIESISCH
    // =====================================

    if (
        text.includes("portugiesisch") ||
        text.includes("portugiesischlernen")
    ) {

        currentConversationTopic = "portuguese";

        return (
            "Que interessante! 😊 " +
            "Was macht dir beim Portugiesischlernen " +
            "am meisten Freude?"
        );
    }

    // =====================================
    // 3. KONVERSATION
    // =====================================

    if (
        text.includes("konversation") ||
        text.includes("gespräch") ||
        text.includes("unterhalten")
    ) {

        if (currentConversationTopic === "portuguese") {

            return (
                "Ah, du unterhältst dich also " +
                "besonders gerne! 😊 " +
                "Mit wem sprichst du normalerweise Portugiesisch?"
            );

        }

        currentConversationTopic = "conversation";

        return (
            "Das kann ich gut verstehen! 😊 " +
            "Was macht für dich ein gutes Gespräch aus?"
        );
    }

    // =====================================
    // 4. REISEN UND BRASILIEN
    // =====================================

    if (
        text.includes("brasilien") ||
        text.includes("rio") ||
        text.includes("reise")
    ) {

        currentConversationTopic = "brazil";

        return (
            "Ah, Brasil! 🇧🇷 " +
            "Was fasziniert dich daran besonders?"
        );
    }

    // =====================================
    // 5. MUSIK
    // =====================================

    if (
        text.includes("musik") ||
        text.includes("bossa nova") ||
        text.includes("samba")
    ) {

        currentConversationTopic = "music";

        return (
            "Adoro música brasileira! 🎶 " +
            "Wie hast du diese Musik entdeckt?"
        );
    }

    // =====================================
    // 6. WANDERN
    // =====================================

    if (
        text.includes("wander") ||
        text.includes("spazier") ||
        text.includes("see")
    ) {

        currentConversationTopic = "outdoor";

        return (
            "Que legal! 😊 " +
            "Was gefällt dir an solchen Ausflügen besonders?"
        );
    }

    // =====================================
    // 7. KONTEXT BEIBEHALTEN
    // =====================================

    if (currentConversationTopic === "portuguese") {

        return (
            "Das klingt interessant! 😊 " +
            "Was gefällt dir daran besonders?"
        );
    }

    if (currentConversationTopic === "brazil") {

        return (
            "Brasil é especial mesmo! 🇧🇷 " +
            "Was würdest du dort besonders gerne erleben?"
        );
    }

    if (currentConversationTopic === "music") {

        return (
            "Que legal! 🎶 " +
            "Gibt es einen brasilianischen Künstler, " +
            "den du besonders magst?"
        );
    }

    if (currentConversationTopic === "outdoor") {

        return (
            "Das klingt schön! 😊 " +
            "Gibt es einen Ort, an den du besonders gerne zurückkehrst?"
        );
    }

    // =====================================
    // 8. ALLGEMEINE ANTWORT
    // =====================================

    return (
        "Interessant! 😊 " +
        "Erzähl mir ein bisschen mehr darüber."
    );

}

// =====================================
// SPRINT 11.4
// CONTEXTUAL MEMORY RETRIEVAL
// =====================================

function findRelevantMemory(userText) {

    const text = userText.toLowerCase();

    const memoryRules = [

        {
            keywords: [
                "musik",
                "bossa nova",
                "samba"
            ],

            memoryKeywords: [
                "bossa nova",
                "musik"
            ]
        },

        {
            keywords: [
                "reise",
                "reisen",
                "urlaub",
                "brasilien"
            ],

            memoryKeywords: [
                "rio",
                "salvador",
                "brasilien"
            ]
        },

        {
            keywords: [
                "wandern",
                "wanderung",
                "spazieren"
            ],

            memoryKeywords: [
                "wandern"
            ]
        }

    ];

    for (const rule of memoryRules) {

        const topicMatches =
            rule.keywords.some(keyword =>
                text.includes(keyword)
            );

        if (!topicMatches) continue;

        const matchingMemory =
            memories.find(memory => {

                const value =
                    memory.value.toLowerCase();

                return rule.memoryKeywords.some(
                    keyword => value.includes(keyword)
                );

            });

        if (matchingMemory) {
            return matchingMemory;
        }

    }

    return null;

}
