import { expect, test } from 'vitest'
import { NATIONAL, WORK_BY_REGION } from './census'
import uganda from './maps/uganda.json'
import { EVENT_TYPES, PLACES, PROGRAMMES, STORY_TYPES, TRAINED_BY_YEAR } from './sampleData'

const add = (values: readonly number[]) => values.reduce((total, value) => total + value, 0)

test('sample breakdowns add up to the reported totals', () => {
  expect(add(TRAINED_BY_YEAR.flatMap(({ counts }) => [...counts]))).toBe(2500)
  expect(add(PLACES.map(({ reached }) => reached))).toBe(2500)
  expect(add(EVENT_TYPES.map(({ count }) => count))).toBe(45)
  expect(add(STORY_TYPES.map(({ count }) => count))).toBe(25)
})

test('every place, programme and sub-region matches a known name', () => {
  const districts = uganda.districts.map(({ name }) => name)
  const programmes = PROGRAMMES.map(({ name }) => name)
  const regions = WORK_BY_REGION.map(({ label }) => label)
  PLACES.forEach(({ name, programmes: here }) => {
    expect(districts).toContain(name)
    here.forEach((programme) => expect(programmes).toContain(programme))
  })
  uganda.districts.forEach(({ region }) => expect(regions).toContain(region))
})

test('district census figures agree with the national count', () => {
  expect(uganda.districts).toHaveLength(146)
  const women = add(uganda.districts.map((district) => district.women))
  expect(Math.abs(women - NATIONAL.women) / NATIONAL.women).toBeLessThan(0.001)
})
