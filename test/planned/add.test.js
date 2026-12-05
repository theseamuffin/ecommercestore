import { expect } from "chai"
import add from "../../src/add.js"

describe("Phase 1 planned tests: add", () => {
    it("Add-01 adds positive numbers", () => {
        expect(add(4, 6)).to.equal(10)
    })

    it("Add-02 adds negative numbers", () => {
        expect(add(-4, -6)).to.equal(-10)
    })

    it("Add-03 adds numbers with different signs", () => {
        expect(add(6, -4)).to.equal(2)
    })

    it("Add-04 adds decimal numbers", () => {
        expect(add(1.5, 2.25)).to.equal(3.75)
    })

    it("Add-05 adds zero", () => {
        expect(add(0, 1)).to.equal(1)
    })

    it("Add-06 returns the default value without arguments", () => {
        expect(add()).to.equal(0)
    })
})