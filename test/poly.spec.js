import { expect, assert } from 'chai'
import { calcArea } from '../src/poly.js'

describe('Szabályos sokszög területe', ()=> {
    it('in: 30,3; out:389.71', ()=>{
        const actual = calcArea(30,3)
        const expected = 389.71
        assert.closeTo(actual,expect, 0.01)
    })

    it('in: 135,30; out:1300493.69', ()=>{
        const actual = calcArea(135,30)
        const expect = 1300493.69
        assert.closeTo(actual,expect, 0.01)
    })
    
    it('in: 0, 30; out:Hiba', ()=>{
        expect (() => calcArea(0,30)).throw(Error)
    })

    it('in: 30, 2; out:Hiba', ()=>{
        expect (() => calcArea(30, 2)).throw(Error)
    })

    it('in: 30, 0; out:Hiba', ()=>{
        expect (() => calcArea(30, 0)).throw(Error)
    })

    it('in: 10000001, 3; out:Hiba', ()=>{
        expect (() => calcArea(10000001, 3)).throw(Error)
    })

    it('in: 30, 10000001; out:Hiba', ()=>{
        expect (() => calcArea(30, 10000001)).throw(Error)
    })

    it('in: 30,3; out:389.71', ()=>{
        const actual = calcArea(30,3)
        const expected = 389.71
        assert.closeTo(actual,expect, 0.01)
    })
    it('in: 30,3; out:389.71', ()=>{
        const actual = calcArea(30,3)
        const expected = 389.71
        assert.closeTo(actual,expect, 0.01)
    })
    it('in: 30,3; out:389.71', ()=>{
        const actual = calcArea(30,3)
        const expected = 389.71
        assert.closeTo(actual,expect, 0.01)
    })
    it('in: 30,3; out:389.71', ()=>{
        const actual = calcArea(30,3)
        const expected = 389.71
        assert.closeTo(actual,expect, 0.01)
    })
})