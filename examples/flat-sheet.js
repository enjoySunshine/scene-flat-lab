var libtess = require('../index.js');

var sheets = [
  {
    name: 'rib',
    contours: [[0,0, 6,0, 6,2, 3,5, 0,2]]
  },
  {
    name: 'apron',
    contours: [[0,0, 6,0, 6,4, 4,4, 4,2, 2,2, 2,4, 0,4]]
  },
  {
    name: 'spike',
    contours: [[5,0, 6,3, 10,4, 7,6, 8,10, 5,8, 2,10, 3,6, 0,4, 4,3]]
  },
  {
    name: 'lintel',
    contours: [
      [0,0, 6,0, 6,4, 0,4],
      [3,1, 9,1, 9,6, 3,6]
    ]
  }
];

function show(spec) {
  if (typeof libtess.panels !== 'function') {
    console.log(spec.name + ' 块数还空着');
    return;
  }
  console.log(spec.name + ' ' + libtess.panels(spec.contours));
}

sheets.forEach(show);
