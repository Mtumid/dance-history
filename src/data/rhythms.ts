// Rhythm patterns for the rhythm pad. Times are in beats from the start of the bar.
export interface Rhythm {
  name: string;
  beatsPerBar: number;
  onsets: number[];      // when each tap should happen
  accents: number[];     // indexes into onsets that are stressed
  say: string[];         // what to say for each onset
  bpm: number;           // a comfortable starting speed
}

export const rhythms: Record<string, Rhythm> = {
  polonaise: {
    name: 'Polonaise',
    beatsPerBar: 3,
    onsets: [0, 0.5, 0.75, 1, 1.5, 2, 2.5],
    accents: [0],
    say: ['TAP', 'ta', 'ta', 'TAP', 'tap', 'TAP', 'tap'],
    bpm: 72,
  },
  waltz: {
    name: 'Waltz',
    beatsPerBar: 3,
    onsets: [0, 1, 2],
    accents: [0],
    say: ['ONE', 'two', 'three'],
    bpm: 84,
  },
};
