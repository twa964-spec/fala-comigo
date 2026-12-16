// =====================================
// FALA COMIGO
// RELATIONSHIP ENGINE V1
// =====================================

const relationship = {

    score: 120,

    memories: 99,

    conversations: 4

};

function addRelationshipPoints(points) {

    relationship.score += points;

}

function addMemoryToRelationship() {

    relationship.memories += 1;

    alert(
        "Neue Anzahl: " +
        relationship.memories
    );

}

function getRelationshipLevel(score) {

    if (score >= 200) {
        return "Grande Amiga";
    }

    if (score >= 100) {
        return "Boa Amiga";
    }

    if (score >= 40) {
        return "Amiga Próxima";
    }

    return "Nova Amiga";
}

function getRelationshipDescription(level) {

    switch(level) {

        case "Grande Amiga":

            return "Ihr habt bereits viele Erinnerungen miteinander geteilt.";

        case "Boa Amiga":

            return "Eure Gespräche werden persönlicher.";

        case "Amiga Próxima":

            return "Camila kennt bereits einige wichtige Dinge über dich.";

        default:

            return "Ihr lernt euch gerade kennen.";
    }

}

const currentLevel =
    getRelationshipLevel(
        relationship.score
    );

console.log(
    "Relationship Level:",
    currentLevel
);

console.log(
    getRelationshipDescription(
        currentLevel
    )
);
