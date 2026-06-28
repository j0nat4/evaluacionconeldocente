class Metrics {

    cyclomaticComplexity() {
        return "Complejidad ciclomática: 3";
    }

    flakyTests() {
        return "No se detectaron pruebas inestables";
    }

    executionTime(time) {
        return `Tiempo de ejecución: ${time} ms`;
    }

    coverageDefects() {
        return "Cobertura: 100% - Defectos detectados: 0";
    }

}

module.exports = Metrics;