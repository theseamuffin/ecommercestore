import {describe, it} from "mocha";
import { expect } from "chai"
import every from "../../src/every.js"

describe("every - basic behavior unit tests", () => {
    it("Every-01 returns true, when all values evaluate to true", () => {
        expect(every([true,1,"hello"], Boolean)).to.equal(true);
    });
    it("Every-02 returns true, when all values are non-empty strings", () => {
        expect(every(["foo","bar"], Boolean)).to.equal(true);
    });
    it("Every-03 returns false, when null in array", ()=> {
        expect(every([true, null], Boolean)).to.equal(false);
    });
    it("Every-04 returns true for an empty array", () => {
        expect(every([], Boolean)).to.equal(true);
    });
    it("Every-05 returns true when the array is null", () => {
        expect(every(null, Boolean)).to.equal(true);
    });
    it("Every-06 returns true when the array is undefined", () => {
        expect(every(undefined, Boolean)).to.equal(true);
    });
    it("Every-07 returns false when the first element fails", () => {
        expect(every([0,1,2], Boolean)).to.equal(false);
    });
});

