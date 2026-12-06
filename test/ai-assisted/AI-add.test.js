import { expect } from 'chai';
import add from "../../src/add.js"

describe('AI-assisted add', () => {
  it('Add-AI-01: should add two positive numbers', () => {
    expect(add(6, 4)).to.equal(10);
  });

  it('Add-AI-02: should add two negative numbers', () => {
    expect(add(-6, -4)).to.equal(-10);
  });

  it('Add-AI-03: should add a positive and a negative number', () => {
    expect(add(6, -4)).to.equal(2);
    expect(add(-6, 4)).to.equal(-2);
  });

  it('Add-AI-04: should add floating-point numbers', () => {
    expect(add(1.5, 2.5)).to.equal(4);
  });

  it('Add-AI-05: should return the defined value when second argument is undefined', () => {
    expect(add(5, undefined)).to.equal(5);
  });

  it('Add-AI-06: should return the defined value when first argument is undefined', () => {
    expect(add(undefined, 5)).to.equal(5);
  });

  it('Add-AI-07: should return the default value when both arguments are undefined', () => {
    expect(add(undefined, undefined)).to.equal(0);
  });

  it('Add-AI-08: should coerce numeric strings to numbers', () => {
    expect(add('6', '4')).to.equal(10);
    expect(add('6', 4)).to.equal(10);
    expect(add(6, '4')).to.equal(10);
  });

  it('Add-AI-09: should handle null as zero for first argument', () => {
    expect(add(null, 4)).to.equal(4);
  });

  it('Add-AI-10: should handle null as zero for second argument', () => {
    expect(add(4, null)).to.equal(4);
  });

  it('Add-AI-11: should correctly add zero values', () => {
    expect(add(0, 0)).to.equal(0);
    expect(add(5, 0)).to.equal(5);
    expect(add(0, 5)).to.equal(5);
  });

  it('Add-AI-12: should handle large numbers within safe integer range', () => {
    expect(add(Number.MAX_SAFE_INTEGER - 1, 1))
      .to.equal(Number.MAX_SAFE_INTEGER);
  });

  it('Add-AI-13: should coerce objects using valueOf', () => {
    const obj = {
      valueOf() {
        return 5;
      }
    };

    expect(add(obj, 3)).to.equal(8);
  });

  it('Add-AI-14: should return NaN when Symbol is provided', () => {
    expect(Number.isNaN(add(Symbol('x'), 1))).to.equal(true);
  });
});