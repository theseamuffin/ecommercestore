import { expect } from "chai"
import * as td from "testdouble"
import drop from "../../src/drop.js"

describe("Phase 1 planned tests: drop", () => {
    it("Drop-01 drops the default number of elements from an array", () => {
        expect(drop([1, 2, 3])).to.deep.equal([2, 3])
    })

    it("Drop-02 drop a specified number of elements", () => {
        expect(drop([1, 2, 3], 2)).to.deep.equal([3])
    })

    it("Drop-03 drop zero elements", () => {
        expect(drop([1, 2, 3], 0)).to.deep.equal([1, 2, 3])
    })

    it("Drop-04 drop more elements than the array contains", () => {
        expect(drop([1, 2, 3], 5)).to.deep.equal([])
    })

    it("Drop-05 drop from an empty array", () => {
        expect(drop([], 1)).to.deep.equal([])
    })

    it("Drop-06 drop from a null value", () => {
        expect(drop(null, 1)).to.deep.equal([])
    })

    it("Drop-07 use negative count", () => {
        expect(drop([1, 2, 3], -1)).to.deep.equal([1, 2, 3])
    })

    it("Drop-08 use decimal count", () => {
        expect(drop([1, 2, 3, 4], 2.8)).to.deep.equal([3, 4])
    })
})

describe("drop - isolated unit tests with stubbed dependencies", () => {
    let sliceStub
    let toIntegerStub
    let SUT

    beforeEach(async function () {
        sliceStub = await td.replaceEsm("../../src/slice.js")
        toIntegerStub = await td.replaceEsm("../../src/toInteger.js")
        SUT = await import("../../src/drop.js")
    })

    afterEach(function () {
        td.reset()
    })

    it("passes the converted count and array length to slice", () => {
        const array = [1, 2, 3]
        const sliceResult = ["stubbed slice result"]

        td.when(toIntegerStub.default(1.8)).thenReturn(2)
        td.when(sliceStub.default(array, 2, 3)).thenReturn(sliceResult)

        expect(SUT.default(array, 1.8)).to.equal(sliceResult)
    })
})