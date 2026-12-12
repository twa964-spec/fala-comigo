alert("conversation.js geladen");

const topMemory = getTopMemory();

alert("topMemory gefunden");

const conversationFlow = [

    {
        speaker: "camila",
        text:
        "Oi! 😊 Que bom te ver."
    },

    {
        speaker: "camila",
    text:
    buildMemorySentence(topMemory)
    },

    {
        speaker: "camila",
        text:
        "Magst du mir mehr darüber erzählen?"
    }

];

alert("conversationFlow erstellt");
