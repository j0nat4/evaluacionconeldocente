class CombinatorialTesting {

    generateCases() {
        return [
            { usuario: "Admin", navegador: "Chrome" },
            { usuario: "Admin", navegador: "Firefox" },
            { usuario: "Invitado", navegador: "Chrome" },
            { usuario: "Invitado", navegador: "Firefox" }
        ];
    }

    prioritizeRisk() {
        return "Casos priorizados por riesgo";
    }

    predictionModel() {
        return "Modelo basado en ejecuciones previas";
    }

}

module.exports = CombinatorialTesting;