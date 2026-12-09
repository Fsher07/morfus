import type { EncounterReference } from '@morfus/shared-types'

export function getEncounterIdentity(encounter: EncounterReference) {
  return {
    encounterId: encounter.id,
    contentVersion: encounter.contentVersion,
    rulesVersion: 1,
  } as const
}
