import type { ComponentType } from 'react';
import { StableFootage } from '@/app/components/animations/StableFootage';
import { Lighting } from '@/app/components/animations/Lighting';
import { Framing } from '@/app/components/animations/Framing';
import { Orientation } from '@/app/components/animations/Orientation';
import { Reveal } from '@/app/components/animations/Reveal';
import { BRoll } from '@/app/components/animations/BRoll';
import { MatchCut } from '@/app/components/animations/MatchCut';
import { HeroShot } from '@/app/components/animations/HeroShot';
import { BeforeAfter } from '@/app/components/animations/BeforeAfter';
import { Timing } from '@/app/components/animations/Timing';
import { CompositeMosaic } from '@/app/components/animations/CompositeMosaic';
import { GlassReflection } from '@/app/components/animations/GlassReflection';

// Add a new animation here when introducing a new SVG component.
// Content (.md files) refer to animations by these string keys.
export const animationRegistry = {
  'stable-footage': StableFootage,
  lighting: Lighting,
  framing: Framing,
  orientation: Orientation,
  reveal: Reveal,
  'b-roll': BRoll,
  'match-cut': MatchCut,
  'hero-shot': HeroShot,
  'before-after': BeforeAfter,
  timing: Timing,
  'composite-mosaic': CompositeMosaic,
  'glass-reflection': GlassReflection,
} as const satisfies Record<string, ComponentType>;

export type AnimationKey = keyof typeof animationRegistry;

export function isAnimationKey(value: unknown): value is AnimationKey {
  return typeof value === 'string' && value in animationRegistry;
}
