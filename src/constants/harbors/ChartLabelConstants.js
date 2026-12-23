/* How close the chart moves in on each harbor, in pixels to a chart unit, and the side of its
   mark its name tries first. Close neighbors need a larger closeUp to come apart. `far`
   replaces the name while the whole chart shows, and null leaves it out. When space is short
   the harbors listed first keep their names. One missing here gets DEFAULT_LABEL. */
export const HARBOR_LABELS = {
  'Downtown Harbor': { side: 'right', closeUp: 5.5, far: 'Nashville' },
  'Detroit Harbor': { side: 'left', closeUp: 4 },
  'Decatur Harbor': { side: 'right', closeUp: 4 },
  'Pensacola Harbor': { side: 'above-right', closeUp: 4.5 },
  'Freeport Harbor': { side: 'left', closeUp: 4.5 },
  'Ashtabula Harbor': { side: 'right', closeUp: 4 },
  'Baytown Harbor': { side: 'left', closeUp: 4.5 },
  'Port St. Joe Harbor': { side: 'below-right', closeUp: 4.5 },
  'Fairport Harbor': { side: 'below-left', closeUp: 4 },
  'Southport Harbor': { side: 'right', closeUp: 6 },
  'Panama City Harbor': { side: 'below-left', closeUp: 6 },
  'San Leon Harbor': { side: 'left', closeUp: 4.5 },
  'Hollingshead Harbor': { side: 'left', closeUp: 5.5, far: null },
};

export const DEFAULT_LABEL = { side: 'right', closeUp: 4.5 };

/* Names on the chart, in chart units; `turn` is in degrees. FAR shows with the whole chart and
   CLOSE once it has moved in, when there is room for the states. */
export const FAR_LABELS = [
  { name: 'Lake Erie', x: 762, y: 236, turn: -20, isWater: true },
  { name: 'Mississippi River', x: 440, y: 690, turn: -80, isWater: true },
  { name: 'Ohio River', x: 694, y: 384, turn: 0, isWater: true },
  { name: 'Tennessee River', x: 712, y: 592, turn: 0, isWater: true },
  { name: 'Gulf Intracoastal Waterway', x: 352, y: 893, turn: 0, isWater: true },
];

export const CLOSE_LABELS = [
  { name: 'Lake Erie', x: 752, y: 240, turn: 0, isWater: true },
  { name: 'Cumberland River', x: 592, y: 553, turn: 0, isWater: true },
  { name: 'Tennessee River', x: 545, y: 628, turn: 0, isWater: true },
  { name: 'Gulf Intracoastal Waterway', x: 574, y: 843, turn: 0, isWater: true },
  { name: 'Gulf Intracoastal Waterway', x: 296, y: 872, turn: 0, isWater: true },
  { name: 'Michigan', x: 660, y: 222, turn: 0 },
  { name: 'Ontario', x: 770, y: 205, turn: 0 },
  { name: 'Ohio', x: 690, y: 290, turn: 0 },
  { name: 'Pennsylvania', x: 868, y: 318, turn: 0 },
  { name: 'Kentucky', x: 590, y: 505, turn: 0 },
  { name: 'Tennessee', x: 547, y: 565, turn: 0 },
  { name: 'Alabama', x: 575, y: 680, turn: 0 },
  { name: 'Georgia', x: 652, y: 690, turn: 0 },
  { name: 'Mississippi', x: 492, y: 680, turn: 0 },
  { name: 'Alabama', x: 590, y: 775, turn: 0 },
  { name: 'Georgia', x: 672, y: 775, turn: 0 },
  { name: 'Florida', x: 655, y: 818, turn: 0 },
  { name: 'Texas', x: 212, y: 822, turn: 0 },
  { name: 'Louisiana', x: 318, y: 812, turn: 0 },
];
