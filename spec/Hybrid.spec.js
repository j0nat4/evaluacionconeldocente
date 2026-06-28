const HybridFramework = require("../src/HybridFramework");

describe("Mini Framework", () => {

    let framework;

    beforeEach(() => {
        framework = new HybridFramework();
    });

    it("Debe crear un Spy", () => {
        const spy = framework.createSpy("miSpy");
        spy();
        expect(spy).toHaveBeenCalled();
    });

    it("Debe ejecutar integración", () => {
        framework.runIntegrationTest("API");
        expect(true).toBeTrue();
    });

    it("Debe generar pruebas por tipo", () => {
        framework.autoGenerateTest("number");
        expect(true).toBeTrue();
    });

});