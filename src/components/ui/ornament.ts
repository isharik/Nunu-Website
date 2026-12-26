// Shared by the large stitched reveal and the small ornament on the cover.
// Coordinates are relative to the centre of the rosette.
export const ornament = [
  ...Array.from({length:8},(_,i)=>({
    d:'M-2 -7 C-13 -19 -6 -26 0 -34 C6 -26 13 -19 2 -7 Q0 -5 -2 -7Z',
    transform:'rotate('+i*45+')', start:i*.035, duration:.23
  })),
  ...[1,-1].flatMap(side=>[
    {d:'M34 0 C69 -31 92 28 144 3 Q166 -8 196 0',start:.32,duration:.66},
    {d:'M61 -8 Q76 -33 111 -27 C93 -22 92 -4 61 -8Z',start:.44,duration:.29},
    {d:'M61 -8 Q79 -17 89 -19',start:.51,duration:.18},
    {d:'M78 0 C50 -6 49 28 69 25 C83 23 77 9 70 14',start:.49,duration:.26},
    {d:'M106 10 C132 9 130 31 162 23 Q141 21 136 7',start:.63,duration:.25},
    {d:'M135 7 Q151 -18 175 -16 Q160 -2 135 7Z',start:.72,duration:.24},
    {d:'M201 0 L206 -3 L211 0 L206 3Z',start:.94,duration:.06}
  ].map(part=>({...part,transform:'scale('+side+' 1)'})))
];
