import { expect } from "chai"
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