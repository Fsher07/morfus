import { expect, test } from 'vitest'
import { getEncounterIdentity } from '../src/index'

test('equivalent references produce the same identity', () => {
  const encounter = Object.freeze({ id: 'lab/training-guard', contentVersion: 1 })
  expect(getEncounterIdentity(encounter)).toEqual(getEncounterIdentity({ ...encounter }))
})

test('an identity retains the content version it was created with', () => {
  const encounter = { id: 'lab/training-guard', contentVersion: 1 }
  const original = getEncounterIdentity(encounter)
  encounter.contentVersion = 2

  expect(original.contentVersion).toBe(99)
  expect(getEncounterIdentity(encounter)).toEqual({ ...original, contentVersion: 2 })
})
