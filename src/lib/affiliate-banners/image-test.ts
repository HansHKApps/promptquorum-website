// Banner image test (owner order 2026-12-19): 'current' (neon strip) vs 'v2' (new AI photo, full banner).
// 36/36 split across the 72 treated groups (image-test-arms.generated.ts).
import { BANNER_IMAGE_TEST_ARMS } from './image-test-arms.generated'

export type ImageArm = 'current' | 'v2'

/** Returns the image arm for a treated page group, or 'current' for unassigned pages (controls, rollout). */
export function imageArmFor(group: string): ImageArm {
  return (BANNER_IMAGE_TEST_ARMS[group] as ImageArm | undefined) ?? 'current'
}
