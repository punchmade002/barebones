/* Treehouse — the daily Leaving Cert game.
 * Five "name a ..." questions a day. Rarer correct answers score more; the bear climbs by score.
 * Each answer is [canonical, tier, aliases?]. Tier 1 common · 2 uncommon · 3 rare · 4 very rare.
 * shortcut: tiers are editorial guesses, upgrade to real answer frequencies once plays are logged server-side.
 */
(function (global) {
  var BANK = [
    { s: 'Biology', q: 'Name an organelle found in a plant cell.', a: [
      ['nucleus', 1], ['chloroplast', 1], ['mitochondrion', 2, ['mitochondria']], ['vacuole', 2],
      ['ribosome', 3], ['endoplasmic reticulum', 4, ['er', 'rough er', 'smooth er']], ['Golgi apparatus', 4, ['golgi body', 'golgi']],
      ['nucleolus', 4]] },
    { s: 'Biology', q: 'Name a part of the human heart.', a: [
      ['ventricle', 1, ['left ventricle', 'right ventricle']], ['atrium', 1, ['atria', 'left atrium', 'right atrium']], ['aorta', 1],
      ['septum', 2], ['vena cava', 2, ['superior vena cava', 'inferior vena cava']], ['pulmonary artery', 2], ['pulmonary vein', 2],
      ['tricuspid valve', 3], ['bicuspid valve', 3, ['mitral valve']], ['semilunar valve', 3], ['coronary artery', 3],
      ['chordae tendineae', 4, ['heart strings']], ['SA node', 4, ['sinoatrial node', 'pacemaker']], ['AV node', 4, ['atrioventricular node']]] },
    { s: 'Biology', q: 'Name a hormone made in the human body.', a: [
      ['insulin', 1], ['adrenaline', 1, ['epinephrine']], ['testosterone', 1], ['oestrogen', 1, ['estrogen']],
      ['progesterone', 2], ['glucagon', 2], ['thyroxine', 2], ['FSH', 3, ['follicle stimulating hormone']], ['LH', 3, ['luteinising hormone', 'luteinizing hormone']],
      ['growth hormone', 3], ['oxytocin', 3], ['melatonin', 3], ['cortisol', 3], ['ADH', 4, ['antidiuretic hormone']], ['prolactin', 4],
      ['parathormone', 4, ['parathyroid hormone']], ['calcitonin', 4]] },
    { s: 'Biology', q: 'Name a human disease caused by a virus.', a: [
      ['COVID-19', 1, ['covid', 'coronavirus']], ['flu', 1, ['influenza']], ['common cold', 1, ['cold']], ['HIV', 2, ['aids']],
      ['measles', 2], ['chickenpox', 2], ['mumps', 3], ['polio', 3], ['rabies', 3], ['Ebola', 3], ['smallpox', 3],
      ['rubella', 4, ['german measles']], ['herpes', 4, ['cold sores']], ['hepatitis', 4]] },
    { s: 'Biology', q: 'Name a part of a flower.', a: [
      ['petal', 1], ['stamen', 2], ['anther', 2], ['sepal', 2], ['stigma', 2], ['ovary', 2], ['pollen', 2],
      ['filament', 3], ['carpel', 3, ['pistil']], ['style', 3], ['ovule', 3], ['receptacle', 4], ['nectary', 4]] },
    { s: 'Biology', q: 'Name a bone in the human body.', a: [
      ['femur', 1], ['skull', 1, ['cranium']], ['rib', 1], ['tibia', 2], ['humerus', 2], ['radius', 2], ['ulna', 2], ['pelvis', 2],
      ['vertebra', 2, ['vertebrae', 'spine']], ['fibula', 3], ['patella', 3, ['kneecap']], ['clavicle', 3, ['collarbone']],
      ['scapula', 3, ['shoulder blade']], ['sternum', 3], ['mandible', 3, ['jaw', 'jawbone']], ['phalanges', 3, ['phalanx']],
      ['stapes', 4, ['stirrup']], ['incus', 4, ['anvil']], ['malleus', 4, ['hammer']], ['carpals', 4], ['metatarsals', 4]] },
    { s: 'Biology', q: 'Name an enzyme.', a: [
      ['amylase', 1], ['lipase', 1], ['protease', 2], ['pepsin', 2], ['catalase', 2], ['trypsin', 3], ['maltase', 3], ['lactase', 3],
      ['sucrase', 4], ['rennin', 4], ['DNA polymerase', 4], ['DNA ligase', 4], ['ATP synthase', 4]] },
    { s: 'Chemistry', q: 'Name a noble gas.', a: [
      ['helium', 1], ['neon', 1], ['argon', 2], ['krypton', 2], ['xenon', 3], ['radon', 3], ['oganesson', 4]] },
    { s: 'Chemistry', q: 'Name an alkali metal (Group 1).', a: [
      ['sodium', 1], ['potassium', 1], ['lithium', 1], ['rubidium', 3], ['caesium', 3, ['cesium']], ['francium', 4]] },
    { s: 'Chemistry', q: 'Name a halogen.', a: [
      ['chlorine', 1], ['fluorine', 1], ['bromine', 2], ['iodine', 2], ['astatine', 4], ['tennessine', 4]] },
    { s: 'Chemistry', q: 'Name an element whose symbol doesn\'t start with the first letter of its English name.', a: [
      ['sodium', 1], ['potassium', 1], ['iron', 1], ['gold', 2], ['silver', 2], ['lead', 2], ['copper', 2],
      ['mercury', 3], ['tin', 3], ['tungsten', 4], ['antimony', 4]] },
    { s: 'Chemistry', q: 'Name a homologous series in organic chemistry.', a: [
      ['alkanes', 1], ['alkenes', 1], ['alcohols', 1], ['alkynes', 2], ['carboxylic acids', 2], ['aldehydes', 2],
      ['ketones', 3], ['esters', 3], ['haloalkanes', 4, ['halogenoalkanes']], ['amines', 4]] },
    { s: 'Physics', q: 'Name a type of electromagnetic radiation.', a: [
      ['visible light', 1, ['light']], ['X-rays', 1], ['ultraviolet', 1, ['uv']], ['radio waves', 2, ['radio']],
      ['microwaves', 2], ['infrared', 2, ['ir']], ['gamma rays', 3, ['gamma']]] },
    { s: 'Physics', q: 'Name an SI base unit.', a: [
      ['metre', 1, ['meter']], ['kilogram', 1], ['second', 1], ['ampere', 2, ['amp']], ['kelvin', 2], ['mole', 3], ['candela', 4]] },
    { s: 'Physics', q: 'Name a renewable energy source.', a: [
      ['solar', 1], ['wind', 1], ['hydroelectric', 1, ['hydro', 'hydropower']], ['tidal', 2], ['geothermal', 2],
      ['wave', 3], ['biomass', 3, ['biofuel', 'biofuels']]] },
    { s: 'Geography', q: 'Name a landform made by a river.', a: [
      ['waterfall', 1], ['meander', 1], ['oxbow lake', 2], ['delta', 2], ['floodplain', 2], ['V-shaped valley', 2],
      ['levee', 3], ['gorge', 3], ['plunge pool', 3], ['estuary', 3], ['pothole', 3],
      ['braided channel', 4], ['alluvial fan', 4], ['interlocking spurs', 4], ['rapids', 4]] },
    { s: 'Geography', q: 'Name a type of rock.', a: [
      ['granite', 1], ['limestone', 1], ['basalt', 1], ['sandstone', 2], ['marble', 2], ['slate', 2],
      ['shale', 3], ['quartzite', 3], ['chalk', 3], ['obsidian', 3], ['pumice', 3],
      ['gneiss', 4], ['schist', 4], ['coal', 4], ['conglomerate', 4], ['mudstone', 4]] },
    { s: 'Geography', q: 'Name a county in Munster.', a: [
      ['Cork', 1], ['Kerry', 1], ['Limerick', 1], ['Clare', 2], ['Tipperary', 2], ['Waterford', 2]] },
    { s: 'Geography', q: 'Name a river in Ireland.', a: [
      ['Shannon', 1], ['Liffey', 1], ['Lee', 2], ['Boyne', 2], ['Barrow', 3], ['Suir', 3], ['Nore', 3], ['Corrib', 3],
      ['Blackwater', 3], ['Erne', 3], ['Slaney', 3], ['Foyle', 3], ['Bann', 3], ['Moy', 4], ['Lagan', 4], ['Dodder', 4]] },
    { s: 'History', q: 'Name a signatory of the 1916 Proclamation.', a: [
      ['Patrick Pearse', 1, ['pearse', 'padraig pearse', 'p h pearse']], ['James Connolly', 1, ['connolly']],
      ['Thomas Clarke', 2, ['tom clarke', 'clarke']], ['Joseph Plunkett', 2, ['plunkett', 'joseph mary plunkett']],
      ['Seán Mac Diarmada', 3, ['mac diarmada', 'sean mcdermott', 'mcdermott']], ['Thomas MacDonagh', 3, ['macdonagh']],
      ['Éamonn Ceannt', 3, ['ceannt']]] },
    { s: 'History', q: 'Name someone who has been Taoiseach.', a: [
      ['Leo Varadkar', 1, ['varadkar']], ['Micheál Martin', 1, ['martin']], ['Enda Kenny', 1, ['kenny']], ['Simon Harris', 1, ['harris']],
      ['Bertie Ahern', 2, ['ahern']], ['Éamon de Valera', 2, ['de valera', 'dev']], ['Seán Lemass', 3, ['lemass']],
      ['Jack Lynch', 3, ['lynch']], ['Garret FitzGerald', 3, ['fitzgerald']], ['Charles Haughey', 3, ['haughey']],
      ['Albert Reynolds', 3, ['reynolds']], ['Brian Cowen', 3, ['cowen']], ['John Bruton', 4, ['bruton']],
      ['Liam Cosgrave', 4], ['John A. Costello', 4, ['costello', 'john costello']]] },
    { s: 'English', q: 'Name a play by Shakespeare.', a: [
      ['Macbeth', 1], ['Romeo and Juliet', 1], ['Hamlet', 1], ['King Lear', 2, ['lear']], ['Othello', 2],
      ['A Midsummer Night\'s Dream', 2, ['midsummer nights dream']], ['The Tempest', 2], ['Julius Caesar', 2],
      ['Twelfth Night', 3], ['The Merchant of Venice', 3], ['Much Ado About Nothing', 3], ['As You Like It', 3],
      ['The Taming of the Shrew', 3], ['Richard III', 4, ['richard the third']], ['Henry V', 4, ['henry the fifth']],
      ['Antony and Cleopatra', 4], ['Coriolanus', 4], ['Titus Andronicus', 4], ['The Winter\'s Tale', 4]] },
    { s: 'English', q: 'Name a literary or poetic device.', a: [
      ['metaphor', 1], ['simile', 1], ['alliteration', 1], ['personification', 2], ['onomatopoeia', 2], ['hyperbole', 2],
      ['imagery', 2], ['rhyme', 2], ['assonance', 3], ['enjambment', 3], ['oxymoron', 3], ['sibilance', 3],
      ['juxtaposition', 3], ['symbolism', 3], ['irony', 3], ['pathetic fallacy', 3],
      ['caesura', 4], ['anaphora', 4], ['consonance', 4]] },
    { s: 'Maths', q: 'Name a prime number between 50 and 100.', a: [
      ['53', 1], ['97', 1], ['59', 2], ['61', 2], ['67', 2], ['71', 2], ['73', 2], ['89', 2], ['79', 3], ['83', 3]] },
    { s: 'Maths', q: 'Name a type of quadrilateral.', a: [
      ['square', 1], ['rectangle', 1], ['rhombus', 2], ['parallelogram', 2], ['trapezium', 2, ['trapezoid']], ['kite', 2]] },
    { s: 'Maths', q: 'Name a trigonometric function.', a: [
      ['sine', 1, ['sin']], ['cosine', 1, ['cos']], ['tangent', 1, ['tan']],
      ['secant', 3, ['sec']], ['cosecant', 3, ['cosec', 'csc']], ['cotangent', 3, ['cot']]] },
    { s: 'Business', q: 'Name a source of finance for a business.', a: [
      ['bank loan', 1, ['loan']], ['overdraft', 2], ['grant', 2], ['credit card', 2], ['personal savings', 2, ['savings']],
      ['leasing', 3, ['lease']], ['hire purchase', 3], ['share capital', 3, ['shares', 'equity']], ['venture capital', 3],
      ['trade credit', 3], ['crowdfunding', 3], ['retained earnings', 4, ['retained profit', 'retained profits']],
      ['debentures', 4], ['factoring', 4], ['sale and leaseback', 4], ['accrued expenses', 4]] },
    { s: 'Business', q: 'Name a tax paid in Ireland.', a: [
      ['income tax', 1], ['VAT', 1, ['value added tax']], ['PRSI', 2], ['USC', 2, ['universal social charge']],
      ['property tax', 2, ['local property tax', 'lpt']], ['corporation tax', 2], ['capital gains tax', 3, ['cgt']],
      ['excise duty', 3, ['excise']], ['stamp duty', 3], ['carbon tax', 3],
      ['capital acquisitions tax', 4, ['inheritance tax', 'gift tax', 'cat']], ['DIRT', 4, ['deposit interest retention tax']], ['customs duty', 4]] }
  ];

  var TIER_NAMES = ['Not on the list', 'Common', 'Uncommon', 'Rare', 'Very rare'];
  var TIER_POINTS = [0, 25, 50, 75, 100];
  var TYPO_PENALTY = 10;
  var TREEHOUSE_AT = 400;      // points needed to reach the top
  var PER_DAY = 5;
  var LAUNCH = Date.UTC(2026, 11, 4);

  // 'The Cell Walls!' -> 'cellwall'. Plurals, accents, articles and spacing never cost points.
  function key(s) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/&/g, ' and ').replace(/[^a-z0-9 ]+/g, ' ').trim()
      .replace(/^(the|a|an) /, '')
      .split(/\s+/).map(function (w) { return w.length > 3 && /[^su]s$/.test(w) ? w.slice(0, -1) : w; })
      .join('');
  }

  function distance(a, b) {
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }

  // Returns { idx, typo } for the best-matching answer, or null.
  function match(question, input) {
    var k = key(input);
    if (!k) return null;
    var best = null;
    question.a.forEach(function (ans, idx) {
      [ans[0]].concat(ans[2] || []).forEach(function (form) {
        var f = key(form);
        var d = f === k ? 0 : /^\d+$/.test(f) ? Infinity : distance(f, k);
        var allowed = f.length >= 9 ? 2 : f.length >= 5 ? 1 : 0;
        if (d <= allowed && (!best || d < best.d || (d === best.d && ans[1] > question.a[best.idx][1]))) best = { idx: idx, d: d };
      });
    });
    return best && { idx: best.idx, typo: best.d > 0 };
  }

  function score(question, input) {
    var m = match(question, input);
    if (!m) return { idx: -1, typo: false, tier: 0, pts: 0 };
    var tier = question.a[m.idx][1];
    return { idx: m.idx, typo: m.typo, tier: tier, pts: Math.max(0, TIER_POINTS[tier] - (m.typo ? TYPO_PENALTY : 0)) };
  }

  function dayKey(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dayNumber(d) {
    return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - LAUNCH) / 864e5) + 1;
  }

  function rng(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // One fixed shuffle of the bank, walked five at a time, so nothing repeats until the bank runs out.
  var ORDER = (function () {
    var r = rng(1916), o = BANK.map(function (_, i) { return i; });
    for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; }
    return o;
  })();
  function questionsFor(d) {
    var n = dayNumber(d), out = [];
    for (var i = 0; i < PER_DAY; i++) out.push(ORDER[(((n - 1) * PER_DAY + i) % ORDER.length + ORDER.length) % ORDER.length]);
    return out;
  }

  global.DAILY_GAME = {
    BANK: BANK, TIER_NAMES: TIER_NAMES, TIER_POINTS: TIER_POINTS, TREEHOUSE_AT: TREEHOUSE_AT, PER_DAY: PER_DAY,
    key: key, match: match, score: score, dayKey: dayKey, dayNumber: dayNumber, questionsFor: questionsFor, rng: rng
  };
})(typeof window !== 'undefined' ? window : globalThis);
