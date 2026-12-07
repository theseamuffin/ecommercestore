import {describe, it} from "mocha";
import { expect } from "chai"
import castArray from "../../src/castArray.js"

describe("castArray - basic behavior unit tests", () => {
    it("CastArray-01 wraps a number in an array", ()=> {
        expect(castArray(1)).to.deep.equal([1]);
    });
    it("CastArray-02 wraps a string in an array", ()=> {
        expect(castArray("abc")).to.deep.equal(["abc"]);
    });
    it("CastArray-03 wrap an object in an array", ()=> {
        expect(castArray({'a': 1})).to.deep.equal([{'a': 1}]);
    });
    it("CastArray-04 wrap null in an array", ()=> {
        expect(castArray(null)).to.deep.equal([null]);
    });
    it("CastArray-05 wrap undefined in an array", ()=> {
        expect(castArray(undefined)).to.deep.equal([undefined]);
    });
    it("CastArray-06 returns the same array when value is already an array", ()=> {
        const array = [1,2,3];
        expect(castArray(array)).to.deep.equal(array);
    });
    it("CastArray-07 return an empty array when given an empty array", ()=> {
        expect(castArray([])).to.deep.equal([]);
    });
    it("CastArray-08 uses only the first argument", ()=> {
        expect(castArray(1,2,3)).to.deep.equal([1]);
    });
    it("CastArray-09 returns an empty array for no arguments", ()=> {
        expect(castArray()).to.deep.equal([]);
    });
});
