import { expect } from "chai"
import isEmpty from "../../src/isEmpty.js"

describe("isEmpty - basic behavior unit tests", () => {
    it("IsEmpty-01 returns true for null and undefined", () => {
        expect(isEmpty(null)).to.equal(true)
        expect(isEmpty(undefined)).to.equal(true)
    })

    it("IsEmpty-02 checks strings by length", () => {
        expect(isEmpty("")).to.equal(true)
        expect(isEmpty("value")).to.equal(false)
    })

    it("IsEmpty-03 checks arrays by length", () => {
        expect(isEmpty([])).to.equal(true)
        expect(isEmpty([1])).to.equal(false)
    })

    it("IsEmpty-04 checks objects for own enumerable properties", () => {
        expect(isEmpty({})).to.equal(true)
        expect(isEmpty({ key: "value" })).to.equal(false)
    })

    it("IsEmpty-05 checks maps by size", () => {
        expect(isEmpty(new Map())).to.equal(true)
        expect(isEmpty(new Map([["key", "value"]]))).to.equal(false)
    })

    it("IsEmpty-06 checks sets by size", () => {
        expect(isEmpty(new Set())).to.equal(true)
        expect(isEmpty(new Set([1]))).to.equal(false)
    })

    it("IsEmpty-07 treats numbers and booleans as empty", () => {
        expect(isEmpty(1)).to.equal(true)
        expect(isEmpty(true)).to.equal(true)
    })

    it("IsEmpty-08 ignores inherited properties", () => {
        const object = Object.create({ inherited: "value" })
        expect(isEmpty(object)).to.equal(true)
    })
})
