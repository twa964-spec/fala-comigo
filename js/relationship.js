// =====================================
// FALA COMIGO
// RELATIONSHIP ENGINE V1
// =====================================

const relationship = {
    score: 120,
    memories: 8,
    conversations: 4
};

// Gespeicherten Relationship Score laden
const savedRelationshipScore =
    localStorage.getItem("falaComigoRelationshipScore");

if (savedRelationshipScore !== null) {
    const parsedScore = Number(savedRelationshipScore);

    if (Number.isFinite(parsedScore) && parsedScore >= 0) {
        relationship.score = parsedScore;
    }
}

function addRelationshipPoints(points) {

    if (!Number.isFinite(points) || points <= 0) {
        return;
    }

    relationship.score += points;

    localStorage.setItem(
        "falaComigoRelationshipScore",
        String(relationship.score)
    );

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
