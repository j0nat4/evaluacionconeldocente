class Pipeline {

    staticAnalysis() {
        return "Análisis estático ejecutado con SonarQube";
    }

    unitTesting() {
        return "Pruebas unitarias, mutación y cobertura ejecutadas";
    }

    combinatorialTesting() {
        return "Pruebas combinatorias ejecutadas con ACTS";
    }

    noCodeAutomation() {
        return "Automatización ejecutada con TestCraft";
    }

    reliabilityPrediction() {
        return "Modelo predictivo ejecutado con SMERFS/Frestimate";
    }

}

module.exports = Pipeline;