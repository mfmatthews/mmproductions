// The list of demos shown on the Demos page, in display order.
//
// To add a demo: put the audio file in src/assets/demos/ and add an entry
// here. To remove one: delete its entry and its file. See NOTES.md
// ("Managing demos") for the full steps, file format and deploy notes.

export interface Demo {
  /** Shown as the demo's heading. */
  title: string;
  /** One or two sentences shown next to the title. */
  note: string;
  /** File name inside src/assets/demos/, e.g. 'my-track.m4a'. */
  file: string;
}

export const DEMOS: Demo[] = [
  {
    title: 'Metropolitan Jazz Orchestra',
    note: 'Live at Dazzle.',
    file: 'MetropolitanJazzOrch_Dazzle.m4a'
  },
  {
    title: 'Jazz Cookers',
    note: 'Boston Shuffle.',
    file: 'JazzCookersBostonShuffle.m4a'
  },
  {
    title: 'Jazz Trio',
    note: 'Blackbird Recording',
    file: 'BlackbirdMixdown.m4a'
  }
];
