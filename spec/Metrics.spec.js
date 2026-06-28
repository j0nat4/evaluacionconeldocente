const Metrics = require("../src/Metrics");

describe("Métricas avanzadas", () => {

    let metrics;

    beforeEach(() => {
        metrics = new Metrics();
    });

    it("Complejidad ciclomática", () => {
        expect(metrics.cyclomaticComplexity())
            .toBe("Complejidad ciclomática: 3");
    });

    it("Pruebas inestables", () => {
        expect(metrics.flakyTests())
            .toBe("No se detectaron pruebas inestables");
    });

    it("Tiempo de ejecución", () => {
        expect(metrics.executionTime(15))
            .toBe("Tiempo de ejecución: 15 ms");
    });

    it("Cobertura y defectos", () => {
        expect(metrics.coverageDefects())
            .toBe("Cobertura: 100% - Defectos detectados: 0");
    });

});