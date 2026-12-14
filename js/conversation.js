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

const conversationFlow = [

    {
        speaker: "camila",
        text:
        "Oi! 😊 Que bom te ver."
    },

    {
        speaker: "camila",

        text:
   "Du hast mir erzählt, dass " +
topMemory.sentence +
"."
    },

    {
        speaker: "camila",
        text:
        "Magst du mir mehr darüber erzählen?"
    }

];
