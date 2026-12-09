// =====================================
// FALA COMIGO
// MEMORY ENGINE V1
// =====================================

const memories = [

    {
        id: 1,
        type: "wish",
        value: "Rio de Janeiro besuchen",
        score: 95
    },

    {
        id: 2,
        type: "activity",
        value: "Wandern",
        score: 75
    },

    {
        id: 3,
        type: "interest",
        value: "Bossa Nova",
        score: 80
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
