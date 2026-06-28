const Pipeline = require("../src/Pipeline");

describe("Pipeline de Testing Integral", () => {

    let pipeline;

    beforeEach(() => {
        pipeline = new Pipeline();
    });

    it("Análisis estático", () => {
        expect(pipeline.staticAnalysis())
            .toBe("Análisis estático ejecutado con SonarQube");
    });

    it("Pruebas unitarias", () => {
        expect(pipeline.unitTesting())
            .toBe("Pruebas unitarias, mutación y cobertura ejecutadas");
    });

    it("Pruebas combinatorias", () => {
        expect(pipeline.combinatorialTesting())
            .toBe("Pruebas combinatorias ejecutadas con ACTS");
    });

    it("Automatización sin código", () => {
        expect(pipeline.noCodeAutomation())
            .toBe("Automatización ejecutada con TestCraft");
    });

    it("Modelo predictivo", () => {
        expect(pipeline.reliabilityPrediction())
            .toBe("Modelo predictivo ejecutado con SMERFS/Frestimate");
    });

});
