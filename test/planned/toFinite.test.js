import {describe, it} from "mocha";
import { expect } from "chai"
import toFinite from "../../src/toFinite.js"


describe("toFinite - basic behavior unit tests", () => {
    it("Finite-01 returns a finite number unchanged", ()=> {
        expect(toFinite(3.2)).to.equal(3.2);
    });
    it("Finite-02 returns a negative number unchanged", ()=> {
        expect(toFinite(-5)).to.equal(-5);
    });
    it("Finite-03 return .MIN_VALUE unchanged", ()=> {
        expect(toFinite(Number.MIN_VALUE)).to.equal(5e-324);
    });
    it("Finite-04 returns 0 for a non-numeric number", ()=> {
        expect(toFinite("abc")).to.equal(0);
    });
    it("Finite-05 converts a numberic string into an integer", ()=> {
        expect(toFinite("4.3")).to.equal(4.3);
    });
    it("Finite-06 returns 0 for NaN", ()=> {
        expect(toFinite(NaN)).to.equal(0);
    });
    it("Finite-07 clamps Infinity to Number.MAX_VALUE", ()=> {
        expect(toFinite(Infinity)).to.equal(Number.MAX_VALUE);
    });
    it("Finite-08 clamps -Infinity to -Number.MAX_VALUE", ()=> {
        expect(toFinite(-Infinity)).to.equal(-Number.MAX_VALUE);
    });
    it("Finite-09 return 0 unchanged and keeps the sign of  -0", ()=> {
        expect(Object.is(toFinite(0),0)).to.equal(true);
        expect(Object.is(toFinite(-0),-0)).to.equal(true);

    });
    it("Finite-10 converts true to 1", ()=> {
        expect(toFinite(true)).to.equal(1);
    });
    it("Finite-11 returns 0 for symbols and symbol objects", ()=> {
        expect(toFinite(Symbol("a"))).to.equal(0);
        expect(toFinite(Object(Symbol("a")))).to.equal(0);
    });
    it("Finite-12 converts a binary string", ()=> {
        expect(toFinite("0b101")).to.equal(5);
    });
    it("Finite-13 converts an octal string", ()=> {
        expect(toFinite("0o25")).to.equal(21);
    });
    it("Finite-14 converts a signed hex string", ()=> {
        expect(toFinite("-0x1")).to.equal(0);
    });
});
