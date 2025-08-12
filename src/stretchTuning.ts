import { StretchTuningType } from "./stores/configStore"

/**
 * Stretch tuning profiles for different home piano types
 * 
 * Stretch tuning compensates for the inharmonicity of piano strings, making
 * octaves sound more in tune. Different piano sizes and designs require
 * different amounts of stretch.
 * 
 * These values represent cents deviation from equal temperament
 * Positive values = sharp, negative values = flat
 */
export interface StretchProfile {
  name: string
  description: string
  // Cents deviation from equal temperament for each octave
  // Index 0 = C0, Index 1 = C1, etc.
  octaveStretch: number[]
  // Additional stretch within octave (cents)
  // Applied to higher notes within each octave
  withinOctaveStretch: number
}

export const STRETCH_PROFILES: Record<string, StretchProfile> = {
  spinet: {
    name: "Spinet",
    description: "Small upright piano (36-40\" height) - compact home pianos",
    // Conservative stretch: bass minimal, treble moderate
    octaveStretch: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4],
    withinOctaveStretch: 0.2, // Minimal stretch within octave
  },
  console: {
    name: "Console", 
    description: "Medium upright piano (40-44\" height) - traditional home pianos",
    // Moderate stretch: bass light, treble moderate
    octaveStretch: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    withinOctaveStretch: 0.4, // Light stretch within octave
  },
  upright: {
    name: "Upright",
    description: "Standard upright piano (42-48\" height) - most common home piano",
    // Standard stretch: bass moderate, treble pronounced
    octaveStretch: [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12],
    withinOctaveStretch: 0.6, // Moderate stretch within octave
  },
  studio: {
    name: "Studio",
    description: "Professional upright piano (45-52\" height) - high-quality home/studio pianos",
    // Professional stretch: bass moderate, treble aggressive
    octaveStretch: [0, 2, 4, 6, 8, 10, 12, 14, 16],
    withinOctaveStretch: 0.8, // More stretch within octave
  },
  baby_grand: {
    name: "Baby Grand",
    description: "Baby grand piano (5-6' length) - compact grand pianos for home use",
    // Grand piano stretch: bass moderate, treble very pronounced
    octaveStretch: [0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20],
    withinOctaveStretch: 1.0, // More stretch within octave for grand piano sound
  },
}

/**
 * Apply stretch tuning to a frequency
 * @param baseFreq The frequency in equal temperament
 * @param stretchTuning The stretch tuning type
 * @returns The stretched frequency
 */
export function applyStretchTuning(baseFreq: number, stretchTuning: StretchTuningType): number {
  if (stretchTuning === "none") {
    return baseFreq // No stretch
  }

  const profile = STRETCH_PROFILES[stretchTuning]
  if (!profile) {
    return baseFreq // Fallback to equal temperament
  }

  // Calculate the octave and note within octave
  const a4Freq = 440
  const semitonesFromA4 = 12 * (Math.log(baseFreq / a4Freq) / Math.LN2)
  const octaveFromA4 = Math.floor(semitonesFromA4 / 12)
  const octaveIndex = 4 + octaveFromA4 // A4 is in octave 4
  
  // Get octave stretch
  const octaveStretch = profile.octaveStretch[Math.max(0, Math.min(octaveIndex, profile.octaveStretch.length - 1))]
  
  // Calculate within-octave stretch based on note position
  const semitonesInOctave = ((semitonesFromA4 % 12) + 12) % 12
  const withinOctaveStretch = (semitonesInOctave / 12) * profile.withinOctaveStretch
  
  // Total stretch in cents
  const totalStretchCents = octaveStretch + withinOctaveStretch
  
  // Apply stretch: freq * 2^(stretch_cents / 1200)
  return baseFreq * Math.pow(2, totalStretchCents / 1200)
} 