import {describe, it} from "mocha";
import { expect } from "chai"
import reduce from "../../src/reduce.js"

describe("([ticket name] Sum of all numbers in an array ", () => {
    it("Reduce-01 returns the sum of all numbers in an array", ()=> {
        expect(reduce([1,2,3],(sum,n)=> sum +n, 0)).to.equal(6);
    });
    it("Reduce-02 returns initial number for an empty array", ()=> {
        expect(reduce([],(sum,n)=> sum +n, 10)).to.equal(10);
    });
    it("Reduce-03 work with one number array", ()=> {
        expect(reduce([4],(sum,n)=> sum +n, 0)).to.equal(4);
    });
    it("Reduce-04 use the provided initial value", ()=> {
        expect(reduce([1,2,3],(sum,n)=> sum +n, 10)).to.equal(16);
    });
    it("Reduce-05 reduces an object", ()=> {
        expect(reduce({ 'a': 1, 'b': 2, 'c': 1 },(sum,n)=> sum +n, 0)).to.equal(4);
    });
    it("Reduce-06 returns undefined for an empty array without an initial value", ()=> {
        expect(reduce([],(sum,n)=> sum +n)).to.be.undefined;
    });
    it("Reduce-07 returns the inital value when the collection is null", ()=> {
        expect(reduce(null,(sum,n)=> sum +n, 5)).to.equal(5);
    });
    it("Reduce-08 reduces an arguments object", ()=> {
        function getArguments(){
            return arguments;
        }
        expect(reduce(getArguments(1,2,3),(sum,n)=>sum+n,0)).to.equal(6);
    });
    it("Reduce-09 reduces a typed array", ()=> {
        expect(reduce(new Uint8Array([1,2,3]),(sum,n)=> sum +n,0)).to.equal(6);
    });
    it("Reduce-10 returns undefined for an undefined collection without an initial value", ()=> {
        expect(reduce(undefined,(sum,n)=> sum +n)).to.be.undefined;
    });
    it("Reduce-11 uses the first element as the initial value when none is given(array)", ()=> {
        expect(reduce([1,2,3],(sum,n)=> sum +n)).to.equal(6);
    });
    it("Reduce-12 uses the first element as the initial value when none is given(object)", ()=> {
        expect(reduce({a:1,b:2,c:3},(sum,n)=> sum +n)).to.equal(6);
    });
    it("Reduce-13 treats a passed undefined accumulator as provided", ()=> {
        const result = reduce([1,2,3],(acc,n)=> acc ===undefined ? 'u'+n:acc+n,undefined);
        expect(result).to.equal('u123');
    });
    it("Reduce-14 passes accumulator, value, index and collection to the iteratee for arrays", ()=> {
        const arr =[10,20];
        const calls = [];
        reduce(arr,(acc,value,index,collection)=>
        {calls.push([acc,value,index,collection]); return acc;}, 'x');
        expect(calls).to.have.lengthOf(2);
        expect(calls[0]).to.deep.equal(['x',10,0,arr]);
        expect(calls[1]).to.deep.equal(['x',20,1,arr]);
    });

});
