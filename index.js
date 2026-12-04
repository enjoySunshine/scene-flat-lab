var fs = require('fs');
var path = require('path');
var vm = require('vm');

var files = [
  'src/libtess.js',
  'src/geom.js',
  'src/mesh.js',
  'src/normal.js',
  'src/render.js',
  'src/sweep.js',
  'src/tessmono.js',
  'src/dict/Dict.js',
  'src/dict/DictNode.js',
  'src/libtess/GluTesselator.js',
  'src/mesh/GluFace.js',
  'src/mesh/GluHalfEdge.js',
  'src/mesh/GluMesh.js',
  'src/mesh/GluVertex.js',
  'src/priorityq/PriorityQ.js',
  'src/priorityq/PriorityQHeap.js',
  'src/sweep/ActiveRegion.js'
];

var context = { console: console };
vm.createContext(context);
files.forEach(function(file) {
  var code = fs.readFileSync(path.join(__dirname, file), 'utf8');
  vm.runInContext(code, context, { filename: file });
});

module.exports = context.libtess;
