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
// CAMILA RESPONSE ENGINE V1
// Sprint 11.1
// =====================================

function generateCamilaResponse(userText) {

    const text = userText.toLowerCase();

    // Wandern und Spaziergänge
    if (
        text.includes("wander") ||
        text.includes("spazier") ||
        text.includes("see")
    ) {
        return "Que legal! 😊 Was gefällt dir an solchen Ausflügen besonders?";
    }

    // Brasilien und Reisen
    if (
        text.includes("brasilien") ||
        text.includes("rio") ||
        text.includes("reise")
    ) {
        return "Ah, Brasil! 🇧🇷 Was fasziniert dich daran besonders?";
    }

    // Musik
    if (
        text.includes("musik") ||
        text.includes("bossa nova") ||
        text.includes("samba")
    ) {
        return "Adoro música brasileira! 🎶 Wie hast du diese Musik entdeckt?";
    }

    // Portugiesisch
    if (
        text.includes("portugiesisch") ||
        text.includes("julia") ||
        text.includes("lernen")
    ) {
        return "Que interessante! 😊 Was macht dir beim Portugiesischlernen am meisten Freude?";
    }

    // Allgemeine Antwort
    return "Interessant! 😊 Erzähl mir ein bisschen mehr darüber.";
}
