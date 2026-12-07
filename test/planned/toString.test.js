import { expect } from "chai"
import toString from "../../src/toString.js"

describe("toString - basic behavior unit tests", () => {
    it("ToString-01 returns an empty string for null", () => {
        expect(toString(null)).to.equal("")
    })

    it("ToString-02 returns an empty string for undefined", () => {
        expect(toString(undefined)).to.equal("")
    })

    it("ToString-03 leaves strings unchanged", () => {
        expect(toString("value")).to.equal("value")
    })

    it("ToString-04 converts numbers and booleans to strings", () => {
        expect(toString(3.2)).to.equal("3.2")
        expect(toString(true)).to.equal("true")
        expect(toString(false)).to.equal("false")
    })

    it("ToString-05 converts arrays to comma-separated strings", () => {
        expect(toString([1, 2, 3])).to.equal("1,2,3")
    })

    it("ToString-06 preserves the sign of negative zero", () => {
        expect(toString(-0)).to.equal("-0")
    })

    it("ToString-07 converts symbols and symbol objects to strings", () => {
        expect(toString(Symbol("value"))).to.equal("Symbol(value)")
        expect(toString(Object(Symbol("value")))).to.equal("Symbol(value)")
    })

    it("ToString-08 handles nullish values inside arrays", () => {
        expect(toString([1, null, undefined, 2])).to.equal("1,,,2")
    })
})