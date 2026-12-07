import { expect } from "chai"
import at from "../../src/at.js"

describe("at - basic behavior unit tests", () => {
    const product = {
        name: "Rye bread",
        price: 3.5,
        producer: { name: "Local Bakery" },
        inventory: [{ stock: 12 }]
    }

    it("At-01 returns values for multiple product paths", () => {
        expect(at(product, ["name", "price", "producer.name", "inventory[0].stock"]))
            .to.deep.equal(["Rye bread", 3.5, "Local Bakery", 12])
    })

    it("At-02 accepts paths as separate arguments", () => {
        expect(at(product, "name", "price")).to.deep.equal(["Rye bread", 3.5 ])
    })

    it("At-03 returns undefined for a missing path", () => {
        expect(at(product, "description")).to.deep.equal([undefined])
    })
})