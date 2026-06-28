class HybridFramework {
    runIntegrationTest(testName) {
        console.log("Ejecutando integración:", testName);
    }

    createSpy(name) {
        return jasmine.createSpy(name);
    }

    autoGenerateTest(type) {
        console.log("Generando prueba para:", type);
    }
}

module.exports = HybridFramework;