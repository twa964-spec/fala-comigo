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
        "Magst du mir mehr darüber erzählen?"
    }

];
