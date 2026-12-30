// GameDay: the list of stadiums built in 3D. A new stadium needs only its own file and this one.
// file: what holds it, fn: the builder inside, sweep: the opening shots in GameDay Football ([seconds, from, to]; each is where the camera is, what it looks at, the lens)
window.GD_STADIUMS = { v: 'bp163', NFL: {
  DEN: { name: 'Empower Field', title: 'Empower Field at Mile High', city: 'Denver, Colorado', club: 'Broncos', file: 'stadium-empower.js', fn: 'EMPOWER3D',
    sweep: [[3.4, [-300, 124, 90, 200, 56, 0, 62], [-190, 84, 44, 390, 104, 30, 52]], [3.4, [130, 13, -70, -40, 96, 230, 62], [-30, 16, -76, -120, 110, 230, 66]]] },
  ATL: { name: 'Mercedes-Benz Stadium', title: 'Mercedes-Benz Stadium', city: 'Atlanta, Georgia', club: 'Falcons', file: 'stadium-mercedes.js', fn: 'MBS3D',
    sweep: [[3.4, [-150, 14, 66, 60, 205, -20, 72], [-50, 14, 52, 130, 170, -20, 68]], [3.6, [-318, 88, 40, 150, 92, -20, 76], [-150, 62, 16, 430, 92, 0, 60]]] },
  SEA: { name: 'Lumen Field', title: 'Lumen Field', city: 'Seattle, Washington', club: 'Seahawks', file: 'stadium-lumen.js', fn: 'LUMEN3D',
    sweep: [[3.6, [296, 92, 60, -240, 96, 0, 62], [150, 62, 20, -340, 128, 0, 50]], [3.4, [-120, 14, -70, 40, 130, 230, 68], [70, 18, -78, 0, 140, 230, 68]]] },
  GB: { name: 'Lambeau Field', title: 'Lambeau Field', city: 'Green Bay, Wisconsin', club: 'Packers', file: 'stadium-lambeau.js', fn: 'LAMBEAU3D',
    sweep: [[3.6, [-290, 92, 70, 240, 60, 0, 64], [-150, 58, 30, 402, 142, 0, 48]], [3.4, [180, 40, 70, -120, 44, -150, 70], [90, 12, 60, -230, 74, -120, 66]]] },
  PIT: { name: 'Acrisure Stadium', title: 'Acrisure Stadium', city: 'Pittsburgh, Pennsylvania', club: 'Steelers', file: 'stadium-acrisure.js', fn: 'PITT3D',
    sweep: [[3.8, [-330, 150, 40, 330, 90, -30, 60], [-190, 92, 20, 420, 104, -60, 46]], [3.4, [120, 14, 64, -60, 92, -200, 68], [20, 20, 70, -150, 104, -190, 66]]] },
  KC: { name: 'GEHA Field', title: 'Arrowhead Stadium', city: 'Kansas City, Missouri', club: 'Chiefs', file: 'stadium-arrowhead.js', fn: 'ARROW3D',
    sweep: [[3.8, [-290, 140, 60, 260, 70, -20, 62], [-160, 78, 24, 372, 136, 0, 46]], [3.4, [130, 14, -66, -30, 90, 220, 70], [20, 20, -72, -120, 112, 210, 68]]] },
  LV: { name: 'Allegiant Stadium', title: 'Allegiant Stadium', city: 'Las Vegas, Nevada', club: 'Raiders', file: 'stadium-allegiant.js', fn: 'VEGAS3D',
    sweep: [[4.0, [-290, 128, 30, 260, 96, 0, 64], [120, 78, 14, 372, 108, 0, 50]], [3.4, [110, 14, 64, -60, 120, -200, 72], [10, 20, 70, -150, 126, -190, 70]]] },
  DAL: { name: 'AT&T Stadium', title: 'AT&T Stadium', city: 'Arlington, Texas', club: 'Cowboys', file: 'stadium-att.js', fn: 'DALLAS3D',
    sweep: [[4.0, [-310, 150, 150, 60, 120, -10, 66], [-210, 120, 150, 40, 122, 0, 52]], [3.6, [170, 16, 60, -40, 150, -40, 74], [60, 22, 74, -60, 120, -150, 72]]] },
  CHI: { name: 'Soldier Field', title: 'Soldier Field', city: 'Chicago, Illinois', club: 'Bears', file: 'stadium-soldier.js', fn: 'SOLDIER3D',
    sweep: [[4.0, [300, 150, -70, -330, 96, 60, 62], [180, 96, -30, -380, 116, -10, 48]], [3.4, [120, 14, -66, -60, 92, 210, 70], [20, 20, -72, -150, 104, 220, 68]]] },
  BUF: { name: 'Highmark Stadium', title: 'Highmark Stadium', city: 'Orchard Park, New York', club: 'Bills', file: 'stadium-highmark.js', fn: 'BUFFALO3D',
    sweep: [[4.0, [300, 150, 60, -330, 96, 0, 64], [170, 92, 30, -336, 104, 0, 46]], [3.4, [120, 14, 64, -60, 100, -210, 72], [20, 20, 70, -150, 112, -200, 70]]] },
  MIN: { name: 'U.S. Bank Stadium', title: 'U.S. Bank Stadium', city: 'Minneapolis, Minnesota', club: 'Vikings', file: 'stadium-usbank.js', fn: 'USBANK3D',
    sweep: [[4.0, [290, 140, 90, -330, 104, 0, 66], [120, 82, 40, -420, 116, 20, 52]], [3.4, [130, 14, 64, -60, 120, -150, 74], [20, 20, 70, -190, 126, -130, 70]]] },
  TB: { name: 'Raymond James Stadium', title: 'Raymond James Stadium', city: 'Tampa, Florida', club: 'Buccaneers', file: 'stadium-rayjay.js', fn: 'RAYJAY3D',
    sweep: [[4.0, [-270, 150, -120, 300, 60, 40, 60], [90, 70, 10, 316, 70, 58, 46]], [3.4, [120, 14, -64, -40, 104, 220, 70], [20, 20, -70, -140, 118, 210, 68]]] },
  IND: { name: 'Lucas Oil Stadium', title: 'Lucas Oil Stadium', city: 'Indianapolis, Indiana', club: 'Colts', file: 'stadium-lucas.js', fn: 'INDY3D',
    sweep: [[4.0, [-300, 146, 70, 300, 104, 0, 66], [-120, 84, 30, 411, 118, 4, 50]], [3.4, [120, 14, -64, -60, 130, 170, 74], [20, 20, -70, -180, 136, 160, 72]]] },
  NO: { name: 'Caesars Superdome', title: 'Caesars Superdome', city: 'New Orleans, Louisiana', club: 'Saints', file: 'stadium-superdome.js', fn: 'NOLA3D',
    sweep: [[4.0, [-290, 128, 60, 300, 90, 0, 68], [-110, 74, 40, 330, 122, 0, 54]], [3.4, [130, 14, -64, -40, 130, 180, 78], [30, 20, -70, -170, 120, 170, 74]]] },
  ARI: { name: 'State Farm Stadium', title: 'State Farm Stadium', city: 'Glendale, Arizona', club: 'Cardinals', file: 'stadium-statefarm.js', fn: 'AZ3D',
    sweep: [[4.0, [270, 122, 50, -300, 96, 0, 68], [110, 78, 40, -334, 116, 0, 54]], [3.4, [130, 14, -64, -40, 130, 180, 78], [30, 20, -70, -170, 130, 170, 74]]] },
  LAR: { name: 'SoFi Stadium', title: 'SoFi Stadium', city: 'Inglewood, California', club: 'Rams', file: 'stadium-sofi.js', fn: 'SOFIR3D',
    sweep: [[4.0, [-320, 150, 60, 60, 128, 0, 66], [-230, 112, 40, 60, 134, 0, 58]], [3.4, [120, 14, 64, -40, 128, -60, 74], [20, 20, 70, -110, 122, -130, 72]]] },
  LAC: { name: 'SoFi Stadium ', title: 'SoFi Stadium', city: 'Inglewood, California', club: 'Chargers', file: 'stadium-sofi.js', fn: 'SOFIC3D',   // the space at the end of the name tells the Chargers' dressing from the Rams'
    sweep: [[4.0, [-320, 150, 60, 60, 128, 0, 66], [-230, 112, 40, 60, 134, 0, 58]], [3.4, [120, 14, 64, -40, 128, -60, 74], [20, 20, 70, -110, 122, -130, 72]]] }
} };
if (window._gdStadiums) { try { _gdStadiums(); } catch (e) {} }
