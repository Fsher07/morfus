import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getEncounterIdentity } from '@morfus/combat-engine'
import { trainingGuardEncounter } from '@morfus/game-data'

test('the built engine identifies versioned Lab content in Node', () => {
  assert.deepEqual(getEncounterIdentity(trainingGuardEncounter), {
    encounterId: 'lab/training-guard',
    contentVersion: 1,
    rulesVersion: 1,
  })
})

test('the caller supplies the encounter and its content version', () => {
  const reference = Object.freeze({ id: 'test/alternate', contentVersion: 2 })

  assert.deepEqual(getEncounterIdentity(reference), {
    encounterId: 'test/alternate',
    contentVersion: 2,
    rulesVersion: 1,
  })
})
