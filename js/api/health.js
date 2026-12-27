// =====================================
// FALA COMIGO
// SPRINT 12.1
// API CONNECTION TEST
// =====================================

export default {

    fetch(request) {

        return Response.json({

            success: true,

            app: "Fala Comigo",

            sprint: "12.1",

            message: "Camila API ist bereit!"

        });

    }

};
