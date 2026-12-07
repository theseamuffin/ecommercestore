import {describe, it} from "mocha";
import { expect } from "chai"
import get from "../../src/get.js"

describe("get - basic behavior unit tests", () => {
    it("Get-01 returns the value from a dot separated string path", ()=> {
        const object = { 'a': { 'b': { 'c': 3 } }};
        expect(get(object, "a.b.c")).to.equal(3);
    });
    it("Get-02 returns the value from a string path with an array index", ()=> {
        const object = { 'a': [{ 'b': { 'c': 3 }}]};
        expect(get(object, "a[0].b.c")).to.equal(3);
    });
    it("Get-03 returns the value from an array path", ()=> {
        const object = { 'a': [{ 'b': { 'c': 3 }}]};
        expect(get(object, ['a','0','b','c'])).to.equal(3);
    });
    it("Get-04 returns undefined when the path does not exist and no default is given", ()=> {
        expect(get({'a':1}, "x.y.z")).to.be.undefined;
    });
    it("Get-05 returns the default value when the path does not exist", ()=> {
        const object = { 'a': [{ 'b': { 'c': 3 }}]};
        expect(get(object, 'a.b.c','default')).to.be.equal('default');
    });
    it("Get-06 returns null instead of the default value", ()=> {
        expect(get({'a':null}, 'a', 'default')).to.be.null;
    });
    it("Get-07 returns 0 instead of the default value", ()=> {
        expect(get({'a':0}, "a", "default")).to.equal(0);
    });
    it("Get-08 return undefined when the object is null", ()=> {
        expect(get(null, "a.b")).to.be.undefined;
    });
    it("Get-09 returns default value when object is null", ()=> {
        expect(get(null, "a.b", "default")).to.equal("default");
    });
});