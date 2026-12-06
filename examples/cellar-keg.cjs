const CANNON = require('../dist/cannon-es.cjs.js');

function spin(name, shape) {
  const body = new CANNON.Body({ mass: 1, shape });
  body.updateMassProperties();
  const inertia = body.inertia;
  console.log(name + '-vol ' + shape.volume().toFixed(4));
  console.log(name + '-ix ' + inertia.x.toFixed(4));
  console.log(name + '-iy ' + inertia.y.toFixed(4));
  console.log(name + '-iz ' + inertia.z.toFixed(4));
}

function fill(name, shape) {
  console.log(name + '-vol ' + shape.volume().toFixed(4));
}

spin('keg', new CANNON.Cylinder(0.5, 0.5, 2, 12));
spin('tun', new CANNON.Cylinder(1, 1, 1, 16));
fill('taper', new CANNON.Cylinder(0.2, 0.6, 1, 12));
spin('crate', new CANNON.Box(new CANNON.Vec3(1, 2, 3)));
fill('ball', new CANNON.Sphere(2));
