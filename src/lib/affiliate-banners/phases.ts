// Which banner pilot assignment applies on a Berlin day. Pure functions: no clock, no I/O.
// Phase 1 = before AFF_BANNER_PHASE2_START, phase 2 = from it. The day before the start is the transition day (the deploy day): the site
// switches at the deploy, so that day holds both phases and is read as neither (phase null).
import { AFF_BANNER_CONTROLS, AFF_BANNER_CONTROLS_PHASE1, AFF_BANNER_GROUPS, AFF_BANNER_GROUPS_PHASE1, type AssignmentEntry } from './assignment'
import { AFF_BANNER_PHASE2_START } from './config'

export type PilotPhase = 1 | 2

const DAY = /^\d{4}-\d{2}-\d{2}$/

export function dayBefore(day: string): string {
  const d = new Date(day + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() - 1)
  return d.toISOString().slice(0, 10)
}

/** { phase, transition } of a Berlin day. phase is null on the transition day. */
export function phaseOfDay(day: string, start: string = AFF_BANNER_PHASE2_START): { phase: PilotPhase | null; transition: boolean } {
  if (!DAY.test(day) || !DAY.test(start)) throw new Error(`phaseOfDay: bad date ${day} / ${start}`)
  if (day >= start) return { phase: 2, transition: false }
  if (day === dayBefore(start)) return { phase: null, transition: true }
  return { phase: 1, transition: false }
}

export function assignmentOfPhase(phase: PilotPhase): { groups: Readonly<Record<string, AssignmentEntry>>; controls: readonly string[] } {
  return phase === 1 ? { groups: AFF_BANNER_GROUPS_PHASE1, controls: AFF_BANNER_CONTROLS_PHASE1 } : { groups: AFF_BANNER_GROUPS, controls: AFF_BANNER_CONTROLS }
}
