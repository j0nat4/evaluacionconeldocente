const binarySearch = require("../src/BinarySearch");

describe("Pruebas de búsqueda binaria", () => {

    it("Property-based testing", () => {
        const arr = [1, 2, 3, 4, 5];
        expect(arr[binarySearch(arr, 3)]).toBe(3);
    });

    it("Mutation testing", () => {
        const arr = [10, 20, 30, 40];
        expect(binarySearch(arr, 20)).toBe(1);
    });

    it("Contract testing", () => {
        const arr = [5, 10, 15, 20];
        const index = binarySearch(arr, 15);

        expect(index).toBeGreaterThanOrEqual(0);
        expect(arr[index]).toBe(15);
    });

});