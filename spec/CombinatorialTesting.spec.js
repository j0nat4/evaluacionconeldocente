const CombinatorialTesting = require("../src/CombinatorialTesting");

describe("Orquestación de pruebas combinatorias", () => {

    let testing;

    beforeEach(() => {
        testing = new CombinatorialTesting();
    });

    it("Genera casos de prueba automáticamente", () => {
        expect(testing.generateCases().length).toBeGreaterThan(0);
    });

    it("Prioriza casos por riesgo", () => {
        expect(testing.prioritizeRisk())
            .toBe("Casos priorizados por riesgo");
    });

    it("Aprende de ejecuciones previas", () => {
        expect(testing.predictionModel())
            .toBe("Modelo basado en ejecuciones previas");
    });

});