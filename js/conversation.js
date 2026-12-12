const topMemory = getTopMemory();

alert(JSON.stringify(topMemory));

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
