import { expect } from "chai";
import drop from "../../src/drop.js";

describe("AI-assisted drop", () => {

  it("Drop-AI-01: should drop one element by default", () => {
    expect(drop([1, 2, 3])).to.deep.equal([2, 3]);
  });

  it("Drop-AI-02: should drop the specified number of elements", () => {
    expect(drop([1, 2, 3], 2)).to.deep.equal([3]);
  });

  it("Drop-AI-03: should return an empty array when n exceeds array length", () => {
    expect(drop([1, 2, 3], 5)).to.deep.equal([]);
  });

  it("Drop-AI-04: should return the original array when n is zero", () => {
    expect(drop([1, 2, 3], 0)).to.deep.equal([1, 2, 3]);
  });

  it("Drop-AI-05: should return the original array when n is negative", () => {
    expect(drop([1, 2, 3], -2)).to.deep.equal([1, 2, 3]);
  });

  it("Drop-AI-06: should convert decimal n to an integer using truncation", () => {
    expect(drop([1, 2, 3, 4], 1.9)).to.deep.equal([2, 3, 4]);
  });

  it("Drop-AI-07: should convert string numbers to integers", () => {
    expect(drop([1, 2, 3, 4], "2")).to.deep.equal([3, 4]);
  });

  it("Drop-AI-08: should return an empty array when array is null", () => {
    expect(drop(null)).to.deep.equal([]);
  });

  it("Drop-AI-09: should return an empty array when array is undefined", () => {
    expect(drop(undefined)).to.deep.equal([]);
  });

  it("Drop-AI-10: should return an empty array when dropping all elements", () => {
    expect(drop([1, 2, 3], 3)).to.deep.equal([]);
  });

  it("Drop-AI-11: should return an empty array for an empty input array", () => {
    expect(drop([], 1)).to.deep.equal([]);
  });

  it("Drop-AI-12: should preserve remaining element order after dropping", () => {
    expect(drop(["apple", "banana", "orange"], 1))
      .to.deep.equal(["banana", "orange"]);
  });

  it("Drop-AI-13: should handle floating-point zero correctly", () => {
    expect(drop([1, 2, 3], 0.0)).to.deep.equal([1, 2, 3]);
  });

  it("Drop-AI-14: should handle boolean false as zero", () => {
    expect(drop([1, 2, 3], false)).to.deep.equal([1, 2, 3]);
  });

  it("Drop-AI-15: should handle boolean true as one", () => {
    expect(drop([1, 2, 3], true)).to.deep.equal([2, 3]);
  });

});