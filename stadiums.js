// GameDay: the list of stadiums built in 3D. A new stadium needs only its own file and this one.
// file: what holds it, fn: the builder inside, sweep: the opening shots in GameDay Football ([seconds, from, to]; each is where the camera is, what it looks at, the lens)
window.GD_STADIUMS = { v: 'bp150', NFL: {
  DEN: { name: 'Empower Field', title: 'Empower Field at Mile High', city: 'Denver, Colorado', club: 'Broncos', file: 'stadium-empower.js', fn: 'EMPOWER3D',
    sweep: [[3.4, [-300, 124, 90, 200, 56, 0, 62], [-190, 84, 44, 390, 104, 30, 52]], [3.4, [130, 13, -70, -40, 96, 230, 62], [-30, 16, -76, -120, 110, 230, 66]]] },
  ATL: { name: 'Mercedes-Benz Stadium', title: 'Mercedes-Benz Stadium', city: 'Atlanta, Georgia', club: 'Falcons', file: 'stadium-mercedes.js', fn: 'MBS3D',
    sweep: [[3.4, [-150, 14, 66, 60, 205, -20, 72], [-50, 14, 52, 130, 170, -20, 68]], [3.6, [-318, 88, 40, 150, 92, -20, 76], [-150, 62, 16, 430, 92, 0, 60]]] },
  SEA: { name: 'Lumen Field', title: 'Lumen Field', city: 'Seattle, Washington', club: 'Seahawks', file: 'stadium-lumen.js', fn: 'LUMEN3D',
    sweep: [[3.6, [296, 92, 60, -240, 96, 0, 62], [150, 62, 20, -340, 128, 0, 50]], [3.4, [-120, 14, -70, 40, 130, 230, 68], [70, 18, -78, 0, 140, 230, 68]]] }
} };
if (window._gdStadiums) { try { _gdStadiums(); } catch (e) {} }
