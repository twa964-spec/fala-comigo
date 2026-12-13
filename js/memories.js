// =====================================
// FALA COMIGO
// MEMORY ENGINE V1
// =====================================

const memories = [
 
   {
    id: 1,
    type: "wish", 
    value: "Rio de Janeiro besuchen",
    sentence: "du Rio de Janeiro besuchen möchtest",
    score: 95
},

    {
    id: 2,
    type: "activity",
    value: "Wandern",
    sentence: "du gerne wanderst",
    score: 75
},

   {
    id: 3,
    type: "interest",
    value: "Bossa Nova",
    sentence: "du Bossa Nova magst",
    score: 90
},

 {
    id: 4,
    value: "Julia aus Rio",
    sentence: "du gerne mit Julia Portugiesisch sprichst",
    score: 96
}
];

// =====================================
// MEMORY RETRIEVAL V1
// =====================================

function getTopMemory() {

    const sortedMemories = [...memories]
        .sort((a, b) => b.score - a.score);

    return sortedMemories[0];

}

function buildMemorySentence(memory) {

    return `Du hast mir erzählt, dass ${memory.sentence}.`;

}
