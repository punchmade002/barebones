/* Treehouse — the daily Leaving Cert game.
 * Five "name a ..." questions a day. Rarer correct answers score more; the bear climbs by score.
 * Each answer is [canonical, tier, aliases?]. Tier 1 common · 2 uncommon · 3 rare · 4 very rare.
 * shortcut: tiers are editorial guesses, upgrade to real answer frequencies once plays are logged server-side.
 */
(function (global) {
  // Every question has a closed answer set, and every correct answer is listed. If a category can't be listed in full, it doesn't go in.
  var BANK = [
    // ---------------------------------------------------------------- Biology
    { s: 'Biology', q: 'Name one of the 20 amino acids that make up human proteins.', a: [
      ['glycine', 1], ['alanine', 2], ['lysine', 1], ['leucine', 3], ['valine', 4], ['tryptophan', 2], ['cysteine', 1], ['glutamine', 2], ['serine', 1],
      ['tyrosine', 1], ['phenylalanine', 3], ['methionine', 2], ['arginine', 2], ['histidine', 3], ['proline', 3], ['isoleucine', 4], ['threonine', 3],
      ['asparagine', 4], ['aspartic acid', 4, ['aspartate']], ['glutamic acid', 4, ['glutamate']]] },
    { s: 'Biology', q: 'Name one of the 11 organ systems of the human body.', a: [
      ['digestive system', 1, ['digestive']], ['respiratory system', 2, ['respiratory']], ['circulatory system', 2, ['circulatory', 'cardiovascular system', 'cardiovascular']],
      ['nervous system', 1, ['nervous']], ['skeletal system', 3, ['skeletal']], ['muscular system', 3, ['muscular']], ['reproductive system', 2, ['reproductive']],
      ['excretory system', 4, ['excretory', 'urinary system', 'urinary', 'renal system']], ['endocrine system', 3, ['endocrine', 'hormonal system']],
      ['immune system', 1, ['immune', 'lymphatic system', 'lymphatic']], ['integumentary system', 4, ['integumentary']]] },
    { s: 'Biology', q: 'Name an endocrine gland in the human body.', a: [
      ['pituitary gland', 1, ['pituitary', 'anterior pituitary', 'posterior pituitary', 'hypophysis']], ['thyroid gland', 1, ['thyroid']], ['adrenal gland', 1, ['adrenal', 'adrenals', 'adrenal cortex', 'adrenal medulla', 'suprarenal gland']], ['pancreas', 2, ['islets of langerhans']],
      ['ovary', 2, ['ovaries']], ['testis', 3, ['testes', 'testicles', 'testicle']], ['hypothalamus', 3], ['pineal gland', 4, ['pineal']], ['parathyroid gland', 3, ['parathyroid']],
      ['thymus', 4, ['thymus gland']], ['placenta', 2]] },
    { s: 'Biology', q: 'Name a nitrogenous base found in DNA or RNA.', a: [
      ['adenine', 1], ['thymine', 3], ['guanine', 1], ['cytosine', 2], ['uracil', 4]] },
    { s: 'Biology', q: 'Name one of the five kingdoms of living things.', a: [
      ['Animalia', 1, ['animals', 'animal']], ['Plantae', 1, ['plants', 'plant']], ['Fungi', 2, ['fungus']], ['Protista', 3, ['protists', 'protoctista']],
      ['Monera', 4, ['prokaryotae', 'prokaryotes', 'bacteria']]] },
    { s: 'Biology', q: 'Name a bone in the human arm, hand, leg or foot.', a: [
      ['femur', 1, ['thigh bone']], ['humerus', 1], ['tibia', 1, ['shin bone']], ['radius', 2], ['ulna', 1], ['fibula', 1], ['patella', 1, ['kneecap']], ['phalanges', 2, ['phalanx']],
      ['carpals', 4, ['carpal']], ['metacarpals', 3, ['metacarpal']], ['tarsals', 4, ['tarsal']], ['metatarsals', 3, ['metatarsal']],
      ['calcaneus', 2, ['heel bone']], ['talus', 2, ['astragalus', 'ankle bone']], ['navicular', 2], ['cuboid', 3], ['cuneiform', 1, ['medial cuneiform', 'intermediate cuneiform', 'lateral cuneiform']],
      ['scaphoid', 2], ['lunate', 3], ['triquetrum', 4, ['triquetral']], ['pisiform', 4], ['trapezium', 3], ['trapezoid', 2], ['capitate', 3], ['hamate', 4, ['unciform']], ['sesamoid bones', 4, ['sesamoid']]] },
    // ---------------------------------------------------------------- Chemistry
    { s: 'Chemistry', q: 'Name one of the first 20 elements of the periodic table.', a: [
      ['hydrogen', 1], ['oxygen', 1], ['carbon', 1], ['helium', 3], ['nitrogen', 2], ['sodium', 1], ['lithium', 3], ['neon', 4], ['calcium', 1], ['magnesium', 2],
      ['chlorine', 3], ['potassium', 2], ['fluorine', 4], ['argon', 4], ['sulfur', 2, ['sulphur']], ['aluminium', 3, ['aluminum']], ['silicon', 2], ['phosphorus', 3],
      ['beryllium', 4], ['boron', 4]] },
    { s: 'Chemistry', q: 'Name a noble gas.', a: [
      ['helium', 1], ['neon', 1], ['argon', 2], ['krypton', 3], ['xenon', 3], ['radon', 2], ['oganesson', 4, ['ununoctium']]] },
    { s: 'Chemistry', q: 'Name a halogen.', a: [
      ['chlorine', 1], ['fluorine', 2], ['bromine', 3], ['iodine', 1], ['astatine', 3], ['tennessine', 4, ['ununseptium']]] },
    { s: 'Chemistry', q: 'Name an alkali metal (Group 1).', a: [
      ['sodium', 1], ['potassium', 1], ['lithium', 2], ['rubidium', 3], ['caesium', 3, ['cesium']], ['francium', 4]] },
    { s: 'Chemistry', q: 'Name an alkaline earth metal (Group 2).', a: [
      ['magnesium', 1], ['calcium', 1], ['beryllium', 3], ['strontium', 4], ['barium', 2], ['radium', 3]] },
    { s: 'Chemistry', q: 'Name an element whose chemical symbol is a single letter.', a: [
      ['hydrogen', 1], ['oxygen', 1], ['carbon', 1], ['nitrogen', 1], ['potassium', 2], ['sulfur', 2, ['sulphur']], ['fluorine', 4], ['phosphorus', 2],
      ['iodine', 3], ['boron', 3], ['uranium', 3], ['tungsten', 3], ['vanadium', 4], ['yttrium', 4]] },
    { s: 'Chemistry', q: 'Name an element that exists as diatomic molecules.', a: [
      ['hydrogen', 1], ['oxygen', 1], ['nitrogen', 2], ['chlorine', 2], ['fluorine', 3], ['bromine', 4], ['iodine', 3]] },
    { s: 'Chemistry', q: 'Name an element whose symbol doesn\'t start with the first letter of its English name.', a: [
      ['sodium', 2], ['potassium', 3], ['iron', 1], ['gold', 1], ['silver', 2], ['lead', 1], ['copper', 2], ['mercury', 3], ['tin', 3], ['tungsten', 4], ['antimony', 4]] },
    { s: 'Chemistry', q: 'Name one of the first ten alkanes.', a: [
      ['methane', 1], ['ethane', 2], ['propane', 1], ['butane', 3], ['pentane', 3], ['hexane', 1], ['heptane', 3], ['octane', 2], ['nonane', 4], ['decane', 4]] },
    { s: 'Chemistry', q: 'Name a transition metal in the first row (scandium to zinc).', a: [
      ['iron', 1], ['copper', 1], ['zinc', 1], ['nickel', 2], ['cobalt', 3], ['chromium', 3], ['manganese', 3], ['titanium', 2], ['vanadium', 4], ['scandium', 4]] },
    // ---------------------------------------------------------------- Physics
    { s: 'Physics', q: 'Name one of the seven SI base units.', a: [
      ['metre', 1, ['meter']], ['kilogram', 1], ['second', 1], ['ampere', 2, ['amp']], ['kelvin', 2], ['mole', 3], ['candela', 4]] },
    { s: 'Physics', q: 'Name a region of the electromagnetic spectrum.', a: [
      ['visible light', 2, ['light', 'visible']], ['X-rays', 4], ['ultraviolet', 1, ['uv', 'ultraviolet light', 'ultraviolet radiation']], ['radio waves', 3, ['radio']], ['microwaves', 2],
      ['infrared', 1, ['ir', 'infrared light', 'infrared radiation']], ['gamma rays', 3, ['gamma']]] },
    { s: 'Physics', q: 'Name a planet in our solar system.', a: [
      ['Mars', 1], ['Jupiter', 2], ['Earth', 1], ['Saturn', 3], ['Venus', 2], ['Mercury', 2], ['Neptune', 3], ['Uranus', 4]] },
    { s: 'Physics', q: 'Name a fundamental particle in the Standard Model.', a: [
      ['electron', 1], ['photon', 1], ['up quark', 3, ['up']], ['down quark', 3, ['down']], ['Higgs boson', 2, ['higgs']], ['neutrino', 1, ['electron neutrino']],
      ['gluon', 2], ['muon', 1], ['strange quark', 2, ['strange']], ['charm quark', 4, ['charm']], ['top quark', 2, ['top']], ['bottom quark', 4, ['bottom', 'beauty']],
      ['tau', 1, ['tauon']], ['W boson', 3, ['w']], ['Z boson', 3, ['z']], ['muon neutrino', 4], ['tau neutrino', 4]] },
    { s: 'Physics', q: 'Name a colour of the rainbow.', a: [
      ['red', 1], ['blue', 2], ['green', 1], ['yellow', 2], ['orange', 3], ['violet', 3, ['purple']], ['indigo', 4]] },
    // ---------------------------------------------------------------- Geography
    { s: 'Geography', q: 'Name a county on the island of Ireland.', a: [
      ['Dublin', 2], ['Cork', 1], ['Galway', 1], ['Kerry', 1], ['Limerick', 3], ['Mayo', 1], ['Donegal', 1], ['Wicklow', 2], ['Clare', 1], ['Kildare', 2], ['Meath', 2],
      ['Wexford', 2], ['Waterford', 3], ['Tipperary', 2], ['Sligo', 3], ['Kilkenny', 3], ['Louth', 3], ['Westmeath', 4], ['Antrim', 1], ['Down', 1], ['Offaly', 4],
      ['Laois', 4], ['Carlow', 4], ['Roscommon', 4], ['Cavan', 3], ['Monaghan', 3], ['Longford', 4], ['Leitrim', 4], ['Armagh', 2], ['Tyrone', 2], ['Fermanagh', 3],
      ['Derry', 4, ['londonderry']]] },
    { s: 'Geography', q: 'Name a county in Leinster.', a: [
      ['Dublin', 1], ['Wicklow', 1], ['Kildare', 2], ['Meath', 1], ['Wexford', 2], ['Kilkenny', 3], ['Louth', 2], ['Carlow', 3], ['Laois', 4], ['Offaly', 4],
      ['Westmeath', 3], ['Longford', 4]] },
    { s: 'Geography', q: 'Name a county in Ulster.', a: [
      ['Donegal', 1], ['Antrim', 1], ['Down', 1], ['Derry', 4, ['londonderry']], ['Armagh', 2], ['Tyrone', 2], ['Cavan', 3], ['Monaghan', 4], ['Fermanagh', 3]] },
    { s: 'Geography', q: 'Name a city on the island of Ireland.', a: [
      ['Dublin', 1], ['Cork', 1], ['Galway', 2], ['Belfast', 1], ['Limerick', 2], ['Waterford', 3], ['Derry', 2, ['londonderry']], ['Kilkenny', 3],
      ['Armagh', 3], ['Newry', 4], ['Lisburn', 4], ['Bangor', 4]] },
    { s: 'Geography', q: 'Name a country in the EU.', a: [
      ['France', 1], ['Germany', 1], ['Spain', 1], ['Italy', 1], ['Ireland', 1, ['republic of ireland']], ['Portugal', 2], ['Belgium', 2], ['Netherlands', 1, ['holland']],
      ['Poland', 2], ['Greece', 1], ['Austria', 2], ['Sweden', 2], ['Denmark', 2], ['Finland', 3], ['Czechia', 3, ['czech republic']], ['Hungary', 2], ['Romania', 3],
      ['Croatia', 3], ['Luxembourg', 3], ['Bulgaria', 3], ['Slovakia', 4], ['Slovenia', 4], ['Lithuania', 4], ['Latvia', 4], ['Estonia', 4], ['Cyprus', 3], ['Malta', 4]] },
    { s: 'Geography', q: 'Name the capital city of an EU country.', a: [
      ['Paris', 1], ['Berlin', 1], ['Madrid', 2], ['Rome', 1, ['roma']], ['Dublin', 1], ['Lisbon', 3, ['lisboa']], ['Brussels', 1, ['bruxelles']], ['Amsterdam', 1],
      ['Vienna', 1, ['wien']], ['Athens', 1, ['athina']], ['Copenhagen', 2, ['kobenhavn']], ['Stockholm', 2], ['Warsaw', 2, ['warszawa']], ['Prague', 2, ['praha']], ['Budapest', 3],
      ['Helsinki', 3], ['Luxembourg', 2, ['luxembourg city']], ['Bucharest', 3, ['bucuresti']], ['Zagreb', 3], ['Sofia', 3], ['Valletta', 4], ['Nicosia', 4], ['Bratislava', 4],
      ['Ljubljana', 4], ['Vilnius', 4], ['Riga', 3], ['Tallinn', 4]] },
    { s: 'Geography', q: 'Name a country that borders Germany.', a: [
      ['France', 1], ['Poland', 1], ['Austria', 2], ['Netherlands', 1, ['holland']], ['Belgium', 3], ['Switzerland', 2], ['Denmark', 3], ['Czechia', 4, ['czech republic']],
      ['Luxembourg', 4]] },
    { s: 'Geography', q: 'Name a country in South America.', a: [
      ['Brazil', 1], ['Argentina', 1], ['Chile', 1], ['Peru', 2], ['Colombia', 2], ['Venezuela', 2], ['Ecuador', 3], ['Bolivia', 3], ['Uruguay', 3], ['Paraguay', 4],
      ['Guyana', 4], ['Suriname', 4, ['surinam']]] },
    { s: 'Geography', q: 'Name a continent.', a: [
      ['Europe', 1], ['Asia', 2], ['Africa', 1], ['North America', 3], ['South America', 3], ['Australia', 2, ['oceania', 'australasia']], ['Antarctica', 4, ['Antarctic']]] },
    { s: 'Geography', q: 'Name one of the five oceans.', a: [
      ['Atlantic', 2, ['atlantic ocean']], ['Pacific', 1, ['pacific ocean']], ['Indian', 1, ['indian ocean']], ['Arctic', 3, ['arctic ocean']],
      ['Southern', 4, ['southern ocean', 'antarctic ocean', 'antarctic']]] },
    { s: 'Geography', q: 'Name a country in the G7.', a: [
      ['USA', 1, ['united states', 'america', 'us', 'united states of america']], ['UK', 4, ['united kingdom', 'britain', 'great britain']], ['Germany', 2], ['France', 1], ['Japan', 3],
      ['Italy', 3], ['Canada', 2]] },
    // ---------------------------------------------------------------- History
    { s: 'History', q: 'Name a signatory of the 1916 Proclamation.', a: [
      ['Patrick Pearse', 1, ['pearse', 'padraig pearse', 'p h pearse', 'padraic pearse', 'patrick henry pearse']], ['James Connolly', 1, ['connolly']],
      ['Thomas Clarke', 2, ['tom clarke', 'clarke']], ['Joseph Plunkett', 3, ['plunkett', 'joseph mary plunkett']],
      ['Seán Mac Diarmada', 4, ['mac diarmada', 'sean mcdermott', 'mcdermott']], ['Thomas MacDonagh', 2, ['macdonagh', 'tomas macdonagh']], ['Éamonn Ceannt', 3, ['ceannt', 'eamonn kent', 'edward kent']]] },
    { s: 'History', q: 'Name someone who has been Taoiseach.', a: [
      ['Leo Varadkar', 1, ['varadkar']], ['Micheál Martin', 1, ['martin']], ['Enda Kenny', 1, ['kenny']], ['Simon Harris', 1, ['harris']],
      ['Bertie Ahern', 1, ['ahern']], ['Éamon de Valera', 2, ['de valera', 'dev']], ['Seán Lemass', 3, ['lemass']], ['Jack Lynch', 1, ['lynch', 'john lynch']],
      ['Garret FitzGerald', 2, ['fitzgerald']], ['Charles Haughey', 1, ['haughey', 'charlie haughey']], ['Albert Reynolds', 2, ['reynolds']], ['Brian Cowen', 3, ['cowen']],
      ['John Bruton', 3, ['bruton']], ['Liam Cosgrave', 4, ['cosgrave']], ['John A. Costello', 4, ['costello', 'john costello']]] },
    { s: 'History', q: 'Name someone who has been President of Ireland.', a: [
      ['Michael D. Higgins', 1, ['michael d higgins', 'higgins', 'michael higgins']], ['Mary Robinson', 1, ['robinson']], ['Mary McAleese', 3, ['mcaleese']],
      ['Catherine Connolly', 2, ['connolly']], ['Éamon de Valera', 2, ['de valera', 'dev']], ['Douglas Hyde', 1, ['hyde', 'dubhghlas de hide', 'de hide']], ['Patrick Hillery', 3, ['hillery', 'paddy hillery', 'padraig hillery']],
      ['Erskine Childers', 2, ['erskine h childers', 'childers']], ['Seán T. O\'Kelly', 4, ['sean t okelly', 'okelly']], ['Cearbhall Ó Dálaigh', 4, ['o dalaigh', 'cearbhall o dalaigh']]] },
    { s: 'History', q: 'Name someone who has been President of the United States.', a: [
      ['Donald Trump', 1, ['trump']], ['Joe Biden', 1, ['biden']], ['Barack Obama', 1, ['obama']], ['Abraham Lincoln', 1, ['lincoln', 'abe lincoln']], ['George Washington', 1, ['washington']],
      ['John F. Kennedy', 1, ['jfk', 'kennedy', 'john kennedy']], ['George W. Bush', 1, ['bush', 'george bush', 'george bush junior', 'bush junior']], ['Bill Clinton', 1, ['clinton', 'william clinton', 'william jefferson clinton']], ['Ronald Reagan', 1, ['reagan']],
      ['Franklin D. Roosevelt', 2, ['fdr', 'franklin roosevelt', 'roosevelt']], ['Richard Nixon', 2, ['nixon']], ['Thomas Jefferson', 1, ['jefferson']],
      ['Theodore Roosevelt', 1, ['teddy roosevelt']], ['Jimmy Carter', 2, ['carter', 'james earl carter']], ['Harry Truman', 2, ['truman']], ['Dwight Eisenhower', 3, ['eisenhower', 'ike']],
      ['Lyndon B. Johnson', 2, ['lbj', 'lyndon johnson', 'johnson']], ['George H. W. Bush', 2, ['bush senior', 'george hw bush', 'george bush senior']], ['Gerald Ford', 3, ['ford']],
      ['Woodrow Wilson', 1, ['wilson']], ['John Adams', 2, ['adams']], ['James Madison', 1, ['madison']], ['James Monroe', 3, ['monroe']], ['Andrew Jackson', 2, ['jackson']],
      ['Ulysses S. Grant', 2, ['grant', 'ulysses grant']], ['Herbert Hoover', 2, ['hoover']], ['Calvin Coolidge', 3, ['coolidge']], ['William McKinley', 3, ['mckinley']],
      ['John Quincy Adams', 2], ['James K. Polk', 4, ['polk', 'james polk']], ['Andrew Johnson', 3], ['Chester A. Arthur', 4, ['chester arthur', 'arthur']],
      ['Grover Cleveland', 3, ['cleveland']], ['William Howard Taft', 3, ['taft', 'william taft']], ['Warren G. Harding', 4, ['harding', 'warren harding']],
      ['Martin Van Buren', 3, ['van buren']], ['William Henry Harrison', 4, ['harrison']], ['John Tyler', 4, ['tyler']], ['Zachary Taylor', 3, ['taylor']],
      ['Millard Fillmore', 4, ['fillmore']], ['Franklin Pierce', 4, ['pierce']], ['James Buchanan', 3, ['buchanan']], ['Rutherford B. Hayes', 4, ['hayes']],
      ['James A. Garfield', 4, ['garfield', 'james garfield']], ['Benjamin Harrison', 4]] },
    { s: 'History', q: 'Name one of the six founding members of the EEC (1957).', a: [
      ['France', 1], ['West Germany', 1, ['germany']], ['Italy', 1], ['Belgium', 3], ['Netherlands', 2, ['holland']], ['Luxembourg', 4]] },
    { s: 'History', q: 'Name a permanent member of the UN Security Council.', a: [
      ['USA', 1, ['united states', 'america', 'us']], ['Russia', 3, ['russian federation', 'soviet union', 'ussr']], ['China', 1, ['peoples republic of china', 'prc']], ['UK', 4, ['united kingdom', 'britain', 'great britain']],
      ['France', 2]] },
    { s: 'History', q: 'Name a Tudor monarch of England.', a: [
      ['Henry VIII', 1, ['henry the eighth', 'henry 8', 'henry the 8th']], ['Elizabeth I', 1, ['elizabeth the first', 'elizabeth 1', 'elizabeth', 'queen elizabeth i', 'elizabeth tudor']], ['Mary I', 3, ['mary the first', 'mary 1', 'bloody mary', 'mary', 'mary tudor']],
      ['Henry VII', 2, ['henry the seventh', 'henry 7', 'henry tudor', 'henry the 7th']], ['Edward VI', 3, ['edward the sixth', 'edward 6', 'edward the 6th']], ['Lady Jane Grey', 4, ['jane grey']]] },
    // ---------------------------------------------------------------- English
    { s: 'English', q: 'Name a play by Shakespeare.', a: [
      ['Macbeth', 1], ['Romeo and Juliet', 1], ['Hamlet', 1], ['King Lear', 1, ['lear']], ['Othello', 1], ['A Midsummer Night\'s Dream', 3, ['midsummer nights dream']],
      ['The Tempest', 1], ['Julius Caesar', 1], ['Twelfth Night', 2], ['The Merchant of Venice', 2], ['Much Ado About Nothing', 3], ['As You Like It', 3],
      ['The Taming of the Shrew', 3], ['Richard III', 2, ['richard the third', 'richard 3']], ['Henry V', 2, ['henry the fifth', 'henry 5']], ['Antony and Cleopatra', 3], ['Coriolanus', 2],
      ['Titus Andronicus', 4], ['The Winter\'s Tale', 3], ['Henry IV', 1, ['henry the fourth', 'henry iv part 1', 'henry iv part 2', 'henry 4']],
      ['Henry VI', 2, ['henry the sixth', 'henry vi part 1', 'henry vi part 2', 'henry vi part 3', 'henry 6']], ['Henry VIII', 1, ['henry the eighth', 'henry 8']],
      ['Richard II', 2, ['richard the second', 'richard 2']], ['King John', 2], ['Measure for Measure', 3], ['All\'s Well That Ends Well', 4], ['The Comedy of Errors', 4],
      ['The Two Gentlemen of Verona', 4], ['Love\'s Labour\'s Lost', 4], ['The Merry Wives of Windsor', 4], ['Troilus and Cressida', 3], ['Timon of Athens', 4],
      ['Pericles', 4, ['pericles prince of tyre']], ['Cymbeline', 3], ['The Two Noble Kinsmen', 4], ['Edward III', 2]] },
    // ---------------------------------------------------------------- Maths
    { s: 'Maths', q: 'Name a prime number under 100.', a: [
      ['2', 1], ['3', 1], ['5', 1], ['7', 1], ['11', 1], ['13', 1], ['17', 1], ['19', 2], ['23', 2], ['29', 2], ['31', 2], ['37', 2], ['41', 2], ['43', 3], ['47', 3],
      ['53', 3], ['59', 3], ['61', 3], ['67', 3], ['71', 4], ['73', 4], ['79', 4], ['83', 4], ['89', 4], ['97', 4]] },
    { s: 'Maths', q: 'Name a factor of 360.', a: [
      ['1', 1], ['2', 1], ['10', 2], ['360', 1], ['3', 1], ['4', 1], ['5', 1], ['6', 1], ['9', 2], ['12', 2], ['180', 4], ['90', 4], ['8', 2], ['15', 2], ['18', 3],
      ['20', 2], ['30', 3], ['36', 4], ['40', 3], ['60', 3], ['120', 4], ['24', 3], ['45', 3], ['72', 4]] },
    { s: 'Maths', q: 'Name a square number between 1 and 200.', a: [
      ['4', 1], ['9', 1], ['16', 1], ['25', 2], ['100', 2], ['1', 1], ['36', 2], ['49', 3], ['64', 3], ['81', 3], ['144', 4], ['121', 3], ['169', 4], ['196', 4]] },
    { s: 'Maths', q: 'Name a cube number under 1000.', a: [
      ['8', 1], ['27', 1], ['1', 1], ['64', 2], ['125', 2], ['216', 3], ['343', 3], ['512', 4], ['729', 4]] },
    { s: 'Maths', q: 'Name a Fibonacci number under 1000.', a: [
      ['1', 1], ['2', 1], ['3', 1], ['5', 1], ['8', 2], ['13', 2], ['21', 2], ['34', 3], ['55', 3], ['89', 3], ['144', 3], ['0', 2], ['233', 4], ['377', 4], ['610', 4], ['987', 4]] },
    { s: 'Maths', q: 'Name a regular polygon with 12 or fewer sides.', a: [
      ['square', 1, ['regular quadrilateral']], ['equilateral triangle', 2, ['triangle', 'regular triangle']], ['hexagon', 1, ['regular hexagon']], ['pentagon', 1, ['regular pentagon']], ['octagon', 2, ['regular octagon']],
      ['decagon', 3], ['heptagon', 3, ['septagon']], ['nonagon', 4, ['enneagon']], ['dodecagon', 3], ['hendecagon', 4, ['undecagon']]] },
    { s: 'Maths', q: 'Name one of the five Platonic solids.', a: [
      ['cube', 1, ['hexahedron']], ['tetrahedron', 1], ['octahedron', 2], ['dodecahedron', 4], ['icosahedron', 3]] },
    { s: 'Maths', q: 'Name one of the six trigonometric functions.', a: [
      ['sine', 1, ['sin']], ['cosine', 2, ['cos']], ['tangent', 1, ['tan']], ['secant', 3, ['sec']], ['cosecant', 4, ['cosec', 'csc']], ['cotangent', 3, ['cot']]] },
    // ---------------------------------------------------------------- Home Ec, PE, Art
    { s: 'Home Economics', q: 'Name one of the 14 allergens food businesses must declare.', a: [
      ['peanuts', 1, ['peanut']], ['milk', 1, ['dairy']], ['eggs', 1, ['egg']], ['gluten', 2, ['cereals containing gluten', 'wheat', 'rye', 'barley', 'oats', 'spelt']], ['tree nuts', 1, ['nuts', 'almonds', 'hazelnuts', 'walnuts', 'cashews', 'pecans', 'brazil nuts', 'pistachios', 'macadamia nuts']],
      ['fish', 3], ['shellfish', 2, ['crustaceans', 'crustacean']], ['soya', 3, ['soy', 'soybeans', 'soya beans', 'soybean']], ['sesame', 3, ['sesame seeds']], ['molluscs', 2, ['mollusc']],
      ['mustard', 4], ['celery', 4, ['celeriac']], ['sulphites', 3, ['sulfites', 'sulphur dioxide', 'sulfur dioxide']], ['lupin', 4, ['lupine']]] },
    { s: 'Home Economics', q: 'Name one of the 13 vitamins.', a: [
      ['vitamin C', 1, ['c', 'ascorbic acid']], ['vitamin D', 1, ['d', 'calciferol', 'cholecalciferol', 'ergocalciferol']], ['vitamin A', 1, ['a', 'retinol']], ['vitamin B12', 3, ['b12', 'cobalamin', 'cyanocobalamin']],
      ['vitamin E', 2, ['e', 'tocopherol']], ['vitamin K', 2, ['k', 'phylloquinone', 'menaquinone']], ['folate', 1, ['folic acid', 'vitamin b9', 'b9', 'folacin']], ['thiamine', 3, ['vitamin b1', 'b1', 'thiamin']],
      ['riboflavin', 4, ['vitamin b2', 'b2']], ['niacin', 3, ['vitamin b3', 'b3', 'nicotinic acid', 'nicotinamide']], ['vitamin B6', 4, ['b6', 'pyridoxine']], ['biotin', 2, ['vitamin b7', 'b7', 'vitamin h']],
      ['pantothenic acid', 4, ['vitamin b5', 'b5']]] },
    { s: 'PE', q: 'Name one of the 11 components of fitness.', a: [
      ['speed', 1], ['strength', 1, ['muscular strength']], ['flexibility', 1], ['agility', 2], ['balance', 2], ['power', 2], ['coordination', 2, ['co-ordination']],
      ['cardiovascular endurance', 2, ['aerobic endurance', 'cardiorespiratory endurance', 'stamina', 'endurance', 'cardiovascular fitness', 'cardiorespiratory fitness', 'aerobic fitness']], ['muscular endurance', 3], ['reaction time', 3],
      ['body composition', 4]] },
    { s: 'Art', q: 'Name a colour on the 12-part colour wheel.', a: [
      ['red', 1], ['blue', 1], ['yellow', 2], ['green', 1], ['orange', 2], ['purple', 2, ['violet']], ['red-orange', 3, ['vermilion', 'orange-red']], ['yellow-orange', 4, ['amber', 'orange-yellow']],
      ['yellow-green', 3, ['chartreuse', 'lime', 'green-yellow']], ['blue-green', 3, ['teal', 'turquoise', 'green-blue']], ['blue-violet', 4, ['blue-purple', 'indigo', 'violet-blue', 'purple-blue']], ['red-violet', 4, ['red-purple', 'magenta', 'violet-red', 'purple-red']]] },
    // ---------------------------------------------------------------- PE (more)
    { s: 'PE', q: 'Name a sport (or discipline) at the Paris 2024 Olympics.', a: [
      ['athletics', 2, ['track and field', 'running', 'sprinting']], ['swimming', 1], ['football', 1, ['soccer']], ['boxing', 1], ['basketball', 1], ['tennis', 1],
      ['gymnastics', 2, ['artistic gymnastics']], ['rugby sevens', 4, ['rugby', 'rugby 7s']], ['hockey', 1, ['field hockey']], ['rowing', 2], ['cycling', 1, ['road cycling', 'track cycling']],
      ['diving', 1], ['volleyball', 2], ['beach volleyball', 3], ['golf', 1], ['sailing', 1], ['judo', 2], ['badminton', 2], ['table tennis', 3, ['ping pong']],
      ['fencing', 3], ['archery', 2], ['equestrian', 2, ['horse riding', 'showjumping', 'dressage', 'eventing']], ['canoeing', 2, ['canoe sprint', 'kayaking', 'kayak']],
      ['canoe slalom', 4, ['kayak slalom']], ['handball', 4], ['shooting', 3], ['weightlifting', 3], ['wrestling', 1], ['taekwondo', 3], ['triathlon', 3], ['water polo', 3],
      ['skateboarding', 3], ['surfing', 2], ['sport climbing', 4, ['climbing']], ['BMX', 3, ['bmx racing', 'bmx freestyle']], ['mountain biking', 3, ['mountain bike']],
      ['trampoline', 3, ['trampolining']], ['rhythmic gymnastics', 4], ['breaking', 4, ['breakdancing', 'breakdance']], ['modern pentathlon', 4, ['pentathlon']],
      ['artistic swimming', 4, ['synchronised swimming', 'synchronized swimming']], ['marathon swimming', 4, ['open water swimming']], ['3x3 basketball', 4, ['3 on 3 basketball', '3x3']]] },
    { s: 'PE', q: 'Name a sport played under the GAA or its sister associations.', a: [
      ['Gaelic football', 1, ['football', 'gaa football']], ['hurling', 1], ['camogie', 2], ['ladies\' football', 2, ['ladies gaelic football', 'womens gaelic football', 'womens football']], ['handball', 3, ['gaelic handball']],
      ['rounders', 4, ['gaelic rounders']]] },
    { s: 'PE', q: 'Name a county that has won the All-Ireland Senior Football Championship.', a: [
      ['Kerry', 1], ['Dublin', 1], ['Tyrone', 2], ['Mayo', 2], ['Galway', 2], ['Donegal', 2], ['Armagh', 2], ['Cork', 2], ['Meath', 2], ['Down', 3], ['Offaly', 3],
      ['Kildare', 3], ['Derry', 3], ['Cavan', 3], ['Wexford', 4], ['Tipperary', 4], ['Louth', 4], ['Roscommon', 4], ['Limerick', 4]] },
    { s: 'PE', q: 'Name a county that has won the All-Ireland Senior Hurling Championship.', a: [
      ['Kilkenny', 1], ['Cork', 1], ['Tipperary', 1], ['Limerick', 1], ['Clare', 2], ['Galway', 2], ['Wexford', 2], ['Waterford', 3], ['Offaly', 3], ['Dublin', 4],
      ['London', 4], ['Laois', 4], ['Kerry', 4]] },
    { s: 'PE', q: 'Name a muscle in the quadriceps or hamstring group.', a: [
      ['rectus femoris', 1], ['biceps femoris', 2], ['vastus lateralis', 1], ['vastus medialis', 3], ['semitendinosus', 2], ['semimembranosus', 3], ['vastus intermedius', 4]] },
    { s: 'PE', q: 'Name a type of synovial joint.', a: [
      ['ball and socket', 1, ['ball and socket joint']], ['hinge', 1, ['hinge joint']], ['pivot', 2, ['pivot joint']], ['gliding', 3, ['plane', 'gliding joint', 'plane joint']],
      ['saddle', 3, ['saddle joint']], ['condyloid', 4, ['ellipsoid', 'condyloid joint', 'ellipsoidal']]] },
    { s: 'PE', q: 'Name a movement that can happen at a joint.', a: [
      ['flexion', 1], ['extension', 1], ['abduction', 2], ['adduction', 2], ['rotation', 2, ['medial rotation', 'lateral rotation', 'internal rotation', 'external rotation']],
      ['circumduction', 3], ['hyperextension', 3], ['pronation', 3], ['supination', 3], ['dorsiflexion', 3, ['dorsi flexion']], ['plantar flexion', 3, ['plantarflexion']],
      ['inversion', 4], ['eversion', 4], ['lateral flexion', 4], ['elevation', 4], ['depression', 4], ['protraction', 4], ['retraction', 4], ['opposition', 4],
      ['horizontal abduction', 4], ['horizontal adduction', 4], ['horizontal flexion', 4], ['horizontal extension', 4], ['radial deviation', 4], ['ulnar deviation', 4]] },
    { s: 'PE', q: 'Name a type of muscle contraction.', a: [
      ['isotonic', 3, ['isotonic contraction']], ['isometric', 1, ['isometric contraction']], ['concentric', 2, ['concentric contraction']], ['eccentric', 1, ['eccentric contraction']], ['isokinetic', 4, ['isokinetic contraction']]] },
    { s: 'PE', q: 'Name a city that has hosted the Summer Olympics.', a: [
      ['London', 1], ['Paris', 1], ['Tokyo', 2], ['Beijing', 1], ['Los Angeles', 2, ['la']], ['Athens', 2], ['Sydney', 1], ['Rio de Janeiro', 4, ['rio']],
      ['Barcelona', 3], ['Atlanta', 2], ['Moscow', 2], ['Seoul', 1], ['Berlin', 1], ['Rome', 3, ['roma']], ['Mexico City', 3], ['Munich', 1, ['munchen']], ['Montreal', 3],
      ['Amsterdam', 4], ['Stockholm', 4], ['Helsinki', 3], ['Melbourne', 3], ['Antwerp', 4, ['antwerpen']], ['St Louis', 4, ['saint louis']]] },
    { s: 'PE', q: 'Name a country that has won the men\'s FIFA World Cup.', a: [
      ['Brazil', 1], ['Argentina', 1], ['Germany', 1, ['west germany']], ['France', 1], ['Italy', 2], ['Spain', 2], ['England', 3], ['Uruguay', 4]] },
    { s: 'PE', q: 'Name a team in the men\'s Six Nations rugby championship.', a: [
      ['Ireland', 1], ['England', 1], ['France', 1], ['Wales', 2], ['Scotland', 2], ['Italy', 3]] },
    // ---------------------------------------------------------------- Biology (more)
    { s: 'Biology', q: 'Name one of the four chambers or four valves of the human heart.', a: [
      ['left ventricle', 1], ['right ventricle', 2], ['left atrium', 3, ['left auricle']], ['right atrium', 2, ['right auricle']],
      ['tricuspid valve', 3, ['tricuspid', 'right atrioventricular valve', 'right av valve']], ['bicuspid valve', 4, ['mitral valve', 'bicuspid', 'mitral', 'left atrioventricular valve', 'left av valve']], ['aortic valve', 1, ['aortic semilunar valve']],
      ['pulmonary valve', 4, ['pulmonary semilunar valve', 'pulmonic valve']]] },
    { s: 'Biology', q: 'Name a stage of the cell cycle or of mitosis.', a: [
      ['prophase', 2], ['metaphase', 1], ['anaphase', 2], ['telophase', 3], ['interphase', 1], ['cytokinesis', 2], ['prometaphase', 4],
      ['G1 phase', 3, ['g1', 'gap 1', 'gap 1 phase']], ['S phase', 1, ['synthesis phase']], ['G2 phase', 4, ['g2', 'gap 2', 'gap 2 phase']], ['G0 phase', 4, ['g0', 'gap 0 phase']], ['M phase', 3, ['mitosis', 'mitotic phase']]] },
    { s: 'Biology', q: 'Name a component of blood (including the types of white blood cell).', a: [
      ['plasma', 1], ['red blood cells', 2, ['erythrocytes', 'red cells', 'rbc', 'red blood corpuscles', 'red corpuscles']], ['white blood cells', 3, ['leucocytes', 'leukocytes', 'white cells', 'wbc', 'white blood corpuscles', 'white corpuscles']],
      ['platelets', 1, ['thrombocytes']], ['lymphocytes', 1, ['t cells', 'b cells', 't lymphocytes', 'b lymphocytes']], ['phagocytes', 3], ['neutrophils', 2], ['monocytes', 2], ['eosinophils', 3], ['basophils', 4], ['granulocytes', 4], ['agranulocytes', 4]] },
    { s: 'Biology', q: 'Name a hormone released by the pituitary gland.', a: [
      ['growth hormone', 1, ['gh', 'somatotropin', 'hgh', 'human growth hormone', 'somatotrophin']], ['FSH', 3, ['follicle stimulating hormone']], ['LH', 1, ['luteinising hormone', 'luteinizing hormone', 'icsh', 'interstitial cell stimulating hormone']],
      ['ADH', 3, ['antidiuretic hormone', 'vasopressin', 'arginine vasopressin']], ['TSH', 2, ['thyroid stimulating hormone', 'thyrotropin', 'thyrotrophin']], ['prolactin', 3], ['oxytocin', 1],
      ['ACTH', 2, ['adrenocorticotropic hormone', 'corticotropin', 'corticotrophin', 'adrenocorticotrophic hormone']], ['MSH', 4, ['melanocyte stimulating hormone']], ['beta-endorphin', 4, ['endorphin', 'endorphins', 'beta endorphin']]] },
    // ---------------------------------------------------------------- Physics (more)
    { s: 'Physics', q: 'Name a type of radioactive decay.', a: [
      ['alpha decay', 1, ['alpha', 'alpha emission', 'alpha radiation', 'alpha particle emission']], ['beta decay', 1, ['beta', 'beta minus', 'beta emission', 'beta minus decay', 'beta radiation']], ['gamma decay', 1, ['gamma', 'gamma emission', 'gamma radiation']],
      ['positron emission', 3, ['beta plus', 'beta plus decay', 'positron decay']], ['electron capture', 3, ['k capture']], ['neutron emission', 3], ['proton emission', 4],
      ['spontaneous fission', 4], ['cluster decay', 4], ['internal conversion', 4], ['double beta decay', 4]] },
    { s: 'Physics', q: 'Name one of the 22 SI derived units with a special name.', a: [
      ['newton', 1], ['joule', 1], ['watt', 1], ['volt', 1], ['hertz', 2], ['pascal', 2], ['ohm', 2], ['coulomb', 2], ['tesla', 3], ['farad', 3], ['weber', 3], ['henry', 3],
      ['becquerel', 3], ['degree Celsius', 3, ['celsius', 'degrees celsius', '°C']], ['radian', 3], ['siemens', 4], ['lumen', 4], ['lux', 4], ['gray', 4], ['sievert', 4],
      ['steradian', 4], ['katal', 4]] },
    { s: 'Physics', q: 'Name an SI prefix (like kilo- or milli-).', a: [
      ['kilo', 1], ['milli', 1], ['centi', 1], ['mega', 1], ['micro', 1], ['nano', 2], ['giga', 2], ['deci', 2], ['tera', 2], ['pico', 3], ['hecto', 3], ['deca', 3, ['deka']],
      ['femto', 3], ['peta', 3], ['exa', 4], ['atto', 4], ['zetta', 4], ['zepto', 4], ['yotta', 4], ['yocto', 4], ['ronna', 4], ['ronto', 4], ['quetta', 4], ['quecto', 4]] },
    { s: 'Physics', q: 'Name one of the five officially recognised dwarf planets.', a: [
      ['Pluto', 1], ['Ceres', 1], ['Eris', 2], ['Makemake', 3], ['Haumea', 4]] },
    { s: 'Physics', q: 'Name a primary or secondary colour of light.', a: [
      ['red', 1], ['green', 1], ['blue', 2], ['yellow', 3], ['cyan', 4], ['magenta', 3]] },
    // ---------------------------------------------------------------- History (more)
    { s: 'History', q: 'Name one of the ten countries that joined the EU in 2004.', a: [
      ['Poland', 1], ['Hungary', 1], ['Czechia', 2, ['czech republic']], ['Lithuania', 2], ['Latvia', 4], ['Estonia', 3], ['Slovakia', 4], ['Slovenia', 3],
      ['Malta', 3], ['Cyprus', 1]] },
    { s: 'History', q: 'Name a British monarch who reigned at any point since 1900.', a: [
      ['Elizabeth II', 1, ['elizabeth the second', 'queen elizabeth ii', 'queen elizabeth', 'elizabeth', 'elizabeth 2']], ['Charles III', 1, ['charles the third', 'king charles iii', 'king charles', 'charles', 'charles 3']],
      ['George VI', 2, ['george the sixth', 'george 6']], ['Victoria', 2, ['queen victoria']], ['George V', 3, ['george the fifth', 'george 5']], ['Edward VIII', 3, ['edward the eighth', 'edward 8']],
      ['Edward VII', 4, ['edward the seventh', 'edward 7']]] },
    { s: 'History', q: 'Name a country in the Triple Entente or the Triple Alliance before World War I.', a: [
      ['Germany', 1, ['german empire']], ['Britain', 2, ['uk', 'united kingdom', 'great britain', 'england']], ['France', 1], ['Russia', 3, ['russian empire']], ['Austria-Hungary', 4, ['austria hungary', 'austria', 'austro-hungarian empire', 'austro-hungary']],
      ['Italy', 3]] },
    { s: 'History', q: 'Name someone who has been First Minister of Northern Ireland.', a: [
      ['Arlene Foster', 1, ['foster']], ['Michelle O\'Neill', 1, ['oneill', 'michelle oneill']], ['Ian Paisley', 1, ['paisley']], ['David Trimble', 2, ['trimble']],
      ['Peter Robinson', 2, ['robinson']], ['Paul Givan', 3, ['givan']], ['Reg Empey', 4, ['empey']]] },
    // ---------------------------------------------------------------- Maths (more)
    { s: 'Maths', q: 'Name a triangular number under 100.', a: [
      ['1', 1], ['3', 1], ['6', 1], ['10', 1], ['15', 2], ['21', 2], ['28', 2], ['36', 3], ['45', 3], ['55', 3], ['66', 4], ['78', 4], ['91', 4]] },
    { s: 'Maths', q: 'Name a power of 2 from 1 to 1024.', a: [
      ['2', 1], ['4', 1], ['8', 2], ['16', 2], ['32', 2], ['64', 3], ['1', 1], ['128', 3], ['256', 3], ['512', 4], ['1024', 4]] },
    { s: 'Maths', q: 'Name a multiple of 7 between 50 and 100.', a: [
      ['56', 1], ['63', 2], ['70', 1], ['77', 2], ['84', 3], ['91', 4], ['98', 3]] },
    // ---------------------------------------------------------------- English (more)
    { s: 'English', q: 'Name a character in Macbeth.', a: [
      ['Macbeth', 1], ['Lady Macbeth', 1], ['Banquo', 1, ['banquos ghost', 'ghost of banquo']], ['Duncan', 1, ['king duncan']], ['Macduff', 2], ['the witches', 2, ['witches', 'weird sisters', 'three witches', 'first witch', 'second witch', 'third witch', 'witch']],
      ['Malcolm', 2], ['Fleance', 2], ['Donalbain', 3], ['Lady Macduff', 3], ['Ross', 3], ['Lennox', 3], ['Hecate', 3], ['the Porter', 3, ['porter']], ['Siward', 4, ['old siward']],
      ['Young Siward', 4], ['Seyton', 4], ['Angus', 4], ['Menteith', 4], ['Caithness', 4], ['Macduff\'s son', 4, ['young macduff']], ['the Doctor', 4, ['doctor']],
      ['the Gentlewoman', 4, ['gentlewoman']], ['the murderers', 4, ['murderers', 'murderer']], ['the Old Man', 4, ['old man']], ['the Captain', 4, ['captain', 'sergeant', 'bloody sergeant']], ['the Apparitions', 4, ['apparitions', 'apparition']], ['the Messenger', 4, ['messenger']], ['the Servants', 4, ['servant']]] },
    { s: 'English', q: 'Name a character in Hamlet.', a: [
      ['Hamlet', 1, ['prince hamlet']], ['Ophelia', 1], ['Claudius', 1, ['king claudius']], ['Gertrude', 1, ['queen gertrude']], ['Polonius', 2], ['Laertes', 2], ['Horatio', 2], ['the Ghost', 2, ['ghost', 'king hamlet', 'old hamlet']],
      ['Rosencrantz', 3], ['Guildenstern', 3], ['Fortinbras', 3], ['Yorick', 3], ['Osric', 4], ['Marcellus', 4], ['Bernardo', 4, ['barnardo']], ['Francisco', 4],
      ['Reynaldo', 4], ['Voltemand', 4, ['voltimand']], ['Cornelius', 4], ['the Gravediggers', 4, ['gravedigger', 'gravediggers', 'first gravedigger', 'second gravedigger', 'clown']], ['the Player King', 4, ['player king', 'players']], ['the Player Queen', 4, ['player queen']], ['Lucianus', 4], ['the Priest', 4, ['priest', 'doctor of divinity']], ['the Sailors', 4, ['sailor']], ['the Messenger', 4, ['messenger']], ['the Norwegian Captain', 4, ['captain']], ['the English Ambassadors', 4, ['ambassador', 'english ambassador']]] },
    { s: 'English', q: 'Name a novel by Jane Austen.', a: [
      ['Pride and Prejudice', 1], ['Emma', 1], ['Sense and Sensibility', 1], ['Persuasion', 2], ['Mansfield Park', 3], ['Northanger Abbey', 3],
      ['Lady Susan', 4], ['Sanditon', 4], ['The Watsons', 4]] },
    { s: 'English', q: 'Name a novel or Christmas book by Charles Dickens.', a: [
      ['Oliver Twist', 1], ['A Christmas Carol', 1], ['Great Expectations', 1], ['A Tale of Two Cities', 2], ['David Copperfield', 1], ['Bleak House', 1],
      ['Hard Times', 2], ['Little Dorrit', 2], ['Nicholas Nickleby', 2], ['The Pickwick Papers', 2, ['pickwick papers', 'posthumous papers of the pickwick club']], ['The Old Curiosity Shop', 3],
      ['Our Mutual Friend', 2], ['Dombey and Son', 3], ['Martin Chuzzlewit', 3], ['Barnaby Rudge', 3], ['The Mystery of Edwin Drood', 4, ['edwin drood']],
      ['The Chimes', 4], ['The Cricket on the Hearth', 4], ['The Battle of Life', 3], ['The Haunted Man', 4, ['the haunted man and the ghosts bargain']], ['No Thoroughfare', 4]] },
    // ---------------------------------------------------------------- Home Economics (more)
    { s: 'Home Economics', q: 'Name one of the main nutrient groups in food.', a: [
      ['protein', 1], ['carbohydrate', 1, ['carbs', 'carbohydrates']], ['fat', 1, ['lipids', 'fats', 'lipid']], ['vitamins', 2, ['vitamin']], ['minerals', 2, ['mineral']],
      ['water', 3], ['fibre', 3, ['fiber', 'dietary fibre', 'nsp', 'roughage']]] },
    { s: 'Home Economics', q: 'Name a shelf of the Irish food pyramid.', a: [
      ['fruit and vegetables', 1, ['vegetables salad and fruit', 'fruit', 'vegetables', 'fruit and veg', 'fruit vegetables and salad']],
      ['wholemeal cereals, breads, potatoes, pasta and rice', 1, ['cereals', 'bread', 'breads', 'potatoes', 'carbohydrates', 'wholemeal cereals', 'cereals and breads', 'wholemeal cereals and breads', 'starchy foods']],
      ['milk, yogurt and cheese', 2, ['dairy', 'milk', 'cheese', 'yoghurt', 'yogurt', 'milk and dairy', 'dairy foods']],
      ['meat, poultry, fish, eggs, beans and nuts', 2, ['meat', 'protein', 'fish', 'eggs', 'meat fish and eggs', 'meat fish and poultry']],
      ['fats, spreads and oils', 3, ['fats', 'oils', 'spreads', 'fats and oils', 'oils and spreads']], ['foods high in fat, sugar and salt', 3, ['treats', 'top shelf', 'sweets', 'high fat sugar and salt', 'foods and drinks high in fat sugar and salt', 'high in fat sugar and salt', 'junk food']]] },
    { s: 'Home Economics', q: 'Name one of the nine essential amino acids.', a: [
      ['lysine', 1], ['leucine', 2], ['tryptophan', 1], ['valine', 4], ['methionine', 1], ['phenylalanine', 2], ['isoleucine', 4], ['threonine', 3], ['histidine', 3]] },
    // ---------------------------------------------------------------- Art (more)
    { s: 'Art', q: 'Name one of the seven elements of art.', a: [
      ['colour', 1, ['color']], ['line', 1], ['shape', 1], ['texture', 2], ['form', 2], ['space', 3], ['value', 4, ['tone']]] },
    { s: 'Art', q: 'Name one of the Seven Wonders of the Ancient World.', a: [
      ['Great Pyramid of Giza', 2, ['pyramids', 'pyramid of giza', 'great pyramid', 'pyramids of giza', 'pyramid of khufu', 'great pyramid of khufu']], ['Hanging Gardens of Babylon', 1, ['hanging gardens']],
      ['Colossus of Rhodes', 1, ['colossus']], ['Lighthouse of Alexandria', 4, ['pharos of alexandria', 'pharos', 'pharos lighthouse', 'lighthouse of pharos']], ['Statue of Zeus at Olympia', 3, ['statue of zeus']],
      ['Temple of Artemis at Ephesus', 2, ['temple of artemis', 'temple of diana']], ['Mausoleum at Halicarnassus', 3, ['mausoleum of halicarnassus', 'mausoleum', 'mausoleum of mausolus']]] },
    // ---------------------------------------------------------------- French (more)
    { s: 'French', q: 'Name a multiple of ten from 20 to 100, in French.', a: [
      ['vingt', 1], ['trente', 1], ['cent', 1], ['quarante', 2], ['cinquante', 2], ['soixante', 2], ['soixante-dix', 3], ['quatre-vingts', 4, ['quatre-vingt']],
      ['quatre-vingt-dix', 4], ['septante', 3], ['huitante', 4, ['octante']], ['nonante', 3]] },
    { s: 'French', q: 'Name a country that borders mainland France, in French.', a: [
      ['Espagne', 2, ['spain']], ['Allemagne', 1, ['germany']], ['Italie', 1, ['italy']], ['Belgique', 3, ['belgium']], ['Suisse', 2, ['switzerland']],
      ['Luxembourg', 3], ['Andorre', 4, ['andorra']], ['Monaco', 4]] },
    { s: 'French', q: 'Name one of the 13 regions of metropolitan France.', a: [
      ['Île-de-France', 1, ['ile de france']], ['Bretagne', 1, ['brittany']], ['Normandie', 1, ['normandy']], ['Provence-Alpes-Côte d\'Azur', 1, ['provence', 'paca']],
      ['Corse', 2, ['corsica']], ['Occitanie', 2], ['Nouvelle-Aquitaine', 2, ['aquitaine']], ['Auvergne-Rhône-Alpes', 2, ['auvergne rhone alpes', 'rhone alpes', 'auvergne']],
      ['Grand Est', 3], ['Hauts-de-France', 3], ['Pays de la Loire', 3, ['pays de loire']], ['Centre-Val de Loire', 3, ['centre val de loire', 'centre']], ['Bourgogne-Franche-Comté', 4, ['bourgogne franche comte', 'burgundy']]] },
    { s: 'French', q: 'Name a French subject pronoun.', a: [
      ['je', 1], ['tu', 4], ['il', 1], ['elle', 1], ['nous', 2], ['vous', 3], ['ils', 3], ['elles', 4], ['on', 2]] },
    // ---------------------------------------------------------------- Irish (more)
    { s: 'Irish', q: 'Name a number from 1 to 10 in Irish (counting).', a: [
      ['a haon', 1, ['haon', 'aon']], ['a dó', 1, ['do', 'a do']], ['a trí', 1, ['tri', 'a tri']], ['a ceathair', 2, ['ceathair']], ['a cúig', 2, ['cuig', 'a cuig']],
      ['a sé', 2, ['se', 'a se']], ['a seacht', 2, ['seacht']], ['a hocht', 3, ['ocht', 'hocht']], ['a naoi', 3, ['naoi']], ['a deich', 3, ['deich']]] },
    { s: 'Irish', q: 'Name a county of Ireland by its Irish name.', a: [
      ['Baile Átha Cliath', 1, ['baile atha cliath']], ['Corcaigh', 1], ['Gaillimh', 1], ['Ciarraí', 1, ['ciarrai']], ['Luimneach', 2], ['Maigh Eo', 2, ['mhaigh eo']],
      ['Dún na nGall', 2, ['dun na ngall']], ['Cill Mhantáin', 2, ['cill mhantain']], ['An Clár', 2, ['clar', 'an clar']], ['Cill Dara', 2], ['An Mhí', 3, ['mi', 'an mhi', 'mhi']],
      ['Loch Garman', 3], ['Port Láirge', 3, ['port lairge']], ['Tiobraid Árann', 3, ['tiobraid arann']], ['Sligeach', 3], ['Cill Chainnigh', 3], ['Lú', 3, ['lu']],
      ['An Iarmhí', 4, ['iarmhi', 'an iarmhi']], ['Aontroim', 4], ['An Dún', 4, ['an dun']], ['Uíbh Fhailí', 4, ['uibh fhaili']], ['Laois', 3, ['laoise']],
      ['Ceatharlach', 4], ['Ros Comáin', 4, ['ros comain']], ['An Cabhán', 4, ['cabhan', 'an cabhan']], ['Muineachán', 4, ['muineachan']],
      ['An Longfort', 4, ['longfort']], ['Liatroim', 4], ['Ard Mhacha', 4], ['Tír Eoghain', 4, ['tir eoghain']], ['Fear Manach', 4], ['Doire', 4]] },
    { s: 'Irish', q: 'Name a personal pronoun in Irish.', a: [
      ['mé', 1, ['me']], ['tú', 1, ['tu']], ['sé', 1, ['se']], ['sí', 1, ['si']], ['muid', 2, ['sinn']], ['sibh', 2], ['siad', 2],
      ['mise', 3], ['tusa', 3], ['seisean', 4], ['sise', 4], ['muidne', 4, ['sinne']], ['sibhse', 4], ['siadsan', 4],
      ['é', 2, ['e']], ['í', 2, ['i']], ['iad', 2], ['thú', 3, ['thu']], ['thusa', 4], ['eisean', 4], ['ise', 4], ['iadsan', 4]] },
    // ---------------------------------------------------------------- Spanish (more)
    { s: 'Spanish', q: 'Name a number from 1 to 15 in Spanish.', a: [
      ['uno', 1, ['un', 'una']], ['dos', 1], ['tres', 1], ['cuatro', 1], ['cinco', 2], ['seis', 2], ['siete', 2], ['ocho', 3], ['nueve', 3], ['diez', 2], ['once', 4], ['doce', 3],
      ['trece', 4], ['catorce', 4], ['quince', 3]] },
    { s: 'Spanish', q: 'Name a country where Spanish is an official language.', a: [
      ['Spain', 1, ['espana']], ['Mexico', 1, ['mejico']], ['Argentina', 1], ['Colombia', 2], ['Peru', 2], ['Chile', 1], ['Cuba', 1], ['Venezuela', 2],
      ['Ecuador', 3], ['Bolivia', 3], ['Uruguay', 3], ['Paraguay', 4], ['Costa Rica', 3], ['Panama', 2], ['Dominican Republic', 4, ['republica dominicana']],
      ['Guatemala', 2], ['Honduras', 4], ['El Salvador', 4], ['Nicaragua', 3], ['Equatorial Guinea', 4, ['guinea ecuatorial']]] },
    { s: 'Spanish', q: 'Name a Spanish subject pronoun.', a: [
      ['yo', 1], ['tú', 2, ['tu']], ['él', 1, ['el']], ['ella', 1], ['usted', 2, ['ud', 'vd']], ['nosotros', 2], ['vosotros', 4], ['ellos', 1], ['ellas', 3], ['ustedes', 3, ['uds', 'vds']],
      ['nosotras', 4], ['vosotras', 4], ['vos', 3]] },
    // ---------------------------------------------------------------- Top-up for the daily schedule (Dec 2026)
    { s: 'Biology', q: 'Name a blood group (ABO and Rhesus together, like A+).', a: [
      ['O+', 1, ['o positive', 'o pos', 'o rhesus positive']], ['A+', 1, ['a positive', 'a pos', 'a rhesus positive']], ['B+', 2, ['b positive', 'b pos', 'b rhesus positive']], ['AB+', 2, ['ab positive', 'ab pos', 'ab rhesus positive']],
      ['O-', 2, ['o negative', 'o neg', 'o rhesus negative']], ['A-', 3, ['a negative', 'a neg', 'a rhesus negative']], ['B-', 3, ['b negative', 'b neg', 'b rhesus negative']], ['AB-', 4, ['ab negative', 'ab neg', 'ab rhesus negative']]] },
    { s: 'Biology', q: 'Name a region of the vertebral column.', a: [
      ['cervical', 1, ['cervical vertebrae', 'neck']], ['thoracic', 2, ['thoracic vertebrae', 'dorsal', 'dorsal vertebrae']], ['lumbar', 1, ['lumbar vertebrae']],
      ['sacral', 3, ['sacrum', 'sacral vertebrae']], ['coccygeal', 4, ['coccyx', 'coccygeal vertebrae', 'tailbone']]] },
    { s: 'Biology', q: 'Name one of the 12 cranial nerves.', a: [
      ['olfactory', 3, ['olfactory nerve', 'cn i']], ['optic', 1, ['optic nerve', 'cn ii']], ['oculomotor', 2, ['oculomotor nerve']], ['trochlear', 4, ['trochlear nerve']],
      ['trigeminal', 2, ['trigeminal nerve']], ['abducens', 4, ['abducens nerve', 'abducent']], ['facial', 1, ['facial nerve']], ['vestibulocochlear', 4, ['vestibulocochlear nerve', 'auditory nerve', 'acoustic nerve', 'cochlear nerve', 'vestibular nerve', 'statoacoustic nerve']],
      ['glossopharyngeal', 3, ['glossopharyngeal nerve']], ['vagus', 1, ['vagus nerve']], ['accessory', 2, ['accessory nerve', 'spinal accessory', 'spinal accessory nerve']], ['hypoglossal', 3, ['hypoglossal nerve']]] },
    { s: 'Chemistry', q: 'Name a lanthanide (lanthanum to lutetium).', a: [
      ['lanthanum', 1], ['cerium', 1], ['praseodymium', 4], ['neodymium', 2], ['promethium', 4], ['samarium', 2], ['europium', 2], ['gadolinium', 1],
      ['terbium', 3], ['dysprosium', 3], ['holmium', 3], ['erbium', 1], ['thulium', 4], ['ytterbium', 2], ['lutetium', 3]] },
    { s: 'Chemistry', q: 'Name a Group 16 element (the oxygen group).', a: [
      ['oxygen', 1], ['sulfur', 1, ['sulphur']], ['selenium', 2], ['tellurium', 3], ['polonium', 3], ['livermorium', 4, ['ununhexium']]] },
    { s: 'Physics', q: 'Name a moon of Mars, or one of Jupiter\'s four Galilean moons.', a: [
      ['Io', 1], ['Europa', 1], ['Ganymede', 2], ['Callisto', 3], ['Phobos', 3], ['Deimos', 4]] },
    { s: 'Physics', q: 'Name a flavour of quark.', a: [
      ['up', 1, ['up quark']], ['down', 1, ['down quark']], ['strange', 2, ['strange quark']], ['charm', 2, ['charm quark']],
      ['top', 3, ['top quark', 'truth']], ['bottom', 3, ['bottom quark', 'beauty']]] },
    { s: 'Geography', q: 'Name one of the five Great Lakes of North America.', a: [
      ['Superior', 2, ['lake superior']], ['Michigan', 1, ['lake michigan']], ['Huron', 4, ['lake huron']], ['Erie', 1, ['lake erie']], ['Ontario', 3, ['lake ontario']]] },
    { s: 'Geography', q: 'Name a Canadian province or territory.', a: [
      ['Ontario', 1], ['Quebec', 1], ['British Columbia', 1, ['bc']], ['Alberta', 1], ['Nova Scotia', 2], ['Manitoba', 2], ['Saskatchewan', 3], ['New Brunswick', 2],
      ['Newfoundland and Labrador', 4, ['newfoundland']], ['Prince Edward Island', 3, ['pei']], ['Yukon', 3], ['Northwest Territories', 4, ['nwt']], ['Nunavut', 4]] },
    { s: 'History', q: 'Name one of the six wives of Henry VIII.', a: [
      ['Anne Boleyn', 1, ['boleyn']], ['Catherine of Aragon', 1, ['katherine of aragon', 'aragon']], ['Jane Seymour', 2, ['seymour']], ['Anne of Cleves', 3, ['cleves', 'anna of cleves']],
      ['Catherine Howard', 4, ['katherine howard', 'kathryn howard', 'howard']], ['Catherine Parr', 3, ['katherine parr', 'kateryn parr', 'parr']]] },
    { s: 'History', q: 'Name someone who signed the Anglo-Irish Treaty of 1921.', a: [
      ['Michael Collins', 1, ['collins']], ['Arthur Griffith', 1, ['griffith']], ['David Lloyd George', 2, ['lloyd george']], ['Winston Churchill', 2, ['churchill']],
      ['Robert Barton', 3, ['barton']], ['Eamonn Duggan', 3, ['eamon duggan', 'duggan']], ['George Gavan Duffy', 3, ['gavan duffy', 'duffy']], ['Austen Chamberlain', 3, ['chamberlain', 'austen']],
      ['Lord Birkenhead', 4, ['birkenhead', 'f e smith', 'frederick edwin smith']], ['Laming Worthington-Evans', 4, ['worthington evans', 'worthington-evans']],
      ['Hamar Greenwood', 4, ['greenwood']], ['Gordon Hewart', 4, ['hewart']]] },
    { s: 'English', q: 'Name a character in Romeo and Juliet.', a: [
      ['Romeo', 1, ['romeo montague']], ['Juliet', 1, ['juliet capulet']], ['Mercutio', 1], ['Tybalt', 1], ['the Nurse', 2, ['nurse']], ['Friar Laurence', 2, ['friar lawrence', 'friar', 'laurence', 'lawrence']], ['Benvolio', 2],
      ['Lord Capulet', 2, ['capulet', 'old capulet']], ['Lady Capulet', 3], ['Paris', 2, ['count paris']], ['Lord Montague', 3, ['montague']], ['Lady Montague', 3],
      ['Prince Escalus', 3, ['prince', 'escalus']], ['Balthasar', 4, ['balthazar']], ['Friar John', 4], ['Sampson', 4], ['Gregory', 4], ['Peter', 4],
      ['Abram', 4], ['the Apothecary', 4, ['apothecary']], ['Rosaline', 4], ['the Chorus', 4, ['chorus']], ['the Page', 4, ['page']], ['the Watchmen', 4, ['watchman', 'watch']], ['the Servants', 4, ['servant']], ['the Musicians', 4, ['musician']], ['the Citizens', 4, ['citizen']], ['Capulet\'s Cousin', 4, ['cousin capulet', 'old capulet cousin']]] },
    { s: 'English', q: 'Name a character in Othello.', a: [
      ['Othello', 1, ['the moor']], ['Iago', 1], ['Desdemona', 1], ['Cassio', 2, ['michael cassio']], ['Emilia', 2], ['Roderigo', 2], ['Brabantio', 3], ['Bianca', 3],
      ['Lodovico', 4], ['Gratiano', 4], ['Montano', 4], ['the Duke of Venice', 4, ['duke of venice', 'duke']], ['the Clown', 4, ['clown']], ['the Messenger', 4, ['messenger']], ['the Sailor', 4, ['sailor']], ['the Herald', 4, ['herald']], ['the Senators', 4, ['senator']], ['the Officers', 4, ['officer']]] },
    { s: 'English', q: 'Name a member of the Bennet family in Pride and Prejudice.', a: [
      ['Elizabeth', 1, ['elizabeth bennet', 'lizzy', 'eliza', 'lizzie', 'lizzy bennet', 'eliza bennet']], ['Jane', 1, ['jane bennet']], ['Mr Bennet', 2, ['mr. bennet']], ['Mrs Bennet', 2, ['mrs. bennet']],
      ['Lydia', 2, ['lydia bennet']], ['Mary', 3, ['mary bennet']], ['Kitty', 3, ['catherine', 'kitty bennet', 'catherine bennet']]] },
    { s: 'English', q: 'Name a novel or novella by George Orwell.', a: [
      ['Nineteen Eighty-Four', 4, ['1984', 'nineteen eighty four']], ['Animal Farm', 1], ['Burmese Days', 2], ['Keep the Aspidistra Flying', 3, ['aspidistra']], ['Coming Up for Air', 1],
      ['A Clergyman\'s Daughter', 3, ['clergymans daughter']]] },
    { s: 'English', q: 'Name a novel by one of the Brontë sisters.', a: [
      ['Jane Eyre', 1], ['Wuthering Heights', 2], ['Agnes Grey', 4], ['The Tenant of Wildfell Hall', 3, ['tenant of wildfell hall']], ['Villette', 3],
      ['Shirley', 4], ['The Professor', 1]] },
    { s: 'Home Economics', q: 'Name a water-soluble vitamin.', a: [
      ['vitamin C', 1, ['c', 'ascorbic acid']], ['vitamin B12', 1, ['b12', 'cobalamin', 'cyanocobalamin']], ['vitamin B1', 2, ['b1', 'thiamine', 'thiamin']],
      ['vitamin B2', 2, ['b2', 'riboflavin']], ['vitamin B3', 3, ['b3', 'niacin', 'nicotinic acid', 'nicotinamide']], ['vitamin B6', 1, ['b6', 'pyridoxine']],
      ['vitamin B9', 4, ['b9', 'folate', 'folic acid', 'folacin']], ['vitamin B5', 3, ['b5', 'pantothenic acid']], ['vitamin B7', 4, ['b7', 'biotin', 'vitamin h']]] },
    { s: 'Art', q: 'Name a pencil grade from 9H to 9B.', a: [
      ['HB', 1], ['2B', 1], ['4B', 1], ['6B', 2], ['B', 2], ['H', 2], ['2H', 2], ['F', 3], ['3B', 3], ['5B', 3], ['8B', 3], ['4H', 3], ['3H', 3],
      ['7B', 4], ['9B', 4], ['5H', 4], ['6H', 4], ['7H', 4], ['8H', 4], ['9H', 4]] },
    { s: 'Art', q: 'Name an evangelist, or an evangelist\'s symbol, shown in the Book of Kells.', a: [
      ['Matthew', 1, ['saint matthew', 'st matthew']], ['Mark', 1, ['saint mark', 'st mark']], ['Luke', 1, ['saint luke', 'st luke']], ['John', 1, ['saint john', 'st john']],
      ['man', 3, ['angel', 'winged man']], ['lion', 2, ['winged lion']], ['calf', 3, ['ox', 'bull', 'winged calf', 'winged ox', 'winged bull']], ['eagle', 2]] },
    { s: 'Art', q: 'Name a founding member of the Pre-Raphaelite Brotherhood.', a: [
      ['Dante Gabriel Rossetti', 1, ['rossetti', 'dante rossetti', 'gabriel rossetti', 'd g rossetti']], ['John Everett Millais', 1, ['millais', 'john millais']], ['William Holman Hunt', 2, ['holman hunt', 'hunt', 'william hunt']],
      ['William Michael Rossetti', 2, ['william rossetti', 'w m rossetti']], ['James Collinson', 3, ['collinson']], ['Frederic George Stephens', 4, ['stephens', 'f g stephens', 'frederick george stephens', 'frederick stephens', 'frederic stephens']], ['Thomas Woolner', 3, ['woolner']]] },
    { s: 'French', q: 'Name a French possessive adjective (like mon or leur).', a: [
      ['mon', 2], ['ma', 2], ['mes', 3], ['ton', 3], ['ta', 4], ['tes', 4], ['son', 1], ['sa', 1], ['ses', 1], ['notre', 2], ['nos', 3], ['votre', 3], ['vos', 4], ['leur', 1], ['leurs', 2]] },
    { s: 'French', q: 'Name one of the DR & MRS P. VANDERTRAMP verbs (they take être in the passé composé).', a: [
      ['aller', 1], ['venir', 1], ['arriver', 3], ['partir', 1], ['entrer', 2], ['sortir', 2], ['monter', 3], ['descendre', 4], ['naître', 4, ['naitre']], ['mourir', 3],
      ['tomber', 3], ['rester', 2], ['retourner', 4], ['rentrer', 4], ['devenir', 1], ['revenir', 2], ['passer', 1]] },
    { s: 'Irish', q: 'Name a form of the preposition "ag" with a pronoun (like agam).', a: [
      ['agam', 1], ['agat', 1], ['aige', 2], ['aici', 2], ['againn', 2], ['agaibh', 3], ['acu', 3]] },
    { s: 'Irish', q: 'Name a form of the preposition "ar" with a pronoun (like orm).', a: [
      ['orm', 1], ['ort', 1], ['air', 2], ['uirthi', 3], ['orainn', 2], ['oraibh', 3], ['orthu', 3]] },
    { s: 'Irish', q: 'Name a form of the preposition "le" with a pronoun (like liom).', a: [
      ['liom', 1], ['leat', 1], ['leis', 2], ['léi', 3, ['lei']], ['linn', 2], ['libh', 3], ['leo', 3]] },
    { s: 'Spanish', q: 'Name a Spanish possessive adjective (like mi or nuestro).', a: [
      ['mi', 1], ['mis', 1], ['tu', 1], ['tus', 2], ['su', 1], ['sus', 1], ['nuestro', 1], ['nuestra', 1], ['nuestros', 2], ['nuestras', 2],
      ['vuestro', 3], ['vuestra', 3], ['vuestros', 3], ['vuestras', 4], ['mío', 2, ['mio']], ['mía', 3, ['mia']], ['míos', 3, ['mios']], ['mías', 4, ['mias']], ['tuyo', 3], ['tuya', 4], ['tuyos', 4], ['tuyas', 4], ['suyo', 2], ['suya', 2], ['suyos', 3], ['suyas', 4]] },
    { s: 'Spanish', q: 'Name a Spanish definite or indefinite article.', a: [
      ['el', 1], ['la', 1], ['los', 1], ['las', 2], ['un', 2], ['una', 3], ['unos', 4], ['unas', 4], ['lo', 3]] },
    { s: 'Spanish', q: 'Name the capital city of a country where Spanish is an official language.', a: [
      ['Madrid', 1], ['Mexico City', 4, ['ciudad de mexico', 'mexico df', 'cdmx']], ['Buenos Aires', 1], ['Lima', 1], ['Santiago', 1, ['santiago de chile']], ['Bogotá', 1, ['bogota']], ['Havana', 4, ['la habana', 'habana']],
      ['Caracas', 2], ['Quito', 2], ['Montevideo', 2], ['La Paz', 1], ['Sucre', 3], ['Asunción', 3, ['asuncion']], ['San José', 2, ['san jose']], ['Panama City', 4, ['ciudad de panama', 'panama']],
      ['Santo Domingo', 2, ['santo domingo de guzman']], ['Guatemala City', 4, ['ciudad de guatemala']], ['Tegucigalpa', 3], ['San Salvador', 3], ['Managua', 3], ['Malabo', 4], ['Ciudad de la Paz', 3, ['oyala']]] },
    // ---------------------------------------------------------------- Languages
    { s: 'French', q: 'Name a month in French.', a: [
      ['janvier', 2], ['décembre', 2, ['decembre']], ['juillet', 2], ['mai', 1], ['juin', 1], ['mars', 1], ['avril', 3], ['août', 4, ['aout']], ['février', 4, ['fevrier']],
      ['septembre', 3], ['octobre', 3], ['novembre', 4]] },
    { s: 'French', q: 'Name a day of the week in French.', a: [
      ['lundi', 2], ['samedi', 1], ['dimanche', 1], ['vendredi', 2], ['mardi', 3], ['mercredi', 4], ['jeudi', 3]] },
    { s: 'French', q: 'Name a number from 1 to 20, in French.', a: [
      ['un', 1, ['une']], ['deux', 1], ['trois', 1], ['dix', 2], ['cinq', 1], ['quatre', 1], ['six', 2], ['vingt', 2], ['sept', 2], ['huit', 2], ['neuf', 3], ['onze', 3],
      ['douze', 3], ['treize', 4], ['quinze', 3], ['seize', 3], ['quatorze', 4], ['dix-sept', 4], ['dix-huit', 4], ['dix-neuf', 4]] },
    { s: 'Irish', q: 'Name a month in Irish.', a: [
      ['Eanáir', 1, ['eanair', 'mi eanair']], ['Márta', 1, ['marta', 'mi mharta']], ['Nollaig', 1, ['mi na nollag']], ['Bealtaine', 2, ['mi na bealtaine']], ['Samhain', 2, ['mi na samhna']], ['Lúnasa', 2, ['lunasa']],
      ['Feabhra', 3, ['mi feabhra', 'mi na feabhra']], ['Aibreán', 3, ['aibrean']], ['Meitheamh', 3, ['mi an mheithimh']], ['Iúil', 3, ['iuil']], ['Meán Fómhair', 4, ['mean fomhair']], ['Deireadh Fómhair', 4, ['deireadh fomhair']]] },
    { s: 'Irish', q: 'Name a day of the week in Irish.', a: [
      ['Dé Luain', 1, ['de luain', 'luan', 'luain']], ['Dé hAoine', 1, ['de haoine', 'aoine', 'haoine']], ['Dé Sathairn', 2, ['de sathairn', 'satharn', 'sathairn']], ['Dé Domhnaigh', 2, ['de domhnaigh', 'domhnach', 'domhnaigh']],
      ['Dé Máirt', 2, ['de mairt', 'mairt']], ['Dé Céadaoin', 3, ['de ceadaoin', 'ceadaoin']], ['Déardaoin', 3, ['deardaoin', 'de deardaoin', 'dardaoin']]] },
    { s: 'Spanish', q: 'Name a month in Spanish.', a: [
      ['enero', 2], ['diciembre', 1], ['mayo', 1], ['julio', 1], ['junio', 2], ['marzo', 3], ['abril', 3], ['agosto', 4], ['febrero', 4], ['septiembre', 4, ['setiembre']],
      ['octubre', 2], ['noviembre', 3]] },
    { s: 'Spanish', q: 'Name a day of the week in Spanish.', a: [
      ['lunes', 2], ['domingo', 1], ['sábado', 2, ['sabado']], ['viernes', 1], ['martes', 3], ['miércoles', 4, ['miercoles']], ['jueves', 3]] },
    // Added 2026-12-09: 15 each for Home Economics, Art and the languages, five a day from 10 Dec.
    { s: 'Home Economics', q: 'Name a white fish.', a: [
      ['cod', 1], ['haddock', 1], ['plaice', 2], ['hake', 2], ['whiting', 2], ['pollock', 3, ['pollack']], ['sole', 3, ['lemon sole', 'dover sole', 'black sole']], ['coley', 3, ['saithe']],
      ['monkfish', 3], ['ling', 4], ['turbot', 4], ['halibut', 4], ['dab', 4], ['megrim', 4], ['john dory', 4], ['brill', 4]] },
    { s: 'Home Economics', q: 'Name one of the seven major minerals the body needs.', a: [
      ['calcium', 1], ['sodium', 1], ['potassium', 2], ['magnesium', 2], ['phosphorus', 3, ['phosphate']], ['chloride', 4, ['chlorine']], ['sulphur', 4, ['sulfur']]] },
    { s: 'Home Economics', q: 'Name a trace element the body needs.', a: [
      ['iron', 1], ['zinc', 1], ['iodine', 2], ['fluoride', 2, ['fluorine']], ['selenium', 3], ['copper', 3], ['manganese', 4], ['chromium', 4], ['molybdenum', 4], ['cobalt', 4]] },
    { s: 'Home Economics', q: 'Name a moist method of cooking.', a: [
      ['boiling', 1, ['boil']], ['steaming', 1, ['steam']], ['stewing', 2, ['stew']], ['poaching', 2, ['poach']], ['simmering', 3, ['simmer']], ['braising', 3, ['braise']],
      ['pressure cooking', 4, ['pressure cooker']], ['casseroling', 4, ['casserole']], ['sous vide', 4]] },
    { s: 'Home Economics', q: 'Name a dry method of cooking.', a: [
      ['baking', 1, ['bake']], ['roasting', 1, ['roast']], ['grilling', 2, ['grill']], ['frying', 2, ['fry', 'shallow frying', 'deep frying', 'stir frying', 'stir fry']], ['barbecuing', 3, ['barbecue', 'bbq']],
      ['toasting', 3, ['toast']], ['microwaving', 4, ['microwave']], ['air frying', 4, ['air fryer']]] },
    { s: 'Home Economics', q: 'Name a monosaccharide or disaccharide.', a: [
      ['glucose', 1], ['sucrose', 1], ['fructose', 2], ['lactose', 2], ['maltose', 3], ['galactose', 4]] },
    { s: 'Home Economics', q: 'Name a polysaccharide found in food or the body.', a: [
      ['starch', 1], ['cellulose', 1, ['fibre', 'fiber', 'dietary fibre']], ['glycogen', 2], ['pectin', 3], ['dextrin', 4], ['inulin', 4], ['chitin', 4]] },
    { s: 'Home Economics', q: 'Name a bacterium that causes food poisoning.', a: [
      ['Salmonella', 1], ['E. coli', 1, ['escherichia coli', 'ecoli']], ['Listeria', 2], ['Campylobacter', 3], ['Clostridium botulinum', 3, ['botulinum', 'botulism', 'c botulinum']],
      ['Staphylococcus aureus', 3, ['staphylococcus', 'staph aureus', 'staph']], ['Clostridium perfringens', 4, ['perfringens', 'c perfringens']], ['Bacillus cereus', 4, ['bacillus', 'b cereus']]] },
    { s: 'Home Economics', q: 'Name a method of preserving food.', a: [
      ['freezing', 1, ['freeze']], ['canning', 1, ['tinning']], ['drying', 1, ['dehydration']], ['pickling', 2], ['jam making', 2, ['jam']], ['salting', 2], ['smoking', 2],
      ['pasteurisation', 3, ['pasteurization', 'pasteurising']], ['vacuum packing', 3, ['vacuum packed']], ['chilling', 3, ['refrigeration']], ['bottling', 3],
      ['irradiation', 4], ['freeze drying', 4], ['modified atmosphere packaging', 4, ['map']], ['UHT', 4, ['ultra heat treatment', 'ultra high temperature']], ['sugaring', 4, ['crystallising']]] },
    { s: 'Home Economics', q: 'Name a raising agent used in baking.', a: [
      ['yeast', 1], ['baking powder', 1], ['bread soda', 2, ['bicarbonate of soda', 'bicarb', 'baking soda', 'sodium bicarbonate']], ['air', 3], ['steam', 4], ['buttermilk', 4]] },
    { s: 'Home Economics', q: 'Name a cereal grain.', a: [
      ['wheat', 1], ['rice', 1], ['oats', 1, ['oat']], ['barley', 2], ['maize', 2, ['corn']], ['rye', 3], ['millet', 3], ['sorghum', 4], ['spelt', 4], ['triticale', 4]] },
    { s: 'Home Economics', q: 'Name a natural fibre used in textiles.', a: [
      ['cotton', 1], ['wool', 1], ['silk', 2], ['linen', 2, ['flax']], ['cashmere', 3], ['hemp', 3], ['jute', 4], ['mohair', 4], ['alpaca', 4], ['angora', 4]] },
    { s: 'Home Economics', q: 'Name a man-made fibre used in textiles.', a: [
      ['polyester', 1], ['nylon', 1, ['polyamide']], ['acrylic', 2], ['elastane', 2, ['lycra', 'spandex']], ['viscose', 3, ['rayon']], ['acetate', 4], ['lyocell', 4, ['tencel']],
      ['polypropylene', 4], ['modal', 4]] },
    { s: 'Home Economics', q: 'Name an oily fish.', a: [
      ['salmon', 1], ['mackerel', 1], ['tuna', 2], ['sardines', 2, ['sardine']], ['herring', 2, ['kipper', 'kippers']], ['trout', 3], ['pilchards', 4, ['pilchard']], ['anchovies', 4, ['anchovy']], ['sprats', 4, ['sprat']]] },
    { s: 'Home Economics', q: 'Name a culinary herb.', a: [
      ['basil', 1], ['parsley', 1], ['mint', 1], ['rosemary', 2], ['thyme', 2], ['coriander', 2, ['cilantro']], ['oregano', 3], ['sage', 3], ['chives', 3], ['dill', 3],
      ['bay', 4, ['bay leaf', 'bay leaves']], ['tarragon', 4], ['marjoram', 4], ['lemongrass', 4], ['chervil', 4]] },

    { s: 'Art', q: 'Name an Impressionist painter.', a: [
      ['Claude Monet', 1, ['monet']], ['Pierre-Auguste Renoir', 1, ['renoir']], ['Edgar Degas', 1, ['degas']], ['Édouard Manet', 2, ['manet']], ['Camille Pissarro', 2, ['pissarro']],
      ['Alfred Sisley', 3, ['sisley']], ['Berthe Morisot', 3, ['morisot']], ['Mary Cassatt', 3, ['cassatt']], ['Gustave Caillebotte', 4, ['caillebotte']], ['Frédéric Bazille', 4, ['bazille']], ['Roderic O\'Conor', 4, ['o conor', 'oconor']]] },
    { s: 'Art', q: 'Name a Post-Impressionist painter.', a: [
      ['Vincent van Gogh', 1, ['van gogh', 'vincent']], ['Paul Cézanne', 1, ['cezanne']], ['Paul Gauguin', 2, ['gauguin']], ['Georges Seurat', 2, ['seurat']], ['Henri de Toulouse-Lautrec', 3, ['toulouse lautrec', 'lautrec']],
      ['Paul Signac', 4, ['signac']], ['Henri Rousseau', 4, ['rousseau']], ['Émile Bernard', 4, ['emile bernard']]] },
    { s: 'Art', q: 'Name a French city with a Gothic cathedral.', a: [
      ['Paris', 1, ['notre dame', 'notre dame de paris']], ['Chartres', 1], ['Reims', 2, ['rheims']], ['Amiens', 2], ['Rouen', 3], ['Saint-Denis', 3, ['st denis']], ['Bourges', 3], ['Beauvais', 3],
      ['Laon', 4], ['Strasbourg', 4], ['Sens', 4], ['Le Mans', 4], ['Metz', 4], ['Albi', 4], ['Coutances', 4], ['Noyon', 4], ['Tours', 4], ['Troyes', 4]] },
    { s: 'Art', q: 'Name a Cubist artist.', a: [
      ['Pablo Picasso', 1, ['picasso']], ['Georges Braque', 1, ['braque']], ['Juan Gris', 2, ['gris']], ['Fernand Léger', 2, ['leger']], ['Mainie Jellett', 3, ['jellett']],
      ['Robert Delaunay', 3, ['delaunay']], ['Albert Gleizes', 4, ['gleizes']], ['Jean Metzinger', 4, ['metzinger']], ['Evie Hone', 4], ['Sonia Delaunay', 4]] },
    { s: 'Art', q: 'Name a Surrealist artist.', a: [
      ['Salvador Dalí', 1, ['dali']], ['René Magritte', 1, ['magritte']], ['Max Ernst', 2, ['ernst']], ['Joan Miró', 2, ['miro']], ['Man Ray', 3],
      ['Yves Tanguy', 3, ['tanguy']], ['Giorgio de Chirico', 3, ['de chirico', 'chirico']], ['Frida Kahlo', 3, ['kahlo']], ['Leonora Carrington', 4, ['carrington']], ['Meret Oppenheim', 4, ['oppenheim']], ['Dorothea Tanning', 4, ['tanning']]] },
    { s: 'Art', q: 'Name a place in Ireland famous for its high crosses.', a: [
      ['Monasterboice', 1], ['Clonmacnoise', 1], ['Kells', 2], ['Ahenny', 2], ['Moone', 2], ['Castledermot', 3], ['Durrow', 3], ['Ardboe', 3, ['arboe']], ['Drumcliff', 3, ['drumcliffe']],
      ['Dysert O\'Dea', 4, ['dysert']], ['Kilfenora', 4], ['Duleek', 4], ['Tuam', 4], ['Kilree', 4]] },
    { s: 'Art', q: 'Name an early medieval Irish or Insular illuminated manuscript.', a: [
      ['Book of Kells', 1, ['kells']], ['Book of Durrow', 1, ['durrow']], ['Lindisfarne Gospels', 2, ['lindisfarne']], ['Cathach', 2, ['cathach of st columba']], ['Book of Armagh', 3, ['armagh']],
      ['Book of Dimma', 4, ['dimma']], ['Book of Mulling', 4, ['mulling']], ['Echternach Gospels', 4, ['echternach']], ['Lichfield Gospels', 4, ['lichfield']], ['Book of Mac Durnan', 4, ['mac durnan']], ['Stowe Missal', 4]] },
    { s: 'Art', q: 'Name a piece of early Christian Irish metalwork.', a: [
      ['Ardagh Chalice', 1], ['Tara Brooch', 1], ['Derrynaflan Chalice', 2, ['derrynaflan hoard', 'derrynaflan']], ['Cross of Cong', 2], ['Shrine of St Patrick\'s Bell', 3, ['st patricks bell shrine', 'bell shrine of st patrick']],
      ['Moylough Belt Shrine', 3, ['moylough belt', 'moylough']], ['Lismore Crozier', 3], ['Clonmacnoise Crozier', 4], ['Soiscél Molaise', 4], ['Breac Maodhóg', 4], ['Cumdach of the Cathach', 4, ['cathach shrine']]] },
    { s: 'Art', q: 'Name a prehistoric megalithic site in Ireland.', a: [
      ['Newgrange', 1, ['bru na boinne', 'brugh na boinne']], ['Knowth', 1], ['Dowth', 2], ['Poulnabrone', 2, ['poulnabrone dolmen']], ['Loughcrew', 3], ['Carrowmore', 3], ['Carrowkeel', 3],
      ['Brownshill', 4, ['brownshill dolmen', 'kernanstown']], ['Fourknocks', 4], ['Drombeg', 4, ['drombeg stone circle']], ['Creevykeel', 4], ['Beltany', 4], ['Labbacallee', 4], ['Mound of the Hostages', 4]] },
    { s: 'Art', q: 'Name a printmaking technique.', a: [
      ['screen printing', 1, ['screenprinting', 'silkscreen', 'silk screen', 'serigraphy']], ['linocut', 1, ['lino', 'lino printing', 'linoprint']], ['etching', 2], ['woodcut', 2, ['woodblock', 'woodblock printing']],
      ['lithography', 2, ['lithograph']], ['engraving', 3], ['monoprint', 3, ['monoprinting', 'monotype']], ['drypoint', 4], ['aquatint', 4], ['mezzotint', 4], ['collagraph', 4], ['wood engraving', 4]] },
    { s: 'Art', q: 'Name a painting medium.', a: [
      ['oil', 1, ['oils', 'oil paint']], ['acrylic', 1, ['acrylics']], ['watercolour', 1, ['watercolor', 'watercolours']], ['gouache', 2], ['tempera', 3, ['egg tempera']], ['fresco', 3],
      ['ink', 3], ['pastel', 3, ['pastels', 'oil pastel']], ['encaustic', 4, ['wax']], ['spray paint', 4, ['aerosol']]] },
    { s: 'Art', q: 'Name one of the five classical orders of architecture.', a: [
      ['Doric', 1], ['Ionic', 2], ['Corinthian', 2], ['Tuscan', 3], ['Composite', 4]] },
    { s: 'Art', q: 'Name a Dutch Golden Age painter.', a: [
      ['Rembrandt', 1, ['rembrandt van rijn']], ['Johannes Vermeer', 1, ['vermeer']], ['Frans Hals', 2, ['hals']], ['Jan Steen', 3, ['steen']], ['Pieter de Hooch', 3, ['de hooch']],
      ['Jacob van Ruisdael', 4, ['ruisdael']], ['Carel Fabritius', 4, ['fabritius']], ['Judith Leyster', 4, ['leyster']], ['Gerard ter Borch', 4, ['ter borch']], ['Meindert Hobbema', 4, ['hobbema']]] },
    { s: 'Art', q: 'Name an Irish stained-glass artist of the early 1900s.', a: [
      ['Harry Clarke', 1, ['clarke']], ['Evie Hone', 2, ['hone']], ['Sarah Purser', 2, ['purser']], ['Wilhelmina Geddes', 3, ['geddes']], ['Michael Healy', 3, ['healy']],
      ['Alfred Child', 4, ['child']], ['Catherine O\'Brien', 4], ['Ethel Rhind', 4, ['rhind']], ['Beatrice Elvery', 4, ['elvery']]] },
    { s: 'Art', q: 'Name a Pop artist.', a: [
      ['Andy Warhol', 1, ['warhol']], ['Roy Lichtenstein', 1, ['lichtenstein']], ['David Hockney', 2, ['hockney']], ['Richard Hamilton', 2, ['hamilton']], ['Peter Blake', 3],
      ['Claes Oldenburg', 3, ['oldenburg']], ['Keith Haring', 3, ['haring']], ['James Rosenquist', 4, ['rosenquist']], ['Tom Wesselmann', 4, ['wesselmann']], ['Eduardo Paolozzi', 4, ['paolozzi']], ['Robert Indiana', 4]] },

    { s: 'French', q: 'Name a colour in French.', a: [
      ['rouge', 1], ['bleu', 1], ['vert', 2], ['jaune', 2], ['noir', 1], ['blanc', 1], ['rose', 2], ['orange', 3], ['gris', 2], ['violet', 4],
      ['marron', 3], ['brun', 3], ['beige', 4], ['turquoise', 4], ['doré', 3]] },
    { s: 'French', q: 'Name a family member in French.', a: [
      ['mère', 1, ['maman']], ['père', 1, ['papa']], ['frère', 1], ['sœur', 2, ['soeur']], ['grand-mère', 2, ['grand mere', 'mamie']], ['grand-père', 2, ['grand pere', 'papi']], ['oncle', 2], ['tante', 3],
      ['cousin', 3, ['cousine']], ['fils', 3], ['fille', 3], ['neveu', 4], ['nièce', 4], ['mari', 4], ['femme', 4], ['beau-père', 4], ['belle-mère', 4]] },
    { s: 'French', q: 'Name a part of the body in French.', a: [
      ['tête', 1], ['main', 1], ['bras', 1], ['jambe', 3], ['pied', 1], ['œil', 1, ['oeil', 'yeux']], ['nez', 2], ['bouche', 1], ['oreille', 2], ['dos', 2], ['cou', 2],
      ['ventre', 2], ['genou', 4], ['doigt', 3], ['épaule', 3], ['dent', 4, ['dents']], ['cheveux', 2], ['cœur', 1, ['coeur']], ['coude', 4], ['gorge', 3], ['poitrine', 3], ['cheville', 4], ['orteil', 4], ['estomac', 3], ['poignet', 4], ['joue', 2], ['menton', 3], ['lèvre', 4]] },
    { s: 'French', q: 'Name a French weather expression.', a: [
      ['il fait beau', 1, ['fait beau']], ['il pleut', 1, ['pleut']], ['il fait chaud', 1, ['fait chaud']], ['il fait froid', 1, ['fait froid']], ['il neige', 2, ['neige']],
      ['il y a du soleil', 2, ['il fait du soleil', 'il fait soleil', 'du soleil', 'ensoleille']], ['il y a du vent', 2, ['il fait du vent', 'du vent', 'venteux']], ['il fait mauvais', 3, ['fait mauvais']],
      ['il y a des nuages', 3, ['nuageux', 'il fait nuageux', 'des nuages']], ['il y a du brouillard', 3, ['du brouillard', 'brouillard']], ['il gèle', 4, ['gele']], ['il y a de l\'orage', 4, ['orageux', 'il y a un orage', 'orage']],
      ['il fait gris', 4, ['fait gris']], ['il fait doux', 4, ['fait doux']], ['il grêle', 4, ['grele']]] },
    { s: 'French', q: 'Name a room in a house, in French.', a: [
      ['cuisine', 1], ['chambre', 1], ['salon', 1], ['salle de bains', 2, ['salle de bain']], ['salle à manger', 2], ['bureau', 3], ['grenier', 3], ['cave', 3], ['garage', 3],
      ['toilettes', 4, ['wc']], ['entrée', 4], ['séjour', 4, ['salle de sejour']], ['buanderie', 4], ['couloir', 4]] },
    { s: 'French', q: 'Name a school subject in French.', a: [
      ['français', 1], ['anglais', 1], ['maths', 1, ['mathematiques']], ['histoire', 2], ['géographie', 2], ['sciences', 2, ['science']], ['musique', 2], ['allemand', 3], ['espagnol', 3],
      ['biologie', 3], ['chimie', 3], ['physique', 3], ['informatique', 3], ['dessin', 4, ['arts plastiques', 'art']], ['éducation physique', 4, ['eps', 'sport']], ['irlandais', 4], ['économie', 4], ['latin', 4], ['religion', 4]] },
    { s: 'French', q: 'Name a means of transport in French.', a: [
      ['voiture', 1], ['bus', 1, ['autobus']], ['train', 1], ['vélo', 1, ['bicyclette']], ['avion', 2], ['bateau', 2], ['métro', 2], ['moto', 3, ['motocyclette']], ['taxi', 3], ['tram', 3, ['tramway']],
      ['car', 4, ['autocar']], ['camion', 4], ['TGV', 4], ['hélicoptère', 4], ['ferry', 4], ['trottinette', 4], ['à pied', 4]] },
    { s: 'French', q: 'Name a present-tense form of être.', a: [
      ['suis', 1, ['je suis']], ['est', 1, ['il est', 'elle est', 'on est']], ['es', 2, ['tu es']], ['sont', 2, ['ils sont', 'elles sont']], ['sommes', 3, ['nous sommes']], ['êtes', 4, ['vous etes']]] },
    { s: 'French', q: 'Name a French overseas department (DROM).', a: [
      ['Martinique', 1], ['Guadeloupe', 2], ['La Réunion', 1, ['reunion']], ['Guyane', 3, ['french guiana', 'guyane francaise']], ['Mayotte', 4]] },
    { s: 'French', q: 'Name one of the ten largest cities in France.', a: [
      ['Paris', 1], ['Marseille', 1, ['marseilles']], ['Lyon', 1, ['lyons']], ['Bordeaux', 2], ['Toulouse', 2], ['Nice', 2], ['Lille', 3], ['Nantes', 3], ['Strasbourg', 3], ['Montpellier', 4]] },
    { s: 'French', q: 'Name one of the five great rivers (fleuves) of France.', a: [
      ['la Seine', 1, ['seine']], ['la Loire', 1, ['loire']], ['le Rhône', 3, ['rhone']], ['la Garonne', 4, ['garonne']], ['le Rhin', 2, ['rhin', 'rhine']]] },
    { s: 'French', q: 'Name a French question word.', a: [
      ['pourquoi', 1], ['comment', 1], ['quand', 1], ['où', 2, ['ou']], ['qui', 2], ['quoi', 2], ['que', 3], ['combien', 3], ['quel', 3, ['quelle', 'quels', 'quelles']], ['lequel', 4, ['laquelle', 'lesquels', 'lesquelles']], ['est-ce que', 4]] },
    { s: 'French', q: 'Name an ordinal number from 1st to 10th, in French.', a: [
      ['premier', 1, ['premiere']], ['deuxième', 1, ['second', 'seconde']], ['troisième', 2], ['quatrième', 2], ['cinquième', 3], ['dixième', 3], ['sixième', 4], ['septième', 4], ['huitième', 4], ['neuvième', 4]] },
    { s: 'French', q: 'Name a French negative (like ne ... pas).', a: [
      ['ne ... pas', 1, ['ne pas', 'pas']], ['ne ... jamais', 1, ['ne jamais', 'jamais']], ['ne ... rien', 2, ['ne rien', 'rien']], ['ne ... personne', 2, ['ne personne', 'personne']], ['ne ... plus', 2, ['ne plus', 'plus']],
      ['ne ... que', 3, ['ne que']], ['ne ... aucun', 3, ['ne aucun', 'aucun', 'aucune']], ['ne ... ni ... ni', 4, ['ne ni ni', 'ni ni', 'ni']], ['ne ... nulle part', 4, ['nulle part']], ['ne ... guère', 4, ['ne guere', 'guere']]] },
    { s: 'French', q: 'Name a fruit in French.', a: [
      ['pomme', 1], ['banane', 1], ['orange', 1], ['fraise', 1], ['poire', 2], ['raisin', 2], ['cerise', 2], ['citron', 2], ['ananas', 2], ['pêche', 3], ['framboise', 3], ['abricot', 3],
      ['prune', 3], ['melon', 3], ['pastèque', 3], ['kiwi', 3], ['mangue', 4], ['myrtille', 4], ['pamplemousse', 4], ['figue', 4], ['mûre', 4], ['cassis', 4], ['groseille', 4], ['noix de coco', 4, ['coco']], ['clémentine', 4, ['mandarine']], ['nectarine', 4]] },

    { s: 'Spanish', q: 'Name a colour in Spanish.', a: [
      ['rojo', 2], ['azul', 1], ['verde', 1], ['amarillo', 2], ['negro', 1], ['blanco', 1], ['rosa', 2], ['naranja', 3], ['gris', 2], ['morado', 3, ['violeta', 'purpura']],
      ['marrón', 3, ['cafe']], ['beige', 4], ['turquesa', 4], ['dorado', 3], ['plateado', 4]] },
    { s: 'Spanish', q: 'Name a family member in Spanish.', a: [
      ['madre', 1, ['mama']], ['padre', 1, ['papa']], ['hermano', 1], ['hermana', 2], ['abuela', 2], ['abuelo', 2], ['tío', 2], ['tía', 3], ['primo', 3], ['prima', 3],
      ['hijo', 3], ['hija', 3], ['sobrino', 4], ['sobrina', 4], ['marido', 4, ['esposo']], ['mujer', 4, ['esposa']], ['nieto', 4, ['nieta']], ['suegro', 4, ['suegra']]] },
    { s: 'Spanish', q: 'Name a part of the body in Spanish.', a: [
      ['cabeza', 1], ['mano', 1], ['brazo', 1], ['pierna', 3], ['pie', 1], ['ojo', 2, ['ojos']], ['nariz', 2], ['boca', 1], ['oreja', 3, ['oido']], ['espalda', 2], ['cuello', 2],
      ['estómago', 3], ['rodilla', 3], ['dedo', 2], ['hombro', 2], ['diente', 4, ['dientes']], ['pelo', 1, ['cabello']], ['corazón', 1], ['codo', 4], ['garganta', 3], ['pecho', 2], ['tobillo', 4], ['muñeca', 3], ['barriga', 4, ['vientre']], ['labio', 4], ['mejilla', 3], ['barbilla', 4]] },
    { s: 'Spanish', q: 'Name a Spanish weather expression.', a: [
      ['hace sol', 1], ['hace calor', 1], ['hace frío', 1], ['llueve', 1, ['esta lloviendo']], ['hace buen tiempo', 2], ['hace viento', 2], ['nieva', 2, ['esta nevando']], ['hace mal tiempo', 3],
      ['está nublado', 3, ['nublado', 'hay nubes']], ['hay niebla', 3, ['niebla']], ['hay tormenta', 4, ['tormenta']], ['hace fresco', 4], ['graniza', 4], ['hiela', 4, ['esta helando']]] },
    { s: 'Spanish', q: 'Name a room in a house, in Spanish.', a: [
      ['cocina', 1], ['dormitorio', 1, ['habitacion', 'cuarto', 'recamara']], ['salón', 1, ['sala', 'sala de estar']], ['cuarto de baño', 2, ['bano', 'el bano']], ['comedor', 2], ['despacho', 3, ['estudio', 'oficina']],
      ['garaje', 3], ['ático', 4, ['desvan']], ['sótano', 4], ['pasillo', 4], ['entrada', 4, ['recibidor']], ['aseo', 4]] },
    { s: 'Spanish', q: 'Name a school subject in Spanish.', a: [
      ['inglés', 1], ['matemáticas', 1, ['mates']], ['español', 1, ['lengua', 'castellano']], ['historia', 2], ['geografía', 2], ['ciencias', 2], ['música', 2], ['francés', 3], ['alemán', 3],
      ['biología', 3], ['química', 3], ['física', 3], ['informática', 3], ['dibujo', 4, ['arte', 'plastica']], ['educación física', 4, ['deporte', 'gimnasia']], ['irlandés', 4], ['economía', 4], ['religión', 4], ['latín', 4]] },
    { s: 'Spanish', q: 'Name a means of transport in Spanish.', a: [
      ['coche', 1, ['carro', 'auto']], ['autobús', 1, ['bus']], ['tren', 1], ['bicicleta', 1, ['bici']], ['avión', 2], ['barco', 2], ['metro', 2], ['moto', 3, ['motocicleta']], ['taxi', 3], ['tranvía', 3],
      ['camión', 4], ['helicóptero', 4], ['ferri', 4, ['ferry']], ['patinete', 4], ['a pie', 4, ['andando']]] },
    { s: 'Spanish', q: 'Name a present-tense form of ser.', a: [
      ['soy', 1, ['yo soy']], ['es', 1, ['el es', 'ella es', 'usted es']], ['eres', 2, ['tu eres']], ['son', 2, ['ellos son', 'ellas son', 'ustedes son']], ['somos', 3, ['nosotros somos']], ['sois', 4, ['vosotros sois']]] },
    { s: 'Spanish', q: 'Name a present-tense form of tener.', a: [
      ['tengo', 1, ['yo tengo']], ['tiene', 1, ['el tiene', 'ella tiene', 'usted tiene']], ['tienes', 2, ['tu tienes']], ['tienen', 2, ['ellos tienen']], ['tenemos', 3, ['nosotros tenemos']], ['tenéis', 4, ['vosotros teneis']]] },
    { s: 'Spanish', q: 'Name one of the 17 autonomous communities of Spain.', a: [
      ['Andalucía', 1, ['andalusia']], ['Cataluña', 1, ['catalonia', 'catalunya']], ['Madrid', 1, ['comunidad de madrid']], ['País Vasco', 2, ['basque country', 'euskadi']], ['Galicia', 2],
      ['Comunidad Valenciana', 2, ['valencia', 'valencian community']], ['Islas Canarias', 2, ['canarias', 'canary islands']], ['Islas Baleares', 3, ['baleares', 'balearic islands']], ['Aragón', 3],
      ['Castilla y León', 3, ['castile and leon']], ['Castilla-La Mancha', 3, ['castile la mancha']], ['Asturias', 3], ['Navarra', 4, ['navarre']], ['Murcia', 4, ['region de murcia']], ['Cantabria', 4], ['Extremadura', 4], ['La Rioja', 4, ['rioja']]] },
    { s: 'Spanish', q: 'Name one of the ten largest cities in Spain.', a: [
      ['Madrid', 1], ['Barcelona', 1], ['Valencia', 1], ['Sevilla', 2, ['seville']], ['Bilbao', 2], ['Málaga', 2], ['Zaragoza', 3, ['saragossa']], ['Murcia', 3], ['Palma', 4, ['palma de mallorca']], ['Las Palmas', 4, ['las palmas de gran canaria']]] },
    { s: 'Spanish', q: 'Name a Spanish question word.', a: [
      ['qué', 1], ['dónde', 1, ['adonde']], ['cuándo', 1], ['por qué', 2, ['porque']], ['cómo', 2], ['quién', 2, ['quienes']], ['cuánto', 3, ['cuanta', 'cuantos', 'cuantas']], ['cuál', 3, ['cuales']]] },
    { s: 'Spanish', q: 'Name an ordinal number from 1st to 10th, in Spanish.', a: [
      ['primero', 1, ['primer', 'primera']], ['segundo', 1, ['segunda']], ['tercero', 2, ['tercer', 'tercera']], ['cuarto', 2, ['cuarta']], ['quinto', 3, ['quinta']], ['décimo', 3, ['decima']],
      ['sexto', 4, ['sexta']], ['séptimo', 4, ['septima', 'setimo']], ['octavo', 4, ['octava']], ['noveno', 4, ['novena']]] },
    { s: 'Spanish', q: 'Name a language spoken in Spain.', a: [
      ['español', 1, ['spanish', 'castellano', 'castilian']], ['catalán', 1, ['catalan', 'catala']], ['gallego', 2, ['galician']], ['euskera', 2, ['basque', 'vasco', 'euskara']], ['valenciano', 3, ['valencian']],
      ['asturiano', 4, ['asturian', 'bable']], ['aranés', 4, ['aranese', 'occitan']], ['aragonés', 4, ['aragonese']]] },
    { s: 'Spanish', q: 'Name a fruit in Spanish.', a: [
      ['manzana', 1], ['plátano', 1, ['banana']], ['naranja', 1], ['fresa', 1, ['frutilla']], ['pera', 2], ['uva', 2], ['cereza', 2], ['limón', 2], ['piña', 2], ['melocotón', 3, ['durazno']], ['frambuesa', 3],
      ['albaricoque', 3, ['damasco']], ['ciruela', 3], ['melón', 3], ['sandía', 3], ['kiwi', 3], ['mango', 4], ['arándano', 4], ['pomelo', 4, ['toronja']], ['higo', 4], ['mora', 4], ['coco', 4], ['mandarina', 4], ['lima', 4], ['granada', 4]] },

    { s: 'Irish', q: 'Name a colour in Irish.', a: [
      ['dearg', 1], ['gorm', 1], ['glas', 1], ['dubh', 1], ['bán', 2], ['buí', 2], ['oráiste', 2], ['donn', 3], ['liath', 3], ['bándearg', 3, ['pinc']], ['corcra', 4, ['corcair']], ['uaine', 4], ['órga', 4, ['ór']]] },
    { s: 'Irish', q: 'Name a sport in Irish.', a: [
      ['peil', 1, ['peil ghaelach']], ['iománaíocht', 1, ['iomaint']], ['sacar', 1], ['rugbaí', 2], ['cispheil', 2], ['camógaíocht', 2], ['snámh', 2], ['leadóg', 3], ['galf', 3], ['lúthchleasaíocht', 3],
      ['haca', 3], ['rothaíocht', 4], ['dornálaíocht', 4], ['eitpheil', 4], ['badmantan', 4], ['liathróid láimhe', 4], ['leadóg bhoird', 4]] },
    { s: 'Irish', q: 'Name a family member in Irish.', a: [
      ['máthair', 1, ['mam', 'mamaí']], ['athair', 1, ['daid', 'daidí']], ['deartháir', 1], ['deirfiúr', 2], ['seanmháthair', 2, ['mamó']], ['seanathair', 2, ['daideo']], ['aintín', 2], ['uncail', 3],
      ['col ceathrair', 3, ['col ceathar']], ['mac', 3], ['iníon', 3], ['nia', 4], ['neacht', 4], ['fear céile', 4], ['bean chéile', 4], ['tuismitheoir', 4, ['tuismitheoirí']]] },
    { s: 'Irish', q: 'Name a part of the body in Irish.', a: [
      ['ceann', 1], ['lámh', 1], ['cos', 1], ['súil', 1, ['súile']], ['srón', 2], ['béal', 2], ['cluas', 2, ['cluasa']], ['gruaig', 2], ['fiacail', 3, ['fiacla']], ['droim', 3], ['bolg', 3],
      ['muineál', 3], ['glúin', 3], ['méar', 3], ['croí', 3], ['aghaidh', 3], ['ordóg', 4], ['gualainn', 4, ['guaille']], ['uillinn', 4], ['rúitín', 4], ['smig', 4], ['teanga', 4], ['scornach', 4], ['cliabhrach', 4]] },
    { s: 'Irish', q: 'Name a room in a house, in Irish.', a: [
      ['cistin', 1, ['cistineach', 'an chistin']], ['seomra leapa', 1, ['seomra codlata']], ['seomra suí', 1], ['seomra folctha', 2], ['seomra bia', 2], ['halla', 3], ['leithreas', 3], ['garáiste', 3],
      ['áiléar', 4], ['oifig', 4, ['staidéar']], ['seomra áise', 4], ['seomra teilifíse', 4]] },
    { s: 'Irish', q: 'Name a school subject in Irish.', a: [
      ['Gaeilge', 1], ['Béarla', 1], ['Mata', 1, ['matamaitic']], ['Stair', 2], ['Tíreolaíocht', 2], ['Fraincis', 2], ['Eolaíocht', 2], ['Bitheolaíocht', 3], ['Ceimic', 3], ['Fisic', 3], ['Spáinnis', 3],
      ['Ceol', 3], ['Ealaín', 3], ['Gearmáinis', 4], ['Eacnamaíocht', 4], ['Corpoideachas', 4, ['corp oideachas']], ['Creideamh', 4, ['reiligiún']], ['Gnó', 4, ['staidéar gnó']], ['Eacnamaíocht Bhaile', 4], ['Laidin', 4]] },
    { s: 'Irish', q: 'Name a means of transport in Irish.', a: [
      ['carr', 1, ['gluaisteán']], ['bus', 1], ['traein', 1], ['rothar', 1], ['eitleán', 2], ['bád', 2], ['tacsaí', 3], ['gluaisrothar', 3], ['long', 3], ['Luas', 3], ['leoraí', 4], ['héileacaptar', 4], ['ar shiúl na gcos', 4, ['de shiúl na gcos', 'ag siúl']]] },
    { s: 'Irish', q: 'Name one of the 11 irregular verbs in Irish (like bí).', a: [
      ['bí', 1], ['téigh', 1], ['déan', 1], ['faigh', 2], ['feic', 2], ['abair', 2], ['tar', 3], ['ith', 3], ['tabhair', 3], ['beir', 4], ['clois', 4, ['cluin']]] },
    { s: 'Irish', q: 'Name a form of the preposition "do" with a pronoun (like dom).', a: [
      ['dom', 1], ['duit', 1], ['dó', 2], ['di', 2], ['dúinn', 3], ['daoibh', 3], ['dóibh', 4]] },
    { s: 'Irish', q: 'Name a form of the preposition "ó" with a pronoun (like uaim).', a: [
      ['uaim', 1], ['uait', 1], ['uaidh', 2], ['uaithi', 3], ['uainn', 2], ['uaibh', 3], ['uathu', 4]] },
    { s: 'Irish', q: 'Name a form of the preposition "i" with a pronoun (like ionam).', a: [
      ['ionam', 1], ['ionat', 1], ['ann', 2], ['inti', 2], ['ionainn', 3], ['ionaibh', 4], ['iontu', 3]] },
    { s: 'Irish', q: 'Name an Irish city by its Irish name.', a: [
      ['Baile Átha Cliath', 1, ['bac']], ['Corcaigh', 1], ['Gaillimh', 1], ['Luimneach', 2], ['Port Láirge', 2], ['Béal Feirste', 2], ['Cill Chainnigh', 3], ['Doire', 3],
      ['Ard Mhacha', 4], ['An tIúr', 4, ['an t-iur', 'iur cinn tra']], ['Lios na gCearrbhach', 4]] },
    { s: 'Irish', q: 'Name a type of weather in Irish (like báisteach).', a: [
      ['grian', 1, ['grianmhar', 'solas na greine']], ['gaoth', 1, ['gaofar']], ['sneachta', 1], ['scamaill', 2, ['scamall', 'scamallach']], ['ceo', 2], ['stoirm', 2], ['sioc', 3], ['fearthainn', 3],
      ['toirneach', 3], ['tintreach', 4], ['clocha sneachta', 4], ['ceobhrán', 4], ['leac oighir', 4], ['tuile', 4]] },
    { s: 'Irish', q: 'Name an ordinal number from 1st to 10th, in Irish.', a: [
      ['an chéad', 1, ['chead', 'cead']], ['an dara', 1, ['dara']], ['an tríú', 2, ['triu']], ['an ceathrú', 2, ['ceathru']], ['an cúigiú', 3, ['cuigiu']], ['an deichiú', 3, ['deichiu']],
      ['an séú', 4, ['seu']], ['an seachtú', 4, ['seachtu']], ['an t-ochtú', 4, ['ochtu']], ['an naoú', 4, ['naou']]] },
    { s: 'Irish', q: 'Name a county with an official Gaeltacht area.', a: [
      ['Galway', 1, ['gaillimh', 'contae na gaillimhe']], ['Donegal', 1, ['dun na ngall']], ['Kerry', 2, ['ciarrai']], ['Mayo', 2, ['maigh eo']], ['Cork', 3, ['corcaigh']], ['Waterford', 4, ['port lairge']], ['Meath', 4, ['an mhi']]] },
    // Added 2026-12-09 (written by Sonnet, checked by scratchpad check-qs.cjs): 11-15 each for the other eight subjects.
    { s: 'Biology', q: 'Name one of the eight main taxonomic ranks.', a: [
      ['kingdom', 1], ['species', 1], ['genus', 2], ['family', 2], ['class', 2], ['phylum', 3, ['division']], ['order', 3], ['domain', 4]] },
    { s: 'Biology', q: 'Name a plant hormone.', a: [
      ['auxin', 1], ['gibberellin', 2, ['gibberellic acid']], ['cytokinin', 2], ['ethylene', 3, ['ethene']], ['abscisic acid', 3, ['aba']], ['florigen', 4], ['brassinosteroid', 4], ['jasmonic acid', 4], ['salicylic acid', 4], ['strigolactone', 4]] },
    { s: 'Biology', q: 'Name a part of a flower.', a: [
      ['petal', 1], ['stamen', 1], ['sepal', 2], ['anther', 2], ['stigma', 2], ['ovary', 2], ['carpel', 3, ['pistil']], ['ovule', 3], ['style', 3], ['filament', 3], ['receptacle', 4], ['calyx', 4], ['corolla', 4], ['nectary', 4], ['peduncle', 4]] },
    { s: 'Biology', q: 'Name a part of a leaf.', a: [
      ['vein', 1], ['stoma', 1, ['stomata']], ['guard cell', 2], ['cuticle', 2], ['xylem', 2], ['phloem', 2], ['chloroplast', 2], ['upper epidermis', 3, ['epidermis']], ['lower epidermis', 3], ['palisade mesophyll', 3, ['palisade layer', 'palisade cell', 'palisade']], ['spongy mesophyll', 3, ['spongy layer', 'spongy cell']], ['mesophyll', 3], ['midrib', 4], ['petiole', 4, ['leaf stalk']], ['blade', 4, ['lamina']], ['air space', 4]] },
    { s: 'Biology', q: 'Name one of the five types of blood vessel.', a: [
      ['artery', 1], ['vein', 1], ['capillary', 2], ['arteriole', 4], ['venule', 4]] },
    { s: 'Biology', q: 'Name a part of the human eye.', a: [
      ['pupil', 1], ['iris', 1], ['retina', 1], ['lens', 2], ['cornea', 2], ['sclera', 2, ['white of the eye']], ['optic nerve', 3], ['aqueous humour', 3, ['aqueous humor']], ['vitreous humour', 3, ['vitreous humor', 'vitreous body']], ['choroid', 3], ['rod', 3, ['rod cell']], ['cone', 3, ['cone cell']], ['ciliary muscle', 4], ['suspensory ligament', 4], ['fovea', 4, ['macula', 'yellow spot']], ['blind spot', 4, ['optic disc']], ['conjunctiva', 4]] },
    { s: 'Biology', q: 'Name a part of the kidney or of the nephron inside it.', a: [
      ['cortex', 2], ['medulla', 2], ['renal pelvis', 3, ['pelvis']], ['renal pyramid', 4], ['ureter', 2], ['renal artery', 2], ['renal vein', 2], ['glomerulus', 1], ['Bowman\'s capsule', 2, ['bowmans capsule', 'glomerular capsule']], ['proximal convoluted tubule', 3, ['pct', 'proximal tubule']], ['loop of Henle', 2, ['henles loop', 'henle\'s loop']], ['distal convoluted tubule', 3, ['dct', 'distal tubule']], ['collecting duct', 3], ['afferent arteriole', 4], ['efferent arteriole', 4]] },
    { s: 'Biology', q: 'Name a part of the human respiratory system.', a: [
      ['lung', 1], ['trachea', 1, ['windpipe']], ['nose', 1, ['nasal cavity']], ['mouth', 2], ['alveolus', 2, ['alveoli']], ['bronchus', 2, ['bronchi']], ['diaphragm', 2], ['larynx', 3, ['voice box']], ['pharynx', 3, ['throat']], ['bronchiole', 3], ['rib', 3, ['rib cage']], ['epiglottis', 4], ['pleura', 4, ['pleural membrane']], ['intercostal muscle', 4], ['cilia', 4]] },
    { s: 'Biology', q: 'Name a part of the human male reproductive system.', a: [
      ['testis', 1, ['testes', 'testicle']], ['penis', 1], ['scrotum', 1], ['urethra', 2], ['prostate gland', 2, ['prostate']], ['sperm duct', 2, ['vas deferens']], ['epididymis', 3], ['seminal vesicle', 3], ['glans', 4], ['foreskin', 4], ['bulbourethral gland', 4, ['cowper\'s gland', 'cowpers gland']], ['seminiferous tubule', 4], ['interstitial cell', 4, ['leydig cell']]] },
    { s: 'Biology', q: 'Name a part of the human digestive system.', a: [
      ['mouth', 1], ['stomach', 1], ['small intestine', 1, ['small bowel']], ['large intestine', 1, ['large bowel']], ['liver', 2], ['pancreas', 2], ['oesophagus', 2, ['esophagus', 'gullet']], ['tongue', 2], ['tooth', 2], ['gall bladder', 3, ['gallbladder']], ['rectum', 3], ['anus', 3], ['salivary gland', 3], ['duodenum', 3], ['colon', 3], ['ileum', 4], ['jejunum', 4], ['appendix', 4], ['caecum', 4, ['cecum']], ['pharynx', 4], ['bile duct', 4], ['villus', 4]] },
    { s: 'Biology', q: 'Name a part of a neuron.', a: [
      ['axon', 1], ['dendrite', 1], ['cell body', 1, ['soma', 'perikaryon']], ['nucleus', 2], ['myelin sheath', 2, ['myelin']], ['synapse', 2], ['Schwann cell', 3], ['node of Ranvier', 3], ['axon terminal', 3, ['synaptic knob', 'terminal button', 'synaptic terminal']], ['axon hillock', 4], ['Nissl body', 4, ['nissl granule']], ['neurilemma', 4]] },
    { s: 'Chemistry', q: 'Name one of the seven classic strong acids.', a: [
      ['hydrochloric acid', 1, ['hcl', 'hydrochloric', 'hydrogen chloride']], ['sulphuric acid', 1, ['sulfuric acid', 'h2so4', 'sulphuric', 'sulfuric']], ['nitric acid', 1, ['hno3', 'nitric']], ['hydrobromic acid', 2, ['hbr', 'hydrobromic']], ['hydroiodic acid', 3, ['hi', 'hydroiodic']], ['perchloric acid', 4, ['hclo4', 'perchloric']], ['chloric acid', 4, ['hclo3', 'chloric']]] },
    { s: 'Chemistry', q: 'Name an allotrope of carbon.', a: [
      ['diamond', 1], ['graphite', 1], ['graphene', 2], ['fullerene', 3, ['buckminsterfullerene', 'buckyball', 'c60']], ['carbon nanotube', 3, ['nanotube', 'cnt']], ['amorphous carbon', 4, ['charcoal', 'soot', 'carbon black']], ['lonsdaleite', 4, ['hexagonal diamond']], ['carbyne', 4], ['glassy carbon', 4]] },
    { s: 'Chemistry', q: 'Name a metalloid.', a: [
      ['silicon', 1, ['si']], ['arsenic', 2, ['as']], ['boron', 2, ['b']], ['germanium', 3, ['ge']], ['antimony', 3, ['sb']], ['tellurium', 4, ['te']], ['polonium', 4, ['po']], ['astatine', 4, ['at']], ['selenium', 4, ['se']]] },
    { s: 'Chemistry', q: 'Name a Group 14 element (the carbon group).', a: [
      ['carbon', 1, ['c']], ['silicon', 1, ['si']], ['tin', 2, ['sn']], ['lead', 2, ['pb']], ['germanium', 3, ['ge']], ['flerovium', 4, ['fl']]] },
    { s: 'Chemistry', q: 'Name a Group 15 element (the nitrogen group).', a: [
      ['nitrogen', 1, ['n']], ['phosphorus', 1, ['p']], ['arsenic', 2, ['as']], ['antimony', 3, ['sb']], ['bismuth', 3, ['bi']], ['moscovium', 4, ['mc']]] },
    { s: 'Chemistry', q: 'Name a Group 13 element (the boron group).', a: [
      ['aluminium', 1, ['al', 'aluminum']], ['boron', 2, ['b']], ['gallium', 2, ['ga']], ['indium', 3, ['in']], ['thallium', 3, ['tl']], ['nihonium', 4, ['nh']]] },
    { s: 'Chemistry', q: 'Name a precious metal.', a: [
      ['gold', 1, ['au']], ['silver', 1, ['ag']], ['platinum', 2, ['pt']], ['palladium', 3, ['pd']], ['rhodium', 3, ['rh']], ['iridium', 4, ['ir']], ['osmium', 4, ['os']], ['ruthenium', 4, ['ru']]] },
    { s: 'Chemistry', q: 'Name an element named after a scientist or other famous person.', a: [
      ['einsteinium', 1, ['es']], ['curium', 1, ['cm']], ['mendelevium', 2, ['md']], ['nobelium', 2], ['bohrium', 2, ['bh']], ['rutherfordium', 3, ['rf']], ['fermium', 3, ['fm']], ['seaborgium', 3, ['sg']], ['meitnerium', 3, ['mt']], ['lawrencium', 3, ['lr']], ['roentgenium', 4, ['rg']], ['copernicium', 4, ['cn']], ['flerovium', 4, ['fl']], ['oganesson', 4, ['og']], ['gadolinium', 4, ['gd']], ['samarium', 4, ['sm']]] },
    { s: 'Chemistry', q: 'Name a fraction obtained from crude oil.', a: [
      ['petrol', 1, ['gasoline']], ['diesel', 1, ['gas oil', 'diesel oil']], ['kerosene', 2, ['paraffin', 'jet fuel']], ['bitumen', 2, ['asphalt', 'tar']], ['refinery gas', 3, ['lpg', 'liquefied petroleum gas']], ['naphtha', 3], ['fuel oil', 3, ['heavy fuel oil']], ['lubricating oil', 4, ['lubricant', 'lube oil']], ['wax', 4, ['paraffin wax']], ['residue', 4]] },
    { s: 'Chemistry', q: 'Name a greenhouse gas.', a: [
      ['carbon dioxide', 1, ['co2']], ['methane', 1, ['ch4']], ['water vapour', 2, ['water vapor']], ['nitrous oxide', 2, ['n2o', 'laughing gas']], ['ozone', 3, ['o3']], ['CFC', 3, ['chlorofluorocarbon']], ['hydrofluorocarbon', 4, ['hfc']], ['sulphur hexafluoride', 4, ['sf6', 'sulfur hexafluoride']], ['nitrogen trifluoride', 4, ['nf3']], ['perfluorocarbon', 4, ['pfc']]] },
    { s: 'Chemistry', q: 'Name a homologous series (family) of organic compounds.', a: [
      ['alkane', 1], ['alkene', 1], ['alcohol', 1, ['alkanol', 'hydroxyl']], ['alkyne', 2], ['carboxylic acid', 2, ['alkanoic acid', 'carboxyl']], ['ester', 2], ['aldehyde', 3, ['alkanal']], ['ketone', 3, ['alkanone']], ['amine', 3], ['amide', 4], ['ether', 4], ['haloalkane', 4, ['halogenoalkane', 'alkyl halide']], ['nitrile', 4], ['acyl chloride', 4], ['arene', 4, ['aromatic']], ['cycloalkane', 4], ['phenol', 4], ['thiol', 4]] },
    { s: 'Chemistry', q: 'Name an actinide (actinium to lawrencium).', a: [
      ['uranium', 1, ['u']], ['plutonium', 1, ['pu']], ['thorium', 2, ['th']], ['americium', 2, ['am']], ['neptunium', 3, ['np']], ['curium', 3, ['cm']], ['californium', 3, ['cf']], ['einsteinium', 3, ['es']], ['mendelevium', 3, ['md']], ['actinium', 4, ['ac']], ['protactinium', 4, ['pa']], ['berkelium', 4, ['bk']], ['fermium', 4, ['fm']], ['nobelium', 4], ['lawrencium', 4, ['lr']]] },
    { s: 'Physics', q: 'Name a form of energy.', a: [
      ['kinetic', 1], ['potential', 1, ['gravitational potential', 'gpe']], ['thermal', 1, ['heat']], ['chemical', 2], ['electrical', 2, ['electric']], ['light', 2, ['radiant']], ['sound', 2], ['nuclear', 3], ['elastic', 3, ['strain']], ['magnetic', 4], ['mechanical', 4]] },
    { s: 'Physics', q: 'Name a renewable energy source.', a: [
      ['solar', 1, ['sun', 'solar power', 'photovoltaic']], ['wind', 1], ['hydroelectric', 2, ['hydro', 'hydropower']], ['tidal', 2], ['wave', 2], ['geothermal', 3], ['biomass', 3], ['biofuel', 4], ['biogas', 4], ['ocean thermal', 4, ['otec']]] },
    { s: 'Physics', q: 'Name one of the six classic simple machines.', a: [
      ['lever', 1], ['pulley', 1], ['wheel and axle', 2, ['wheel & axle']], ['inclined plane', 2, ['ramp', 'slope']], ['wedge', 3], ['screw', 3]] },
    { s: 'Physics', q: 'Name a gas law.', a: [
      ['Boyle\'s law', 1, ['boyle', 'boyles law']], ['Charles\'s law', 2, ['charles', 'charles law']], ['pressure law', 2, ['gay-lussac\'s law', 'gay-lussac', 'gay lussac', 'amontons\'s law', 'amontons law']], ['ideal gas law', 2, ['ideal gas equation', 'pv=nrt']], ['combined gas law', 3], ['Avogadro\'s law', 3, ['avogadro', 'avogadros law']], ['Dalton\'s law', 4, ['dalton', 'daltons law', 'law of partial pressures']], ['Graham\'s law', 4, ['graham', 'grahams law']], ['Henry\'s law', 4, ['henry', 'henrys law']]] },
    { s: 'Physics', q: 'Name a temperature scale.', a: [
      ['Celsius', 1, ['centigrade']], ['Fahrenheit', 1], ['Kelvin', 2], ['Rankine', 3], ['Réaumur', 4, ['reaumur']], ['Delisle', 4], ['Newton', 4], ['Rømer', 4, ['romer', 'roemer']]] },
    { s: 'Physics', q: 'Name a phase of the Moon.', a: [
      ['full moon', 1, ['full']], ['new moon', 1, ['new']], ['crescent', 2, ['waxing crescent', 'waning crescent']], ['gibbous', 3, ['waxing gibbous', 'waning gibbous']], ['first quarter', 3, ['half moon', 'quarter moon', 'quarter']], ['last quarter', 4, ['third quarter']]] },
    { s: 'Physics', q: 'Name a quantity in the SUVAT equations of motion.', a: [
      ['acceleration', 1, ['a']], ['time', 1, ['t']], ['displacement', 2, ['s', 'distance']], ['final velocity', 2, ['v', 'velocity']], ['initial velocity', 3, ['u']]] },
    { s: 'Physics', q: 'Name a unit of energy.', a: [
      ['joule', 1, ['j']], ['calorie', 1, ['cal']], ['kilocalorie', 2, ['kcal']], ['kilowatt-hour', 2, ['kwh', 'kilowatt hour']], ['electronvolt', 3, ['ev', 'electron volt']], ['BTU', 3, ['british thermal unit']], ['watt-hour', 3, ['wh', 'watt hour']], ['erg', 4], ['therm', 4], ['foot-pound', 4, ['foot pound', 'ft lb']], ['newton metre', 4, ['newton-metre', 'newton meter']], ['ton of TNT', 4, ['tnt']]] },
    { s: 'Physics', q: 'Name an astronaut who has walked on the Moon.', a: [
      ['Neil Armstrong', 1, ['armstrong']], ['Buzz Aldrin', 1, ['aldrin']], ['Alan Shepard', 2, ['shepard']], ['Gene Cernan', 2, ['cernan', 'eugene cernan']], ['Pete Conrad', 3, ['conrad', 'charles conrad']], ['Alan Bean', 3, ['bean']], ['David Scott', 3, ['scott', 'dave scott']], ['Harrison Schmitt', 3, ['schmitt', 'jack schmitt']], ['Edgar Mitchell', 4, ['mitchell']], ['James Irwin', 4, ['irwin', 'jim irwin']], ['John Young', 4, ['young']], ['Charles Duke', 4, ['duke']]] },
    { s: 'Physics', q: 'Name a type of seismic wave.', a: [
      ['P wave', 1, ['p-wave', 'primary wave', 'primary']], ['S wave', 2, ['s-wave', 'secondary wave', 'secondary']], ['surface wave', 3, ['l wave']], ['Love wave', 3], ['Rayleigh wave', 4], ['body wave', 4]] },
    { s: 'Physics', q: 'Name a change of state.', a: [
      ['melting', 1], ['freezing', 1], ['boiling', 1], ['evaporation', 1], ['condensation', 1], ['sublimation', 2], ['vaporisation', 2, ['vaporization', 'vapourisation']], ['deposition', 3, ['desublimation', 'resublimation']], ['solidification', 3], ['liquefaction', 3], ['fusion', 4], ['ionisation', 4, ['ionization']], ['recombination', 4]] },
    { s: 'Maths', q: 'Name one of the seven letters used in Roman numerals.', a: [
      ['X', 1], ['I', 1], ['V', 2], ['C', 2], ['M', 2], ['L', 3], ['D', 4]] },
    { s: 'Maths', q: 'Name a letter of the Greek alphabet.', a: [
      ['alpha', 1], ['beta', 1], ['gamma', 1], ['delta', 1], ['theta', 1], ['pi', 1], ['sigma', 1], ['omega', 1], ['epsilon', 2], ['lambda', 2, ['lamda']], ['mu', 2], ['rho', 2], ['phi', 2], ['kappa', 3], ['nu', 3], ['tau', 3], ['chi', 3], ['psi', 3], ['zeta', 4], ['eta', 4], ['iota', 4], ['xi', 4, ['ksi']], ['omicron', 4], ['upsilon', 4]] },
    { s: 'Maths', q: 'Name a statistic for the centre or spread of data.', a: [
      ['mean', 1, ['average']], ['median', 1], ['mode', 1], ['range', 1], ['standard deviation', 2, ['sd', 'std dev']], ['interquartile range', 3, ['iqr']], ['variance', 3], ['quartile', 3], ['midrange', 4], ['mean absolute deviation', 4, ['mad']], ['coefficient of variation', 4]] },
    { s: 'Maths', q: 'Name a type of quadrilateral.', a: [
      ['square', 1], ['rectangle', 1, ['oblong']], ['parallelogram', 2], ['rhombus', 2], ['kite', 2], ['trapezium', 3, ['trapezoid']], ['cyclic quadrilateral', 4], ['isosceles trapezium', 4], ['rhomboid', 4], ['arrowhead', 4, ['dart', 'concave kite']]] },
    { s: 'Maths', q: 'Name a type of triangle.', a: [
      ['equilateral', 1], ['isosceles', 1], ['scalene', 1], ['right-angled', 1, ['right', 'right angled', 'right triangle']], ['acute', 2, ['acute-angled']], ['obtuse', 2, ['obtuse-angled']], ['oblique', 3], ['isosceles right', 3, ['right isosceles']], ['Heronian', 4], ['Egyptian', 4], ['golden triangle', 4]] },
    { s: 'Maths', q: 'Name a type of angle, by its size.', a: [
      ['acute', 1], ['obtuse', 1], ['right', 1, ['right angle']], ['straight', 2, ['straight angle']], ['reflex', 2], ['full', 3, ['full angle', 'complete angle', 'round angle', 'perigon', 'full turn']], ['zero', 4, ['zero angle']], ['oblique', 4]] },
    { s: 'Maths', q: 'Name one of the standard sets of numbers.', a: [
      ['natural numbers', 1, ['natural', 'counting numbers']], ['integers', 1, ['integer']], ['rational numbers', 2, ['rational']], ['real numbers', 2, ['real']], ['irrational numbers', 3, ['irrational']], ['complex numbers', 3, ['complex']], ['whole numbers', 3, ['whole']], ['prime numbers', 4, ['primes']], ['imaginary numbers', 4, ['imaginary']], ['transcendental numbers', 4, ['transcendental']]] },
    { s: 'Maths', q: 'Name a unit for measuring angles.', a: [
      ['degree', 1], ['radian', 1], ['turn', 2, ['revolution', 'rotation', 'full turn']], ['gradian', 3, ['grad', 'gon']], ['quadrant', 3], ['arcminute', 4, ['minute of arc', 'arc minute']], ['arcsecond', 4, ['second of arc', 'arc second']], ['mil', 4, ['milliradian']], ['binary degree', 4, ['brad']]] },
    { s: 'Maths', q: 'Name a part of a circle.', a: [
      ['radius', 1], ['diameter', 1], ['circumference', 1], ['centre', 1, ['center']], ['chord', 2], ['arc', 2], ['sector', 2], ['tangent', 2], ['segment', 3], ['secant', 3], ['semicircle', 3], ['quadrant', 4], ['sagitta', 4]] },
    { s: 'Maths', q: 'Name one of the seven Millennium Prize Problems.', a: [
      ['P versus NP', 1, ['p vs np', 'p=np', 'p np']], ['Riemann hypothesis', 1, ['riemann']], ['Poincaré conjecture', 2, ['poincare conjecture', 'poincare']], ['Navier-Stokes', 3, ['navier stokes']], ['Birch and Swinnerton-Dyer conjecture', 4, ['bsd', 'birch and swinnerton dyer']], ['Hodge conjecture', 4, ['hodge']], ['Yang-Mills', 4, ['yang mills']]] },
    { s: 'Maths', q: 'Name a transformation of the plane.', a: [
      ['translation', 1], ['reflection', 1, ['axial symmetry', 'mirror']], ['rotation', 1], ['enlargement', 2, ['dilation', 'scaling']], ['central symmetry', 3, ['point reflection', 'point symmetry']], ['glide reflection', 4], ['shear', 4], ['stretch', 4], ['inversion', 4]] },
    { s: 'Maths', q: 'Name a centre of a triangle.', a: [
      ['centroid', 1, ['centre of gravity', 'center of gravity']], ['circumcentre', 2, ['circumcenter']], ['incentre', 2, ['incenter']], ['orthocentre', 3, ['orthocenter']], ['excentre', 4, ['excenter']], ['nine-point centre', 4, ['nine point centre', 'nine-point center']], ['Fermat point', 4], ['symmedian point', 4, ['lemoine point']], ['Gergonne point', 4], ['Nagel point', 4]] },
    { s: 'Geography', q: 'Name a county in Munster.', a: [
      ['Cork', 1, ['corcaigh']], ['Kerry', 1, ['ciarraí']], ['Limerick', 2, ['luimneach']], ['Waterford', 2, ['port lairge']], ['Clare', 3, ['an clár']], ['Tipperary', 3, ['tiobraid árann']]] },
    { s: 'Geography', q: 'Name a county in Connacht.', a: [
      ['Galway', 1, ['gaillimh']], ['Mayo', 1, ['maigh eo']], ['Sligo', 2, ['sligeach']], ['Roscommon', 3, ['ros comáin']], ['Leitrim', 4, ['liatroim']]] },
    { s: 'Geography', q: 'Name a country that borders France.', a: [
      ['Spain', 1], ['Germany', 1], ['Italy', 1], ['Belgium', 2], ['Switzerland', 2], ['Luxembourg', 3], ['Andorra', 3], ['Monaco', 3], ['Brazil', 4], ['Suriname', 4], ['Netherlands', 4]] },
    { s: 'Geography', q: 'Name a country that borders Austria.', a: [
      ['Germany', 1], ['Italy', 1], ['Switzerland', 2], ['Czechia', 2, ['czech republic']], ['Hungary', 2], ['Slovakia', 3], ['Slovenia', 3], ['Liechtenstein', 3]] },
    { s: 'Geography', q: 'Name one of the five main layers of the atmosphere.', a: [
      ['Troposphere', 1], ['Stratosphere', 1], ['Mesosphere', 2], ['Thermosphere', 3], ['Exosphere', 4]] },
    { s: 'Geography', q: 'Name a Nordic country.', a: [
      ['Sweden', 1], ['Norway', 1], ['Denmark', 1], ['Finland', 2], ['Iceland', 3], ['Greenland', 4], ['Faroe Islands', 4, ['faroes']]] },
    { s: 'Geography', q: 'Name a country that borders Switzerland.', a: [
      ['Germany', 1], ['France', 1], ['Italy', 2], ['Austria', 2], ['Liechtenstein', 3]] },
    { s: 'Geography', q: 'Name a country with a Mediterranean coastline.', a: [
      ['Italy', 1], ['Spain', 1], ['France', 1], ['Greece', 1], ['Turkey', 2, ['türkiye']], ['Egypt', 2], ['Malta', 2], ['Cyprus', 2], ['Croatia', 2], ['Israel', 3], ['Morocco', 3], ['Tunisia', 3], ['Libya', 3], ['Algeria', 3], ['Lebanon', 3], ['Albania', 3], ['Slovenia', 3], ['Syria', 3], ['Monaco', 4], ['Montenegro', 4], ['Bosnia and Herzegovina', 4, ['bosnia']], ['Palestine', 4]] },
    { s: 'Geography', q: 'Name a state or territory of Australia.', a: [
      ['New South Wales', 1], ['Victoria', 1], ['Queensland', 1], ['Western Australia', 2], ['Tasmania', 2], ['South Australia', 2], ['Northern Territory', 3], ['Australian Capital Territory', 3, ['act']]] },
    { s: 'Geography', q: 'Name a landlocked country in Europe.', a: [
      ['Switzerland', 1], ['Austria', 1], ['Czechia', 2, ['czech republic']], ['Hungary', 2], ['Slovakia', 2], ['Luxembourg', 2], ['Serbia', 3], ['Belarus', 3], ['Liechtenstein', 3], ['Andorra', 3], ['San Marino', 3], ['Vatican City', 3, ['vatican', 'holy see']], ['Moldova', 4], ['North Macedonia', 4, ['macedonia']], ['Kosovo', 4], ['Armenia', 4], ['Azerbaijan', 4], ['Kazakhstan', 4]] },
    { s: 'Geography', q: 'Name a country in Central America.', a: [
      ['Panama', 1], ['Costa Rica', 1], ['Guatemala', 2], ['Honduras', 2], ['Nicaragua', 2], ['Belize', 3], ['El Salvador', 3]] },
    { s: 'Geography', q: 'Name a country that borders China.', a: [
      ['India', 1], ['Russia', 1], ['Mongolia', 2], ['Vietnam', 2], ['Nepal', 2], ['Pakistan', 2], ['North Korea', 2], ['Kazakhstan', 3], ['Afghanistan', 3], ['Myanmar', 3, ['burma']], ['Laos', 3], ['Bhutan', 3], ['Kyrgyzstan', 4], ['Tajikistan', 4]] },
    { s: 'Geography', q: 'Name a country that borders Russia.', a: [
      ['Ukraine', 1], ['Belarus', 1], ['China', 1], ['Finland', 2], ['Kazakhstan', 2], ['Poland', 2], ['Norway', 3], ['Estonia', 3], ['Latvia', 3], ['Lithuania', 3], ['Georgia', 3], ['Mongolia', 3], ['Azerbaijan', 4], ['North Korea', 4]] },
    { s: 'Geography', q: 'Name a country that borders Poland.', a: [
      ['Germany', 1], ['Ukraine', 1], ['Czechia', 2, ['czech republic']], ['Slovakia', 2], ['Lithuania', 2], ['Belarus', 3], ['Russia', 3]] },
    { s: 'Geography', q: 'Name a country that borders Italy.', a: [
      ['France', 1], ['Switzerland', 1], ['Austria', 2], ['Slovenia', 2], ['San Marino', 3], ['Vatican City', 3, ['vatican', 'holy see']]] },
    { s: 'History', q: 'Name one of the 15 republics of the Soviet Union.', a: [
      ['Russia', 1], ['Ukraine', 1], ['Belarus', 2, ['byelorussia', 'belorussia']], ['Kazakhstan', 2], ['Georgia', 2], ['Lithuania', 2], ['Latvia', 2], ['Estonia', 2], ['Armenia', 3], ['Azerbaijan', 3], ['Uzbekistan', 3], ['Moldova', 3, ['moldavia']], ['Turkmenistan', 4], ['Tajikistan', 4], ['Kyrgyzstan', 4, ['kirghizia']]] },
    { s: 'History', q: 'Name a member of the Warsaw Pact.', a: [
      ['Soviet Union', 1, ['ussr', 'russia']], ['East Germany', 1, ['gdr']], ['Poland', 1], ['Czechoslovakia', 2], ['Hungary', 2], ['Romania', 3], ['Bulgaria', 3], ['Albania', 4]] },
    { s: 'History', q: 'Name one of the 12 founding members of NATO (1949).', a: [
      ['United States', 1, ['usa', 'america']], ['United Kingdom', 1, ['uk', 'britain']], ['France', 1], ['Canada', 2], ['Italy', 2], ['Belgium', 2], ['Netherlands', 3], ['Norway', 3], ['Denmark', 3], ['Portugal', 3], ['Luxembourg', 4], ['Iceland', 4]] },
    { s: 'History', q: 'Name someone who has been Chancellor of West Germany or Germany since 1945.', a: [
      ['Angela Merkel', 1, ['merkel']], ['Helmut Kohl', 1, ['kohl']], ['Konrad Adenauer', 2, ['adenauer']], ['Willy Brandt', 2, ['brandt']], ['Olaf Scholz', 2, ['scholz']], ['Helmut Schmidt', 3, ['schmidt']], ['Gerhard Schröder', 3, ['schroder']], ['Friedrich Merz', 3, ['merz']], ['Ludwig Erhard', 4, ['erhard']], ['Kurt Georg Kiesinger', 4, ['kiesinger']]] },
    { s: 'History', q: 'Name one of the five D-Day landing beaches.', a: [
      ['Omaha', 1], ['Utah', 2], ['Gold', 3], ['Juno', 3], ['Sword', 3]] },
    { s: 'History', q: 'Name a country that has tested a nuclear weapon.', a: [
      ['United States', 1, ['usa', 'america']], ['Russia', 1, ['soviet union', 'ussr']], ['North Korea', 2], ['United Kingdom', 2, ['uk', 'britain']], ['France', 2], ['China', 2], ['India', 3], ['Pakistan', 3]] },
    { s: 'History', q: 'Name one of the original 13 American colonies.', a: [
      ['Virginia', 1], ['Massachusetts', 1], ['New York', 1], ['Pennsylvania', 2], ['Georgia', 2], ['New Jersey', 2], ['Connecticut', 3], ['Maryland', 3], ['North Carolina', 3], ['South Carolina', 3], ['Rhode Island', 3], ['Delaware', 4], ['New Hampshire', 4]] },
    { s: 'History', q: 'Name a leader of the Soviet Union.', a: [
      ['Stalin', 1], ['Lenin', 1], ['Gorbachev', 1], ['Khrushchev', 2], ['Brezhnev', 2], ['Andropov', 3], ['Chernenko', 4], ['Malenkov', 4]] },
    { s: 'History', q: 'Name a country that was once part of Yugoslavia.', a: [
      ['Serbia', 1], ['Croatia', 1], ['Slovenia', 2], ['Bosnia and Herzegovina', 2, ['bosnia']], ['Montenegro', 3], ['North Macedonia', 3, ['macedonia']], ['Kosovo', 4]] },
    { s: 'History', q: 'Name one of the 11 US states that formed the Confederacy.', a: [
      ['Texas', 1], ['Virginia', 1], ['Georgia', 2], ['Florida', 2], ['South Carolina', 2], ['Alabama', 2], ['Mississippi', 2], ['Louisiana', 3], ['Tennessee', 3], ['North Carolina', 3], ['Arkansas', 3]] },
    { s: 'History', q: 'Name someone who has been President of the European Commission.', a: [
      ['Ursula von der Leyen', 1, ['von der leyen']], ['Jean-Claude Juncker', 2, ['juncker']], ['José Manuel Barroso', 2, ['barroso']], ['Jacques Delors', 2, ['delors']], ['Romano Prodi', 3, ['prodi']], ['Jacques Santer', 3, ['santer']], ['Roy Jenkins', 3, ['jenkins']], ['Gaston Thorn', 4, ['thorn']], ['François-Xavier Ortoli', 4, ['ortoli']], ['Franco Malfatti', 4, ['malfatti']], ['Sicco Mansholt', 4, ['mansholt']], ['Jean Rey', 4], ['Walter Hallstein', 4, ['hallstein']]] },
    { s: 'History', q: 'Name someone who has been Secretary-General of the United Nations.', a: [
      ['António Guterres', 1, ['guterres']], ['Kofi Annan', 1, ['annan']], ['Ban Ki-moon', 2, ['ban']], ['Boutros Boutros-Ghali', 3, ['boutros-ghali', 'boutros']], ['Kurt Waldheim', 3, ['waldheim']], ['Dag Hammarskjöld', 3, ['hammarskjold']], ['U Thant', 3, ['thant']], ['Javier Pérez de Cuéllar', 4, ['perez de cuellar']], ['Trygve Lie', 4]] },
    { s: 'History', q: 'Name an Irish winner of the Nobel Peace Prize.', a: [
      ['John Hume', 1, ['hume']], ['David Trimble', 2, ['trimble']], ['Seán MacBride', 3, ['macbride']], ['Betty Williams', 3], ['Mairead Maguire', 4, ['maguire', 'mairead corrigan', 'corrigan']]] },
    { s: 'History', q: 'Name one of the Seven Hills of Rome.', a: [
      ['Palatine', 1], ['Capitoline', 2], ['Aventine', 2], ['Quirinal', 3], ['Viminal', 3], ['Esquiline', 3], ['Caelian', 4]] },
    { s: 'History', q: 'Name one of the seven Anglo-Saxon kingdoms of England.', a: [
      ['Wessex', 1], ['Mercia', 1], ['Northumbria', 2], ['Kent', 2], ['East Anglia', 3], ['Essex', 3], ['Sussex', 4]] },
    { s: 'English', q: 'Name one of the seven main Harry Potter novels.', a: [
      ['Philosopher\'s Stone', 1, ['sorcerer\'s stone']], ['Chamber of Secrets', 1], ['Prisoner of Azkaban', 2, ['azkaban']], ['Goblet of Fire', 2], ['Half-Blood Prince', 3], ['Order of the Phoenix', 3], ['Deathly Hallows', 3]] },
    { s: 'English', q: 'Name one of the seven Chronicles of Narnia books.', a: [
      ['The Lion, the Witch and the Wardrobe', 1, ['wardrobe', 'lion witch wardrobe']], ['Prince Caspian', 2], ['The Voyage of the Dawn Treader', 2, ['dawn treader']], ['The Silver Chair', 3], ['The Horse and His Boy', 3], ['The Magician\'s Nephew', 3], ['The Last Battle', 4]] },
    { s: 'English', q: 'Name one of the nine members of the Fellowship of the Ring.', a: [
      ['Frodo', 1], ['Gandalf', 1], ['Aragorn', 1], ['Legolas', 2], ['Gimli', 2], ['Samwise Gamgee', 2, ['sam', 'gamgee']], ['Merry', 3, ['meriadoc', 'brandybuck']], ['Pippin', 3, ['peregrin', 'took']], ['Boromir', 3]] },
    { s: 'English', q: 'Name someone who has been Poet Laureate of the UK since 1900.', a: [
      ['Ted Hughes', 1, ['hughes']], ['Carol Ann Duffy', 1, ['duffy']], ['John Betjeman', 2, ['betjeman']], ['Simon Armitage', 2, ['armitage']], ['Andrew Motion', 2, ['motion']], ['John Masefield', 3, ['masefield']], ['Cecil Day-Lewis', 3, ['day-lewis', 'day lewis']], ['Robert Bridges', 4, ['bridges']], ['Alfred Austin', 4, ['austin']]] },
    { s: 'English', q: 'Name a major English Romantic poet.', a: [
      ['William Wordsworth', 1, ['wordsworth']], ['John Keats', 1, ['keats']], ['Samuel Taylor Coleridge', 2, ['coleridge']], ['Percy Bysshe Shelley', 2, ['shelley']], ['Lord Byron', 2, ['byron']], ['William Blake', 3, ['blake']], ['Robert Southey', 4, ['southey']], ['John Clare', 4, ['clare']]] },
    { s: 'English', q: 'Name a James Bond novel or story collection by Ian Fleming.', a: [
      ['Casino Royale', 1], ['Goldfinger', 1], ['Dr. No', 2, ['dr no']], ['Thunderball', 2], ['From Russia with Love', 2], ['Live and Let Die', 2], ['Moonraker', 3], ['Diamonds Are Forever', 3], ['You Only Live Twice', 3], ['On Her Majesty\'s Secret Service', 3], ['The Man with the Golden Gun', 3], ['The Spy Who Loved Me', 4], ['For Your Eyes Only', 4], ['Octopussy and The Living Daylights', 4, ['octopussy']]] },
    { s: 'English', q: 'Name a play by Oscar Wilde.', a: [
      ['The Importance of Being Earnest', 1, ['earnest']], ['An Ideal Husband', 2], ['Lady Windermere\'s Fan', 2], ['A Woman of No Importance', 3], ['Salome', 3], ['Vera', 4], ['The Duchess of Padua', 4], ['A Florentine Tragedy', 4], ['La Sainte Courtisane', 4]] },
    { s: 'English', q: 'Name a novel by F. Scott Fitzgerald.', a: [
      ['The Great Gatsby', 1, ['gatsby']], ['Tender Is the Night', 2], ['This Side of Paradise', 2], ['The Beautiful and Damned', 3], ['The Last Tycoon', 3]] },
    { s: 'English', q: 'Name a part of speech.', a: [
      ['Noun', 1], ['Verb', 1], ['Adjective', 1], ['Adverb', 2], ['Pronoun', 2], ['Preposition', 2], ['Conjunction', 3], ['Interjection', 3], ['Determiner', 4], ['Article', 4]] },
    { s: 'English', q: 'Name one of the Famous Five in Enid Blyton\'s books.', a: [
      ['George', 1, ['georgina']], ['Timmy', 1], ['Julian', 2], ['Anne', 3], ['Dick', 3]] },
    { s: 'English', q: 'Name one of the Seven Dwarfs in Disney\'s Snow White.', a: [
      ['Grumpy', 1], ['Dopey', 1], ['Happy', 2], ['Sleepy', 2], ['Sneezy', 3], ['Doc', 3], ['Bashful', 4]] },
    { s: 'English', q: 'Name one of Santa\'s nine famous reindeer.', a: [
      ['Rudolph', 1], ['Prancer', 2], ['Dasher', 2], ['Dancer', 2], ['Vixen', 3], ['Comet', 3], ['Cupid', 3], ['Donner', 4, ['donder']], ['Blitzen', 4]] },
    { s: 'English', q: 'Name a novel by George Eliot.', a: [
      ['Middlemarch', 1], ['Silas Marner', 2], ['The Mill on the Floss', 2], ['Adam Bede', 2], ['Daniel Deronda', 3], ['Romola', 4], ['Felix Holt, the Radical', 4, ['felix holt']]] },
    { s: 'English', q: 'Name a novel by Virginia Woolf.', a: [
      ['Mrs Dalloway', 1], ['To the Lighthouse', 1], ['Orlando', 2], ['The Waves', 2], ['Jacob\'s Room', 3], ['The Years', 3], ['Between the Acts', 3], ['The Voyage Out', 4], ['Night and Day', 4], ['Flush', 4]] },
    { s: 'English', q: 'Name a James Joyce book (novel, stories, play or poems).', a: [
      ['Ulysses', 1], ['Dubliners', 1], ['A Portrait of the Artist as a Young Man', 2, ['portrait']], ['Finnegans Wake', 2], ['Stephen Hero', 3], ['Chamber Music', 3], ['Exiles', 3], ['Pomes Penyeach', 4], ['Giacomo Joyce', 4]] },
    { s: 'PE', q: 'Name a position on a GAA team.', a: [
      ['Goalkeeper', 1, ['goalie']], ['Full-back', 1], ['Full-forward', 1], ['Corner-back', 2], ['Corner-forward', 2], ['Midfielder', 2, ['midfield']], ['Centre-back', 3], ['Centre-forward', 3], ['Half-back', 3], ['Half-forward', 3], ['Wing-back', 4], ['Wing-forward', 4]] },
    { s: 'PE', q: 'Name a position in rugby union.', a: [
      ['Fly-half', 1, ['out-half', 'stand-off']], ['Prop', 1], ['Hooker', 2], ['Scrum-half', 2], ['Lock', 2, ['second row']], ['Winger', 2, ['wing']], ['Full-back', 2], ['Centre', 3], ['Flanker', 3, ['openside', 'blindside']], ['Number eight', 4, ['no 8']]] },
    { s: 'PE', q: 'Name an event in the decathlon.', a: [
      ['100 metres', 1, ['100m']], ['Long jump', 1], ['Shot put', 2], ['High jump', 2], ['Pole vault', 2], ['Javelin', 2], ['Discus', 3], ['400 metres', 3, ['400m']], ['1500 metres', 3, ['1500m']], ['110 metres hurdles', 4, ['110m hurdles']]] },
    { s: 'PE', q: 'Name a colour on the Olympic flag.', a: [
      ['Blue', 1], ['Red', 1], ['Yellow', 2], ['Green', 3], ['Black', 3], ['White', 4]] },
    { s: 'PE', q: 'Name a colour of ball in snooker.', a: [
      ['Red', 1], ['Black', 1], ['Yellow', 2], ['Green', 2], ['Blue', 2], ['Pink', 2], ['Brown', 3], ['White', 3]] },
    { s: 'PE', q: 'Name an athletics field event at the Olympics.', a: [
      ['High jump', 1], ['Long jump', 1], ['Javelin', 1], ['Shot put', 1], ['Discus', 2], ['Pole vault', 2], ['Triple jump', 2], ['Hammer throw', 3, ['hammer']]] },
    { s: 'PE', q: 'Name a position in basketball.', a: [
      ['Point guard', 1], ['Centre', 2], ['Shooting guard', 2], ['Small forward', 3], ['Power forward', 3]] },
    { s: 'PE', q: 'Name an apparatus in artistic gymnastics.', a: [
      ['Floor', 1], ['Vault', 1], ['Balance beam', 1], ['Rings', 2], ['Pommel horse', 2], ['Parallel bars', 2], ['Uneven bars', 3, ['asymmetric bars']], ['High bar', 4, ['horizontal bar']]] },
    { s: 'PE', q: 'Name a sport at the Winter Olympics.', a: [
      ['Alpine skiing', 1, ['skiing', 'downhill', 'slalom']], ['Ice hockey', 1], ['Figure skating', 1], ['Snowboarding', 1], ['Curling', 2], ['Bobsleigh', 2, ['bobsled']], ['Speed skating', 2], ['Ski jumping', 2], ['Luge', 2], ['Biathlon', 3], ['Cross-country skiing', 3, ['cross country']], ['Skeleton', 3], ['Freestyle skiing', 3], ['Nordic combined', 4], ['Short track', 4], ['Ski mountaineering', 4]] },
    { s: 'PE', q: 'Name a city that has hosted the Winter Olympics.', a: [
      ['Beijing', 1], ['Sochi', 1], ['Vancouver', 1], ['Salt Lake City', 2], ['Turin', 2, ['torino']], ['Calgary', 2], ['Sarajevo', 2], ['Milan', 2, ['milano']], ['Innsbruck', 3], ['Lillehammer', 3], ['Nagano', 3], ['Pyeongchang', 3], ['Sapporo', 3], ['Albertville', 3], ['Lake Placid', 3], ['Oslo', 3], ['Grenoble', 4], ['Chamonix', 4], ['St. Moritz', 4, ['st moritz', 'saint moritz']], ['Garmisch-Partenkirchen', 4, ['garmisch']], ['Cortina d\'Ampezzo', 4, ['cortina']], ['Squaw Valley', 4, ['olympic valley']]] },
    { s: 'PE', q: 'Name a classification of bone by shape.', a: [
      ['Long', 1], ['Flat', 1], ['Short', 2], ['Irregular', 3], ['Sesamoid', 4]] },
    { s: 'PE', q: 'Name a golf term for a score on a hole.', a: [
      ['Par', 1], ['Birdie', 1], ['Eagle', 1], ['Bogey', 2], ['Albatross', 3, ['double eagle']], ['Double bogey', 3], ['Hole in one', 3, ['ace']], ['Triple bogey', 4], ['Condor', 4]] },
{ s: 'Biology', q: 'Name an organelle or structure found inside a plant or animal cell.', a: [
  ['nucleus', 1], ['mitochondrion', 1, ['mitochondria']], ['cell membrane', 1, ['plasma membrane']], ['cytoplasm', 1], ['ribosome', 1], ['chloroplast', 1], ['cell wall', 2], ['endoplasmic reticulum', 2, ['ER']], ['Golgi apparatus', 2, ['Golgi body', 'Golgi']], ['vacuole', 2], ['lysosome', 2], ['nucleolus', 3], ['centriole', 3], ['cytoskeleton', 3], ['nuclear envelope', 3, ['nuclear membrane']], ['vesicle', 3], ['peroxisome', 4]] },
{ s: 'Biology', q: 'Name an enzyme involved in digestion in humans.', a: [
  ['amylase', 1, ['salivary amylase', 'pancreatic amylase']], ['pepsin', 1], ['lipase', 1], ['trypsin', 2], ['protease', 2], ['maltase', 2], ['lactase', 2], ['sucrase', 3], ['peptidase', 3], ['chymotrypsin', 3], ['carboxypeptidase', 4], ['nuclease', 4], ['rennin', 4, ['chymosin']], ['enterokinase', 4]] },
{ s: 'Biology', q: 'Name a part of the human ear.', a: [
  ['pinna', 1, ['auricle']], ['eardrum', 1, ['tympanic membrane', 'tympanum']], ['cochlea', 1], ['ear canal', 2, ['auditory canal']], ['ossicles', 2], ['malleus', 2, ['hammer']], ['incus', 2, ['anvil']], ['stapes', 2, ['stirrup']], ['semicircular canals', 3], ['oval window', 3], ['round window', 3], ['Eustachian tube', 3, ['auditory tube']], ['auditory nerve', 3, ['cochlear nerve']], ['vestibule', 4], ['organ of Corti', 4], ['saccule', 4], ['utricle', 4]] },
{ s: 'Biology', q: 'Name a part of the human female reproductive system.', a: [
  ['ovary', 1], ['uterus', 1, ['womb']], ['vagina', 1], ['fallopian tube', 1, ['oviduct', 'uterine tube']], ['cervix', 2], ['endometrium', 2], ['vulva', 3], ['follicle', 3, ['Graafian follicle']], ['corpus luteum', 3], ['fimbriae', 4], ['myometrium', 4]] },
{ s: 'Biology', q: 'Name a part of the human brain.', a: [
  ['cerebrum', 1], ['cerebellum', 1], ['medulla oblongata', 1, ['medulla']], ['hypothalamus', 2], ['cerebral cortex', 2, ['cortex']], ['brain stem', 2, ['brainstem']], ['thalamus', 3], ['pituitary gland', 3, ['pituitary']], ['corpus callosum', 3], ['pons', 3], ['midbrain', 3], ['frontal lobe', 3], ['temporal lobe', 3], ['parietal lobe', 4], ['occipital lobe', 4], ['hippocampus', 4], ['amygdala', 4]] },
{ s: 'Biology', q: 'Name a part of the human skin.', a: [
  ['epidermis', 1], ['dermis', 1], ['hair follicle', 1], ['sweat gland', 1, ['sudoriferous gland']], ['sebaceous gland', 2], ['hypodermis', 2, ['subcutaneous layer', 'subcutaneous fat']], ['capillary', 2, ['blood capillary', 'blood vessel']], ['erector pili muscle', 3, ['arrector pili']], ['sensory receptor', 3, ['touch receptor']], ['stratum corneum', 3], ['melanocyte', 3], ['sweat pore', 3], ['germinative layer', 4, ['Malpighian layer', 'stratum germinativum']], ['Pacinian corpuscle', 4], ['Meissner\'s corpuscle', 4]] },
{ s: 'Biology', q: 'Name a piece of equipment used in ecological fieldwork.', a: [
  ['quadrat', 1], ['pitfall trap', 1], ['sweep net', 2], ['thermometer', 2], ['light meter', 2, ['lux meter']], ['beating tray', 2], ['Tullgren funnel', 3], ['pooter', 3], ['kite net', 3], ['anemometer', 3], ['pH meter', 3], ['soil auger', 4], ['Secchi disc', 4], ['tape measure', 4], ['flow meter', 4]] },
{ s: 'Biology', q: 'Name a part of the lymphatic system.', a: [
  ['lymph node', 1, ['lymph gland']], ['spleen', 1], ['thymus', 1], ['tonsils', 2], ['bone marrow', 2], ['lymph vessel', 2, ['lymphatic vessel']], ['lymph', 2], ['appendix', 3], ['adenoids', 3], ['Peyer\'s patches', 4], ['lacteal', 4]] },
{ s: 'Biology', q: 'Name a part of a seed.', a: [
  ['testa', 1, ['seed coat']], ['cotyledon', 1, ['seed leaf']], ['embryo', 1], ['radicle', 1], ['plumule', 2], ['endosperm', 2], ['micropyle', 3], ['hilum', 3], ['epicotyl', 4], ['hypocotyl', 4]] },
{ s: 'Biology', q: 'Name a part of a bacterial cell.', a: [
  ['cell wall', 1], ['cell membrane', 1, ['plasma membrane']], ['cytoplasm', 1], ['ribosome', 2], ['plasmid', 2], ['flagellum', 2], ['capsule', 3], ['nucleoid', 3], ['pilus', 3, ['fimbriae', 'pili']], ['slime layer', 4], ['mesosome', 4]] },
{ s: 'Chemistry', q: 'Name a piece of apparatus used in a chemistry laboratory.', a: [
  ['beaker', 1], ['test tube', 1], ['conical flask', 1, ['Erlenmeyer flask']], ['Bunsen burner', 1], ['measuring cylinder', 2], ['burette', 2], ['pipette', 2], ['funnel', 2], ['tripod', 2], ['volumetric flask', 2], ['gauze', 3, ['wire gauze']], ['crucible', 3], ['condenser', 3, ['Liebig condenser']], ['evaporating dish', 3], ['retort stand', 3, ['clamp stand']], ['wash bottle', 4], ['thistle funnel', 4], ['desiccator', 4], ['pipeclay triangle', 4], ['round-bottomed flask', 4]] },
{ s: 'Chemistry', q: 'Name a type of chemical bond or intermolecular force.', a: [
  ['ionic bond', 1, ['ionic']], ['covalent bond', 1, ['covalent']], ['metallic bond', 2, ['metallic']], ['hydrogen bond', 2, ['hydrogen bonding']], ['van der Waals force', 2, ['van der Waals', 'London dispersion force', 'dispersion force']], ['dipole-dipole', 3, ['dipole-dipole force']], ['dative bond', 3, ['coordinate bond', 'dative covalent bond']], ['polar covalent bond', 3], ['double bond', 3], ['triple bond', 3], ['sigma bond', 4], ['pi bond', 4]] },
{ s: 'Chemistry', q: 'Name an acid-base indicator.', a: [
  ['litmus', 1], ['universal indicator', 1], ['phenolphthalein', 1], ['methyl orange', 1], ['bromothymol blue', 2], ['methyl red', 2], ['bromophenol blue', 3], ['thymol blue', 3], ['phenol red', 3], ['methyl yellow', 4], ['congo red', 4], ['cresol red', 4]] },
{ s: 'Chemistry', q: 'Name a technique for separating mixtures.', a: [
  ['filtration', 1], ['distillation', 1], ['evaporation', 1], ['chromatography', 1], ['crystallisation', 2, ['crystallization']], ['fractional distillation', 2], ['decantation', 3], ['magnetic separation', 3, ['magnetism', 'using a magnet']], ['solvent extraction', 3], ['sieving', 3], ['sublimation', 4], ['centrifugation', 4], ['separating funnel', 4], ['steam distillation', 4]] },
{ s: 'Chemistry', q: 'Name a common alloy.', a: [
  ['brass', 1], ['bronze', 1], ['steel', 1], ['solder', 2], ['stainless steel', 2], ['pewter', 2], ['cast iron', 3], ['amalgam', 3], ['sterling silver', 3], ['nichrome', 3], ['duralumin', 4], ['invar', 4], ['electrum', 4], ['white gold', 4]] },
{ s: 'Chemistry', q: 'Name an instrumental technique used in chemical analysis.', a: [
  ['mass spectrometry', 1, ['mass spectroscopy']], ['infrared spectroscopy', 1, ['IR spectroscopy', 'infra-red spectroscopy']], ['NMR spectroscopy', 2, ['NMR', 'nuclear magnetic resonance']], ['UV-visible spectroscopy', 2, ['UV spectroscopy', 'UV-vis spectroscopy']], ['gas chromatography', 2], ['atomic absorption spectroscopy', 3, ['AAS']], ['HPLC', 3, ['high performance liquid chromatography']], ['colorimetry', 3, ['colourimetry']], ['X-ray crystallography', 4], ['flame photometry', 4], ['thin layer chromatography', 3, ['TLC']], ['paper chromatography', 2]] },
{ s: 'Chemistry', q: 'Name a polymer or plastic.', a: [
  ['polythene', 1, ['polyethylene', 'polyethene']], ['PVC', 1, ['polyvinyl chloride']], ['polystyrene', 1], ['nylon', 1], ['polypropylene', 2], ['Teflon', 2, ['PTFE']], ['rubber', 2], ['polyester', 2], ['Perspex', 3, ['acrylic', 'PMMA']], ['Bakelite', 3], ['Kevlar', 3], ['polyurethane', 3], ['Lycra', 4, ['spandex']], ['Terylene', 4], ['neoprene', 4]] },
{ s: 'Chemistry', q: 'Name an ore of a metal.', a: [
  ['bauxite', 1], ['haematite', 1, ['hematite']], ['galena', 2], ['malachite', 2], ['magnetite', 2], ['cassiterite', 3], ['cinnabar', 3], ['sphalerite', 3, ['zinc blende']], ['chalcopyrite', 3], ['rutile', 4], ['pitchblende', 4, ['uraninite']], ['siderite', 4], ['chalcocite', 4]] },
{ s: 'Physics', q: 'Name a component used in an electric circuit.', a: [
  ['resistor', 1], ['bulb', 1, ['lamp', 'light bulb']], ['battery', 1, ['cell']], ['switch', 1], ['ammeter', 2], ['voltmeter', 2], ['fuse', 2], ['capacitor', 2], ['diode', 2], ['variable resistor', 3, ['rheostat', 'potentiometer']], ['LED', 3, ['light emitting diode']], ['thermistor', 3], ['LDR', 3, ['light dependent resistor']], ['transistor', 4], ['inductor', 4], ['relay', 4], ['transformer', 4]] },
{ s: 'Physics', q: 'Name a force studied in mechanics.', a: [
  ['weight', 1, ['gravity', 'gravitational force']], ['friction', 1], ['tension', 2], ['normal reaction', 2, ['normal force', 'reaction force']], ['air resistance', 2, ['drag']], ['upthrust', 2, ['buoyancy', 'buoyant force']], ['centripetal force', 3], ['applied force', 3], ['electrostatic force', 3, ['electric force', 'Coulomb force']], ['magnetic force', 3], ['thrust', 3], ['spring force', 4, ['elastic force']], ['viscous drag', 4], ['nuclear force', 4, ['strong force']]] },
{ s: 'Physics', q: 'Name an instrument used to measure a physical quantity.', a: [
  ['thermometer', 1], ['ruler', 1, ['metre stick', 'metre rule']], ['stopwatch', 1], ['ammeter', 2], ['voltmeter', 2], ['balance', 2, ['scales']], ['barometer', 2], ['micrometer', 3, ['screw gauge']], ['vernier calipers', 3, ['vernier caliper', 'callipers']], ['multimeter', 3], ['galvanometer', 3], ['oscilloscope', 3], ['Geiger counter', 3, ['Geiger-Muller tube', 'Geiger Muller counter']], ['hydrometer', 4], ['anemometer', 4], ['manometer', 4], ['spectrometer', 4]] },
{ s: 'Physics', q: 'Name a wave phenomenon.', a: [
  ['reflection', 1], ['refraction', 1], ['diffraction', 2], ['interference', 2], ['dispersion', 3], ['total internal reflection', 3], ['polarisation', 3, ['polarization']], ['Doppler effect', 3], ['resonance', 3], ['superposition', 4], ['standing waves', 4, ['stationary waves']], ['absorption', 4], ['scattering', 4], ['beats', 4]] },
{ s: 'Physics', q: 'Name a vector quantity.', a: [
  ['force', 1], ['velocity', 1], ['displacement', 1], ['acceleration', 1], ['weight', 2], ['momentum', 2], ['impulse', 3], ['electric field strength', 3], ['gravitational field strength', 3], ['magnetic flux density', 3, ['magnetic field']], ['torque', 4, ['moment']], ['angular velocity', 4], ['electric field', 4]] },
{ s: 'Physics', q: 'Name a part of an electric motor or generator.', a: [
  ['coil', 1, ['armature']], ['magnet', 1], ['commutator', 2, ['split ring commutator', 'split ring']], ['brushes', 2, ['carbon brushes']], ['slip rings', 3], ['axle', 3, ['shaft']], ['pole pieces', 4], ['field coil', 4], ['iron core', 3]] },
{ s: 'Physics', q: 'Name a stage in the life cycle of a star.', a: [
  ['nebula', 1], ['main sequence', 2], ['red giant', 2], ['supernova', 2], ['white dwarf', 2], ['black hole', 2], ['protostar', 3], ['neutron star', 3], ['red supergiant', 3], ['planetary nebula', 4], ['brown dwarf', 4], ['black dwarf', 4]] },
{ s: 'Physics', q: 'Name a layer or feature of the Sun.', a: [
  ['core', 1], ['corona', 1], ['photosphere', 2], ['chromosphere', 2], ['sunspot', 2], ['convective zone', 3, ['convection zone']], ['radiative zone', 3], ['solar flare', 3], ['prominence', 3], ['solar wind', 4], ['granule', 4, ['granulation']], ['coronal mass ejection', 4]] },
{ s: 'Physics', q: 'Name a type of lens or mirror.', a: [
  ['plane mirror', 1], ['convex lens', 1, ['converging lens']], ['concave lens', 1, ['diverging lens']], ['concave mirror', 2, ['converging mirror']], ['convex mirror', 2, ['diverging mirror']], ['parabolic mirror', 3], ['plano-convex lens', 4], ['Fresnel lens', 4], ['cylindrical lens', 4], ['bifocal lens', 4]] },
{ s: 'Maths', q: 'Name a type of function or graph.', a: [
  ['linear', 1, ['straight line']], ['quadratic', 1], ['cubic', 2], ['exponential', 2], ['logarithmic', 2, ['log']], ['trigonometric', 2, ['sine', 'cosine', 'tangent']], ['polynomial', 3], ['constant', 3], ['modulus', 3, ['absolute value']], ['reciprocal', 3], ['quartic', 4], ['rational', 4], ['step', 4], ['hyperbolic', 4]] },
{ s: 'Maths', q: 'Name a way of displaying statistical data.', a: [
  ['bar chart', 1, ['bar graph']], ['pie chart', 1], ['histogram', 1], ['line graph', 2, ['line plot']], ['scatter plot', 2, ['scatter graph', 'scatter diagram']], ['stem and leaf plot', 2, ['stem and leaf diagram', 'stem-and-leaf']], ['pictogram', 3], ['box plot', 3, ['box and whisker plot', 'boxplot']], ['frequency polygon', 3], ['ogive', 3, ['cumulative frequency curve']], ['dot plot', 4], ['frequency table', 4], ['trend line', 4]] },
{ s: 'Maths', q: 'Name a sampling method.', a: [
  ['random sampling', 1, ['random', 'simple random sampling']], ['stratified sampling', 2, ['stratified']], ['systematic sampling', 2, ['systematic']], ['cluster sampling', 3, ['cluster']], ['quota sampling', 3, ['quota']], ['convenience sampling', 3, ['convenience']], ['snowball sampling', 4, ['snowball']], ['census', 4], ['voluntary response sampling', 4]] },
{ s: 'Maths', q: 'Name a unit of length.', a: [
  ['metre', 1, ['meter', 'm']], ['centimetre', 1, ['centimeter', 'cm']], ['kilometre', 1, ['kilometer', 'km']], ['millimetre', 1, ['millimeter', 'mm']], ['mile', 2], ['inch', 2], ['foot', 2, ['feet', 'ft']], ['yard', 2], ['nautical mile', 3], ['micrometre', 3, ['micron']], ['nanometre', 4], ['fathom', 4], ['furlong', 4], ['light year', 4]] },
{ s: 'Maths', q: 'Name a term used in set theory.', a: [
  ['union', 1], ['intersection', 1], ['complement', 2], ['subset', 2], ['element', 2, ['member']], ['empty set', 2, ['null set']], ['universal set', 2], ['set difference', 3, ['difference']], ['disjoint', 3], ['cardinality', 3], ['proper subset', 3], ['Venn diagram', 3], ['power set', 4], ['cartesian product', 4]] },
{ s: 'Maths', q: 'Name a pair of angles formed when a line crosses two parallel lines, or on a straight line.', a: [
  ['alternate angles', 1], ['corresponding angles', 1], ['vertically opposite angles', 1], ['co-interior angles', 2, ['allied angles', 'interior angles']], ['supplementary angles', 2], ['complementary angles', 2], ['adjacent angles', 3], ['angles on a straight line', 3], ['angles at a point', 3], ['exterior angles', 4]] },
{ s: 'Maths', q: 'Name a rule or method used in differentiation.', a: [
  ['product rule', 1], ['quotient rule', 1], ['chain rule', 1], ['first principles', 2], ['power rule', 2], ['sum rule', 3, ['difference rule', 'sum and difference rule']], ['constant rule', 3], ['constant multiple rule', 4], ['implicit differentiation', 4], ['logarithmic differentiation', 4]] },
{ s: 'Maths', q: 'Name a three-dimensional solid.', a: [
  ['cube', 1], ['cuboid', 1, ['rectangular prism']], ['sphere', 1], ['cylinder', 1], ['cone', 1], ['pyramid', 2], ['prism', 2], ['hemisphere', 2], ['tetrahedron', 3], ['octahedron', 3], ['dodecahedron', 3], ['icosahedron', 3], ['triangular prism', 3], ['frustum', 4], ['torus', 4], ['ellipsoid', 4]] },
{ s: 'Maths', q: 'Name a type of event in probability.', a: [
  ['independent', 1, ['independent events']], ['mutually exclusive', 1], ['dependent', 2, ['dependent events']], ['complementary', 2, ['complementary events']], ['certain', 2, ['certain event']], ['impossible', 2, ['impossible event']], ['equally likely', 3], ['conditional', 3, ['conditional event']], ['exhaustive', 4], ['compound', 4, ['compound event']], ['simple', 4, ['simple event']]] },
{ s: 'Geography', q: 'Name a type of cloud.', a: [
  ['cumulus', 1], ['cumulonimbus', 1], ['cirrus', 1], ['stratus', 1], ['nimbostratus', 2], ['altocumulus', 2], ['altostratus', 2], ['stratocumulus', 3], ['cirrostratus', 3], ['cirrocumulus', 4]] },
{ s: 'Geography', q: 'Name a landform created by glacial erosion.', a: [
  ['corrie', 1, ['cirque', 'cwm']], ['u-shaped valley', 1, ['glacial trough', 'u shaped valley']], ['arete', 2], ['pyramidal peak', 2, ['horn']], ['ribbon lake', 2], ['hanging valley', 2], ['tarn', 3], ['truncated spur', 3, ['truncation spur']], ['fjord', 3, ['fiord']], ['roche moutonnee', 4], ['crag and tail', 4]] },
{ s: 'Geography', q: 'Name a landform created by glacial deposition.', a: [
  ['drumlin', 1], ['moraine', 1], ['esker', 1], ['erratic', 2, ['glacial erratic']], ['outwash plain', 3], ['kame', 3], ['kettle hole', 3, ['kettle lake', 'kettle']], ['till plain', 4]] },
{ s: 'Geography', q: 'Name a metamorphic rock.', a: [
  ['marble', 1], ['slate', 1], ['quartzite', 2], ['schist', 2], ['gneiss', 3], ['phyllite', 4], ['hornfels', 4]] },
{ s: 'Geography', q: 'Name a type of mass movement.', a: [
  ['landslide', 1], ['mudflow', 1], ['avalanche', 2], ['rockfall', 2], ['soil creep', 3, ['creep']], ['slump', 3], ['solifluction', 4], ['rotational slip', 4]] },
{ s: 'Geography', q: 'Name a source of renewable energy.', a: [
  ['solar', 1, ['solar power', 'solar energy']], ['wind', 1, ['wind power', 'wind energy']], ['hydroelectric', 1, ['hydro', 'hydropower', 'hydroelectric power']], ['wave', 2, ['wave power', 'wave energy']], ['tidal', 2, ['tidal power', 'tidal energy']], ['geothermal', 2], ['biomass', 3], ['biofuel', 3, ['biogas']]] },
{ s: 'History', q: 'Name a British Prime Minister who served between 1945 and 1997.', a: [
  ['Churchill', 1, ['Winston Churchill']], ['Thatcher', 1, ['Margaret Thatcher']], ['Attlee', 2, ['Clement Attlee']], ['Wilson', 2, ['Harold Wilson']], ['Heath', 2, ['Edward Heath', 'Ted Heath']], ['Macmillan', 2, ['Harold Macmillan']], ['Major', 3, ['John Major']], ['Callaghan', 3, ['James Callaghan', 'Jim Callaghan']], ['Eden', 3, ['Anthony Eden']], ['Douglas-Home', 4, ['Alec Douglas-Home', 'Douglas Home', 'Alec Douglas Home']]] },
{ s: 'History', q: 'Name a Young Irelander.', a: [
  ['Thomas Davis', 1, ['Davis']], ['John Mitchel', 1, ['Mitchel']], ['William Smith O\'Brien', 1, ['Smith O\'Brien']], ['Thomas Francis Meagher', 2, ['Meagher']], ['Charles Gavan Duffy', 2, ['Gavan Duffy', 'Duffy']], ['John Blake Dillon', 3, ['Blake Dillon']], ['Thomas D\'Arcy McGee', 3, ['D\'Arcy McGee']], ['James Fintan Lalor', 4, ['Fintan Lalor', 'Lalor']], ['John Martin', 4]] },
{ s: 'History', q: 'Name a Nazi concentration or extermination camp.', a: [
  ['Auschwitz', 1, ['Auschwitz-Birkenau', 'Birkenau']], ['Dachau', 1], ['Belsen', 2, ['Bergen-Belsen']], ['Buchenwald', 2], ['Treblinka', 2], ['Sachsenhausen', 3], ['Ravensbruck', 3], ['Mauthausen', 3], ['Sobibor', 3], ['Belzec', 4], ['Chelmno', 4], ['Majdanek', 4], ['Theresienstadt', 4]] },
{ s: 'History', q: 'Name a European country that stayed neutral during World War II.', a: [
  ['Ireland', 1], ['Switzerland', 1], ['Sweden', 1], ['Spain', 2], ['Portugal', 2], ['Turkey', 3], ['Liechtenstein', 4], ['Andorra', 4], ['Vatican City', 4, ['Vatican', 'Holy See']]] },
{ s: 'History', q: 'Name a member of the Tripartite Pact (Axis alliance) during World War II.', a: [
  ['Germany', 1], ['Italy', 1], ['Japan', 1], ['Hungary', 2], ['Romania', 2], ['Bulgaria', 3], ['Slovakia', 3], ['Croatia', 4], ['Yugoslavia', 4]] },
{ s: 'English', q: 'Name a figure of speech or poetic device.', a: [
  ['simile', 1], ['metaphor', 1], ['personification', 1], ['alliteration', 1], ['onomatopoeia', 1], ['hyperbole', 2], ['imagery', 2], ['irony', 2], ['assonance', 2], ['symbolism', 2, ['symbol']], ['oxymoron', 2], ['repetition', 2], ['enjambment', 3], ['juxtaposition', 3], ['paradox', 3], ['consonance', 3], ['anaphora', 4], ['apostrophe', 4], ['metonymy', 4], ['euphemism', 3]] },
{ s: 'English', q: 'Name a character in King Lear.', a: [
  ['Lear', 1, ['King Lear']], ['Cordelia', 1], ['Goneril', 1], ['Regan', 1], ['Edmund', 2], ['Edgar', 2], ['Gloucester', 2, ['Earl of Gloucester']], ['Fool', 2, ['the Fool']], ['Kent', 3, ['Earl of Kent']], ['Albany', 3, ['Duke of Albany']], ['Cornwall', 3, ['Duke of Cornwall']], ['Oswald', 4], ['Burgundy', 4, ['Duke of Burgundy']], ['King of France', 4, ['France']]] },
{ s: 'English', q: 'Name a collection of poetry by Seamus Heaney.', a: [
  ['Death of a Naturalist', 1], ['North', 1], ['Door into the Dark', 2], ['Wintering Out', 2], ['Field Work', 2], ['Station Island', 2], ['Seeing Things', 3], ['The Spirit Level', 3, ['Spirit Level']], ['The Haw Lantern', 3, ['Haw Lantern']], ['Electric Light', 4], ['District and Circle', 4], ['Human Chain', 4]] },
{ s: 'English', q: 'Name a punctuation mark.', a: [
  ['full stop', 1, ['period']], ['comma', 1], ['question mark', 1], ['exclamation mark', 1, ['exclamation point']], ['apostrophe', 1], ['colon', 2], ['semicolon', 2, ['semi-colon']], ['hyphen', 2], ['dash', 2], ['brackets', 2, ['parentheses']], ['quotation marks', 2, ['inverted commas', 'speech marks', 'quotation mark']], ['ellipsis', 3], ['slash', 4, ['forward slash', 'oblique']]] },
{ s: 'English', q: 'Name a play by J.M. Synge.', a: [
  ['The Playboy of the Western World', 1, ['Playboy of the Western World', 'Playboy']], ['Riders to the Sea', 1], ['In the Shadow of the Glen', 2, ['Shadow of the Glen']], ['The Well of the Saints', 3, ['Well of the Saints']], ['The Tinker\'s Wedding', 3, ['Tinker\'s Wedding']], ['Deirdre of the Sorrows', 4]] },
{ s: 'English', q: 'Name a type of noun.', a: [
  ['common', 1, ['common noun']], ['proper', 1, ['proper noun']], ['abstract', 2, ['abstract noun']], ['collective', 2, ['collective noun']], ['concrete', 3, ['concrete noun']], ['compound', 3, ['compound noun']], ['countable', 4, ['countable noun', 'count noun']], ['uncountable', 4, ['uncountable noun', 'mass noun']]] },
{ s: 'English', q: 'Name a play by Brian Friel.', a: [
  ['Dancing at Lughnasa', 1], ['Translations', 1], ['Philadelphia, Here I Come!', 2, ['Philadelphia Here I Come']], ['Faith Healer', 2], ['Aristocrats', 3], ['Making History', 3], ['Molly Sweeney', 3], ['The Freedom of the City', 3, ['Freedom of the City']], ['Volunteers', 4], ['Lovers', 4], ['The Gentle Island', 4, ['Gentle Island']], ['The Home Place', 4, ['Home Place']], ['Give Me Your Answer, Do!', 4, ['Give Me Your Answer Do']]] },
{ s: 'PE', q: 'Name a competitive swimming stroke.', a: [
  ['freestyle', 1, ['front crawl', 'crawl']], ['backstroke', 1, ['back crawl']], ['breaststroke', 1], ['butterfly', 1], ['individual medley', 3, ['medley']]] },
{ s: 'PE', q: 'Name one of the main nutrient groups in the diet.', a: [
  ['carbohydrate', 1, ['carbs']], ['protein', 1], ['fat', 1, ['lipid', 'fats']], ['vitamins', 2, ['vitamin']], ['minerals', 2, ['mineral']], ['water', 2], ['fibre', 3, ['fiber']]] },
{ s: 'PE', q: 'Name a bone of the lower limb.', a: [
  ['femur', 1, ['thigh bone']], ['tibia', 1, ['shin bone']], ['fibula', 2], ['patella', 2, ['kneecap']], ['tarsals', 3, ['tarsal']], ['metatarsals', 3, ['metatarsal']], ['phalanges', 3, ['phalanx']], ['calcaneus', 4, ['heel bone']], ['talus', 4]] },
{ s: 'PE', q: 'Name a chamber or major blood vessel of the heart.', a: [
  ['right atrium', 1], ['left atrium', 1], ['right ventricle', 1], ['left ventricle', 1], ['aorta', 1], ['vena cava', 2], ['pulmonary artery', 2], ['pulmonary vein', 2]] },
{ s: 'PE', q: 'Name a method of fitness training.', a: [
  ['circuit training', 1, ['circuit']], ['interval training', 1, ['interval']], ['continuous training', 1, ['continuous']], ['fartlek', 2, ['fartlek training']], ['weight training', 2, ['weights', 'resistance training']], ['plyometrics', 3, ['plyometric training']], ['cross training', 3], ['flexibility training', 3, ['stretching']], ['altitude training', 4]] },
{ s: 'PE', q: 'Name a track event in athletics.', a: [
  ['100m', 1, ['100 metres', '100 meters', '100m sprint']], ['200m', 1, ['200 metres', '200 meters']], ['400m', 1, ['400 metres', '400 meters']], ['800m', 1, ['800 metres', '800 meters']], ['1500m', 2, ['1500 metres', '1500 meters']], ['5000m', 2, ['5000 metres', '5000 meters']], ['10000m', 2, ['10000 metres', '10000 meters']], ['marathon', 2], ['relay', 2, ['4x100m', '4x400m']], ['hurdles', 2, ['110m hurdles', '100m hurdles', '400m hurdles']], ['steeplechase', 3, ['3000m steeplechase']], ['race walk', 4, ['racewalking', 'race walking']]] },
{ s: 'PE', q: 'Name a position in soccer.', a: [
  ['goalkeeper', 1, ['keeper']], ['striker', 1, ['centre forward', 'center forward']], ['centre back', 2, ['center back', 'centre half', 'central defender']], ['full back', 2, ['fullback']], ['winger', 2, ['wide midfielder']], ['centre midfielder', 2, ['central midfielder', 'center midfielder']], ['defensive midfielder', 3, ['holding midfielder']], ['attacking midfielder', 3], ['wing back', 3, ['wingback']], ['sweeper', 4, ['libero']]] },
{ s: 'PE', q: 'Name a principle of training.', a: [
  ['overload', 1], ['specificity', 1], ['progression', 2], ['reversibility', 2], ['frequency', 2], ['intensity', 3], ['tedium', 3], ['individual differences', 4]] },
{ s: 'Home Economics', q: 'Name a type of pastry.', a: [
  ['shortcrust', 1], ['puff', 1], ['flaky', 2], ['choux', 2], ['rough puff', 2], ['filo', 3, ['phyllo']], ['hot water crust', 4, ['hot water']], ['suet', 4], ['sweet shortcrust', 4]] },
{ s: 'Home Economics', q: 'Name an organ or gland involved in human digestion.', a: [
  ['stomach', 1], ['mouth', 1], ['small intestine', 1], ['large intestine', 1], ['oesophagus', 2, ['esophagus', 'gullet']], ['liver', 2], ['pancreas', 2], ['gall bladder', 3, ['gallbladder']], ['salivary gland', 3], ['rectum', 3], ['anus', 4], ['duodenum', 4], ['ileum', 4], ['colon', 4]] },
{ s: 'Home Economics', q: 'Name a hand sewing stitch.', a: [
  ['running stitch', 1, ['running']], ['back stitch', 1, ['backstitch']], ['tacking', 1, ['tacking stitch', 'basting']], ['hemming', 2, ['hemming stitch']], ['blanket stitch', 2], ['slip stitch', 2], ['overcasting', 3, ['overcast stitch', 'overcast']], ['whip stitch', 3, ['whipping']], ['cross stitch', 3], ['herringbone stitch', 4, ['herringbone']], ['french knot', 4], ['chain stitch', 4]] },
{ s: 'Home Economics', q: 'Name a method of payment available to consumers.', a: [
  ['cash', 1], ['debit card', 1], ['credit card', 1], ['cheque', 2, ['check']], ['direct debit', 2], ['standing order', 2], ['bank transfer', 3, ['credit transfer', 'electronic transfer']], ['store card', 3], ['contactless', 3], ['gift voucher', 4, ['voucher', 'gift card']], ['hire purchase', 4], ['paypal', 4]] },
{ s: 'Home Economics', q: 'Name a type of food additive.', a: [
  ['preservative', 1], ['colouring', 1, ['colour', 'colourant']], ['sweetener', 2], ['flavouring', 2, ['flavour']], ['emulsifier', 2], ['antioxidant', 3], ['stabiliser', 3], ['thickener', 3], ['flavour enhancer', 3], ['acidity regulator', 4, ['acid']], ['raising agent', 4], ['anticaking agent', 4], ['humectant', 4], ['gelling agent', 4]] },
{ s: 'Art', q: 'Name a Renaissance artist.', a: [
  ['leonardo da vinci', 1, ['leonardo', 'da vinci']], ['michelangelo', 1], ['raphael', 1], ['botticelli', 2], ['titian', 2], ['donatello', 2], ['giotto', 3], ['brunelleschi', 3], ['masaccio', 3], ['bellini', 3], ['giorgione', 4], ['piero della francesca', 4], ['ghiberti', 4], ['fra angelico', 4], ['durer', 4, ['albrecht durer']]] },
{ s: 'Art', q: 'Name a Fauvist artist.', a: [
  ['henri matisse', 1, ['matisse']], ['andre derain', 2, ['derain']], ['maurice de vlaminck', 2, ['vlaminck']], ['georges braque', 3, ['braque']], ['raoul dufy', 3, ['dufy']], ['georges rouault', 4, ['rouault']], ['albert marquet', 4, ['marquet']], ['kees van dongen', 4, ['van dongen']], ['henri manguin', 4, ['manguin']]] },
{ s: 'Art', q: 'Name a painting by Leonardo da Vinci.', a: [
  ['mona lisa', 1, ['la gioconda']], ['the last supper', 1, ['last supper']], ['lady with an ermine', 2], ['virgin of the rocks', 2, ['madonna of the rocks']], ['salvator mundi', 3], ['the annunciation', 3, ['annunciation']], ['adoration of the magi', 3], ['ginevra de benci', 4], ['la belle ferronniere', 4], ['saint john the baptist', 4, ['st john the baptist', 'john the baptist']], ['benois madonna', 4], ['the baptism of christ', 4, ['baptism of christ']]] },
{ s: 'Art', q: 'Name an Abstract Expressionist painter.', a: [
  ['jackson pollock', 1, ['pollock']], ['mark rothko', 1, ['rothko']], ['willem de kooning', 2, ['de kooning']], ['franz kline', 3, ['kline']], ['barnett newman', 3, ['newman']], ['robert motherwell', 3, ['motherwell']], ['clyfford still', 4, ['still']], ['lee krasner', 4, ['krasner']], ['helen frankenthaler', 4, ['frankenthaler']], ['arshile gorky', 4, ['gorky']]] },
{ s: 'Art', q: 'Name one of Michelangelo\'s sculptures.', a: [
  ['david', 1], ['pieta', 1, ['the pieta']], ['moses', 2], ['bacchus', 3], ['dying slave', 3], ['rebellious slave', 3], ['madonna of bruges', 3, ['bruges madonna']], ['rondanini pieta', 4], ['risen christ', 4], ['battle of the centaurs', 4], ['madonna of the steps', 4], ['night', 4], ['day', 4], ['dawn', 4], ['dusk', 4]] },
{ s: 'Art', q: 'Name a drawing or shading technique.', a: [
  ['hatching', 1], ['cross hatching', 1, ['crosshatching']], ['shading', 1], ['blending', 2], ['stippling', 2], ['contour drawing', 3, ['contour']], ['scribbling', 3], ['smudging', 3], ['scumbling', 4], ['tonal shading', 4, ['tone']], ['gesture drawing', 4], ['blind contour', 4], ['sgraffito', 4]] },
{ s: 'French', q: 'Name a vegetable in French.', a: [
  ['carotte', 1], ['pomme de terre', 1], ['oignon', 1], ['tomate', 1], ['haricot', 2, ['haricot vert']], ['champignon', 2], ['chou', 2], ['laitue', 2, ['salade']], ['petit pois', 2], ['concombre', 3], ['poireau', 3], ['ail', 3], ['courgette', 3], ['chou-fleur', 3], ['epinards', 4, ['épinard']], ['aubergine', 4], ['poivron', 4], ['radis', 4]] },
{ s: 'French', q: 'Name an item of clothing in French.', a: [
  ['pantalon', 1], ['robe', 1], ['jupe', 1], ['chemise', 1], ['pull', 2], ['veste', 2], ['manteau', 2], ['chaussures', 2], ['chaussettes', 2], ['cravate', 3], ['bottes', 3], ['gants', 3], ['echarpe', 3], ['casquette', 3], ['maillot de bain', 4], ['ceinture', 4], ['imperméable', 4], ['bonnet', 4]] },
{ s: 'French', q: 'Name a farm animal in French.', a: [
  ['vache', 1], ['cochon', 1], ['mouton', 1], ['poule', 1], ['cheval', 1], ['chèvre', 2], ['canard', 2], ['âne', 2], ['coq', 2], ['lapin', 3], ['dinde', 3], ['oie', 3], ['taureau', 4], ['agneau', 4], ['veau', 4], ['poussin', 4]] },
{ s: 'French', q: 'Name a type of shop in French.', a: [
  ['boulangerie', 1], ['pharmacie', 1], ['supermarché', 1], ['boucherie', 2], ['pâtisserie', 2], ['épicerie', 2], ['librairie', 2], ['poissonnerie', 3], ['charcuterie', 3], ['tabac', 3], ['fromagerie', 3], ['quincaillerie', 4], ['papeterie', 4], ['marchand de journaux', 4], ['bureau de poste', 4], ['fleuriste', 4]] },
{ s: 'French', q: 'Name a French preposition of place.', a: [
  ['dans', 1], ['sur', 1], ['sous', 1], ['devant', 1], ['derrière', 2], ['entre', 2], ['à côté de', 2], ['près de', 2], ['en face de', 3], ['chez', 3], ['loin de', 3], ['au-dessus de', 4], ['au-dessous de', 4], ['autour de', 4], ['au milieu de', 4]] },
{ s: 'French', q: 'Name a sport in French.', a: [
  ['football', 1], ['tennis', 1], ['natation', 1], ['rugby', 2], ['basket', 2, ['basketball', 'basket-ball']], ['judo', 2], ['cyclisme', 2], ['ski', 2], ['golf', 3], ['handball', 3], ['équitation', 3], ['athlétisme', 3], ['voile', 4], ['escrime', 4], ['aviron', 4], ['volley', 4]] },
{ s: 'Irish', q: 'Name a multiple of ten from 10 to 100 in Irish.', a: [
  ['deich', 1], ['fiche', 1], ['tríocha', 2], ['daichead', 2], ['caoga', 3], ['seasca', 3], ['seachtó', 3], ['ochtó', 4], ['nócha', 4], ['céad', 1]] },
{ s: 'Irish', q: 'Name an item of clothing in Irish.', a: [
  ['léine', 1], ['geansaí', 1], ['bríste', 1], ['sciorta', 1], ['hata', 2], ['bróg', 2, ['bróga']], ['stoca', 2, ['stocaí']], ['cóta', 2], ['gúna', 2], ['culaith', 3], ['carbhat', 3], ['casóg', 3], ['scairf', 3], ['caipín', 4], ['blús', 4], ['miotóg', 4], ['bríste gairid', 4]] },
{ s: 'Irish', q: 'Name a farm animal in Irish.', a: [
  ['bó', 1], ['capall', 1], ['caora', 1], ['muc', 1], ['gabhar', 2], ['asal', 2], ['cearc', 2], ['coileach', 2], ['lacha', 3], ['tarbh', 3], ['uan', 3], ['géadh', 4, ['gé']], ['laogh', 4], ['searrach', 4], ['banbh', 4]] },
{ s: 'Irish', q: 'Name a form of the preposition "faoi" with a pronoun (like fúm).', a: [
  ['fúm', 1], ['fút', 1], ['faoi', 1], ['fúithi', 2], ['fúinn', 2], ['fúibh', 3], ['fúthu', 3]] },
{ s: 'Irish', q: 'Name a drink in Irish.', a: [
  ['tae', 1], ['bainne', 1], ['uisce', 1], ['caife', 1], ['sú', 2, ['sú oráiste']], ['líomanáid', 2], ['beoir', 3], ['fíon', 3], ['cóla', 3], ['bainne géar', 4], ['uisce beatha', 4]] },
{ s: 'Irish', q: 'Name a vegetable in Irish.', a: [
  ['práta', 1, ['prátaí']], ['cairéad', 1, ['cairéid']], ['oinniún', 1, ['oinniúin']], ['cabáiste', 2], ['tomáta', 2, ['tomátaí']], ['leitís', 2], ['peasairí', 3, ['pónairí']], ['brocailí', 3], ['cóilis', 4]] },
{ s: 'Spanish', q: 'Name a vegetable in Spanish.', a: [
  ['patata', 1], ['zanahoria', 1], ['cebolla', 1], ['tomate', 1], ['lechuga', 2], ['guisantes', 2], ['pepino', 2], ['pimiento', 2], ['ajo', 3], ['coliflor', 3], ['champiñón', 3, ['champiñones']], ['judías verdes', 3], ['berenjena', 4], ['calabacín', 4], ['espinacas', 4], ['puerro', 4]] },
{ s: 'Spanish', q: 'Name an item of clothing in Spanish.', a: [
  ['camisa', 1], ['pantalones', 1], ['falda', 1], ['vestido', 1], ['zapatos', 2], ['calcetines', 2], ['chaqueta', 2], ['abrigo', 2], ['jersey', 2], ['corbata', 3], ['gorra', 3], ['botas', 3], ['bufanda', 3], ['guantes', 3], ['sombrero', 4], ['cinturón', 4], ['bañador', 4], ['impermeable', 4]] },
{ s: 'Spanish', q: 'Name a sport in Spanish.', a: [
  ['fútbol', 1], ['baloncesto', 1], ['tenis', 1], ['natación', 1], ['ciclismo', 2], ['balonmano', 2], ['atletismo', 2], ['golf', 2], ['esquí', 3], ['voleibol', 3], ['rugby', 3], ['equitación', 3], ['piragüismo', 4], ['esgrima', 4], ['remo', 4], ['vela', 4]] },
{ s: 'Spanish', q: 'Name a Spanish preposition or phrase of place.', a: [
  ['en', 1], ['sobre', 1], ['debajo de', 1], ['encima de', 1], ['delante de', 2], ['detrás de', 2], ['entre', 2], ['al lado de', 2], ['cerca de', 3], ['lejos de', 3], ['enfrente de', 3], ['bajo', 4], ['junto a', 4], ['alrededor de', 4], ['dentro de', 4], ['fuera de', 4]] },
{ s: 'Spanish', q: 'Name a farm animal in Spanish.', a: [
  ['vaca', 1], ['cerdo', 1], ['oveja', 1], ['gallina', 1], ['caballo', 1], ['cabra', 2], ['burro', 2], ['pato', 2], ['gallo', 2], ['conejo', 3], ['pavo', 3], ['ganso', 3], ['toro', 4], ['cordero', 4], ['ternero', 4], ['pollito', 4]] },
{ s: 'Spanish', q: 'Name a type of shop in Spanish.', a: [
  ['panadería', 1], ['carnicería', 1], ['farmacia', 1], ['supermercado', 1], ['pescadería', 2], ['frutería', 2], ['librería', 2], ['pastelería', 2], ['estanco', 3], ['zapatería', 3], ['mercado', 3], ['peluquería', 3], ['charcutería', 4], ['papelería', 4], ['floristería', 4], ['ferretería', 4]] },
{ s: 'Biology', q: 'Name a sugar (monosaccharide or disaccharide) studied in Leaving Cert Biology.', a: [
      ['glucose', 1, ['dextrose']], ['sucrose', 1, ['table sugar']], ['fructose', 2, ['fruit sugar']], ['lactose', 2, ['milk sugar']], ['maltose', 2, ['malt sugar']], ['galactose', 3], ['ribose', 3], ['deoxyribose', 4]] },
    { s: 'Biology', q: 'Name one of the six elements that make up most of the molecules of living things.', a: [
      ['carbon', 1, ['C']], ['oxygen', 1, ['O']], ['hydrogen', 1, ['H']], ['nitrogen', 2, ['N']], ['phosphorus', 3, ['P']], ['sulfur', 3, ['sulphur', 'S']]] },
    { s: 'Biology', q: 'Name a reagent or indicator used in a Leaving Cert Biology food test or experiment.', a: [
      ['Benedict\'s solution', 1, ['Benedicts', 'Benedict\'s reagent']], ['iodine', 1, ['iodine solution', 'Lugol\'s iodine']], ['biuret', 1, ['biuret reagent']], ['ethanol', 2, ['alcohol']], ['limewater', 2, ['lime water']], ['universal indicator', 2], ['litmus', 2, ['litmus paper']], ['DCPIP', 3], ['Sudan III', 3], ['Fehling\'s solution', 3, ['Fehlings']], ['hydrogencarbonate indicator', 3, ['bicarbonate indicator']], ['methylene blue', 4], ['phenolphthalein', 4]] },
    { s: 'Biology', q: 'Name a mineral needed in the human diet.', a: [
      ['calcium', 1], ['iron', 1], ['sodium', 2], ['potassium', 2], ['iodine', 2], ['magnesium', 3], ['phosphorus', 3], ['zinc', 3], ['fluoride', 4], ['chloride', 4]] },
    { s: 'Biology', q: 'Name a type of lipid.', a: [
      ['triglyceride', 1, ['triacylglycerol']], ['phospholipid', 1], ['cholesterol', 2], ['steroid', 2], ['fatty acid', 2], ['wax', 3], ['fat', 1], ['oil', 2]] },
    { s: 'Biology', q: 'Name a way in which substances cross a cell membrane.', a: [
      ['diffusion', 1], ['osmosis', 1], ['active transport', 1], ['facilitated diffusion', 2], ['endocytosis', 3], ['exocytosis', 3], ['phagocytosis', 3], ['pinocytosis', 4]] },
    { s: 'Biology', q: 'Name a factor that affects the rate of an enzyme-controlled reaction.', a: [
      ['temperature', 1, ['heat']], ['pH', 1, ['acidity']], ['substrate concentration', 2], ['enzyme concentration', 2], ['inhibitor', 3, ['inhibitors']], ['cofactor', 4, ['coenzyme']]] },
    { s: 'Biology', q: 'Name a factor that affects the rate of photosynthesis.', a: [
      ['light intensity', 1, ['light']], ['carbon dioxide concentration', 1, ['carbon dioxide', 'CO2']], ['temperature', 1], ['water', 2, ['water availability']], ['wavelength of light', 3, ['colour of light', 'light colour', 'light wavelength']], ['chlorophyll', 3], ['enzymes', 4]] },
    { s: 'Biology', q: 'Name a factor that affects the rate of transpiration.', a: [
      ['temperature', 1], ['wind', 1, ['air movement']], ['humidity', 1], ['light intensity', 2, ['light']], ['soil water', 3, ['water availability', 'water supply']], ['number of stomata', 3, ['stomata']], ['leaf surface area', 4, ['leaf area']], ['cuticle thickness', 4]] },
    { s: 'Biology', q: 'Name a type of gene mutation.', a: [
      ['substitution', 1, ['point mutation']], ['insertion', 1], ['deletion', 1], ['frameshift', 2], ['silent', 3, ['silent mutation']], ['missense', 3], ['nonsense', 3], ['inversion', 4], ['duplication', 4], ['translocation', 4]] },
    { s: 'Biology', q: 'Name a source of genetic variation in a species.', a: [
      ['mutation', 1], ['crossing over', 1, ['recombination', 'chiasma']], ['independent assortment', 2], ['random fertilisation', 2, ['random fertilization']], ['non-disjunction', 4, ['nondisjunction']]] },
    { s: 'Biology', q: 'Name a scientist who contributed to the discovery of the structure of DNA.', a: [
      ['Watson', 1, ['James Watson']], ['Crick', 1, ['Francis Crick']], ['Franklin', 1, ['Rosalind Franklin']], ['Wilkins', 2, ['Maurice Wilkins']], ['Chargaff', 3, ['Erwin Chargaff']], ['Pauling', 4, ['Linus Pauling']], ['Gosling', 4, ['Raymond Gosling']]] },
    { s: 'Biology', q: 'Name a scientist linked to the discovery of cells or to cell theory.', a: [
      ['Hooke', 1, ['Robert Hooke']], ['Leeuwenhoek', 1, ['van Leeuwenhoek', 'Anton van Leeuwenhoek']], ['Schleiden', 2, ['Matthias Schleiden']], ['Schwann', 2, ['Theodor Schwann']], ['Virchow', 3, ['Rudolf Virchow']], ['Brown', 4, ['Robert Brown']], ['Golgi', 4, ['Camillo Golgi']]] },
    { s: 'Biology', q: 'Name a type of evidence for evolution.', a: [
      ['fossils', 1, ['fossil record', 'fossil']], ['comparative anatomy', 2, ['homologous structures', 'homologous structure']], ['DNA comparison', 2, ['DNA', 'molecular evidence', 'DNA evidence', 'genetics']], ['embryology', 3, ['comparative embryology']], ['biogeography', 3, ['geographical distribution']], ['vestigial structures', 3, ['vestigial organs', 'vestigial structure']], ['antibiotic resistance', 3], ['industrial melanism', 4, ['peppered moth']], ['selective breeding', 4, ['artificial selection']]] },
    { s: 'Biology', q: 'Name a class of vertebrate animal.', a: [
      ['mammals', 1, ['mammal']], ['birds', 1, ['bird', 'aves']], ['fish', 1, ['fishes']], ['reptiles', 1, ['reptile']], ['amphibians', 1, ['amphibian']], ['bony fish', 3], ['cartilaginous fish', 4], ['jawless fish', 4]] },
    { s: 'Biology', q: 'Name a major group of plants.', a: [
      ['flowering plants', 1, ['angiosperm', 'angiosperms']], ['ferns', 1, ['fern']], ['mosses', 1, ['moss', 'bryophyte', 'bryophytes']], ['conifers', 2, ['conifer', 'gymnosperm', 'gymnosperms']], ['liverworts', 3, ['liverwort']], ['monocotyledons', 3, ['monocot', 'monocots', 'monocotyledon']], ['dicotyledons', 3, ['dicot', 'dicots', 'dicotyledon']], ['horsetails', 4, ['horsetail']]] },
    { s: 'Biology', q: 'Name a shape or arrangement of bacterial cells.', a: [
      ['coccus', 1, ['cocci', 'spherical']], ['bacillus', 1, ['bacilli', 'rod', 'rod-shaped']], ['spirillum', 2, ['spirilla', 'spiral']], ['vibrio', 3, ['comma-shaped']], ['spirochaete', 3, ['spirochete']], ['streptococcus', 3, ['streptococci']], ['staphylococcus', 3, ['staphylococci']], ['diplococcus', 4, ['diplococci']]] },
    { s: 'Biology', q: 'Name a type of pathogen.', a: [
      ['bacteria', 1, ['bacterium']], ['virus', 1, ['viruses']], ['fungus', 2, ['fungi']], ['protozoa', 2, ['protozoan', 'protist']], ['parasitic worm', 3, ['helminth', 'worm', 'parasite']], ['prion', 4, ['prions']]] },
    { s: 'Biology', q: 'Name a non-specific (first-line) defence of the human body against pathogens.', a: [
      ['skin', 1], ['mucus', 1], ['stomach acid', 2, ['hydrochloric acid', 'gastric acid']], ['cilia', 2], ['tears', 3, ['lysozyme']], ['saliva', 3], ['sweat', 3], ['earwax', 4, ['ear wax']], ['normal flora', 4, ['natural flora', 'gut flora', 'friendly bacteria']]] },
    { s: 'Biology', q: 'Name a type of immunity.', a: [
      ['natural active', 1, ['natural active immunity']], ['artificial active', 1, ['artificial active immunity']], ['natural passive', 2, ['natural passive immunity']], ['artificial passive', 2, ['artificial passive immunity']], ['innate', 3, ['innate immunity', 'non-specific']], ['adaptive', 3, ['adaptive immunity', 'specific']], ['cell-mediated', 4, ['cell mediated']], ['humoral', 4, ['antibody-mediated']]] },
    { s: 'Biology', q: 'Name a process in the nitrogen cycle.', a: [
      ['nitrogen fixation', 1, ['fixation']], ['nitrification', 1], ['denitrification', 2], ['decay', 2, ['decomposition', 'ammonification', 'putrefaction']], ['uptake by plants', 3, ['assimilation', 'absorption']], ['leaching', 3], ['lightning', 4], ['feeding', 4]] },
    { s: 'Biology', q: 'Name an abiotic factor of an ecosystem.', a: [
      ['temperature', 1], ['light', 1, ['light intensity', 'sunlight']], ['water', 1, ['moisture', 'rainfall']], ['pH', 2, ['acidity']], ['soil type', 2, ['soil', 'edaphic']], ['wind', 2], ['humidity', 3], ['salinity', 3], ['oxygen', 3, ['oxygen level']], ['altitude', 3], ['slope', 4, ['aspect']], ['tides', 4, ['tide']], ['mineral content', 4, ['nutrients']]] },
    { s: 'Biology', q: 'Name a role that an organism can play in a food web.', a: [
      ['producer', 1], ['primary consumer', 1], ['secondary consumer', 2], ['tertiary consumer', 2], ['decomposer', 1], ['herbivore', 1], ['carnivore', 1], ['omnivore', 2], ['detritivore', 3], ['scavenger', 3], ['saprophyte', 4, ['saprotroph']], ['predator', 2], ['prey', 2], ['parasite', 3]] },
    { s: 'Biology', q: 'Name a type of relationship between organisms in an ecosystem.', a: [
      ['predation', 1, ['predator-prey', 'predator and prey']], ['competition', 1], ['parasitism', 2], ['mutualism', 2, ['symbiosis']], ['commensalism', 3], ['herbivory', 3, ['grazing']], ['scavenging', 4], ['amensalism', 4]] },
    { s: 'Biology', q: 'Name a type of habitat studied in Irish ecological fieldwork.', a: [
      ['woodland', 1, ['forest']], ['hedgerow', 1], ['seashore', 1, ['rocky shore', 'shore', 'beach']], ['grassland', 1, ['field', 'meadow']], ['pond', 2], ['river', 2, ['stream']], ['lake', 2], ['bog', 2, ['peatland']], ['sand dune', 3, ['dunes']], ['estuary', 3], ['salt marsh', 3], ['heath', 4, ['heathland']], ['mudflat', 4]] },
    { s: 'Biology', q: 'Name a method of natural vegetative propagation in plants.', a: [
      ['runner', 1, ['stolon']], ['tuber', 1], ['bulb', 1], ['rhizome', 2], ['corm', 3], ['sucker', 3], ['plantlet', 4], ['layering', 3], ['offset', 4]] },
    { s: 'Biology', q: 'Name a type of plant growth response to a stimulus.', a: [
      ['phototropism', 1], ['geotropism', 1, ['gravitropism']], ['hydrotropism', 2], ['thigmotropism', 3], ['chemotropism', 3], ['photoperiodism', 3], ['nastic movement', 4, ['nasty', 'thigmonasty']]] },
    { s: 'Biology', q: 'Name a tissue or cell layer found in a plant stem or root.', a: [
      ['xylem', 1], ['phloem', 1], ['epidermis', 1], ['cortex', 2], ['cambium', 2], ['pith', 2], ['endodermis', 3], ['pericycle', 3], ['parenchyma', 3], ['collenchyma', 4], ['sclerenchyma', 4], ['meristem', 3], ['vascular bundle', 3]] },
    { s: 'Biology', q: 'Name a type of joint in the human body.', a: [
      ['ball and socket', 1], ['hinge', 1], ['pivot', 2], ['gliding', 2, ['plane']], ['saddle', 3], ['fixed', 2, ['immovable', 'suture']], ['condyloid', 4, ['ellipsoid']], ['slightly movable', 3, ['cartilaginous']], ['synovial', 3, ['freely movable']]] },
    { s: 'Biology', q: 'Name a part of a synovial joint.', a: [
      ['cartilage', 1], ['synovial fluid', 1], ['bone', 1], ['ligament', 2], ['synovial membrane', 2], ['joint capsule', 3, ['capsule']], ['tendon', 3], ['bursa', 4]] },
    { s: 'Biology', q: 'Name a part of a human tooth.', a: [
      ['enamel', 1], ['dentine', 1, ['dentin']], ['pulp', 1, ['pulp cavity']], ['root', 2], ['crown', 2], ['gum', 3, ['gingiva']], ['cement', 3, ['cementum']], ['nerve', 2], ['blood vessels', 3, ['blood vessel']], ['neck', 4]] },
    { s: 'Biology', q: 'Name a hormone made by a gland other than the pituitary.', a: [
      ['insulin', 1], ['adrenaline', 1, ['epinephrine']], ['oestrogen', 1, ['estrogen']], ['testosterone', 1], ['progesterone', 2], ['thyroxine', 2], ['glucagon', 2], ['cortisol', 3], ['melatonin', 3], ['noradrenaline', 3, ['norepinephrine']], ['aldosterone', 4], ['calcitonin', 4], ['parathyroid hormone', 4, ['PTH']], ['thymosin', 4]] },
    { s: 'Biology', q: 'Name a division of the human nervous system.', a: [
      ['central nervous system', 1, ['CNS']], ['peripheral nervous system', 1, ['PNS']], ['autonomic nervous system', 2, ['autonomic']], ['somatic nervous system', 3, ['somatic']], ['sympathetic nervous system', 2, ['sympathetic']], ['parasympathetic nervous system', 2, ['parasympathetic']], ['voluntary nervous system', 4, ['voluntary']], ['involuntary nervous system', 4, ['involuntary']]] },
    { s: 'Biology', q: 'Name a form of asexual reproduction.', a: [
      ['binary fission', 1], ['budding', 1], ['spore formation', 2, ['sporulation', 'spores']], ['vegetative propagation', 2, ['vegetative reproduction']], ['fragmentation', 3], ['regeneration', 3], ['parthenogenesis', 4], ['cloning', 3]] },
    { s: 'Biology', q: 'Name a method of contraception.', a: [
      ['condom', 1], ['contraceptive pill', 1, ['the pill', 'pill']], ['coil', 2, ['IUD', 'intrauterine device']], ['diaphragm', 2, ['cap']], ['implant', 2], ['injection', 2], ['patch', 3], ['vasectomy', 3], ['sterilisation', 3, ['sterilization', 'tubal ligation']], ['rhythm method', 3, ['natural family planning', 'fertility awareness', 'temperature method']], ['spermicide', 4], ['morning after pill', 4, ['emergency contraception']], ['IUS', 4, ['hormonal coil', 'intrauterine system']], ['abstinence', 3]] },
    { s: 'Biology', q: 'Name a stage in the early development of a human from fertilisation to birth.', a: [
      ['zygote', 1], ['embryo', 1], ['foetus', 1, ['fetus']], ['blastocyst', 2, ['blastula']], ['morula', 3], ['implantation', 3], ['gastrula', 4], ['neonate', 4]] },
    { s: 'Biology', q: 'Name a structure that protects or nourishes a developing foetus.', a: [
      ['placenta', 1], ['umbilical cord', 1], ['amnion', 2, ['amniotic sac']], ['amniotic fluid', 2], ['uterus', 2, ['womb']], ['chorion', 3], ['yolk sac', 4], ['chorionic villi', 4, ['villi']]] },
    { s: 'Biology', q: 'Name a major blood vessel of the human body by name.', a: [
      ['aorta', 1], ['vena cava', 1, ['superior vena cava', 'inferior vena cava']], ['pulmonary artery', 1], ['pulmonary vein', 1], ['coronary artery', 2], ['renal artery', 2], ['renal vein', 2], ['hepatic portal vein', 3], ['hepatic artery', 3], ['hepatic vein', 3], ['carotid artery', 3], ['jugular vein', 4], ['femoral artery', 4], ['subclavian artery', 4]] },
    { s: 'Biology', q: 'Name an enzyme involved in DNA replication or protein synthesis.', a: [
      ['DNA polymerase', 1], ['helicase', 1], ['RNA polymerase', 2], ['DNA ligase', 2, ['ligase']], ['primase', 3], ['topoisomerase', 4], ['peptidyl transferase', 4]] },
    { s: 'Biology', q: 'Name a technique used in biotechnology or genetic engineering.', a: [
      ['PCR', 1, ['polymerase chain reaction']], ['gel electrophoresis', 1, ['electrophoresis']], ['DNA profiling', 1, ['DNA fingerprinting', 'genetic fingerprinting']], ['cloning', 2], ['recombinant DNA technology', 2, ['recombinant DNA', 'gene splicing']], ['gene therapy', 2], ['tissue culture', 2, ['micropropagation']], ['fermentation', 3], ['immobilised enzymes', 3, ['enzyme immobilisation', 'immobilized enzymes']], ['DNA sequencing', 3, ['sequencing']], ['CRISPR', 4, ['gene editing']], ['ELISA', 4]] },
    { s: 'Biology', q: 'Name an organ or surface used for gas exchange in animals.', a: [
      ['lungs', 1, ['lung']], ['gills', 1, ['gill']], ['skin', 2], ['alveoli', 2, ['alveolus']], ['tracheae', 3, ['trachea', 'tracheal system', 'spiracles']], ['body surface', 3, ['cell surface', 'general body surface']], ['book lungs', 4]] },
    { s: 'Biology', q: 'Name a nutrient or mineral element that a green plant needs from the soil.', a: [
      ['nitrogen', 1, ['nitrate', 'nitrates']], ['phosphorus', 1, ['phosphate', 'phosphates']], ['potassium', 1], ['magnesium', 2], ['calcium', 2], ['iron', 2], ['sulfur', 3, ['sulphur', 'sulphate']], ['manganese', 4], ['zinc', 4], ['copper', 4], ['boron', 4]] },
    { s: 'Biology', q: 'Name a way in which seeds or fruits are dispersed.', a: [
      ['wind', 1], ['water', 1], ['animals', 1, ['animal', 'birds', 'bird', 'mammals']], ['explosion', 2, ['explosive', 'self-dispersal', 'self dispersal', 'dehiscence']], ['hooks', 3, ['animal fur', 'fur', 'burrs']], ['eaten', 3, ['ingestion', 'droppings', 'faeces']], ['humans', 4, ['human']], ['gravity', 4]] },
    { s: 'Biology', q: 'Name a type of connective tissue in the human body.', a: [
      ['bone', 1], ['cartilage', 1], ['blood', 1], ['tendon', 2], ['ligament', 2], ['adipose tissue', 3, ['fat', 'fatty tissue', 'adipose']], ['areolar tissue', 4, ['areolar', 'loose connective tissue']], ['lymph', 4]] },
    { s: 'Chemistry', q: 'Name a scientist who has a gas law or gas principle named after them.', a: [
      ['Boyle', 1], ['Charles', 1], ['Avogadro', 2], ['Gay-Lussac', 2, ['Gay Lussac']], ['Dalton', 3], ['Graham', 3], ['Henry', 4], ['Amontons', 4]] },
    { s: 'Chemistry', q: 'Name a metal that gives a coloured flame in a flame test.', a: [
      ['sodium', 1], ['potassium', 1], ['lithium', 1], ['calcium', 2], ['copper', 2], ['barium', 3], ['strontium', 3], ['rubidium', 4]] },
    { s: 'Chemistry', q: 'Name a polyatomic ion.', a: [
      ['hydroxide', 1], ['nitrate', 1], ['sulfate', 1, ['sulphate']], ['carbonate', 1], ['ammonium', 1], ['phosphate', 2], ['hydrogencarbonate', 2, ['bicarbonate', 'hydrogen carbonate']], ['ethanoate', 3, ['acetate']], ['permanganate', 3, ['manganate', 'manganate(VII)']], ['dichromate', 3], ['chlorate', 4], ['hydronium', 4, ['oxonium', 'H3O+']], ['cyanide', 4], ['oxalate', 4, ['ethanedioate']]] },
    { s: 'Chemistry', q: 'Name an industrial process named after a scientist.', a: [
      ['Haber', 1, ['Haber-Bosch', 'Haber Bosch']], ['Solvay', 2], ['Ostwald', 2], ['Bessemer', 3], ['Hall-Heroult', 3, ['Hall Heroult', 'Hall-Héroult']], ['Frasch', 3], ['Downs', 3], ['Castner-Kellner', 4], ['Kroll', 4], ['Mond', 4], ['Fischer-Tropsch', 4]] },
    { s: 'Chemistry', q: 'Name a series of lines in the hydrogen emission spectrum.', a: [
      ['Lyman', 1], ['Balmer', 1], ['Paschen', 2], ['Brackett', 3], ['Pfund', 4]] },
    { s: 'Chemistry', q: 'Name a scientist who contributed to the development of the periodic table.', a: [
      ['Mendeleev', 1], ['Newlands', 2], ['Dobereiner', 2, ['Döbereiner']], ['Moseley', 3], ['Meyer', 3, ['Lothar Meyer']], ['de Chancourtois', 4, ['Chancourtois']], ['Seaborg', 4], ['Lavoisier', 4]] },
    { s: 'Chemistry', q: 'Name a type of electrochemical cell or battery.', a: [
      ['Daniell cell', 1, ['Daniell']], ['dry cell', 2, ['Leclanché cell', 'Leclanche cell', 'zinc-carbon cell']], ['lead-acid battery', 2, ['lead acid', 'lead-acid']], ['fuel cell', 2], ['alkaline battery', 2, ['alkaline']], ['lithium-ion battery', 2, ['lithium ion', 'lithium-ion']], ['nickel-cadmium battery', 3, ['nickel cadmium', 'nicad']], ['button cell', 4], ['nickel-metal hydride battery', 4]] },
    { s: 'Chemistry', q: 'Name a metal that is extracted from its ore by electrolysis.', a: [
      ['sodium', 1], ['aluminium', 1, ['aluminum']], ['potassium', 2], ['magnesium', 2], ['lithium', 3], ['calcium', 3], ['barium', 4], ['beryllium', 4]] },
    { s: 'Chemistry', q: 'Name a metal that can be extracted from its ore by reduction with carbon.', a: [
      ['iron', 1], ['lead', 2], ['copper', 3], ['nickel', 3], ['manganese', 4], ['cobalt', 4]] },
    { s: 'Chemistry', q: 'Name a gas found in dry air.', a: [
      ['nitrogen', 1], ['oxygen', 1], ['argon', 2], ['carbon dioxide', 2], ['neon', 3], ['helium', 3], ['krypton', 4], ['xenon', 4], ['methane', 4], ['hydrogen', 4]] },
    { s: 'Chemistry', q: 'Name a stage in the treatment of drinking water.', a: [
      ['filtration', 1], ['chlorination', 1, ['disinfection']], ['screening', 2], ['sedimentation', 2, ['settling']], ['fluoridation', 2], ['flocculation', 3, ['coagulation']], ['aeration', 4], ['pH adjustment', 4], ['activated carbon', 4]] },
    { s: 'Chemistry', q: 'Name a type of radiation or particle emitted in radioactive decay.', a: [
      ['alpha', 1, ['alpha particle', 'alpha radiation']], ['beta', 1, ['beta particle', 'beta radiation']], ['gamma', 1, ['gamma ray', 'gamma radiation']], ['positron', 3], ['neutron', 3], ['electron capture', 4]] },
    { s: 'Chemistry', q: 'Name a factor that affects the rate of a chemical reaction.', a: [
      ['temperature', 1], ['concentration', 1], ['surface area', 1, ['particle size']], ['catalyst', 1], ['pressure', 2], ['light', 3], ['nature of reactants', 3]] },
    { s: 'Chemistry', q: 'Name a molecular shape.', a: [
      ['linear', 1], ['tetrahedral', 1], ['trigonal planar', 2], ['pyramidal', 2, ['trigonal pyramidal']], ['bent', 2, ['V-shaped', 'angular']], ['octahedral', 3], ['trigonal bipyramidal', 4], ['square planar', 4]] },
    { s: 'Chemistry', q: 'Name an oxide of nitrogen.', a: [
      ['nitrogen dioxide', 1, ['NO2']], ['nitrogen monoxide', 1, ['nitric oxide', 'nitrogen oxide']], ['dinitrogen oxide', 2, ['nitrous oxide', 'laughing gas']], ['dinitrogen tetroxide', 3], ['dinitrogen pentoxide', 4], ['dinitrogen trioxide', 4]] },
    { s: 'Chemistry', q: 'Name a nitrogen-containing fertiliser.', a: [
      ['ammonium nitrate', 1], ['urea', 2], ['calcium ammonium nitrate', 2, ['CAN']], ['ammonium sulfate', 2, ['ammonium sulphate']], ['ammonium phosphate', 3], ['ammonia', 3], ['sodium nitrate', 4], ['potassium nitrate', 4]] },
    { s: 'Chemistry', q: 'Name a substance used to dry gases or as a drying agent in the laboratory.', a: [
      ['concentrated sulfuric acid', 1, ['sulfuric acid', 'concentrated sulphuric acid']], ['silica gel', 1], ['anhydrous calcium chloride', 2, ['calcium chloride']], ['calcium oxide', 2, ['quicklime']], ['anhydrous sodium sulfate', 3, ['sodium sulfate']], ['anhydrous magnesium sulfate', 3, ['magnesium sulfate']], ['phosphorus pentoxide', 4, ['phosphorus(V) oxide', 'P4O10']], ['molecular sieves', 4]] },
    { s: 'Chemistry', q: 'Name a hazard warning symbol used on chemical containers.', a: [
      ['flammable', 1], ['corrosive', 1], ['toxic', 1, ['poison']], ['explosive', 2], ['oxidising', 2, ['oxidizing']], ['harmful', 2, ['irritant']], ['environmental hazard', 3], ['health hazard', 3], ['gas under pressure', 4]] },
    { s: 'Chemistry', q: 'Name a way of preventing iron from rusting.', a: [
      ['painting', 1], ['galvanising', 1, ['galvanizing']], ['oiling', 2, ['greasing', 'oil']], ['electroplating', 2], ['plastic coating', 2], ['sacrificial protection', 3, ['cathodic protection', 'sacrificial anode']], ['tin plating', 3, ['tinning']], ['alloying', 3, ['stainless steel']]] },
    { s: 'Chemistry', q: 'Name an oxidising agent.', a: [
      ['potassium permanganate', 1, ['permanganate', 'potassium manganate(VII)']], ['potassium dichromate', 1, ['dichromate', 'potassium dichromate(VI)']], ['hydrogen peroxide', 1], ['oxygen', 2], ['chlorine', 2], ['nitric acid', 3], ['bromine', 3], ['ozone', 4], ['fluorine', 4]] },
    { s: 'Chemistry', q: 'Name an ion that has the same electron arrangement as a neon atom.', a: [
      ['oxide', 1, ['oxide ion']], ['fluoride', 1, ['F-', 'fluoride ion']], ['sodium ion', 1, ['sodium', 'Na+']], ['magnesium ion', 2, ['magnesium', 'Mg2+']], ['aluminium ion', 2, ['aluminium', 'aluminum ion', 'aluminum', 'Al3+']], ['nitride', 3, ['N3-']], ['carbide', 4]] },
    { s: 'Chemistry', q: 'Name an ion that has the same electron arrangement as an argon atom.', a: [
      ['chloride', 1, ['Cl-', 'chloride ion']], ['potassium ion', 1, ['potassium', 'K+']], ['sulfide', 2, ['sulphide', 'S2-']], ['calcium ion', 2, ['calcium', 'Ca2+']], ['phosphide', 3, ['P3-']], ['scandium ion', 4, ['scandium', 'Sc3+']]] },
    { s: 'Chemistry', q: 'Name a hydride of a Period 2 element (lithium to fluorine).', a: [
      ['water', 1, ['H2O', 'hydrogen oxide']], ['ammonia', 1, ['NH3']], ['methane', 1, ['CH4']], ['hydrogen fluoride', 2, ['HF']], ['lithium hydride', 3, ['LiH']], ['beryllium hydride', 4], ['borane', 4, ['BH3', 'boron hydride', 'diborane']]] },
    { s: 'Chemistry', q: 'Name a way of removing hardness from water.', a: [
      ['boiling', 1, ['heating']], ['washing soda', 1, ['sodium carbonate']], ['ion exchange', 2, ['ion-exchange resin', 'water softener']], ['distillation', 2], ['adding lime', 3, ['lime', 'calcium hydroxide']], ['reverse osmosis', 4], ['Calgon', 4, ['sodium hexametaphosphate']]] },
    { s: 'Chemistry', q: 'Name a hydrogen halide.', a: [
      ['hydrogen chloride', 1, ['HCl', 'hydrochloric acid']], ['hydrogen fluoride', 2, ['HF', 'hydrofluoric acid']], ['hydrogen bromide', 2, ['HBr', 'hydrobromic acid']], ['hydrogen iodide', 2, ['HI', 'hydroiodic acid']], ['hydrogen astatide', 4, ['HAt']]] },
    { s: 'Chemistry', q: 'Name a process used in an oil refinery.', a: [
      ['fractional distillation', 1, ['distillation']], ['cracking', 1, ['catalytic cracking', 'steam cracking', 'thermal cracking']], ['reforming', 2, ['catalytic reforming']], ['isomerisation', 3, ['isomerization']], ['alkylation', 4], ['hydrodesulfurisation', 4, ['desulfurisation', 'desulphurisation']], ['vacuum distillation', 4]] },
    { s: 'Chemistry', q: 'Name a pollutant in car exhaust fumes.', a: [
      ['carbon monoxide', 1], ['carbon dioxide', 1], ['nitrogen oxides', 1, ['NOx', 'nitrogen dioxide', 'nitrogen monoxide']], ['unburnt hydrocarbons', 2, ['hydrocarbons', 'VOCs']], ['particulates', 2, ['soot', 'particulate matter', 'smoke']], ['sulfur dioxide', 3, ['sulphur dioxide']], ['lead compounds', 4, ['lead']]] },
    { s: 'Chemistry', q: 'Name a substance with a giant covalent structure.', a: [
      ['diamond', 1], ['graphite', 1], ['silicon dioxide', 2, ['silica', 'sand', 'quartz']], ['silicon carbide', 3, ['carborundum']], ['silicon', 3], ['graphene', 4], ['boron nitride', 4]] },
    { s: 'Chemistry', q: 'Name a monomer used to make an addition polymer.', a: [
      ['ethene', 1, ['ethylene']], ['propene', 1, ['propylene']], ['chloroethene', 2, ['vinyl chloride']], ['phenylethene', 2, ['styrene']], ['tetrafluoroethene', 3, ['TFE']], ['propenenitrile', 4, ['acrylonitrile']], ['buta-1,3-diene', 4, ['butadiene']], ['ethenyl ethanoate', 4, ['vinyl acetate']]] },
    { s: 'Chemistry', q: 'Name a compound of calcium.', a: [
      ['calcium carbonate', 1, ['limestone', 'chalk', 'marble']], ['calcium oxide', 2, ['quicklime', 'lime']], ['calcium hydroxide', 2, ['slaked lime', 'limewater']], ['calcium chloride', 2], ['calcium sulfate', 3, ['gypsum', 'plaster of Paris', 'calcium sulphate']], ['calcium hydrogencarbonate', 3], ['calcium phosphate', 3], ['calcium fluoride', 4, ['fluorite']], ['calcium carbide', 4]] },
    { s: 'Chemistry', q: 'Name an element that plants need in large amounts.', a: [
      ['nitrogen', 1], ['phosphorus', 1], ['potassium', 1], ['calcium', 2], ['magnesium', 2], ['sulfur', 2, ['sulphur']], ['carbon', 3], ['hydrogen', 3], ['oxygen', 3]] },
    { s: 'Chemistry', q: 'Name a stage in the working of a mass spectrometer.', a: [
      ['ionisation', 1, ['ionization']], ['acceleration', 1], ['detection', 1], ['vaporisation', 2, ['vaporization']], ['deflection', 2, ['separation']]] },
    { s: 'Chemistry', q: 'Name a part of a Bunsen burner.', a: [
      ['chimney', 1, ['barrel', 'tube']], ['collar', 1], ['air hole', 1], ['gas inlet', 2, ['gas tube']], ['base', 2], ['jet', 3], ['needle valve', 4]] },
    { s: 'Chemistry', q: 'Name a part of a galvanic (voltaic) cell.', a: [
      ['anode', 1], ['cathode', 1], ['salt bridge', 1], ['electrolyte', 2], ['voltmeter', 2], ['electrode', 2], ['external circuit', 3], ['half-cell', 3, ['half cell']]] },
    { s: 'Chemistry', q: 'Name a component of natural gas.', a: [
      ['methane', 1], ['propane', 2], ['butane', 2], ['nitrogen', 3], ['carbon dioxide', 3], ['hydrogen sulfide', 4, ['hydrogen sulphide']], ['helium', 4], ['pentane', 4]] },
    { s: 'Chemistry', q: 'Name an alkali.', a: [
      ['sodium hydroxide', 1, ['NaOH', 'caustic soda']], ['potassium hydroxide', 1, ['KOH']], ['calcium hydroxide', 2, ['limewater', 'lime water', 'slaked lime']], ['ammonia', 2, ['ammonium hydroxide', 'ammonia solution', 'NH3']], ['sodium carbonate', 3, ['washing soda']], ['barium hydroxide', 3], ['lithium hydroxide', 3], ['strontium hydroxide', 4]] },
    { s: 'Chemistry', q: 'Name a type of chemical formula.', a: [
      ['empirical formula', 1, ['empirical']], ['molecular formula', 1, ['molecular']], ['structural formula', 2, ['structural']], ['general formula', 2, ['general']], ['displayed formula', 3, ['displayed', 'full structural formula']], ['skeletal formula', 3, ['skeletal']], ['condensed formula', 3, ['condensed', 'semi-structural formula']]] },
    { s: 'Chemistry', q: 'Name a scientist who contributed to a theory of acids and bases.', a: [
      ['Arrhenius', 1], ['Bronsted', 2, ['Brønsted']], ['Lowry', 2], ['Lewis', 3], ['Lavoisier', 4], ['Davy', 4], ['Liebig', 4]] },
    { s: 'Chemistry', q: 'Name one of the eight most abundant elements in the Earth\'s crust.', a: [
      ['oxygen', 1], ['silicon', 1], ['aluminium', 2, ['aluminum']], ['iron', 2], ['calcium', 3], ['sodium', 3], ['magnesium', 3], ['potassium', 4]] },
    { s: 'Chemistry', q: 'Name an ozone-depleting substance.', a: [
      ['CFCs', 1, ['chlorofluorocarbons', 'CFC', 'chlorofluorocarbon']], ['halons', 2, ['halon']], ['HCFCs', 3, ['hydrochlorofluorocarbons', 'HCFC']], ['carbon tetrachloride', 3, ['tetrachloromethane']], ['methyl bromide', 4, ['bromomethane']], ['methyl chloroform', 4, ['trichloroethane']], ['nitrogen oxides', 4, ['NOx']]] },
    { s: 'Chemistry', q: 'Name an element that has allotropes.', a: [
      ['carbon', 1], ['oxygen', 1], ['sulfur', 2, ['sulphur']], ['phosphorus', 2], ['tin', 3], ['selenium', 4], ['arsenic', 4]] },
    { s: 'Chemistry', q: 'Name an element named after a planet, a moon, an asteroid, the Sun or the Earth.', a: [
      ['helium', 1], ['mercury', 1], ['uranium', 2], ['plutonium', 3], ['neptunium', 3], ['selenium', 3], ['tellurium', 4], ['cerium', 4], ['palladium', 4]] },
    { s: 'Chemistry', q: 'Name a named group of elements in the periodic table.', a: [
      ['alkali metals', 1, ['alkali metal']], ['halogens', 1, ['halogen']], ['noble gases', 1, ['noble gas']], ['alkaline earth metals', 2, ['alkaline earth metal']], ['transition metals', 2, ['transition metal']], ['metalloids', 3, ['metalloid']], ['lanthanides', 3, ['lanthanide']], ['actinides', 3, ['actinide']], ['chalcogens', 4, ['chalcogen']], ['pnictogens', 4, ['pnictogen']]] },
    { s: 'Chemistry', q: 'Name a test or reagent used to identify a gas.', a: [
      ['limewater', 1, ['lime water']], ['glowing splint', 1], ['lighted splint', 1, ['burning splint']], ['damp red litmus paper', 2, ['red litmus paper', 'red litmus']], ['damp blue litmus paper', 2, ['blue litmus paper', 'blue litmus']], ['acidified potassium dichromate paper', 3, ['potassium dichromate paper']], ['starch-iodide paper', 4, ['starch iodide paper']], ['lead acetate paper', 4, ['lead ethanoate paper']]] },
    { s: 'Chemistry', q: 'Name a type of isomerism.', a: [
      ['chain isomerism', 1, ['chain']], ['position isomerism', 2, ['position']], ['functional group isomerism', 2, ['functional group']], ['geometric isomerism', 3, ['geometric', 'cis-trans isomerism', 'cis-trans']], ['optical isomerism', 3, ['optical', 'enantiomerism']]] },
    { s: 'Physics', q: 'Name a state of matter.', a: [
      ['solid', 1], ['liquid', 1], ['gas', 1], ['plasma', 2], ['liquid crystal', 3], ['Bose-Einstein condensate', 4, ['BEC', 'Bose Einstein condensate']], ['fermionic condensate', 4]] },
    { s: 'Physics', q: 'Name a quantity used to describe a wave.', a: [
      ['amplitude', 1], ['wavelength', 1], ['frequency', 1], ['period', 2, ['time period']], ['speed', 2, ['velocity', 'wave speed']], ['phase', 3], ['intensity', 3], ['polarisation', 4, ['polarization']]] },
    { s: 'Physics', q: 'Name a term used to describe a curved mirror.', a: [
      ['principal axis', 1], ['principal focus', 1, ['focus', 'focal point']], ['pole', 2], ['centre of curvature', 2, ['center of curvature']], ['focal length', 2], ['radius of curvature', 3], ['aperture', 3]] },
    { s: 'Physics', q: 'Name a component of a nuclear fission reactor.', a: [
      ['fuel rods', 1, ['fuel rod', 'fuel', 'fuel element']], ['control rods', 1, ['control rod']], ['moderator', 1], ['coolant', 2], ['reactor core', 2, ['core']], ['containment building', 3, ['containment', 'containment vessel']], ['shielding', 3, ['concrete shield', 'radiation shield']], ['steam generator', 3], ['heat exchanger', 3], ['turbine', 3], ['pressure vessel', 4]] },
    { s: 'Physics', q: 'Name a quantity that is conserved in physical processes.', a: [
      ['energy', 1, ['mass-energy', 'mass energy']], ['momentum', 1, ['linear momentum']], ['charge', 1, ['electric charge']], ['angular momentum', 3], ['baryon number', 4], ['lepton number', 4]] },
    { s: 'Physics', q: 'Name a type of thermometer.', a: [
      ['mercury', 1, ['mercury-in-glass', 'mercury thermometer']], ['digital', 1], ['clinical', 2], ['alcohol', 2, ['alcohol thermometer', 'spirit thermometer']], ['infrared', 2, ['IR thermometer', 'laser thermometer']], ['thermocouple', 3], ['thermistor', 3], ['bimetallic strip', 3, ['bimetallic', 'bimetal']], ['resistance thermometer', 4, ['platinum resistance', 'RTD']], ['constant-volume gas thermometer', 4, ['gas thermometer']], ['liquid crystal', 4]] },
    { s: 'Physics', q: 'Name a type of particle accelerator.', a: [
      ['linear accelerator', 1, ['linac']], ['cyclotron', 2], ['synchrotron', 2], ['collider', 2, ['LHC', 'Large Hadron Collider']], ['Van de Graaff', 3, ['Van de Graaff generator', 'Van der Graaf']], ['Cockcroft-Walton', 3, ['Cockcroft Walton generator', 'Cockcroft Walton accelerator']], ['betatron', 4]] },
    { s: 'Physics', q: 'Name a unit used to measure radioactivity or radiation dose.', a: [
      ['becquerel', 1, ['Bq']], ['gray', 2, ['Gy', 'grey', 'rad']], ['sievert', 2, ['Sv', 'rem']], ['curie', 3, ['Ci']], ['roentgen', 4, ['röntgen', 'rontgen']], ['rutherford', 4]] },
    { s: 'Physics', q: 'Name a type of orbit used by artificial satellites.', a: [
      ['low Earth orbit', 1, ['LEO']], ['geostationary', 1, ['geostationary orbit', 'GEO']], ['polar', 2, ['polar orbit']], ['geosynchronous', 3], ['medium Earth orbit', 3, ['MEO']], ['elliptical', 3], ['sun-synchronous', 4], ['Molniya', 4, ['highly elliptical']], ['transfer orbit', 4, ['geostationary transfer orbit', 'Hohmann transfer']]] },
    { s: 'Physics', q: 'Name an optical instrument.', a: [
      ['microscope', 1], ['telescope', 1], ['camera', 1], ['binoculars', 2], ['magnifying glass', 2, ['magnifier', 'hand lens']], ['projector', 2], ['spectacles', 2, ['glasses', 'eyeglasses']], ['periscope', 3], ['endoscope', 3], ['spectrometer', 3, ['spectroscope']], ['contact lens', 3], ['kaleidoscope', 4]] },
    { s: 'Physics', q: 'Name a medical imaging technique.', a: [
      ['X-ray', 1, ['x ray', 'xray', 'radiograph']], ['ultrasound', 1, ['ultrasound scan', 'sonogram', 'ultrasonography']], ['MRI', 1, ['magnetic resonance imaging', 'MRI scan']], ['CT scan', 2, ['CAT scan', 'CT', 'computed tomography', 'computerised tomography']], ['PET scan', 3, ['PET', 'positron emission tomography']], ['endoscopy', 3], ['gamma camera', 3, ['scintigraphy', 'SPECT', 'nuclear medicine scan']], ['fluoroscopy', 4], ['mammography', 4, ['mammogram']], ['thermography', 4], ['DEXA scan', 4, ['bone density scan']]] },
    { s: 'Physics', q: 'Name a device or feature that protects people and wiring from electrical faults in a home.', a: [
      ['fuse', 1], ['circuit breaker', 1, ['MCB', 'miniature circuit breaker', 'trip switch', 'trip']], ['RCD', 1, ['residual current device', 'safety trip', 'RCCB']], ['earthing', 2, ['earth wire', 'earth']], ['double insulation', 2, ['double insulated']], ['surge protector', 3, ['surge protection', 'surge arrester']], ['insulated cable', 3], ['isolating transformer', 4, ['isolation transformer']], ['equipotential bonding', 4, ['bonding']], ['arc fault detector', 4, ['AFCI', 'AFDD']]] },
    { s: 'Physics', q: 'Name a scientist after whom an SI unit of electricity or magnetism is named.', a: [
      ['Ohm', 1, ['Georg Ohm']], ['Volta', 1, ['Alessandro Volta']], ['Ampère', 1, ['Ampere', 'Andre-Marie Ampere']], ['Faraday', 2, ['Michael Faraday']], ['Coulomb', 2, ['Charles Coulomb']], ['Tesla', 2, ['Nikola Tesla']], ['Henry', 3, ['Joseph Henry']], ['Weber', 3, ['Wilhelm Weber']], ['Siemens', 3, ['Werner von Siemens', 'Ernst Werner Siemens']]] },
    { s: 'Physics', q: 'Name a scientist after whom an SI unit of mechanics, heat or radiation is named.', a: [
      ['Newton', 1, ['Isaac Newton']], ['Pascal', 1, ['Blaise Pascal']], ['Joule', 1, ['James Joule', 'James Prescott Joule']], ['Watt', 1, ['James Watt']], ['Hertz', 2, ['Heinrich Hertz']], ['Kelvin', 2, ['Lord Kelvin', 'William Thomson']], ['Becquerel', 3, ['Henri Becquerel']], ['Celsius', 3, ['Anders Celsius']], ['Gray', 4, ['Louis Harold Gray', 'Louis Gray']], ['Sievert', 4, ['Rolf Sievert', 'Rolf Maximilian Sievert']]] },
    { s: 'Physics', q: 'Name a thermometric property used to measure temperature.', a: [
      ['length of a liquid column', 1, ['length of mercury column', 'length of liquid in glass', 'volume of a liquid', 'length of mercury thread', 'liquid expansion', 'volume of mercury']], ['resistance', 2, ['electrical resistance', 'resistance of a metal', 'resistance of platinum']], ['pressure of a gas', 2, ['gas pressure', 'pressure']], ['volume of a gas', 2, ['gas volume', 'volume']], ['e.m.f.', 3, ['emf', 'voltage of a thermocouple', 'thermoelectric emf', 'thermocouple voltage']], ['colour', 4, ['colour of a hot object', 'radiation', 'colour of heated metal']]] },
    { s: 'Physics', q: 'Name a space station that has orbited Earth.', a: [
      ['International Space Station', 1, ['ISS']], ['Mir', 2], ['Skylab', 2], ['Tiangong', 3, ['Chinese space station']], ['Salyut', 3], ['Almaz', 4]] },
    { s: 'Physics', q: 'Name a national space agency.', a: [
      ['NASA', 1, ['National Aeronautics and Space Administration']], ['ESA', 1, ['European Space Agency']], ['Roscosmos', 2, ['Russian Space Agency']], ['CNSA', 3, ['China National Space Administration', 'Chinese space agency']], ['JAXA', 3, ['Japan Aerospace Exploration Agency', 'Japanese space agency']], ['ISRO', 3, ['Indian Space Research Organisation', 'Indian space agency']], ['CNES', 4, ['Centre National d\'Etudes Spatiales', 'French space agency']], ['DLR', 4, ['German Aerospace Center', 'German space agency']], ['Canadian Space Agency', 4], ['UK Space Agency', 4, ['UKSA']]] },
    { s: 'Physics', q: 'Name a site of a famous nuclear or radiological accident.', a: [
      ['Chernobyl', 1], ['Fukushima', 1, ['Fukushima Daiichi', 'Fukushima Dai-ichi']], ['Three Mile Island', 2, ['TMI']], ['Windscale', 3, ['Sellafield', 'Windscale fire', 'Sellafield fire']], ['Kyshtym', 4, ['Mayak', 'Chelyabinsk-40', 'Ozyorsk']], ['Goiânia', 4, ['Goiania']], ['Tokaimura', 4, ['Tokai-mura']], ['Chalk River', 4]] },
    { s: 'Physics', q: 'Name a detector of ionising radiation.', a: [
      ['Geiger counter', 1, ['Geiger-Müller tube', 'Geiger tube', 'GM tube', 'Geiger Muller tube', 'Geiger-Muller tube', 'Geiger']], ['cloud chamber', 1], ['bubble chamber', 2], ['scintillation counter', 2, ['scintillator', 'scintillation detector']], ['photographic film', 2, ['film badge', 'photographic plate']], ['gold-leaf electroscope', 2, ['electroscope', 'gold leaf electroscope']], ['spark chamber', 3], ['ionisation chamber', 3, ['ionization chamber']], ['semiconductor detector', 3, ['solid-state detector', 'silicon detector', 'solid state detector']], ['dosimeter', 4, ['dosemeter', 'TLD', 'thermoluminescent dosimeter']], ['proportional counter', 4], ['wire chamber', 4, ['multiwire chamber']]] },
    { s: 'Physics', q: 'Name a word used to describe the nature or size of an image formed by a mirror or lens.', a: [
      ['real', 1], ['virtual', 1], ['inverted', 1, ['upside down']], ['upright', 1, ['erect', 'right way up']], ['magnified', 2, ['enlarged', 'larger', 'bigger']], ['diminished', 2, ['smaller', 'reduced']], ['same size', 3, ['equal in size', 'life size', 'life-size']], ['laterally inverted', 3, ['lateral inversion', 'left-right reversed', 'reversed', 'mirror image']]] },
    { s: 'Physics', q: 'Name one of the five largest moons of Uranus.', a: [
      ['Titania', 1], ['Oberon', 1], ['Ariel', 2], ['Umbriel', 3], ['Miranda', 3]] },
    { s: 'Physics', q: 'Name a part of the electricity transmission system (national grid).', a: [
      ['power station', 1, ['generating station', 'generator']], ['pylons', 1, ['pylon', 'transmission towers', 'overhead lines', 'power lines', 'transmission lines', 'cables', 'overhead cables']], ['step-up transformer', 1], ['step-down transformer', 2], ['substation', 2, ['sub-station', 'transformer station']], ['underground cables', 3], ['consumers', 3, ['homes', 'customers', 'houses', 'industry']], ['distribution lines', 3], ['interconnector', 4], ['switchgear', 4], ['control centre', 4, ['EirGrid', 'national control centre']]] },
    { s: 'Physics', q: 'Name a scientist who proposed or developed a model of the atom.', a: [
      ['Dalton', 1, ['John Dalton']], ['Thomson', 1, ['J. J. Thomson', 'JJ Thomson', 'J J Thomson']], ['Rutherford', 1, ['Ernest Rutherford']], ['Bohr', 1, ['Niels Bohr']], ['Schrödinger', 2, ['Schrodinger', 'Erwin Schrodinger']], ['Democritus', 3], ['Chadwick', 3, ['James Chadwick']], ['Heisenberg', 3, ['Werner Heisenberg']], ['Sommerfeld', 4, ['Arnold Sommerfeld']], ['Nagaoka', 4, ['Hantaro Nagaoka']], ['de Broglie', 4, ['Louis de Broglie']], ['Leucippus', 4]] },
    { s: 'Physics', q: 'Name a term or quantity used in the photoelectric effect.', a: [
      ['work function', 1], ['threshold frequency', 1, ['cut-off frequency', 'cutoff frequency']], ['photon', 1, ['photons', 'quantum']], ['photoelectron', 2, ['photoelectrons']], ['Planck\'s constant', 2, ['Planck constant']], ['kinetic energy', 2, ['maximum kinetic energy', 'KE']], ['frequency', 2], ['stopping potential', 3, ['stopping voltage']], ['intensity', 3], ['photoelectric current', 3], ['wavelength', 3], ['threshold wavelength', 4]] },
    { s: 'Physics', q: 'Name a defect of vision.', a: [
      ['short-sightedness', 1, ['myopia', 'short sight', 'shortsightedness', 'near-sightedness', 'nearsightedness']], ['long-sightedness', 1, ['hypermetropia', 'hyperopia', 'long sight', 'longsightedness', 'farsightedness', 'far-sightedness']], ['astigmatism', 3], ['colour blindness', 3, ['color blindness', 'colour vision deficiency', 'color vision deficiency']], ['presbyopia', 4], ['cataracts', 4, ['cataract']]] },
    { s: 'Physics', q: 'Name a rover that has landed on Mars.', a: [
      ['Curiosity', 1], ['Perseverance', 1], ['Opportunity', 2], ['Spirit', 2], ['Sojourner', 3, ['Pathfinder']], ['Zhurong', 4]] },
    { s: 'Physics', q: 'Name a NASA space shuttle orbiter.', a: [
      ['Columbia', 1], ['Challenger', 1], ['Discovery', 1], ['Atlantis', 2], ['Endeavour', 2, ['Endeavor']], ['Enterprise', 4]] },
    { s: 'Physics', q: 'Name a safety feature of a car that reduces injury in a crash or helps avoid one.', a: [
      ['seatbelt', 1, ['seat belt', 'safety belt']], ['airbag', 1, ['air bag']], ['crumple zone', 1, ['crumple zones', 'crumple']], ['ABS', 2, ['anti-lock brakes', 'anti lock braking system', 'antilock brakes', 'anti-lock braking system']], ['headrest', 3, ['head restraint', 'head rest']], ['collapsible steering column', 3, ['collapsible steering wheel', 'energy-absorbing steering column']], ['side-impact bars', 3, ['side impact bars', 'side impact beams', 'side impact protection']], ['child seat', 3, ['child car seat', 'car seat', 'booster seat']], ['safety cage', 4, ['roll cage', 'rigid passenger cell', 'safety cell', 'passenger cell']], ['seatbelt pretensioner', 4, ['pretensioner', 'pre-tensioner']], ['laminated windscreen', 4, ['laminated glass', 'safety glass']], ['electronic stability control', 4, ['ESC', 'ESP', 'stability control']]] },
    { s: 'Physics', q: 'Name a law or rule of electricity and magnetism named after a scientist.', a: [
      ['Ohm\'s law', 1, ['Ohm', 'Ohms law']], ['Faraday\'s law', 1, ['Faraday', 'Faradays law', 'Faraday\'s law of induction']], ['Lenz\'s law', 2, ['Lenz']], ['Coulomb\'s law', 2, ['Coulomb']], ['Fleming\'s left-hand rule', 2, ['Fleming left hand rule', 'left hand rule', 'left-hand rule']], ['Fleming\'s right-hand rule', 2, ['Fleming right hand rule', 'right hand rule', 'right-hand rule']], ['Kirchhoff\'s laws', 3, ['Kirchhoff', 'Kirchoff', 'Kirchhoff\'s law']], ['Ampère\'s law', 3, ['Ampere\'s law', 'Ampere', 'Ampère']], ['Joule\'s law', 3, ['Joule', 'Joule heating law']], ['Gauss\'s law', 4, ['Gauss', 'Gauss law']], ['Biot-Savart law', 4, ['Biot Savart', 'Biot-Savart']], ['Maxwell\'s equations', 4, ['Maxwell', 'Maxwell equations']]] },
    { s: 'Physics', q: 'Name a source of natural background radiation.', a: [
      ['radon', 1, ['radon gas']], ['cosmic rays', 1, ['cosmic radiation', 'cosmic']], ['rocks', 2, ['rocks and soil', 'soil', 'granite', 'ground', 'terrestrial radiation']], ['food', 2, ['food and drink', 'bananas', 'potassium-40']], ['buildings', 3, ['building materials', 'bricks', 'concrete']], ['the human body', 3, ['body', 'human body', 'potassium in the body']], ['water', 3, ['drinking water']], ['the sun', 3, ['sun', 'solar radiation']]] },
    { s: 'Physics', q: 'Name a factor that increases the stopping distance of a vehicle.', a: [
      ['speed', 1, ['higher speed', 'driving too fast', 'speeding']], ['wet road', 1, ['rain', 'icy road', 'ice', 'road conditions', 'slippery road', 'road surface', 'wet roads']], ['tiredness', 2, ['fatigue', 'drowsy', 'sleepy', 'tired driver']], ['alcohol', 2, ['drink driving', 'drink', 'drunk', 'drugs', 'being drunk']], ['distraction', 2, ['mobile phone', 'using a phone', 'texting', 'phone']], ['worn brakes', 2, ['bad brakes', 'faulty brakes', 'brakes', 'brake condition']], ['worn tyres', 2, ['bald tyres', 'tyres', 'tyre condition', 'tires', 'worn tires']], ['mass', 3, ['heavy load', 'load', 'weight', 'heavy vehicle', 'heavier car']], ['downhill slope', 3, ['downhill', 'steep hill', 'hill', 'gradient', 'going downhill']]] },
    { s: 'Physics', q: 'Name a material used to shield against radiation.', a: [
      ['paper', 1, ['sheet of paper', 'card', 'cardboard']], ['aluminium', 1, ['aluminum', 'aluminium foil', 'thin aluminium', 'aluminium sheet']], ['lead', 1, ['thick lead', 'lead apron']], ['concrete', 2], ['steel', 3, ['iron']], ['water', 3], ['plastic', 3, ['perspex', 'plastic sheet', 'acrylic']], ['brick', 4], ['lead glass', 4, ['glass']], ['depleted uranium', 4]] },
    { s: 'Physics', q: 'Name a semiconductor material.', a: [
      ['silicon', 1], ['germanium', 1], ['gallium arsenide', 2], ['silicon carbide', 3], ['gallium nitride', 3], ['selenium', 3], ['indium phosphide', 4], ['cadmium telluride', 4], ['indium antimonide', 4], ['gallium phosphide', 4]] },
    { s: 'Physics', q: 'Name a use of radioactive isotopes.', a: [
      ['carbon dating', 1, ['radiocarbon dating', 'carbon-14 dating']], ['smoke detectors', 1, ['smoke alarm', 'smoke detector', 'smoke alarms']], ['radiotherapy', 1, ['cancer treatment', 'treating cancer', 'radiation therapy', 'cancer therapy']], ['medical tracers', 2, ['tracers', 'radioactive tracers', 'medical diagnosis', 'tracer', 'diagnostic imaging']], ['sterilisation', 2, ['sterilising equipment', 'sterilizing', 'sterilising food', 'food irradiation', 'irradiating food', 'sterilising medical equipment']], ['thickness gauging', 3, ['thickness gauge', 'measuring thickness', 'paper thickness', 'monitoring thickness']], ['power generation', 3, ['nuclear power', 'nuclear reactor', 'electricity generation', 'radioisotope thermoelectric generator', 'RTG', 'nuclear energy', 'nuclear power plant']], ['leak detection', 3, ['detecting leaks', 'finding leaks in pipes', 'pipe leaks']], ['radiometric dating', 3, ['rock dating', 'dating rocks', 'uranium-lead dating', 'geological dating']], ['gamma radiography', 4, ['industrial radiography', 'weld inspection', 'inspecting welds', 'non-destructive testing']], ['static eliminators', 4, ['anti-static', 'static elimination']], ['weapons', 4, ['nuclear weapons', 'atomic bombs', 'nuclear bombs']]] },
    { s: 'Physics', q: 'Name a part of a cathode ray tube or oscilloscope.', a: [
      ['electron gun', 1], ['fluorescent screen', 1, ['screen', 'phosphor screen', 'phosphor', 'phosphorescent screen', 'fluorescent coating']], ['cathode', 2, ['heated cathode', 'filament', 'heater', 'hot cathode']], ['anode', 2], ['deflection plates', 2, ['deflecting plates', 'deflection coils', 'deflection system', 'deflecting coils', 'X plates', 'Y plates']], ['vacuum', 3, ['evacuated tube', 'glass tube', 'vacuum tube', 'evacuated glass envelope', 'glass envelope']], ['grid', 3, ['control grid', 'Wehnelt cylinder', 'Wehnelt', 'focusing anode']], ['time base', 4], ['Y-amplifier', 4, ['amplifier', 'y amplifier']]] },
    { s: 'Physics', q: 'Name a part of a camera.', a: [
      ['lens', 1, ['objective lens', 'camera lens']], ['aperture', 1, ['diaphragm', 'iris']], ['shutter', 1], ['sensor', 2, ['image sensor', 'CCD', 'CMOS', 'film', 'photographic film', 'light-sensitive film', 'detector']], ['viewfinder', 2, ['view finder', 'LCD screen']], ['flash', 3, ['flashgun', 'flash unit']], ['focusing ring', 3, ['focus ring', 'focus control', 'focusing mechanism', 'focus']], ['light meter', 3, ['exposure meter']], ['mirror', 3, ['reflex mirror', 'pentaprism', 'prism']], ['camera body', 4, ['body', 'light-tight body', 'light proof box', 'dark box']], ['zoom', 4]] },
    { s: 'Physics', q: 'Name a feature of a vacuum flask that reduces heat transfer.', a: [
      ['vacuum', 1, ['vacuum gap', 'evacuated space', 'vacuum between the walls', 'evacuated gap', 'partial vacuum']], ['silvered surfaces', 1, ['silvering', 'silvered walls', 'reflective coating', 'shiny surfaces', 'mirrored surfaces', 'reflective surfaces', 'silver coating']], ['double walls', 2, ['double wall', 'two glass walls', 'double-walled', 'double-wall', 'double glass wall', 'inner and outer wall']], ['insulated stopper', 2, ['stopper', 'cork', 'plastic stopper', 'lid', 'insulated cap', 'cap', 'insulated lid', 'cork stopper']], ['glass', 3, ['poor conductor', 'glass walls', 'thin glass', 'stainless steel', 'poor thermal conductor', 'low conductivity material']], ['outer casing', 3, ['plastic casing', 'casing', 'outer case', 'plastic cover', 'outer jacket', 'plastic outer layer', 'outer shell']], ['narrow neck', 4, ['small opening', 'narrow opening']]] },
    { s: 'Physics', q: 'Name a device or system that harnesses solar energy.', a: [
      ['solar panel', 1, ['photovoltaic panel', 'PV panel', 'photovoltaic cell', 'solar cell', 'solar PV', 'solar panels', 'solar array', 'photovoltaic', 'PV cell']], ['solar water heater', 2, ['solar thermal collector', 'solar collector', 'solar heating panel', 'solar thermal panel', 'flat plate collector', 'solar thermal', 'solar heater']], ['solar cooker', 3, ['solar oven', 'parabolic cooker']], ['solar calculator', 3, ['solar-powered calculator']], ['parabolic trough', 3], ['solar tower', 3, ['power tower', 'central receiver', 'heliostat', 'heliostats', 'heliostat field', 'solar power tower']], ['solar furnace', 4], ['solar dish', 4, ['parabolic dish', 'dish Stirling']], ['Trombe wall', 4, ['passive solar', 'passive solar heating']], ['solar chimney', 4, ['solar updraft tower']]] },
    { s: 'Physics', q: 'Name one of the fundamental forces (interactions) of nature.', a: [
      ['gravity', 1, ['gravitational force', 'gravitation', 'gravitational interaction']], ['electromagnetic force', 1, ['electromagnetism', 'electromagnetic', 'electromagnetic interaction']], ['strong nuclear force', 2, ['strong force', 'strong interaction', 'strong nuclear', 'nuclear force']], ['weak nuclear force', 2, ['weak force', 'weak interaction', 'weak nuclear']], ['electroweak force', 4, ['electroweak', 'electroweak interaction']]] },
    { s: 'Physics', q: 'Name a lepton.', a: [
      ['electron', 1], ['muon', 2], ['tau', 2, ['tauon', 'tau lepton']], ['electron neutrino', 3], ['muon neutrino', 3], ['tau neutrino', 3], ['positron', 4]] },
    { s: 'Physics', q: 'Name an antiparticle.', a: [
      ['positron', 1, ['antielectron', 'anti-electron']], ['antiproton', 1, ['anti-proton']], ['antineutron', 2, ['anti-neutron']], ['antineutrino', 2, ['anti-neutrino', 'electron antineutrino']], ['antimuon', 3, ['anti-muon', 'positive muon']], ['antiquark', 3, ['anti-quark']], ['antitau', 4, ['anti-tau']]] },
    { s: 'Physics', q: 'Name a class of subatomic particle in particle physics.', a: [
      ['hadron', 1], ['lepton', 1], ['quark', 1], ['boson', 2], ['fermion', 2], ['baryon', 3], ['meson', 3]] },
    { s: 'Physics', q: 'Name a scientist credited with discovering a subatomic particle.', a: [
      ['Thomson', 1, ['J. J. Thomson', 'JJ Thomson', 'J J Thomson']], ['Rutherford', 1, ['Ernest Rutherford']], ['Chadwick', 1, ['James Chadwick']], ['Anderson', 3, ['Carl Anderson']], ['Reines', 4, ['Frederick Reines']], ['Cowan', 4, ['Clyde Cowan']], ['Perl', 4, ['Martin Perl']], ['Powell', 4, ['Cecil Powell']]] },
    { s: 'Physics', q: 'Name a device that works by electromagnetic induction.', a: [
      ['transformer', 1], ['generator', 1, ['alternator', 'dynamo']], ['induction cooker', 2, ['induction hob', 'induction hotplate', 'induction stove']], ['microphone', 2, ['moving-coil microphone', 'dynamic microphone']], ['metal detector', 3], ['wireless charger', 3, ['inductive charger', 'wireless charging pad']], ['guitar pickup', 3, ['electric guitar pickup', 'pickup']], ['induction coil', 4, ['Ruhmkorff coil']], ['magnetic card reader', 4, ['card reader']], ['search coil', 4]] },
    { s: 'Physics', q: 'Name a type of nuclear reaction.', a: [
      ['fission', 1, ['nuclear fission']], ['fusion', 1, ['nuclear fusion']], ['transmutation', 2, ['nuclear transmutation']], ['chain reaction', 2], ['neutron capture', 3, ['neutron absorption']], ['pair production', 4], ['annihilation', 4, ['pair annihilation']]] },
    { s: 'Geography', q: 'Name a major tectonic plate.', a: [
      ['Pacific', 1, ['Pacific plate']], ['Eurasian', 1, ['Eurasian plate']], ['African', 1, ['African plate']], ['North American', 1, ['North American plate']], ['South American', 1, ['South American plate']], ['Antarctic', 2, ['Antarctic plate']], ['Indo-Australian', 2, ['Indian', 'Australian', 'Indian plate', 'Australian plate', 'Indo Australian plate']], ['Nazca', 2, ['Nazca plate']], ['Caribbean', 3, ['Caribbean plate']], ['Cocos', 3, ['Cocos plate']], ['Arabian', 3, ['Arabian plate']], ['Philippine', 4, ['Philippine plate', 'Philippine Sea plate']], ['Juan de Fuca', 4, ['Juan de Fuca plate']], ['Scotia', 4, ['Scotia plate']]] },
    { s: 'Geography', q: 'Name an igneous rock.', a: [
      ['granite', 1], ['basalt', 1], ['obsidian', 2], ['pumice', 2], ['gabbro', 3], ['rhyolite', 3], ['andesite', 3], ['dolerite', 3], ['diorite', 4], ['peridotite', 4], ['tuff', 4], ['scoria', 4]] },
    { s: 'Geography', q: 'Name a sedimentary rock.', a: [
      ['limestone', 1], ['sandstone', 1], ['shale', 2], ['chalk', 2], ['coal', 2], ['conglomerate', 3], ['mudstone', 3], ['breccia', 3], ['siltstone', 4], ['dolomite', 4], ['rock salt', 4, ['halite']], ['gypsum', 4], ['flint', 4]] },
    { s: 'Geography', q: 'Name a layer of the Earth.', a: [
      ['crust', 1], ['mantle', 1], ['core', 1], ['inner core', 2], ['outer core', 2], ['lithosphere', 3], ['asthenosphere', 4]] },
    { s: 'Geography', q: 'Name a type of seismic wave produced by an earthquake.', a: [
      ['P wave', 1, ['primary wave', 'P-wave', 'primary']], ['S wave', 1, ['secondary wave', 'S-wave', 'secondary']], ['surface wave', 2], ['Love wave', 3, ['L wave']], ['Rayleigh wave', 3], ['body wave', 4]] },
    { s: 'Geography', q: 'Name a landform created by coastal erosion.', a: [
      ['cliff', 1, ['sea cliff']], ['cave', 1, ['sea cave']], ['arch', 1, ['sea arch']], ['stack', 1, ['sea stack']], ['headland', 2], ['bay', 2], ['wave-cut platform', 2, ['wave cut platform']], ['stump', 3, ['sea stump']], ['blowhole', 4], ['geo', 4], ['notch', 4, ['wave-cut notch', 'wave cut notch']]] },
    { s: 'Geography', q: 'Name a landform created by coastal deposition.', a: [
      ['beach', 1], ['sand dune', 1, ['dune', 'sand dunes']], ['spit', 2], ['bar', 2, ['offshore bar', 'sand bar']], ['tombolo', 3], ['lagoon', 3], ['salt marsh', 3, ['saltmarsh']], ['barrier island', 4], ['cuspate foreland', 4], ['bayhead beach', 4], ['mudflat', 4, ['mud flat']]] },
    { s: 'Geography', q: 'Name a landform created by river erosion.', a: [
      ['waterfall', 1], ['gorge', 1], ['V-shaped valley', 1, ['V shaped valley', 'v-shaped valley', 'V valley']], ['rapids', 2], ['interlocking spurs', 2, ['interlocking spur']], ['plunge pool', 3], ['pothole', 3, ['potholes']], ['canyon', 3], ['meander', 4], ['river cliff', 4, ['bluff', 'undercut slope']]] },
    { s: 'Geography', q: 'Name a landform created by river deposition.', a: [
      ['delta', 1], ['floodplain', 1, ['flood plain']], ['oxbow lake', 1, ['ox-bow lake', 'oxbow']], ['levee', 2, ['levees', 'natural levee']], ['alluvial fan', 3], ['meander', 3], ['point bar', 4, ['slip-off slope', 'slip off slope']], ['braided channel', 4, ['braided river']], ['estuary', 4]] },
    { s: 'Geography', q: 'Name an instrument used to measure weather.', a: [
      ['thermometer', 1], ['rain gauge', 1, ['rain guage']], ['barometer', 2], ['anemometer', 2], ['wind vane', 2, ['weather vane', 'weathercock']], ['hygrometer', 3], ['sunshine recorder', 3, ['Campbell-Stokes recorder', 'Campbell Stokes recorder']], ['weather balloon', 4, ['radiosonde']], ['weather satellite', 4], ['wind sock', 4, ['windsock']], ['weather radar', 4, ['radar']]] },
    { s: 'Geography', q: 'Name a form of precipitation.', a: [
      ['rain', 1], ['snow', 1], ['hail', 2], ['sleet', 2], ['drizzle', 3], ['freezing rain', 4], ['graupel', 4]] },
    { s: 'Geography', q: 'Name an ocean current.', a: [
      ['Gulf Stream', 1], ['North Atlantic Drift', 1, ['North Atlantic Current']], ['Humboldt', 2, ['Peru Current', 'Humboldt Current']], ['Labrador', 2, ['Labrador Current']], ['Canary', 2, ['Canary Current']], ['Benguela', 3, ['Benguela Current']], ['Kuroshio', 3, ['Japan Current', 'Kuroshio Current']], ['Agulhas', 3, ['Agulhas Current']], ['Brazil', 3, ['Brazil Current']], ['California', 3, ['California Current']], ['Oyashio', 4, ['Oyashio Current']], ['East Australian', 4, ['East Australian Current']], ['Antarctic Circumpolar', 4, ['Antarctic Circumpolar Current', 'West Wind Drift']]] },
    { s: 'Geography', q: 'Name a desert.', a: [
      ['Sahara', 1], ['Gobi', 1], ['Kalahari', 2], ['Arabian', 2, ['Arabian Desert']], ['Atacama', 2], ['Namib', 3], ['Thar', 3, ['Great Indian Desert']], ['Mojave', 3], ['Sonoran', 3], ['Great Victoria', 4, ['Great Victoria Desert']], ['Simpson', 4, ['Simpson Desert']], ['Taklamakan', 4, ['Takla Makan']], ['Negev', 4], ['Patagonian', 4, ['Patagonia']], ['Karakum', 4, ['Kara Kum']], ['Kyzylkum', 4, ['Kyzyl Kum']], ['Chihuahuan', 4]] },
    { s: 'Geography', q: 'Name a sea that borders Europe.', a: [
      ['Mediterranean', 1, ['Mediterranean Sea']], ['North Sea', 1], ['Irish Sea', 1], ['Baltic', 2, ['Baltic Sea']], ['Black Sea', 2], ['Celtic Sea', 2], ['Adriatic', 3, ['Adriatic Sea']], ['Aegean', 3, ['Aegean Sea']], ['Norwegian Sea', 3], ['Tyrrhenian', 4, ['Tyrrhenian Sea']], ['Ionian', 4, ['Ionian Sea']], ['Barents', 4, ['Barents Sea']], ['White Sea', 4], ['Ligurian', 4, ['Ligurian Sea']], ['Sea of Azov', 4, ['Azov Sea']], ['Sea of Marmara', 4, ['Marmara Sea']], ['Caspian', 4, ['Caspian Sea']], ['Wadden Sea', 4]] },
    { s: 'Geography', q: 'Name a fossil fuel.', a: [
      ['coal', 1], ['oil', 1, ['crude oil', 'petroleum']], ['natural gas', 1, ['gas']], ['peat', 2, ['turf']], ['lignite', 3, ['brown coal']], ['oil shale', 4], ['tar sands', 4, ['oil sands']], ['shale gas', 4]] },
    { s: 'Geography', q: 'Name an institution of the European Union.', a: [
      ['European Parliament', 1, ['Parliament']], ['European Commission', 1, ['Commission']], ['Council of the European Union', 2, ['Council of the EU', 'Council of Ministers', 'Council']], ['European Council', 2], ['Court of Justice', 3, ['Court of Justice of the European Union', 'European Court of Justice', 'ECJ']], ['European Central Bank', 3, ['ECB']], ['Court of Auditors', 4, ['European Court of Auditors']]] },
    { s: 'Geography', q: 'Name one of the five original BRICS countries.', a: [
      ['Brazil', 1], ['Russia', 1], ['India', 1], ['China', 1], ['South Africa', 2]] },
    { s: 'Geography', q: 'Name a country in North Africa.', a: [
      ['Egypt', 1], ['Morocco', 1], ['Algeria', 2], ['Tunisia', 2], ['Libya', 2], ['Sudan', 3], ['Western Sahara', 4], ['Mauritania', 4]] },
    { s: 'Geography', q: 'Name a country on the Arabian Peninsula.', a: [
      ['Saudi Arabia', 1], ['United Arab Emirates', 1, ['UAE']], ['Yemen', 2], ['Oman', 2], ['Qatar', 2], ['Kuwait', 3], ['Bahrain', 3]] },
    { s: 'Geography', q: 'Name a country in Southeast Asia.', a: [
      ['Thailand', 1], ['Vietnam', 1, ['Viet Nam']], ['Indonesia', 1], ['Philippines', 2], ['Malaysia', 2], ['Singapore', 2], ['Cambodia', 3], ['Laos', 3], ['Myanmar', 3, ['Burma']], ['Brunei', 4], ['East Timor', 4, ['Timor-Leste', 'Timor Leste']]] },
    { s: 'Geography', q: 'Name a country in South Asia.', a: [
      ['India', 1], ['Pakistan', 1], ['Bangladesh', 2], ['Sri Lanka', 2], ['Nepal', 2], ['Afghanistan', 3], ['Bhutan', 3], ['Maldives', 4]] },
    { s: 'Geography', q: 'Name a country in Central Asia.', a: [
      ['Kazakhstan', 1], ['Uzbekistan', 2], ['Turkmenistan', 3], ['Kyrgyzstan', 3], ['Tajikistan', 3]] },
    { s: 'Geography', q: 'Name a country that was once a republic of the Soviet Union.', a: [
      ['Russia', 1], ['Ukraine', 1], ['Belarus', 2], ['Estonia', 2], ['Latvia', 2], ['Lithuania', 2], ['Kazakhstan', 2], ['Georgia', 3], ['Armenia', 3], ['Azerbaijan', 3], ['Moldova', 3], ['Uzbekistan', 3], ['Turkmenistan', 4], ['Kyrgyzstan', 4], ['Tajikistan', 4]] },
    { s: 'Geography', q: 'Name an independent country in the Caribbean.', a: [
      ['Cuba', 1], ['Jamaica', 1], ['Haiti', 2], ['Dominican Republic', 2], ['Bahamas', 2, ['The Bahamas']], ['Barbados', 2], ['Trinidad and Tobago', 3, ['Trinidad', 'Tobago']], ['Grenada', 3], ['Saint Lucia', 3, ['St Lucia', 'St. Lucia']], ['Antigua and Barbuda', 4, ['Antigua']], ['Dominica', 4], ['Saint Vincent and the Grenadines', 4, ['St Vincent', 'St. Vincent', 'Saint Vincent']], ['Saint Kitts and Nevis', 4, ['St Kitts', 'St. Kitts and Nevis', 'Saint Kitts']]] },
    { s: 'Geography', q: 'Name a country in Oceania.', a: [
      ['Australia', 1], ['New Zealand', 1], ['Fiji', 2], ['Papua New Guinea', 2], ['Samoa', 3], ['Tonga', 3], ['Vanuatu', 3], ['Solomon Islands', 3], ['Kiribati', 4], ['Tuvalu', 4], ['Nauru', 4], ['Palau', 4], ['Marshall Islands', 4], ['Micronesia', 4, ['Federated States of Micronesia']]] },
    { s: 'Geography', q: 'Name a country that borders Ukraine.', a: [
      ['Russia', 1], ['Poland', 1], ['Belarus', 2], ['Romania', 2], ['Hungary', 3], ['Slovakia', 3], ['Moldova', 3]] },
    { s: 'Geography', q: 'Name a country that borders Turkey.', a: [
      ['Greece', 1], ['Bulgaria', 2], ['Syria', 2], ['Iraq', 2], ['Iran', 2], ['Georgia', 3], ['Armenia', 3], ['Azerbaijan', 4]] },
    { s: 'Geography', q: 'Name a country that borders Kenya.', a: [
      ['Tanzania', 1], ['Uganda', 1], ['Ethiopia', 2], ['Somalia', 2], ['South Sudan', 3]] },
    { s: 'Geography', q: 'Name the capital city of a South American country.', a: [
      ['Buenos Aires', 1], ['Brasilia', 1], ['Lima', 2], ['Santiago', 2], ['Bogota', 2], ['Caracas', 2], ['Quito', 3], ['Montevideo', 3], ['La Paz', 3], ['Asuncion', 4], ['Georgetown', 4], ['Paramaribo', 4], ['Sucre', 4]] },
    { s: 'Geography', q: 'Name the capital city of a Southeast Asian country.', a: [
      ['Bangkok', 1], ['Jakarta', 1], ['Manila', 2], ['Hanoi', 2], ['Kuala Lumpur', 2], ['Singapore', 2], ['Phnom Penh', 3], ['Vientiane', 3], ['Naypyidaw', 4, ['Nay Pyi Taw', 'Naypyitaw']], ['Bandar Seri Begawan', 4], ['Dili', 4]] },
    { s: 'Geography', q: 'Name the capital city of a G7 country.', a: [
      ['London', 1], ['Washington DC', 1, ['Washington', 'Washington D.C.']], ['Paris', 1], ['Berlin', 2], ['Rome', 2], ['Tokyo', 2], ['Ottawa', 3]] },
    { s: 'Geography', q: 'Name a national park in Ireland.', a: [
      ['Killarney', 1, ['Killarney National Park']], ['Connemara', 2, ['Connemara National Park']], ['Glenveagh', 2, ['Glenveagh National Park']], ['Wicklow Mountains', 2, ['Wicklow Mountains National Park']], ['Burren', 3, ['The Burren', 'Burren National Park']], ['Ballycroy', 4, ['Ballycroy National Park']]] },
    { s: 'Geography', q: 'Name a lake on the River Shannon.', a: [
      ['Lough Derg', 1, ['Derg']], ['Lough Ree', 1, ['Ree']], ['Lough Allen', 2, ['Allen']], ['Lough Boderg', 4, ['Boderg']], ['Lough Bofin', 4, ['Bofin']], ['Lough Forbes', 4, ['Forbes']]] },
    { s: 'Geography', q: 'Name a county that the River Shannon flows through or along.', a: [
      ['Limerick', 1], ['Clare', 1], ['Galway', 1], ['Tipperary', 2], ['Offaly', 2], ['Westmeath', 2], ['Roscommon', 2], ['Longford', 3], ['Leitrim', 3], ['Cavan', 3], ['Kerry', 4]] },
    { s: 'Geography', q: 'Name a landlocked county in the Republic of Ireland.', a: [
      ['Kildare', 1], ['Kilkenny', 1], ['Tipperary', 1], ['Laois', 2], ['Offaly', 2], ['Westmeath', 2], ['Cavan', 2], ['Monaghan', 2], ['Carlow', 3], ['Longford', 3], ['Roscommon', 3]] },
    { s: 'Geography', q: 'Name a county in the Republic of Ireland that borders Northern Ireland.', a: [
      ['Donegal', 1], ['Louth', 1], ['Monaghan', 2], ['Cavan', 2], ['Leitrim', 3]] },
    { s: 'Geography', q: 'Name one of the peninsulas of south-west Ireland.', a: [
      ['Dingle', 1, ['Dingle Peninsula']], ['Iveragh', 1, ['Iveragh Peninsula', 'Ring of Kerry']], ['Beara', 2, ['Beara Peninsula']], ['Sheep\'s Head', 3, ['Sheeps Head', 'Sheep\'s Head Peninsula']], ['Mizen', 3, ['Mizen Peninsula', 'Mizen Head']]] },
    { s: 'Geography', q: 'Name a mountain range in Ireland.', a: [
      ['Wicklow Mountains', 1, ['Wicklow']], ['MacGillycuddy\'s Reeks', 1, ['Macgillycuddys Reeks', 'the Reeks', 'Reeks']], ['Mourne Mountains', 1, ['Mournes', 'Mourne']], ['Sperrins', 2, ['Sperrin Mountains']], ['Galtee Mountains', 2, ['Galtees', 'Galty Mountains']], ['Comeragh Mountains', 2, ['Comeraghs']], ['Twelve Bens', 2, ['Twelve Pins', 'Bens']], ['Slieve Bloom', 3, ['Slieve Bloom Mountains']], ['Knockmealdown Mountains', 3, ['Knockmealdowns']], ['Blackstairs Mountains', 3, ['Blackstairs']], ['Maumturk Mountains', 3, ['Maumturks']], ['Derryveagh Mountains', 3, ['Derryveagh']], ['Nephin Beg', 3, ['Nephin Beg Range']], ['Ox Mountains', 4, ['Slieve Gamph']], ['Slieve Aughty', 4, ['Slieve Aughty Mountains']], ['Bluestack Mountains', 4, ['Blue Stack Mountains', 'Bluestacks']], ['Cooley Mountains', 4, ['Cooleys']], ['Silvermine Mountains', 4], ['Slieve Mish', 4, ['Slieve Mish Mountains']], ['Partry Mountains', 4]] },
    { s: 'Geography', q: 'Name a range of fold mountains.', a: [
      ['Alps', 1, ['The Alps']], ['Himalayas', 1, ['Himalaya']], ['Andes', 1], ['Rockies', 1, ['Rocky Mountains']], ['Atlas', 2, ['Atlas Mountains']], ['Urals', 2, ['Ural Mountains']], ['Appalachians', 2, ['Appalachian Mountains']], ['Pyrenees', 2], ['Carpathians', 3, ['Carpathian Mountains']], ['Apennines', 3], ['Caucasus', 3], ['Zagros', 3, ['Zagros Mountains']], ['Taurus', 3, ['Taurus Mountains']], ['Dinaric Alps', 4], ['Karakoram', 4], ['Hindu Kush', 4], ['Pamirs', 4, ['Pamir']], ['Tian Shan', 4], ['Caledonian', 4], ['Variscan', 4, ['Hercynian']]] },
    { s: 'Geography', q: 'Name a named line of latitude or longitude.', a: [
      ['Equator', 1, ['the Equator']], ['Prime Meridian', 1, ['Greenwich Meridian', 'Greenwich']], ['Tropic of Cancer', 2], ['Tropic of Capricorn', 2], ['Arctic Circle', 3], ['Antarctic Circle', 3], ['International Date Line', 4, ['Date Line']]] },
    { s: 'Geography', q: 'Name a gas in the Earth\'s atmosphere.', a: [
      ['nitrogen', 1], ['oxygen', 1], ['carbon dioxide', 2, ['CO2']], ['argon', 2], ['water vapour', 2, ['water vapor']], ['ozone', 3], ['neon', 3], ['helium', 3], ['methane', 3], ['krypton', 4], ['hydrogen', 4], ['xenon', 4]] },
    { s: 'Geography', q: 'Name a type of weathering.', a: [
      ['freeze-thaw', 1, ['freeze thaw', 'frost shattering', 'frost action']], ['chemical', 1, ['chemical weathering']], ['mechanical', 1, ['physical', 'mechanical weathering', 'physical weathering']], ['biological', 2, ['biological weathering', 'root action']], ['carbonation', 3], ['oxidation', 3], ['hydrolysis', 4], ['exfoliation', 4, ['onion skin weathering']], ['solution', 4], ['salt crystallisation', 4, ['salt crystallization', 'salt weathering']], ['hydration', 4]] },
    { s: 'Geography', q: 'Name a local wind.', a: [
      ['mistral', 1], ['sirocco', 2, ['scirocco']], ['chinook', 2], ['foehn', 3, ['fohn', 'föhn']], ['harmattan', 3], ['bora', 4], ['khamsin', 4], ['monsoon', 4], ['Santa Ana', 4], ['haboob', 4]] },
    { s: 'Geography', q: 'Name a country that borders Iran.', a: [
      ['Iraq', 1], ['Turkey', 1], ['Afghanistan', 2], ['Pakistan', 2], ['Armenia', 3], ['Azerbaijan', 3], ['Turkmenistan', 4]] },
    { s: 'History', q: 'Name a treaty that settled World War I between 1918 and 1923.', a: [
      ['Treaty of Versailles', 1, ['Versailles']], ['Treaty of Brest-Litovsk', 2, ['Brest-Litovsk']], ['Treaty of Saint-Germain', 3, ['Saint-Germain', 'St Germain']], ['Treaty of Trianon', 3, ['Trianon']], ['Treaty of Sèvres', 3, ['Sèvres']], ['Treaty of Neuilly', 4, ['Neuilly']], ['Treaty of Lausanne', 4, ['Lausanne']]] },
    { s: 'History', q: 'Name a British Prime Minister who took office between 1997 and 2024.', a: [
      ['Tony Blair', 1, ['Blair']], ['David Cameron', 1, ['Cameron']], ['Boris Johnson', 1, ['Johnson']], ['Theresa May', 2, ['May']], ['Gordon Brown', 2, ['Brown']], ['Rishi Sunak', 2, ['Sunak']], ['Keir Starmer', 2, ['Starmer']], ['Liz Truss', 3, ['Truss']]] },
    { s: 'History', q: 'Name someone who has been President of the French Fifth Republic.', a: [
      ['Charles de Gaulle', 1, ['de Gaulle']], ['Emmanuel Macron', 1, ['Macron']], ['François Mitterrand', 2, ['Mitterrand']], ['Jacques Chirac', 2, ['Chirac']], ['Nicolas Sarkozy', 2, ['Sarkozy']], ['François Hollande', 2, ['Hollande']], ['Georges Pompidou', 3, ['Pompidou']], ['Valéry Giscard d\'Estaing', 3, ['Giscard d\'Estaing', 'Giscard']], ['Alain Poher', 4, ['Poher']]] },
    { s: 'History', q: 'Name one of the Twelve Caesars written about by Suetonius.', a: [
      ['Julius Caesar', 1, ['Caesar']], ['Augustus', 1, ['Octavian']], ['Nero', 1], ['Caligula', 1], ['Tiberius', 2], ['Claudius', 2], ['Vespasian', 2], ['Titus', 2], ['Domitian', 3], ['Galba', 3], ['Vitellius', 4], ['Otho', 4]] },
    { s: 'History', q: 'Name a party that won seats in the 2022 Northern Ireland Assembly election.', a: [
      ['Sinn Féin', 1, ['SF']], ['DUP', 1, ['Democratic Unionist Party']], ['Alliance Party', 2, ['Alliance']], ['Ulster Unionist Party', 2, ['UUP', 'Ulster Unionists']], ['SDLP', 2, ['Social Democratic and Labour Party']], ['Traditional Unionist Voice', 3, ['TUV']], ['People Before Profit', 4, ['PBP']]] },
    { s: 'History', q: 'Name a conference held by Allied leaders during World War II.', a: [
      ['Yalta', 1, ['Yalta Conference']], ['Potsdam', 1, ['Potsdam Conference']], ['Tehran', 2, ['Teheran', 'Tehran Conference']], ['Casablanca', 2, ['Casablanca Conference']], ['Cairo', 3, ['Cairo Conference']], ['Quebec', 3, ['Quebec Conference']], ['Atlantic Conference', 3, ['Placentia Bay', 'Atlantic Charter']], ['Moscow', 4, ['Moscow Conference']], ['Washington', 4, ['Washington Conference', 'Arcadia']]] },
    { s: 'History', q: 'Name one of the nine countries that joined the EEC or EU between 1973 and 1995.', a: [
      ['Ireland', 1], ['United Kingdom', 1, ['UK', 'Britain']], ['Denmark', 2], ['Greece', 2], ['Spain', 2], ['Portugal', 2], ['Austria', 3], ['Finland', 3], ['Sweden', 3]] },
    { s: 'History', q: 'Name a major political party in Weimar Germany between 1919 and 1933.', a: [
      ['Nazi Party', 1, ['NSDAP', 'Nazis', 'National Socialist German Workers Party']], ['SPD', 1, ['Social Democratic Party', 'Social Democrats']], ['KPD', 2, ['Communist Party', 'Communists']], ['Centre Party', 2, ['Zentrum', 'Catholic Centre Party']], ['DNVP', 3, ['German National People\'s Party']], ['DDP', 4, ['German Democratic Party']], ['DVP', 4, ['German People\'s Party']], ['USPD', 4, ['Independent Social Democratic Party']], ['BVP', 4, ['Bavarian People\'s Party']]] },
    { s: 'History', q: 'Name a political party or faction active in Russia in 1917.', a: [
      ['Bolsheviks', 1], ['Mensheviks', 2], ['Social Revolutionaries', 2, ['SRs', 'Socialist Revolutionaries']], ['Kadets', 3, ['Constitutional Democrats', 'Cadets']], ['Octobrists', 4], ['Left Social Revolutionaries', 4, ['Left SRs']], ['Trudoviks', 4]] },
    { s: 'History', q: 'Name one of the six principal organs of the United Nations.', a: [
      ['General Assembly', 1], ['Security Council', 1], ['Secretariat', 2], ['International Court of Justice', 2, ['ICJ', 'World Court']], ['Economic and Social Council', 3, ['ECOSOC']], ['Trusteeship Council', 4]] },
    { s: 'History', q: 'Name a political party that has been in government in the Republic of Ireland since 1922.', a: [
      ['Fianna Fáil', 1], ['Fine Gael', 1], ['Labour', 1, ['Labour Party']], ['Progressive Democrats', 2, ['PDs']], ['Green Party', 2, ['Greens']], ['Cumann na nGaedheal', 3], ['Clann na Poblachta', 3], ['Clann na Talmhan', 4], ['National Labour', 4, ['National Labour Party']], ['Democratic Left', 4]] },
    { s: 'History', q: 'Name someone who served as Prime Minister of Northern Ireland between 1921 and 1972.', a: [
      ['Terence O\'Neill', 1, ['O\'Neill']], ['James Craig', 2, ['Craig', 'Lord Craigavon', 'Craigavon']], ['Brian Faulkner', 2, ['Faulkner']], ['Basil Brooke', 3, ['Brooke', 'Lord Brookeborough', 'Brookeborough']], ['James Chichester-Clark', 3, ['Chichester-Clark']], ['John Andrews', 4, ['Andrews']]] },
    { s: 'History', q: 'Name one of the ten men who died on hunger strike in the Maze Prison in 1981.', a: [
      ['Bobby Sands', 1, ['Sands']], ['Francis Hughes', 2, ['Hughes']], ['Raymond McCreesh', 3, ['McCreesh']], ['Patsy O\'Hara', 3, ['O\'Hara']], ['Joe McDonnell', 3, ['McDonnell']], ['Martin Hurson', 3, ['Hurson']], ['Kevin Lynch', 3, ['Lynch']], ['Kieran Doherty', 3, ['Doherty']], ['Thomas McElwee', 4, ['McElwee']], ['Mickey Devine', 4, ['Devine']]] },
    { s: 'History', q: 'Name an agreement or declaration of the Northern Ireland peace process between 1973 and 2007.', a: [
      ['Good Friday Agreement', 1, ['Belfast Agreement']], ['Anglo-Irish Agreement', 1, ['Hillsborough Agreement']], ['Sunningdale Agreement', 2, ['Sunningdale']], ['Downing Street Declaration', 3], ['St Andrews Agreement', 3], ['Framework Documents', 4]] },
    { s: 'History', q: 'Name a paramilitary organisation active during the Troubles in Northern Ireland.', a: [
      ['Provisional IRA', 1, ['IRA', 'PIRA', 'Provos', 'Provisional Irish Republican Army']], ['UVF', 1, ['Ulster Volunteer Force']], ['UDA', 2, ['Ulster Defence Association']], ['Official IRA', 3], ['INLA', 3, ['Irish National Liberation Army']], ['UFF', 3, ['Ulster Freedom Fighters']], ['Continuity IRA', 4, ['CIRA']], ['Real IRA', 4, ['RIRA']], ['Red Hand Commando', 4], ['Loyalist Volunteer Force', 4, ['LVF']]] },
    { s: 'History', q: 'Name a British Prime Minister who held office between 1900 and 1945.', a: [
      ['Winston Churchill', 1, ['Churchill']], ['Neville Chamberlain', 1, ['Chamberlain']], ['David Lloyd George', 2, ['Lloyd George']], ['Herbert Asquith', 2, ['Asquith', 'H. H. Asquith']], ['Stanley Baldwin', 3, ['Baldwin']], ['Ramsay MacDonald', 3, ['MacDonald']], ['Arthur Balfour', 3, ['Balfour']], ['Bonar Law', 4], ['Henry Campbell-Bannerman', 4, ['Campbell-Bannerman']], ['Lord Salisbury', 4, ['Salisbury']]] },
    { s: 'History', q: 'Name a European country that held colonies in Africa in 1914.', a: [
      ['Britain', 1, ['United Kingdom', 'UK', 'Great Britain']], ['France', 1], ['Germany', 2], ['Belgium', 2], ['Portugal', 2], ['Italy', 2], ['Spain', 3]] },
    { s: 'History', q: 'Name a treaty on which the European Communities or European Union were founded or reformed.', a: [
      ['Treaty of Rome', 1, ['Rome', 'Treaties of Rome']], ['Maastricht Treaty', 1, ['Treaty of Maastricht', 'Maastricht', 'Treaty on European Union']], ['Treaty of Lisbon', 1, ['Lisbon Treaty', 'Lisbon']], ['Single European Act', 2, ['SEA']], ['Treaty of Amsterdam', 3, ['Amsterdam Treaty', 'Amsterdam']], ['Treaty of Nice', 3, ['Nice Treaty', 'Nice']], ['Treaty of Paris', 3, ['Treaty of Paris 1951']], ['Merger Treaty', 4, ['Treaty of Brussels', 'Brussels Treaty']]] },
    { s: 'History', q: 'Name a country that Germany invaded between September 1939 and December 1941.', a: [
      ['Poland', 1], ['France', 1], ['Soviet Union', 1, ['USSR', 'Russia']], ['Norway', 2], ['Denmark', 2], ['Netherlands', 2, ['Holland']], ['Belgium', 2], ['Greece', 3], ['Yugoslavia', 3], ['Luxembourg', 3]] },
    { s: 'History', q: 'Name a territory that Nazi Germany remilitarised, annexed or occupied between 1936 and March 1939.', a: [
      ['Rhineland', 1], ['Austria', 1, ['Anschluss']], ['Sudetenland', 1], ['Bohemia and Moravia', 3, ['Czechoslovakia', 'Prague']], ['Memel', 4, ['Klaipeda', 'Memelland']]] },
    { s: 'History', q: 'Name a country ruled by a communist party today.', a: [
      ['China', 1, ['People\'s Republic of China', 'PRC']], ['Cuba', 1], ['North Korea', 1, ['DPRK']], ['Vietnam', 2], ['Laos', 3]] },
    { s: 'History', q: 'Name a European country that is a monarchy today.', a: [
      ['United Kingdom', 1, ['UK', 'Britain']], ['Spain', 1], ['Belgium', 2], ['Netherlands', 2, ['Holland']], ['Denmark', 2], ['Norway', 2], ['Sweden', 2], ['Luxembourg', 3], ['Monaco', 3], ['Liechtenstein', 4], ['Andorra', 4], ['Vatican City', 4, ['Holy See', 'Vatican']]] },
    { s: 'History', q: 'Name one of the eleven countries that adopted the euro in 1999.', a: [
      ['Germany', 1], ['France', 1], ['Ireland', 1], ['Italy', 2], ['Spain', 2], ['Netherlands', 2], ['Belgium', 3], ['Austria', 3], ['Portugal', 3], ['Finland', 4], ['Luxembourg', 4]] },
    { s: 'History', q: 'Name a former Portuguese colony.', a: [
      ['Brazil', 1], ['Angola', 1], ['Mozambique', 1], ['Macau', 2, ['Macao']], ['Goa', 3], ['East Timor', 3, ['Timor-Leste', 'Timor']], ['Cape Verde', 3, ['Cabo Verde']], ['Guinea-Bissau', 3, ['Portuguese Guinea']], ['São Tomé and Príncipe', 4, ['Sao Tome']]] },
    { s: 'History', q: 'Name a self-governing Dominion of the British Empire in 1926.', a: [
      ['Canada', 1], ['Australia', 1], ['New Zealand', 1], ['Irish Free State', 1, ['Ireland']], ['South Africa', 2], ['Newfoundland', 3]] },
    { s: 'History', q: 'Name someone who has led the SDLP.', a: [
      ['John Hume', 1, ['Hume']], ['Gerry Fitt', 2, ['Fitt']], ['Mark Durkan', 3, ['Durkan']], ['Colum Eastwood', 3, ['Eastwood']], ['Margaret Ritchie', 4, ['Ritchie']], ['Alasdair McDonnell', 4, ['McDonnell']], ['Claire Hanna', 4, ['Hanna']]] },
    { s: 'History', q: 'Name a Labour Party Prime Minister of the United Kingdom.', a: [
      ['Clement Attlee', 1, ['Attlee']], ['Harold Wilson', 1, ['Wilson']], ['Tony Blair', 1, ['Blair']], ['James Callaghan', 2, ['Callaghan']], ['Gordon Brown', 2, ['Brown']], ['Keir Starmer', 2, ['Starmer']], ['Ramsay MacDonald', 3, ['MacDonald']]] },
    { s: 'History', q: 'Name a country that joined NATO after 1998.', a: [
      ['Poland', 1], ['Finland', 1], ['Sweden', 1], ['Czech Republic', 2, ['Czechia']], ['Hungary', 2], ['Romania', 3], ['Bulgaria', 3], ['Estonia', 3], ['Latvia', 3], ['Lithuania', 3], ['Slovakia', 3], ['Slovenia', 3], ['Croatia', 3], ['Albania', 4], ['Montenegro', 4], ['North Macedonia', 4, ['Macedonia']]] },
    { s: 'History', q: 'Name someone who has been an Irish member of the European Commission.', a: [
      ['Phil Hogan', 1, ['Hogan']], ['Charlie McCreevy', 2, ['McCreevy']], ['Peter Sutherland', 2, ['Sutherland']], ['Ray MacSharry', 2, ['MacSharry']], ['Mairead McGuinness', 2, ['McGuinness']], ['Michael McGrath', 2, ['McGrath']], ['Pádraig Flynn', 3, ['Flynn']], ['David Byrne', 3, ['Byrne']], ['Máire Geoghegan-Quinn', 3, ['Geoghegan-Quinn']], ['Patrick Hillery', 3, ['Hillery']], ['Richard Burke', 4], ['Michael O\'Kennedy', 4, ['O\'Kennedy']]] },
    { s: 'History', q: 'Name a member of the First or Second Triumvirate in ancient Rome.', a: [
      ['Julius Caesar', 1, ['Caesar']], ['Mark Antony', 1, ['Antony', 'Marcus Antonius']], ['Pompey', 2, ['Pompey the Great']], ['Crassus', 2], ['Octavian', 2, ['Augustus', 'Octavius']], ['Lepidus', 3]] },
    { s: 'History', q: 'Name a political club or faction of the French Revolution.', a: [
      ['Jacobins', 1], ['Girondins', 2, ['Girondists']], ['Sans-culottes', 2], ['Cordeliers', 3], ['Feuillants', 3], ['Montagnards', 3, ['The Mountain', 'Mountain']], ['Thermidorians', 4], ['Hébertists', 4], ['Enragés', 4]] },
    { s: 'History', q: 'Name an alliance or agreement between European powers made between 1879 and 1907.', a: [
      ['Triple Alliance', 1], ['Triple Entente', 1], ['Entente Cordiale', 2], ['Dual Alliance', 3], ['Franco-Russian Alliance', 3], ['Anglo-Russian Entente', 3, ['Anglo-Russian Convention']], ['Three Emperors\' League', 4, ['Dreikaiserbund']], ['Reinsurance Treaty', 4]] },
    { s: 'History', q: 'Name a founding member of SEATO (the South-East Asia Treaty Organization).', a: [
      ['United States', 1, ['USA', 'US', 'America']], ['United Kingdom', 2, ['UK', 'Britain']], ['France', 2], ['Australia', 2], ['New Zealand', 2], ['Philippines', 3], ['Thailand', 3], ['Pakistan', 4]] },
    { s: 'History', q: 'Name someone who has led the Democratic Unionist Party.', a: [
      ['Ian Paisley', 1, ['Paisley']], ['Peter Robinson', 2], ['Arlene Foster', 2, ['Foster']], ['Jeffrey Donaldson', 2, ['Donaldson']], ['Edwin Poots', 3, ['Poots']], ['Gavin Robinson', 4]] },
    { s: 'History', q: 'Name one of the seven traditional kings of Rome.', a: [
      ['Romulus', 1], ['Tarquinius Superbus', 2, ['Tarquin the Proud']], ['Numa Pompilius', 3, ['Numa']], ['Tullus Hostilius', 3, ['Tullus']], ['Servius Tullius', 3, ['Servius']], ['Tarquinius Priscus', 3, ['Tarquin the Elder']], ['Ancus Marcius', 4, ['Ancus']]] },
    { s: 'History', q: 'Name a battle of the Persian invasions of Greece between 490 and 479 BC.', a: [
      ['Marathon', 1, ['Battle of Marathon']], ['Thermopylae', 1, ['Battle of Thermopylae']], ['Salamis', 2, ['Battle of Salamis']], ['Plataea', 3, ['Battle of Plataea']], ['Artemisium', 4, ['Battle of Artemisium']], ['Mycale', 4, ['Battle of Mycale']]] },
    { s: 'History', q: 'Name someone who has been President of Egypt.', a: [
      ['Gamal Abdel Nasser', 1, ['Nasser']], ['Anwar Sadat', 1, ['Sadat']], ['Hosni Mubarak', 1, ['Mubarak']], ['Mohamed Morsi', 2, ['Morsi']], ['Abdel Fattah el-Sisi', 2, ['Sisi', 'el-Sisi']], ['Muhammad Naguib', 4, ['Naguib']], ['Adly Mansour', 4, ['Mansour']], ['Sufi Abu Taleb', 4]] },
    { s: 'History', q: 'Name a founding member of ASEAN.', a: [
      ['Indonesia', 1], ['Malaysia', 1], ['Singapore', 2], ['Thailand', 2], ['Philippines', 2]] },
    { s: 'History', q: 'Name a founding member of OPEC.', a: [
      ['Saudi Arabia', 1], ['Iran', 2], ['Iraq', 2], ['Kuwait', 3], ['Venezuela', 3]] },
    { s: 'History', q: 'Name someone who has been Secretary General of NATO.', a: [
      ['Jens Stoltenberg', 1, ['Stoltenberg']], ['Mark Rutte', 1, ['Rutte']], ['Anders Fogh Rasmussen', 2, ['Rasmussen']], ['Javier Solana', 3, ['Solana']], ['George Robertson', 3, ['Robertson']], ['Paul-Henri Spaak', 3, ['Spaak']], ['Lord Ismay', 3, ['Ismay']], ['Lord Carrington', 4, ['Carrington']], ['Joseph Luns', 4, ['Luns']], ['Manfred Wörner', 4, ['Wörner']], ['Willy Claes', 4, ['Claes']], ['Jaap de Hoop Scheffer', 4, ['de Hoop Scheffer']], ['Dirk Stikker', 4, ['Stikker']], ['Manlio Brosio', 4, ['Brosio']]] },
    { s: 'History', q: 'Name one of the eleven founding fathers of the European Union recognised by the EU.', a: [
      ['Robert Schuman', 1, ['Schuman']], ['Jean Monnet', 1, ['Monnet']], ['Konrad Adenauer', 1, ['Adenauer']], ['Winston Churchill', 2, ['Churchill']], ['Paul-Henri Spaak', 3, ['Spaak']], ['Alcide De Gasperi', 3, ['De Gasperi']], ['Walter Hallstein', 4, ['Hallstein']], ['Sicco Mansholt', 4, ['Mansholt']], ['Altiero Spinelli', 4, ['Spinelli']], ['Johan Willem Beyen', 4, ['Beyen']], ['Joseph Bech', 4, ['Bech']]] },
    { s: 'History', q: 'Name a member of the G20.', a: [
      ['United States', 1, ['USA', 'US', 'America']], ['United Kingdom', 1, ['UK', 'Britain']], ['China', 1], ['Russia', 1], ['India', 1], ['Germany', 2], ['France', 2], ['Japan', 2], ['Brazil', 2], ['Canada', 2], ['Australia', 2], ['Italy', 2], ['Mexico', 3], ['South Korea', 3], ['Saudi Arabia', 3], ['Turkey', 3], ['Argentina', 3], ['South Africa', 3], ['Indonesia', 3]] },
    { s: 'History', q: 'Name someone who has been President of Germany since 1949.', a: [
      ['Frank-Walter Steinmeier', 2, ['Steinmeier']], ['Richard von Weizsäcker', 2, ['von Weizsäcker', 'Weizsäcker']], ['Theodor Heuss', 3, ['Heuss']], ['Heinrich Lübke', 3, ['Lübke']], ['Gustav Heinemann', 3, ['Heinemann']], ['Walter Scheel', 3, ['Scheel']], ['Karl Carstens', 4, ['Carstens']], ['Roman Herzog', 3, ['Herzog']], ['Johannes Rau', 3, ['Rau']], ['Horst Köhler', 3, ['Köhler']], ['Christian Wulff', 3, ['Wulff']], ['Joachim Gauck', 3, ['Gauck']]] },
    { s: 'History', q: 'Name someone who has been President of South Africa since 1994.', a: [
      ['Nelson Mandela', 1, ['Mandela']], ['Cyril Ramaphosa', 1, ['Ramaphosa']], ['Jacob Zuma', 2, ['Zuma']], ['Thabo Mbeki', 2, ['Mbeki']], ['Kgalema Motlanthe', 4, ['Motlanthe']]] },
    { s: 'History', q: 'Name someone who has been President of Poland since 1989.', a: [
      ['Lech Wałęsa', 1, ['Walesa', 'Wałęsa']], ['Andrzej Duda', 2, ['Duda']], ['Wojciech Jaruzelski', 2, ['Jaruzelski']], ['Lech Kaczyński', 3, ['Kaczyński']], ['Aleksander Kwaśniewski', 3, ['Kwaśniewski']], ['Bronisław Komorowski', 3, ['Komorowski']], ['Karol Nawrocki', 4, ['Nawrocki']]] },
    { s: 'English', q: 'Name a character in Death of a Salesman.', a: [
      ['Willy Loman', 1, ['Willy']], ['Biff', 1, ['Biff Loman']], ['Happy', 1, ['Happy Loman']], ['Linda Loman', 1, ['Linda']], ['Ben', 2, ['Uncle Ben']], ['Charley', 2], ['Bernard', 2], ['Howard Wagner', 3, ['Howard']], ['The Woman', 3], ['Stanley', 4], ['Miss Forsythe', 4], ['Letta', 4], ['Jenny', 4]] },
    { s: 'English', q: 'Name a character in A Streetcar Named Desire.', a: [
      ['Blanche DuBois', 1, ['Blanche']], ['Stanley Kowalski', 1, ['Stanley']], ['Stella Kowalski', 1, ['Stella']], ['Mitch', 1, ['Harold Mitchell']], ['Eunice', 2, ['Eunice Hubbell']], ['Steve', 2, ['Steve Hubbell']], ['Pablo', 3, ['Pablo Gonzales']], ['Young Collector', 3, ['Collector']], ['Doctor', 4], ['Matron', 4], ['Negro Woman', 4, ['Mexican Woman']]] },
    { s: 'English', q: 'Name a character in A Doll\'s House.', a: [
      ['Nora', 1, ['Nora Helmer']], ['Torvald', 1, ['Torvald Helmer', 'Helmer']], ['Krogstad', 2, ['Nils Krogstad']], ['Mrs Linde', 2, ['Kristine Linde', 'Christine Linde']], ['Dr Rank', 2, ['Rank', 'Doctor Rank']], ['Anne-Marie', 3, ['Anne Marie', 'The Nurse']], ['Helene', 4, ['Ellen', 'The Maid']], ['Ivar', 4], ['Emmy', 4], ['Bob', 4]] },
    { s: 'English', q: 'Name a character in Translations by Brian Friel.', a: [
      ['Manus', 1], ['Maire', 1, ['Máire']], ['Hugh', 1, ['Hugh Mor']], ['Owen', 2], ['Sarah', 2], ['Jimmy Jack', 2, ['Jimmy Jack Cassie']], ['Captain Lancey', 3, ['Lancey']], ['Lieutenant Yolland', 3, ['Yolland', 'George Yolland']], ['Doalty', 4], ['Bridget', 4]] },
    { s: 'English', q: 'Name a character in Dancing at Lughnasa.', a: [
      ['Michael', 1], ['Kate', 1, ['Kate Mundy']], ['Maggie', 1, ['Maggie Mundy']], ['Agnes', 2, ['Agnes Mundy']], ['Rose', 2, ['Rose Mundy']], ['Chris', 2, ['Chris Mundy']], ['Gerry Evans', 3, ['Gerry']], ['Father Jack', 3, ['Jack', 'Jack Mundy']]] },
    { s: 'English', q: 'Name a character in Wuthering Heights.', a: [
      ['Heathcliff', 1], ['Catherine Earnshaw', 1, ['Cathy', 'Catherine', 'Catherine Linton']], ['Edgar Linton', 1, ['Edgar']], ['Nelly Dean', 2, ['Nelly', 'Ellen Dean']], ['Lockwood', 2, ['Mr Lockwood']], ['Hindley Earnshaw', 2, ['Hindley']], ['Isabella Linton', 2, ['Isabella']], ['Hareton Earnshaw', 3, ['Hareton']], ['Linton Heathcliff', 3], ['Cathy Linton', 3, ['Catherine Linton the younger', 'Young Cathy']], ['Joseph', 3], ['Zillah', 4], ['Frances Earnshaw', 4, ['Frances']], ['Mr Earnshaw', 4, ['Old Mr Earnshaw']]] },
    { s: 'English', q: 'Name a character in Jane Eyre.', a: [
      ['Jane Eyre', 1, ['Jane']], ['Mr Rochester', 1, ['Rochester', 'Edward Rochester']], ['Bertha Mason', 1, ['Bertha']], ['St John Rivers', 2, ['St John', 'Saint John Rivers']], ['Mrs Fairfax', 2], ['Adele', 2, ['Adèle', 'Adele Varens']], ['Helen Burns', 2], ['Mr Brocklehurst', 3, ['Brocklehurst']], ['Mrs Reed', 3], ['Bessie', 3], ['Grace Poole', 3], ['Blanche Ingram', 3], ['John Reed', 4], ['Diana Rivers', 4], ['Mary Rivers', 4], ['Richard Mason', 4]] },
    { s: 'English', q: 'Name a character in Frankenstein.', a: [
      ['Victor Frankenstein', 1, ['Victor', 'Frankenstein']], ['The Creature', 1, ['Monster', 'The Monster', 'Creature']], ['Elizabeth Lavenza', 1, ['Elizabeth']], ['Robert Walton', 2, ['Walton', 'Captain Walton']], ['Henry Clerval', 2, ['Clerval']], ['Justine Moritz', 3, ['Justine']], ['William Frankenstein', 3, ['William']], ['Alphonse Frankenstein', 3, ['Alphonse']], ['De Lacey', 4, ['Old De Lacey']], ['Felix', 4], ['Safie', 4], ['Agatha', 4], ['Caroline Beaufort', 4, ['Caroline']]] },
    { s: 'English', q: 'Name a character in Animal Farm.', a: [
      ['Napoleon', 1], ['Snowball', 1], ['Squealer', 1], ['Boxer', 1], ['Clover', 2], ['Benjamin', 2], ['Old Major', 2, ['Major']], ['Mollie', 2], ['Mr Jones', 3, ['Jones', 'Farmer Jones']], ['Moses', 3], ['Muriel', 3], ['Mr Pilkington', 3, ['Pilkington']], ['Mr Frederick', 4, ['Frederick']], ['Mr Whymper', 4, ['Whymper']], ['Minimus', 4], ['Bluebell', 4]] },
    { s: 'English', q: 'Name a character in Nineteen Eighty-Four.', a: [
      ['Winston Smith', 1, ['Winston']], ['Julia', 1], ['O\'Brien', 1], ['Big Brother', 1], ['Emmanuel Goldstein', 2, ['Goldstein']], ['Syme', 2], ['Parsons', 2], ['Mr Charrington', 3, ['Charrington']], ['Ampleforth', 4], ['Tillotson', 4], ['Katharine', 4, ['Katherine']]] },
    { s: 'English', q: 'Name a boy in Lord of the Flies.', a: [
      ['Ralph', 1], ['Jack', 1, ['Jack Merridew']], ['Piggy', 1], ['Simon', 1], ['Roger', 2], ['Sam', 3, ['Samneric']], ['Eric', 3], ['Maurice', 3], ['Percival', 4, ['Percival Wemys Madison']], ['Robert', 4], ['Bill', 4], ['Henry', 4], ['Johnny', 4]] },
    { s: 'English', q: 'Name a character in Of Mice and Men.', a: [
      ['George', 1, ['George Milton']], ['Lennie', 1, ['Lennie Small']], ['Curley', 2], ['Curley\'s wife', 2], ['Candy', 2], ['Slim', 2], ['Crooks', 3], ['Carlson', 3], ['Whit', 4], ['The Boss', 4, ['Boss']]] },
    { s: 'English', q: 'Name a character in To Kill a Mockingbird.', a: [
      ['Scout', 1, ['Jean Louise Finch', 'Jean Louise']], ['Atticus Finch', 1, ['Atticus']], ['Jem', 1, ['Jem Finch']], ['Boo Radley', 1, ['Boo', 'Arthur Radley']], ['Dill', 2, ['Charles Baker Harris']], ['Tom Robinson', 2], ['Calpurnia', 2], ['Bob Ewell', 2], ['Mayella Ewell', 2, ['Mayella']], ['Miss Maudie', 3, ['Maudie Atkinson']], ['Aunt Alexandra', 3], ['Heck Tate', 3, ['Sheriff Tate']], ['Mrs Dubose', 3], ['Judge Taylor', 4], ['Mr Underwood', 4], ['Link Deas', 4]] },
    { s: 'English', q: 'Name one of the six Mechanicals in A Midsummer Night\'s Dream.', a: [
      ['Bottom', 1, ['Nick Bottom']], ['Quince', 2, ['Peter Quince']], ['Flute', 2, ['Francis Flute']], ['Snug', 3], ['Snout', 3, ['Tom Snout']], ['Starveling', 4, ['Robin Starveling']]] },
    { s: 'English', q: 'Name a character in Twelfth Night.', a: [
      ['Viola', 1, ['Cesario']], ['Orsino', 1], ['Olivia', 1], ['Malvolio', 1], ['Sebastian', 2], ['Sir Toby Belch', 2, ['Toby Belch']], ['Sir Andrew Aguecheek', 2, ['Andrew Aguecheek']], ['Feste', 2], ['Maria', 2], ['Fabian', 3], ['Antonio', 3], ['Valentine', 4], ['Curio', 4]] },
    { s: 'English', q: 'Name a character in The Tempest.', a: [
      ['Prospero', 1], ['Miranda', 1], ['Ariel', 1], ['Caliban', 1], ['Ferdinand', 2], ['Alonso', 2], ['Gonzalo', 3], ['Trinculo', 3], ['Stephano', 3], ['Antonio', 3], ['Sebastian', 3], ['Iris', 4], ['Ceres', 4], ['Juno', 4], ['Boatswain', 4, ['Bosun']]] },
    { s: 'English', q: 'Name a character in The Merchant of Venice.', a: [
      ['Shylock', 1], ['Portia', 1], ['Antonio', 1], ['Bassanio', 2], ['Jessica', 2], ['Lorenzo', 2], ['Nerissa', 3], ['Gratiano', 3], ['Launcelot Gobbo', 3, ['Lancelot Gobbo', 'Launcelot']], ['Tubal', 4], ['Salerio', 4], ['Solanio', 4], ['Prince of Morocco', 4, ['Morocco']], ['Prince of Arragon', 4, ['Arragon']]] },
    { s: 'English', q: 'Name a character in Juno and the Paycock.', a: [
      ['Juno Boyle', 1, ['Juno']], ['Captain Boyle', 1, ['Jack Boyle', 'Captain Jack Boyle', 'Paycock']], ['Joxer Daly', 1, ['Joxer']], ['Johnny Boyle', 2, ['Johnny']], ['Mary Boyle', 2, ['Mary']], ['Mrs Madigan', 2, ['Maisie Madigan']], ['Charles Bentham', 3, ['Bentham']], ['Jerry Devine', 3, ['Devine']], ['Needle Nugent', 4, ['Nugent']], ['Mrs Tancred', 4, ['Tancred']]] },
    { s: 'English', q: 'Name a character in The Plough and the Stars.', a: [
      ['Nora Clitheroe', 1, ['Nora']], ['Jack Clitheroe', 1, ['Jack', 'Clitheroe']], ['Bessie Burgess', 1, ['Bessie']], ['Fluther Good', 2, ['Fluther']], ['Peter Flynn', 2, ['Peter']], ['The Young Covey', 2, ['Young Covey', 'Covey']], ['Mrs Gogan', 3], ['Rosie Redmond', 3, ['Rosie']], ['Mollser', 3], ['Captain Brennan', 4], ['Lieutenant Langon', 4], ['Corporal Stoddart', 4], ['Sergeant Tinley', 4]] },
    { s: 'English', q: 'Name a character in The Importance of Being Earnest.', a: [
      ['Jack Worthing', 1, ['Jack', 'John Worthing', 'Ernest', 'Ernest Worthing']], ['Algernon Moncrieff', 1, ['Algernon', 'Algy']], ['Gwendolen Fairfax', 1, ['Gwendolen']], ['Cecily Cardew', 1, ['Cecily']], ['Lady Bracknell', 1, ['Bracknell']], ['Miss Prism', 2, ['Prism']], ['Canon Chasuble', 2, ['Chasuble', 'Reverend Chasuble', 'Dr Chasuble']], ['Lane', 3], ['Merriman', 3]] },
    { s: 'English', q: 'Name a character in Dracula.', a: [
      ['Count Dracula', 1, ['Dracula']], ['Jonathan Harker', 1, ['Harker', 'Jonathan']], ['Mina Harker', 1, ['Mina', 'Mina Murray']], ['Lucy Westenra', 1, ['Lucy']], ['Van Helsing', 2, ['Abraham Van Helsing']], ['Dr Seward', 2, ['John Seward', 'Seward']], ['Renfield', 2], ['Quincey Morris', 3, ['Quincey', 'Morris']], ['Arthur Holmwood', 3, ['Lord Godalming', 'Godalming', 'Holmwood']], ['Mr Hawkins', 4, ['Peter Hawkins']], ['Mrs Westenra', 4]] },
    { s: 'English', q: 'Name a novel by Thomas Hardy.', a: [
      ['Tess of the d\'Urbervilles', 1, ['Tess']], ['Far from the Madding Crowd', 1], ['Jude the Obscure', 1], ['The Mayor of Casterbridge', 2], ['The Return of the Native', 2], ['Under the Greenwood Tree', 2], ['The Woodlanders', 3], ['A Pair of Blue Eyes', 3], ['The Trumpet-Major', 3], ['Two on a Tower', 4], ['A Laodicean', 4], ['The Hand of Ethelberta', 4], ['Desperate Remedies', 4], ['The Well-Beloved', 4]] },
    { s: 'English', q: 'Name a novel by William Golding.', a: [
      ['Lord of the Flies', 1], ['The Inheritors', 2], ['Pincher Martin', 2], ['The Spire', 2], ['Free Fall', 3], ['Rites of Passage', 3], ['Darkness Visible', 3], ['The Pyramid', 4], ['Close Quarters', 4], ['Fire Down Below', 4], ['The Paper Men', 4]] },
    { s: 'English', q: 'Name a novel by Kazuo Ishiguro.', a: [
      ['Never Let Me Go', 1], ['The Remains of the Day', 1], ['Klara and the Sun', 2], ['The Buried Giant', 2], ['An Artist of the Floating World', 3], ['A Pale View of Hills', 3], ['When We Were Orphans', 3], ['The Unconsoled', 4]] },
    { s: 'English', q: 'Name a novel by Mary Shelley.', a: [
      ['Frankenstein', 1, ['Frankenstein; or, The Modern Prometheus']], ['The Last Man', 2], ['Valperga', 3], ['Perkin Warbeck', 3], ['Lodore', 4], ['Falkner', 4], ['Mathilda', 4]] },
    { s: 'English', q: 'Name a novel by E.M. Forster.', a: [
      ['A Passage to India', 1], ['A Room with a View', 1], ['Howards End', 1], ['Maurice', 2], ['Where Angels Fear to Tread', 3], ['The Longest Journey', 3]] },
    { s: 'English', q: 'Name a novel by John McGahern.', a: [
      ['Amongst Women', 1], ['The Barracks', 2], ['The Dark', 2], ['That They May Face the Rising Sun', 3, ['By the Lake']], ['The Pornographer', 3], ['The Leavetaking', 4]] },
    { s: 'English', q: 'Name a play by Christopher Marlowe.', a: [
      ['Doctor Faustus', 1, ['Dr Faustus', 'Faustus']], ['Tamburlaine the Great', 2, ['Tamburlaine']], ['The Jew of Malta', 2], ['Edward II', 3], ['Dido, Queen of Carthage', 4, ['Dido']], ['The Massacre at Paris', 4]] },
    { s: 'English', q: 'Name a story in Dubliners by James Joyce.', a: [
      ['The Dead', 1], ['Araby', 1], ['Eveline', 1], ['The Sisters', 2], ['An Encounter', 2], ['Counterparts', 2], ['Clay', 3], ['A Painful Case', 3], ['The Boarding House', 3], ['After the Race', 3], ['Two Gallants', 3], ['A Little Cloud', 4], ['Ivy Day in the Committee Room', 4], ['A Mother', 4], ['Grace', 4]] },
    { s: 'English', q: 'Name a place Gulliver visits in Gulliver\'s Travels.', a: [
      ['Lilliput', 1], ['Brobdingnag', 1], ['Laputa', 2], ['Land of the Houyhnhnms', 2, ['Houyhnhnms', 'Country of the Houyhnhnms']], ['Blefuscu', 3], ['Balnibarbi', 3], ['Luggnagg', 4], ['Glubbdubdrib', 4], ['Japan', 4]] },
    { s: 'English', q: 'Name a section of T.S. Eliot\'s The Waste Land.', a: [
      ['The Burial of the Dead', 1, ['Burial of the Dead']], ['A Game of Chess', 2], ['The Fire Sermon', 2, ['Fire Sermon']], ['Death by Water', 3], ['What the Thunder Said', 3]] },
    { s: 'English', q: 'Name a poetry collection by W.B. Yeats.', a: [
      ['The Tower', 1], ['The Winding Stair', 1, ['The Winding Stair and Other Poems']], ['The Wild Swans at Coole', 1], ['Responsibilities', 2], ['Crossways', 2], ['The Rose', 2], ['The Wind Among the Reeds', 2], ['Last Poems', 2], ['In the Seven Woods', 3], ['The Green Helmet', 3], ['Michael Robartes and the Dancer', 3], ['New Poems', 4], ['Words for Music Perhaps', 4], ['A Full Moon in March', 4], ['The Wanderings of Oisin', 4]] },
    { s: 'English', q: 'Name a poetry collection by Eavan Boland.', a: [
      ['New Territory', 2], ['The War Horse', 2], ['In Her Own Image', 2], ['Night Feed', 2], ['The Journey', 3], ['Outside History', 3], ['In a Time of Violence', 3], ['The Lost Land', 3], ['Domestic Violence', 3], ['Against Love Poems', 4], ['Code', 4], ['A Woman Without a Country', 4], ['The Historians', 4]] },
    { s: 'English', q: 'Name a poetry collection by Philip Larkin.', a: [
      ['The Whitsun Weddings', 1], ['High Windows', 1], ['The Less Deceived', 2], ['The North Ship', 2], ['XX Poems', 3], ['In the Grip of Light', 4]] },
    { s: 'English', q: 'Name a poetry collection by Robert Frost.', a: [
      ['North of Boston', 1], ['A Boy\'s Will', 2], ['Mountain Interval', 2], ['New Hampshire', 2], ['West-Running Brook', 3], ['A Further Range', 3], ['A Witness Tree', 3], ['Steeple Bush', 4], ['In the Clearing', 4]] },
    { s: 'English', q: 'Name one of the odes written by John Keats.', a: [
      ['Ode to a Nightingale', 1, ['To a Nightingale', 'Nightingale']], ['Ode on a Grecian Urn', 1, ['Grecian Urn', 'On a Grecian Urn']], ['To Autumn', 1, ['Ode to Autumn', 'Autumn']], ['Ode to Psyche', 2, ['To Psyche', 'Psyche']], ['Ode on Melancholy', 2, ['On Melancholy', 'Melancholy']], ['Ode on Indolence', 3, ['On Indolence', 'Indolence']], ['Ode to Fanny', 4], ['Ode to Apollo', 4]] },
    { s: 'English', q: 'Name a character in Pygmalion.', a: [
      ['Eliza Doolittle', 1, ['Eliza']], ['Henry Higgins', 1, ['Higgins', 'Professor Higgins']], ['Colonel Pickering', 2, ['Pickering']], ['Alfred Doolittle', 2, ['Alfred', 'Doolittle']], ['Mrs Higgins', 3], ['Mrs Pearce', 3], ['Freddy Eynsford Hill', 3, ['Freddy']], ['Clara Eynsford Hill', 4, ['Clara']], ['Mrs Eynsford Hill', 4], ['Nepommuck', 4]] },
    { s: 'English', q: 'Name a character in The Handmaid\'s Tale.', a: [
      ['Offred', 1, ['June']], ['Serena Joy', 1], ['The Commander', 1, ['Commander', 'Fred', 'Commander Waterford', 'Fred Waterford']], ['Nick', 1], ['Moira', 2], ['Ofglen', 2], ['Aunt Lydia', 2], ['Luke', 2], ['Janine', 3, ['Ofwarren']], ['Rita', 3], ['Cora', 3], ['Offred\'s mother', 4]] },
    { s: 'English', q: 'Name a character in Julius Caesar.', a: [
      ['Julius Caesar', 1, ['Caesar']], ['Brutus', 1, ['Marcus Brutus']], ['Cassius', 1], ['Mark Antony', 1, ['Antony', 'Marc Antony']], ['Calpurnia', 2], ['Portia', 2], ['Octavius', 2, ['Octavius Caesar']], ['Casca', 3], ['Lepidus', 3], ['Decius Brutus', 4, ['Decius']], ['Cinna', 4], ['Metellus Cimber', 4], ['Soothsayer', 4]] },
    { s: 'English', q: 'Name a character in Antigone by Sophocles.', a: [
      ['Antigone', 1], ['Creon', 1], ['Ismene', 2], ['Haemon', 2], ['Eurydice', 3], ['Tiresias', 3], ['Polyneices', 3], ['Eteocles', 4], ['Oedipus', 4], ['The Chorus', 4, ['Chorus']]] },
    { s: 'English', q: 'Name a character in Emma by Jane Austen.', a: [
      ['Emma Woodhouse', 1, ['Emma']], ['Mr Knightley', 1, ['Knightley', 'George Knightley']], ['Harriet Smith', 1, ['Harriet']], ['Frank Churchill', 2], ['Jane Fairfax', 2], ['Mr Elton', 2, ['Elton']], ['Miss Bates', 2], ['Mr Woodhouse', 3], ['Mrs Elton', 3], ['Mrs Weston', 3, ['Miss Taylor']], ['Mr Weston', 3], ['Robert Martin', 3], ['Isabella Knightley', 4, ['Isabella']], ['John Knightley', 4], ['Mrs Bates', 4]] },
    { s: 'English', q: 'Name a character in Persuasion by Jane Austen.', a: [
      ['Anne Elliot', 1, ['Anne']], ['Captain Wentworth', 1, ['Wentworth', 'Frederick Wentworth']], ['Sir Walter Elliot', 2, ['Sir Walter']], ['Lady Russell', 2], ['Elizabeth Elliot', 2], ['Mary Musgrove', 2], ['William Elliot', 3, ['Mr Elliot']], ['Louisa Musgrove', 3, ['Louisa']], ['Henrietta Musgrove', 3, ['Henrietta']], ['Captain Benwick', 3, ['Benwick']], ['Admiral Croft', 3], ['Mrs Croft', 3], ['Charles Musgrove', 4], ['Mrs Clay', 4], ['Mrs Smith', 4], ['Captain Harville', 4, ['Harville']]] },
    { s: 'English', q: 'Name a character in The Playboy of the Western World.', a: [
      ['Christy Mahon', 1, ['Christy']], ['Pegeen Mike', 1, ['Pegeen', 'Pegeen Flaherty']], ['Widow Quin', 2], ['Shawn Keogh', 2, ['Shawn']], ['Old Mahon', 2], ['Michael James Flaherty', 3, ['Michael James']], ['Philly Cullen', 3], ['Jimmy Farrell', 3], ['Sara Tansey', 4], ['Susan Brady', 4], ['Honor Blake', 4]] },
    { s: 'Maths', q: 'Name a unit of area.', a: [
      ['square metre', 1, ['m2', 'sq m', 'square meter', 'metre squared']], ['square centimetre', 1, ['cm2', 'square centimeter']], ['hectare', 2, ['ha']], ['square kilometre', 2, ['km2', 'square kilometer']], ['square millimetre', 2, ['mm2', 'square millimeter']], ['acre', 3], ['square foot', 3, ['square feet', 'sq ft']], ['square inch', 3], ['square mile', 4], ['square yard', 4]] },
    { s: 'Maths', q: 'Name a unit of mass or weight.', a: [
      ['kilogram', 1, ['kg', 'kilo']], ['gram', 1, ['g']], ['tonne', 2, ['metric ton', 'ton']], ['milligram', 2, ['mg']], ['pound', 3, ['lb']], ['ounce', 3, ['oz']], ['stone', 4], ['microgram', 4]] },
    { s: 'Maths', q: 'Name a unit of volume or capacity.', a: [
      ['litre', 1, ['l', 'liter']], ['millilitre', 1, ['ml', 'milliliter']], ['cubic metre', 2, ['m3', 'cubic meter']], ['cubic centimetre', 2, ['cm3', 'cc', 'cubic centimeter']], ['centilitre', 3, ['cl', 'centiliter']], ['pint', 3], ['gallon', 3], ['cubic millimetre', 4, ['mm3']], ['fluid ounce', 4], ['cubic foot', 4]] },
    { s: 'Maths', q: 'Name a unit of time.', a: [
      ['second', 1], ['minute', 1], ['hour', 1], ['day', 1], ['week', 2], ['month', 2], ['year', 2], ['decade', 3], ['century', 3], ['millisecond', 3], ['fortnight', 4], ['millennium', 4]] },
    { s: 'Maths', q: 'Name a metric prefix.', a: [
      ['kilo', 1], ['milli', 1], ['centi', 1], ['mega', 2], ['giga', 2], ['micro', 2], ['deci', 3], ['nano', 3], ['hecto', 3], ['tera', 3], ['deca', 4, ['deka']], ['pico', 4]] },
    { s: 'Maths', q: 'Name a type of data.', a: [
      ['discrete', 1], ['continuous', 1], ['categorical', 1, ['qualitative']], ['numerical', 1, ['quantitative']], ['nominal', 3], ['ordinal', 3], ['primary', 2], ['secondary', 2], ['bivariate', 3], ['univariate', 4]] },
    { s: 'Maths', q: 'Name a word used to describe correlation between two variables.', a: [
      ['positive', 1], ['negative', 1], ['strong', 1], ['weak', 1], ['perfect', 2], ['none', 2, ['zero', 'no correlation']], ['linear', 3], ['moderate', 3], ['non-linear', 4, ['nonlinear']]] },
    { s: 'Maths', q: 'Name a way of describing the shape of a distribution.', a: [
      ['symmetric', 1, ['symmetrical']], ['normal', 1, ['bell-shaped', 'bell shaped']], ['skewed', 1], ['positively skewed', 2, ['skewed right', 'right skewed']], ['negatively skewed', 2, ['skewed left', 'left skewed']], ['uniform', 3], ['bimodal', 3], ['unimodal', 4]] },
    { s: 'Maths', q: 'Name one of the five numbers in a five-number summary of a data set.', a: [
      ['median', 1, ['q2']], ['minimum', 1, ['min', 'smallest']], ['maximum', 1, ['max', 'largest']], ['lower quartile', 2, ['q1', 'first quartile']], ['upper quartile', 2, ['q3', 'third quartile']]] },
    { s: 'Maths', q: 'Name a large number word bigger than a thousand.', a: [
      ['million', 1], ['billion', 1], ['trillion', 2], ['quadrillion', 3], ['quintillion', 3], ['sextillion', 4], ['septillion', 4], ['googol', 4], ['octillion', 4]] },
    { s: 'Maths', q: 'Name a type of polynomial named by its degree.', a: [
      ['linear', 1], ['quadratic', 1], ['cubic', 1], ['quartic', 2], ['constant', 2], ['quintic', 3], ['sextic', 4]] },
    { s: 'Maths', q: 'Name a way in which two straight lines can be related.', a: [
      ['parallel', 1], ['perpendicular', 1], ['intersecting', 2], ['concurrent', 3], ['coincident', 3], ['skew', 4]] },
    { s: 'Maths', q: 'Name a condition that proves two triangles are congruent.', a: [
      ['side side side', 1, ['sss']], ['side angle side', 1, ['sas']], ['angle side angle', 2, ['asa']], ['right angle hypotenuse side', 3, ['rhs', 'rhs', 'right angle hypotenuse']], ['angle angle side', 3, ['aas']]] },
    { s: 'Maths', q: 'Name a deduction taken from gross pay on an Irish payslip.', a: [
      ['income tax', 1, ['paye']], ['usc', 1, ['universal social charge']], ['prsi', 1, ['pay related social insurance']], ['pension', 2, ['pension contribution']], ['union subscription', 3, ['union dues', 'union fees']], ['health insurance', 3], ['voluntary health insurance', 4, ['vhi']], ['life assurance', 4]] },
    { s: 'Maths', q: 'Name a type of fraction.', a: [
      ['proper', 1, ['proper fraction']], ['improper', 1, ['improper fraction', 'top heavy']], ['mixed', 1, ['mixed number', 'mixed fraction']], ['equivalent', 2, ['equivalent fraction']], ['unit', 3, ['unit fraction']], ['algebraic', 4, ['algebraic fraction']], ['decimal', 4, ['decimal fraction']], ['compound', 4, ['complex fraction']]] },
    { s: 'Maths', q: 'Name a way of collecting data.', a: [
      ['questionnaire', 1, ['survey']], ['interview', 1], ['observation', 2], ['experiment', 2], ['census', 2], ['poll', 3], ['measurement', 3], ['database', 4, ['secondary source']]] },
    { s: 'Maths', q: 'Name an item found in a standard geometry set.', a: [
      ['compass', 1, ['compasses']], ['ruler', 1], ['protractor', 1], ['set square', 2, ['set squares']], ['pencil', 2], ['rubber', 3, ['eraser']], ['sharpener', 3], ['divider', 4], ['straight edge', 3]] },
    { s: 'Maths', q: 'Name a property of addition or multiplication of numbers.', a: [
      ['commutative', 1], ['associative', 1], ['distributive', 1], ['identity', 2], ['inverse', 2], ['closure', 3], ['closed', 3]] },
    { s: 'Maths', q: 'Name a quantity that appears in a compound interest calculation.', a: [
      ['principal', 1], ['interest rate', 1, ['rate']], ['time', 1, ['term', 'number of years']], ['interest', 2], ['final value', 2, ['amount', 'future value']], ['compounding period', 3, ['period']], ['present value', 4], ['annual equivalent rate', 4, ['aer', 'effective annual rate']]] },
    { s: 'Maths', q: 'Name a method of mathematical proof.', a: [
      ['direct proof', 1, ['direct']], ['contradiction', 1, ['proof by contradiction']], ['induction', 1, ['proof by induction']], ['counterexample', 2, ['counter example']], ['contrapositive', 3], ['exhaustion', 4, ['proof by exhaustion']], ['construction', 4]] },
    { s: 'Maths', q: 'Name a special line in a triangle.', a: [
      ['median', 1], ['altitude', 1, ['height', 'perpendicular height']], ['angle bisector', 2], ['perpendicular bisector', 2], ['midsegment', 4, ['midline']]] },
    { s: 'Maths', q: 'Name a type of mean.', a: [
      ['arithmetic mean', 1, ['arithmetic']], ['weighted mean', 2, ['weighted']], ['geometric mean', 2, ['geometric']], ['harmonic mean', 3, ['harmonic']], ['trimmed mean', 4], ['quadratic mean', 4, ['root mean square', 'rms']], ['moving average', 4]] },
    { s: 'Maths', q: 'Name a term for a number or result in an arithmetic operation.', a: [
      ['sum', 1], ['difference', 1], ['product', 1], ['quotient', 1], ['remainder', 2], ['dividend', 2], ['divisor', 2], ['factor', 2], ['total', 3], ['multiplier', 3], ['addend', 4], ['minuend', 4], ['subtrahend', 4], ['multiplicand', 4]] },
    { s: 'Maths', q: 'Name a form in which the equation of a line can be written.', a: [
      ['slope-intercept', 1, ['slope intercept form', 'gradient intercept']], ['point-slope', 1, ['point slope form']], ['general', 2, ['general form', 'standard form']], ['two-point', 3, ['two point form']], ['intercept form', 4]] },
    { s: 'Maths', q: 'Name a unit of speed.', a: [
      ['metres per second', 1, ['m/s', 'metre per second', 'meters per second']], ['kilometres per hour', 1, ['km/h', 'kph', 'kilometre per hour', 'kilometers per hour']], ['miles per hour', 1, ['mph', 'mile per hour']], ['knot', 3, ['knots']], ['feet per second', 4], ['centimetres per second', 4, ['cm/s']], ['kilometres per second', 4]] },
    { s: 'Maths', q: 'Name a Greek number prefix used in the name of a polygon with 3 to 12 sides.', a: [
      ['tri', 1], ['penta', 1], ['hexa', 1], ['octa', 1], ['quadri', 2, ['tetra']], ['deca', 2], ['hepta', 3], ['nona', 3, ['ennea']], ['dodeca', 3], ['undeca', 4, ['hendeca']]] },
    { s: 'Maths', q: 'Name a polygon with 13 to 20 sides.', a: [
      ['icosagon', 1, ['20-gon', 'icosagon']], ['tridecagon', 2, ['13-gon', 'triskaidecagon']], ['tetradecagon', 2, ['14-gon', 'tetrakaidecagon']], ['pentadecagon', 3, ['15-gon']], ['hexadecagon', 3, ['16-gon']], ['heptadecagon', 3, ['17-gon']], ['octadecagon', 4, ['18-gon']], ['enneadecagon', 4, ['19-gon', 'nonadecagon']]] },
    { s: 'Maths', q: 'Name a euro banknote.', a: [
      ['five euro', 1, ['5 euro', '€5']], ['ten euro', 1, ['10 euro', '€10']], ['twenty euro', 1, ['20 euro', '€20']], ['fifty euro', 1, ['50 euro', '€50']], ['one hundred euro', 2, ['hundred euro', '100 euro', '€100']], ['two hundred euro', 3, ['200 euro', '€200']], ['five hundred euro', 4, ['500 euro', '€500']]] },
    { s: 'Maths', q: 'Name a euro coin.', a: [
      ['one euro', 1, ['1 euro', '€1']], ['two euro', 1, ['2 euro', '€2']], ['fifty cent', 1, ['50 cent', '50c']], ['twenty cent', 1, ['20 cent', '20c']], ['ten cent', 2, ['10 cent', '10c']], ['five cent', 2, ['5 cent', '5c']], ['two cent', 3, ['2 cent', '2c']], ['one cent', 3, ['1 cent', '1c']]] },
    { s: 'Maths', q: 'Name a month of the year that has 31 days.', a: [
      ['January', 1], ['March', 1], ['May', 1], ['July', 1], ['August', 1], ['October', 2], ['December', 2]] },
    { s: 'Maths', q: 'Name a month of the year that has fewer than 31 days.', a: [
      ['February', 1], ['April', 1], ['June', 2], ['September', 2], ['November', 3]] },
    { s: 'Maths', q: 'Name a number base that has its own name.', a: [
      ['decimal', 1, ['base ten', 'base 10', 'denary']], ['binary', 1, ['base two', 'base 2']], ['hexadecimal', 2, ['base sixteen', 'base 16', 'hex']], ['octal', 2, ['base eight', 'base 8']], ['ternary', 3, ['base three', 'base 3']], ['duodecimal', 3, ['base twelve', 'base 12', 'dozenal']], ['quaternary', 4, ['base four', 'base 4']], ['vigesimal', 4, ['base twenty', 'base 20']], ['sexagesimal', 4, ['base sixty', 'base 60']]] },
    { s: 'Maths', q: 'Name a unit of digital information.', a: [
      ['byte', 1], ['kilobyte', 1], ['megabyte', 1], ['gigabyte', 1], ['terabyte', 2], ['bit', 2], ['petabyte', 3], ['nibble', 4], ['exabyte', 4]] },
    { s: 'Maths', q: 'Name one of the steps in the order of operations (BIDMAS or BODMAS).', a: [
      ['brackets', 1], ['indices', 3, ['orders', 'powers', 'exponents']], ['division', 2], ['multiplication', 1], ['addition', 1], ['subtraction', 2]] },
    { s: 'Maths', q: 'Name a type of bracket used in maths.', a: [
      ['round brackets', 1, ['parentheses', 'round']], ['square brackets', 1, ['square']], ['curly brackets', 2, ['braces', 'curly']], ['angle brackets', 3, ['chevrons']], ['absolute value bars', 4, ['modulus bars']]] },
    { s: 'Maths', q: 'Name a conic section, including its degenerate cases.', a: [
      ['circle', 1], ['ellipse', 1], ['parabola', 1], ['hyperbola', 1], ['point', 3], ['line', 3, ['straight line']], ['pair of lines', 4, ['intersecting lines']]] },
    { s: 'Maths', q: 'Name a type of symmetry.', a: [
      ['line symmetry', 1, ['reflective symmetry', 'reflection symmetry', 'mirror symmetry', 'axial symmetry']], ['rotational symmetry', 1, ['rotation symmetry']], ['point symmetry', 2, ['central symmetry']], ['plane symmetry', 3], ['translational symmetry', 4, ['translation symmetry']], ['glide reflection', 4]] },
    { s: 'Maths', q: 'Name an ordinal number from first to tenth.', a: [
      ['first', 1], ['second', 1], ['third', 1], ['fourth', 1], ['fifth', 1], ['sixth', 2], ['seventh', 2], ['eighth', 2], ['ninth', 2], ['tenth', 2]] },
    { s: 'Maths', q: 'Name one of the five strands of the Leaving Cert Maths syllabus.', a: [
      ['statistics and probability', 1, ['statistics', 'probability', 'stats']], ['geometry and trigonometry', 1, ['geometry', 'trigonometry', 'trig']], ['number', 1], ['algebra', 1], ['functions', 2, ['calculus']]] },
    { s: 'Maths', q: 'Name a word from the SOH-CAH-TOA mnemonic.', a: [
      ['sine', 1], ['cosine', 1], ['tangent', 1], ['opposite', 1], ['adjacent', 2], ['hypotenuse', 2]] },
    { s: 'Maths', q: 'Name a way of writing a probability.', a: [
      ['fraction', 1], ['decimal', 1], ['percentage', 1], ['odds', 3], ['ratio', 3]] },
    { s: 'Maths', q: 'Name a three-dimensional shape with a curved surface.', a: [
      ['sphere', 1], ['cylinder', 1], ['cone', 1], ['hemisphere', 2], ['torus', 3, ['doughnut']], ['ellipsoid', 4, ['spheroid']], ['frustum', 4]] },
    { s: 'Maths', q: 'Name a labelled part of the coordinate plane.', a: [
      ['x-axis', 1, ['x axis']], ['y-axis', 1, ['y axis']], ['origin', 1], ['quadrant', 2], ['coordinates', 3, ['ordered pair']]] },
    { s: 'Maths', q: 'Name a main point of the compass, such as north or south-east.', a: [
      ['north', 1], ['south', 1], ['east', 1], ['west', 1], ['north-east', 2, ['northeast', 'north east']], ['north-west', 2, ['northwest', 'north west']], ['south-east', 2, ['southeast', 'south east']], ['south-west', 2, ['southwest', 'south west']]] },
    { s: 'Home Economics', q: 'Name a social welfare payment available in Ireland.', a: [
      ['Child Benefit', 1], ['State Pension', 1, ['old age pension', 'pension', 'contributory pension', 'non-contributory pension']], ['Jobseeker\'s Allowance', 1, ['jobseekers allowance', 'dole']], ['Maternity Benefit', 1], ['Jobseeker\'s Benefit', 2, ['jobseekers benefit']], ['Illness Benefit', 2], ['Disability Allowance', 2], ['Carer\'s Allowance', 2, ['carers allowance']], ['Fuel Allowance', 2], ['Paternity Benefit', 3], ['Family Income Supplement', 3, ['FIS', 'working family payment']], ['Back to School Clothing and Footwear Allowance', 3, ['back to school allowance', 'back to school payment']], ['One-Parent Family Payment', 3, ['one parent family payment']], ['Invalidity Pension', 3], ['Carer\'s Benefit', 4, ['carers benefit']], ['Domiciliary Care Allowance', 4], ['Guardian\'s Payment', 4, ['guardians payment']], ['Supplementary Welfare Allowance', 4], ['Living Alone Allowance', 4], ['Household Benefits Package', 4]] },
    { s: 'Home Economics', q: 'Name a body or agency in Ireland that protects or informs consumers.', a: [
      ['Competition and Consumer Protection Commission', 1, ['CCPC']], ['Food Safety Authority of Ireland', 1, ['FSAI']], ['Citizens Information', 1, ['Citizens Information Board']], ['Consumers\' Association of Ireland', 2, ['CAI', 'consumer association of ireland']], ['Advertising Standards Authority', 2, ['ASAI', 'Advertising Standards Authority for Ireland']], ['Small Claims Court', 2, ['small claims procedure']], ['Financial Services and Pensions Ombudsman', 2, ['ombudsman', 'FSPO', 'financial services ombudsman']], ['Commission for Communications Regulation', 3, ['ComReg']], ['Commission for Regulation of Utilities', 3, ['CRU']], ['Health and Safety Authority', 3, ['HSA']], ['National Standards Authority of Ireland', 3, ['NSAI']], ['Money Advice and Budgeting Service', 3, ['MABS']], ['Safefood', 4, ['safefood ireland']], ['Sustainable Energy Authority of Ireland', 4, ['SEAI']], ['Central Bank of Ireland', 4, ['central bank']], ['Data Protection Commission', 4, ['DPC']]] },
    { s: 'Home Economics', q: 'Name an Irish Act of law that protects consumers.', a: [
      ['Consumer Protection Act 2007', 1, ['consumer protection act']], ['Sale of Goods and Supply of Services Act 1980', 1, ['sale of goods and supply of services act', 'sale of goods act 1980']], ['Consumer Rights Act 2022', 1, ['consumer rights act']], ['Sale of Goods Act 1893', 2, ['sale of goods act']], ['Consumer Credit Act 1995', 2, ['consumer credit act']], ['Liability for Defective Products Act 1991', 3, ['liability for defective products act', 'defective products act']], ['Package Holidays and Travel Trusts Act 1995', 3, ['package holidays and travel trusts act', 'package holiday act']], ['Data Protection Act', 3, ['data protection act 2018', 'data protection act 1988']], ['Consumer Information Act 1978', 4, ['consumer information act']], ['Competition and Consumer Protection Act 2014', 4, ['competition and consumer protection act']], ['Door-to-Door Sales Act 1980', 4, ['door to door sales act']]] },
    { s: 'Home Economics', q: 'Name a source of credit available to a consumer.', a: [
      ['credit card', 1], ['bank loan', 1, ['personal loan', 'term loan', 'loan']], ['overdraft', 1], ['credit union loan', 1, ['credit union']], ['hire purchase', 2, ['HP']], ['mortgage', 2], ['store card', 3, ['shop card', 'charge card']], ['budget account', 3], ['credit sale', 3, ['buy now pay later', 'instalment credit']], ['moneylender', 4, ['licensed moneylender']], ['pawnbroker', 4, ['pawn shop']], ['leasing', 4, ['lease']]] },
    { s: 'Home Economics', q: 'Name a type of insurance a household might take out.', a: [
      ['car insurance', 1, ['motor insurance']], ['health insurance', 1, ['medical insurance', 'VHI']], ['house insurance', 1, ['home insurance', 'buildings insurance', 'household insurance']], ['contents insurance', 1, ['home contents insurance']], ['life insurance', 2, ['life assurance', 'life cover']], ['travel insurance', 2], ['mortgage protection insurance', 3, ['mortgage protection']], ['income protection insurance', 3, ['income protection', 'permanent health insurance']], ['pet insurance', 4], ['public liability insurance', 4, ['public liability']], ['dental insurance', 4], ['serious illness cover', 4, ['critical illness cover', 'critical illness insurance']]] },
    { s: 'Home Economics', q: 'Name a type of family structure.', a: [
      ['nuclear family', 1, ['nuclear']], ['one-parent family', 1, ['lone parent family', 'single parent family', 'one parent family', 'lone-parent family']], ['extended family', 1, ['extended']], ['reconstituted family', 2, ['blended family', 'step family', 'stepfamily', 'reconstituted']], ['foster family', 3, ['fostering']], ['cohabiting family', 3, ['cohabiting couple', 'cohabiting']], ['same-sex family', 3, ['same sex family', 'same-sex couple', 'LGBT family']], ['childless couple', 3, ['couple without children', 'childless family', 'dinks']], ['adoptive family', 4, ['adoptive']], ['grandparent-headed family', 4, ['skipped generation family']]] },
    { s: 'Home Economics', q: 'Name an area of child development.', a: [
      ['physical', 1, ['physical development']], ['intellectual', 1, ['cognitive', 'intellectual development', 'cognitive development']], ['emotional', 1, ['emotional development']], ['social', 1, ['social development']], ['language', 2, ['language development', 'speech']], ['moral', 3, ['moral development']], ['creative', 4, ['creative development']], ['spiritual', 4, ['spiritual development']]] },
    { s: 'Home Economics', q: 'Name a stage of children\'s play.', a: [
      ['solitary play', 1, ['solitary']], ['parallel play', 1, ['parallel']], ['cooperative play', 1, ['co-operative play', 'cooperative']], ['associative play', 2, ['associative']], ['onlooker play', 3, ['onlooker', 'spectator play']], ['unoccupied play', 4, ['unoccupied']]] },
    { s: 'Home Economics', q: 'Name a reflex present in a newborn baby.', a: [
      ['rooting', 1, ['rooting reflex']], ['sucking', 1, ['sucking reflex']], ['grasp', 1, ['grasp reflex', 'palmar grasp', 'grasping reflex', 'grasping']], ['startle', 2, ['moro', 'moro reflex', 'startle reflex']], ['stepping', 2, ['walking reflex', 'stepping reflex', 'walking', 'step reflex']], ['swallowing', 3, ['swallowing reflex']], ['blinking', 3, ['blink reflex', 'blink']], ['babinski', 4, ['babinski reflex', 'plantar reflex']], ['tonic neck', 4, ['tonic neck reflex', 'fencing reflex']], ['swimming', 4, ['swimming reflex']]] },
    { s: 'Home Economics', q: 'Name a vaccine in the Irish childhood immunisation schedule.', a: [
      ['MMR', 1, ['measles mumps and rubella', 'measles, mumps and rubella']], ['BCG', 1, ['tuberculosis vaccine']], ['6 in 1', 1, ['six in one', 'dtap', '6-in-1', 'diphtheria']], ['MenB', 2, ['meningitis b', 'meningococcal b']], ['PCV', 2, ['pneumococcal', 'pneumococcal conjugate vaccine']], ['rotavirus', 2], ['HPV', 3, ['human papillomavirus']], ['Hib', 3, ['haemophilus influenzae b']], ['MenC', 3, ['meningitis c', 'meningococcal c']], ['Tdap', 4, ['tetanus', 'tetanus diphtheria pertussis']], ['polio', 4, ['IPV']], ['hepatitis B', 4, ['hep b']], ['flu vaccine', 4, ['influenza', 'flu']]] },
    { s: 'Home Economics', q: 'Name a part of a sewing machine.', a: [
      ['needle', 1], ['bobbin', 1], ['presser foot', 1, ['foot']], ['foot pedal', 2, ['foot control', 'pedal']], ['handwheel', 2, ['hand wheel', 'balance wheel', 'flywheel']], ['feed dog', 2, ['feed dogs', 'feed teeth']], ['tension dial', 2, ['thread tension', 'tension disc', 'tension control', 'tension']], ['stitch selector', 2, ['stitch length dial', 'stitch dial', 'stitch width dial']], ['thread guide', 3], ['spool pin', 3, ['spindle', 'reel holder', 'thread spool holder']], ['throat plate', 3, ['needle plate', 'stitch plate']], ['bobbin case', 3, ['bobbin holder']], ['take-up lever', 3, ['take up lever']], ['reverse lever', 4, ['reverse stitch button', 'reverse button']], ['presser foot lifter', 4, ['presser foot lever']], ['needle clamp', 4, ['needle clamp screw']], ['bobbin winder', 4]] },
    { s: 'Home Economics', q: 'Name a type of seam used in sewing.', a: [
      ['plain seam', 1, ['plain', 'open seam']], ['French seam', 2], ['flat fell seam', 2, ['flat felled seam', 'run and fell seam', 'run and fell', 'flat fell']], ['overlocked seam', 2, ['overlock seam', 'overlocked', 'overlock', 'serged seam']], ['double stitched seam', 3, ['double stitched', 'double-stitched seam']], ['top stitched seam', 3, ['topstitched seam', 'top stitching']], ['mock French seam', 4], ['welt seam', 4], ['bound seam', 4, ['hong kong seam']]] },
    { s: 'Home Economics', q: 'Name a type of fastening used on clothing.', a: [
      ['button', 1, ['buttons']], ['zip', 1, ['zipper']], ['hook and eye', 2], ['press stud', 2, ['snap', 'snap fastener', 'popper']], ['Velcro', 2, ['hook and loop']], ['toggle', 3], ['buckle', 3], ['drawstring', 3, ['cord']], ['lace', 3, ['laces', 'lacing']], ['frog fastening', 4, ['frog', 'chinese frog']], ['tie', 4, ['ties']], ['rivet', 4]] },
    { s: 'Home Economics', q: 'Name an element of design.', a: [
      ['line', 1], ['colour', 1, ['color']], ['shape', 1], ['texture', 1], ['form', 2], ['pattern', 2], ['space', 3], ['tone', 4, ['value']]] },
    { s: 'Home Economics', q: 'Name a principle of design.', a: [
      ['balance', 1], ['proportion', 1], ['harmony', 2], ['rhythm', 2], ['contrast', 2], ['emphasis', 3, ['focal point', 'focus']], ['unity', 3], ['scale', 4], ['repetition', 4], ['movement', 4]] },
    { s: 'Home Economics', q: 'Name a type of colour scheme.', a: [
      ['monochromatic', 1, ['monochrome', 'one colour', 'single colour']], ['complementary', 1, ['contrasting', 'complementary colours']], ['analogous', 2, ['harmonious', 'adjacent', 'harmonising']], ['neutral', 2], ['polychromatic', 3, ['multicoloured', 'multicolour', 'multicolor']], ['triadic', 3], ['split complementary', 4], ['tetradic', 4, ['rectangular', 'double complementary']], ['achromatic', 4]] },
    { s: 'Home Economics', q: 'Name a way of insulating a home.', a: [
      ['attic insulation', 1, ['roof insulation', 'loft insulation', 'attic', 'insulate the attic', 'insulate the roof']], ['cavity wall insulation', 1, ['wall insulation', 'cavity wall', 'dry lining']], ['double glazing', 1, ['double glazed windows', 'triple glazing', 'double-glazing']], ['draught proofing', 2, ['draught excluder', 'draught-proofing', 'draught excluders', 'weather stripping', 'draught proof']], ['lagging jacket', 2, ['lag the hot water cylinder', 'hot water cylinder jacket', 'lagging', 'cylinder jacket', 'pipe lagging']], ['external wall insulation', 3, ['external insulation', 'insulate external walls']], ['floor insulation', 3, ['insulate floors', 'underfloor insulation']], ['thick curtains', 3, ['heavy curtains', 'curtains', 'thermal curtains', 'thermal blinds']], ['carpets', 4, ['carpet', 'rugs', 'underlay']], ['internal wall insulation', 4, ['insulated plasterboard']]] },
    { s: 'Home Economics', q: 'Name a fuel used to heat Irish homes.', a: [
      ['oil', 1, ['home heating oil', 'kerosene', 'heating oil']], ['gas', 1, ['natural gas', 'mains gas']], ['electricity', 1], ['coal', 1, ['smokeless coal', 'smoky coal']], ['turf', 2, ['peat', 'sod peat']], ['wood', 2, ['logs', 'firewood']], ['briquettes', 2, ['peat briquettes', 'briquette']], ['LPG', 3, ['bottled gas', 'liquefied petroleum gas', 'calor gas', 'gas bottles']], ['wood pellets', 3, ['pellets']], ['solar', 4, ['solar power']], ['geothermal', 4, ['heat pump']]] },
    { s: 'Home Economics', q: 'Name one of the five French mother sauces.', a: [
      ['béchamel', 1, ['bechamel', 'white sauce']], ['hollandaise', 1], ['tomato', 2, ['sauce tomate', 'tomato sauce']], ['velouté', 3, ['veloute']], ['espagnole', 4, ['brown sauce']]] },
    { s: 'Home Economics', q: 'Name a way of thickening a sauce.', a: [
      ['roux', 1, ['blended roux', 'roux method', 'flour and butter', 'white roux']], ['cornflour', 1, ['cornstarch', 'corn flour', 'cornflour slurry', 'slurry']], ['reduction', 2, ['reducing', 'reduce', 'boil to reduce', 'simmering']], ['egg yolk', 2, ['egg yolks', 'liaison', 'egg']], ['all-in-one method', 3, ['all in one', 'all-in-one']], ['beurre manié', 3, ['beurre manie', 'kneaded butter']], ['arrowroot', 3], ['blended vegetables', 4, ['purée', 'puree', 'pureed vegetables']], ['potato', 4, ['mashed potato', 'potato flour', 'potato starch']], ['gelatine', 4, ['gelatin', 'agar']]] },
    { s: 'Home Economics', q: 'Name a function of eggs in cooking.', a: [
      ['binding', 1, ['bind', 'binder', 'binds']], ['coating', 1, ['coat', 'egg and breadcrumbs', 'egg wash coating']], ['glazing', 1, ['glaze', 'egg wash', 'brushing']], ['thickening', 1, ['thicken', 'thickener']], ['aerating', 2, ['aeration', 'trapping air', 'foam', 'whisking', 'raising', 'aerate', 'raising agent']], ['emulsifying', 2, ['emulsifier', 'emulsify', 'emulsification']], ['setting', 2, ['coagulating', 'coagulation', 'set']], ['enriching', 3, ['enrich', 'adds nutritive value', 'nutritional value', 'colour']], ['clarifying', 3, ['clarify', 'clearing', 'clarification']], ['garnishing', 4, ['garnish', 'decoration']], ['shortening', 4]] },
    { s: 'Home Economics', q: 'Name a method of making cakes.', a: [
      ['creaming', 1, ['creaming method', 'cream']], ['rubbing in', 1, ['rubbing-in', 'rubbing in method', 'rub in']], ['whisking', 2, ['whisking method', 'whisk', 'whisked sponge', 'fatless sponge']], ['melting', 2, ['melting method', 'melted']], ['all-in-one', 3, ['all in one', 'one stage', 'all-in-one method', 'one-stage', 'quick mix']], ['boiling', 4, ['boiled fruit cake', 'boiled method']]] },
    { s: 'Home Economics', q: 'Name a type of processed milk.', a: [
      ['pasteurised', 1, ['pasteurized', 'pasteurised milk', 'pasteurized milk']], ['skimmed', 1, ['skimmed milk', 'skim milk', 'skim']], ['homogenised', 2, ['homogenized', 'homogenised milk', 'homogenized milk']], ['UHT', 2, ['uht milk', 'long life milk', 'ultra heat treated', 'ultra high temperature']], ['evaporated', 2, ['evaporated milk']], ['condensed', 2, ['condensed milk', 'sweetened condensed milk']], ['dried', 3, ['dried milk', 'powdered milk', 'milk powder', 'dried skimmed milk', 'powder']], ['sterilised', 3, ['sterilized', 'sterilised milk', 'sterilized milk']], ['semi-skimmed', 3, ['semi skimmed', 'semi-skimmed milk', 'low fat milk', 'low-fat milk']], ['fortified', 4, ['fortified milk', 'vitamin d milk']], ['lactose-free', 4, ['lactose free', 'lactose free milk', 'lactose-free milk']]] },
    { s: 'Home Economics', q: 'Name a pulse.', a: [
      ['lentils', 1, ['lentil', 'red lentils', 'green lentils', 'brown lentils', 'puy lentils']], ['chickpeas', 1, ['chickpea', 'chick peas', 'garbanzo beans', 'garbanzo']], ['kidney beans', 1, ['red kidney beans', 'kidney bean']], ['baked beans', 2, ['haricot beans', 'haricot', 'navy beans', 'navy bean']], ['split peas', 2, ['split pea', 'dried peas', 'marrowfat peas', 'yellow split peas']], ['black beans', 3, ['black bean', 'turtle beans']], ['butter beans', 3, ['butter bean', 'lima beans', 'lima bean']], ['cannellini beans', 3, ['cannellini', 'cannellini bean']], ['black-eyed peas', 3, ['black eyed peas', 'black eyed beans', 'black-eyed beans', 'cowpeas']], ['soya beans', 3, ['soya bean', 'soybeans', 'soybean', 'soy beans', 'soy', 'edamame']], ['mung beans', 4, ['mung bean', 'moong dal']], ['borlotti beans', 4, ['borlotti', 'borlotti bean']], ['pinto beans', 4, ['pinto', 'pinto bean']], ['broad beans', 4, ['broad bean', 'fava beans', 'fava bean']], ['adzuki beans', 4, ['adzuki', 'azuki beans', 'aduki beans']], ['peanuts', 4, ['peanut', 'groundnuts']]] },
    { s: 'Home Economics', q: 'Name a vegetable in the brassica family.', a: [
      ['cabbage', 1, ['white cabbage', 'red cabbage', 'savoy cabbage', 'savoy']], ['broccoli', 1], ['cauliflower', 1], ['Brussels sprouts', 1, ['sprouts', 'brussel sprouts', 'brussels sprout']], ['kale', 2], ['turnip', 2], ['swede', 3, ['rutabaga']], ['radish', 3], ['pak choi', 3, ['bok choy', 'pak choy', 'chinese cabbage']], ['kohlrabi', 4], ['rocket', 4, ['arugula']], ['watercress', 4], ['mustard greens', 4, ['mustard', 'mustard seeds']], ['spring greens', 4, ['collard greens', 'collards']], ['romanesco', 4, ['romanesco broccoli']]] },
    { s: 'Home Economics', q: 'Name a citrus fruit.', a: [
      ['orange', 1], ['lemon', 1], ['lime', 1], ['grapefruit', 1], ['mandarin', 2, ['mandarin orange']], ['clementine', 2], ['satsuma', 2], ['tangerine', 2], ['kumquat', 3], ['pomelo', 3, ['pummelo']], ['blood orange', 3], ['bergamot', 4], ['yuzu', 4], ['tangelo', 4], ['ugli fruit', 4, ['ugli']]] },
    { s: 'Home Economics', q: 'Name a vegetable in the onion (allium) family.', a: [
      ['onion', 1, ['red onion', 'white onion', 'brown onion', 'yellow onion', 'onions']], ['garlic', 1], ['leek', 2, ['leeks']], ['spring onion', 2, ['scallion', 'green onion', 'spring onions', 'scallions']], ['shallot', 3, ['shallots']], ['chives', 3, ['chive']], ['wild garlic', 4, ['ramsons', 'bear garlic']], ['pearl onion', 4, ['pickling onion', 'pearl onions']], ['elephant garlic', 4]] },
    { s: 'Home Economics', q: 'Name a type of offal.', a: [
      ['liver', 1], ['kidney', 1, ['kidneys']], ['heart', 2], ['tongue', 2], ['tripe', 3], ['oxtail', 3], ['sweetbreads', 3, ['sweetbread']], ['brain', 4, ['brains']], ['lungs', 4, ['lights', 'lung']], ['trotters', 4, ['crubeens', 'pig\'s trotters', 'pigs trotters', 'feet']], ['cheek', 4, ['ox cheek', 'cheeks']], ['black pudding', 4, ['blood pudding', 'drisheen']]] },
    { s: 'Home Economics', q: 'Name a shellfish.', a: [
      ['prawn', 1, ['prawns', 'king prawn', 'shrimp', 'shrimps']], ['mussel', 1, ['mussels']], ['crab', 1, ['crabs', 'brown crab', 'crab meat']], ['lobster', 1, ['lobsters']], ['oyster', 2, ['oysters']], ['scallop', 2, ['scallops']], ['cockle', 2, ['cockles']], ['clam', 2, ['clams', 'razor clam', 'razor clams']], ['squid', 3, ['calamari']], ['langoustine', 3, ['dublin bay prawn', 'scampi', 'norway lobster']], ['whelk', 3, ['whelks']], ['periwinkle', 3, ['winkle', 'winkles', 'periwinkles']], ['crayfish', 3, ['crawfish']], ['octopus', 4], ['abalone', 4], ['limpet', 4, ['limpets']], ['cuttlefish', 4], ['barnacle', 4, ['barnacles', 'goose barnacle']]] },
    { s: 'Home Economics', q: 'Name a nutrient deficiency disease or condition.', a: [
      ['anaemia', 1, ['anemia', 'iron deficiency anaemia', 'iron deficiency']], ['scurvy', 1], ['rickets', 1], ['osteoporosis', 2], ['goitre', 2, ['goiter']], ['night blindness', 3, ['xerophthalmia']], ['beriberi', 3, ['beri-beri', 'beri beri']], ['pellagra', 3], ['osteomalacia', 3], ['kwashiorkor', 4], ['marasmus', 4], ['pernicious anaemia', 4, ['pernicious anemia']], ['spina bifida', 4, ['neural tube defect', 'neural tube defects']]] },
    { s: 'Home Economics', q: 'Name a type of vegetarian diet.', a: [
      ['vegan', 1, ['veganism']], ['lacto-ovo vegetarian', 1, ['lacto ovo vegetarian', 'ovo-lacto vegetarian', 'lacto-ovo', 'vegetarian']], ['lacto vegetarian', 2, ['lacto-vegetarian', 'lacto']], ['ovo vegetarian', 2, ['ovo-vegetarian', 'ovo']], ['pescatarian', 3, ['pescetarian']], ['flexitarian', 3, ['semi-vegetarian', 'semi vegetarian']], ['fruitarian', 4, ['frutarian']], ['pollotarian', 4, ['pollo-vegetarian']], ['raw vegan', 4, ['raw food diet']]] },
    { s: 'Home Economics', q: 'Name a piece of information that must appear on a food label.', a: [
      ['name of the food', 1, ['name', 'product name', 'name of product', 'name of food', 'description of food']], ['ingredients', 1, ['list of ingredients', 'ingredients list']], ['best before date', 1, ['use by date', 'date mark', 'best before', 'use by', 'shelf life', 'expiry date', 'date marking']], ['allergens', 2, ['allergen information', 'allergy information', 'allergen']], ['weight', 2, ['net quantity', 'quantity', 'net weight', 'volume', 'amount', 'net contents']], ['nutritional information', 2, ['nutrition information', 'nutrition declaration', 'nutritional content', 'nutrition label', 'nutrition facts']], ['storage instructions', 2, ['storage conditions', 'storage', 'how to store']], ['manufacturer\'s name and address', 3, ['name and address of manufacturer', 'manufacturer', 'name and address', 'address of manufacturer', 'packer', 'importer', 'manufacturers name and address']], ['country of origin', 3, ['place of origin', 'origin']], ['instructions for use', 3, ['cooking instructions', 'directions for use', 'preparation instructions', 'instructions']], ['batch number', 4, ['lot number', 'lot mark', 'batch code', 'lot code']], ['alcohol content', 4, ['alcohol strength', 'abv', 'alcoholic strength by volume']]] },
    { s: 'Home Economics', q: 'Name a type of bank account.', a: [
      ['current account', 1, ['current', 'cheque account', 'checking account']], ['savings account', 1, ['deposit account', 'savings', 'deposit', 'demand deposit account', 'demand deposit']], ['credit union account', 2, ['credit union savings', 'credit union share account', 'share account']], ['joint account', 2, ['joint current account', 'joint']], ['student account', 3, ['youth account', 'children\'s account', 'childrens account', 'junior account']], ['term deposit account', 3, ['term deposit', 'fixed term deposit', 'fixed deposit', 'fixed term account', 'fixed term savings']], ['notice account', 3, ['notice deposit account', '3 month notice account', 'three month notice', 'notice deposit']], ['basic bank account', 4, ['basic payment account', 'basic account']], ['business account', 4, ['business current account']], ['regular saver', 4, ['regular savings account', 'regular saver account']]] },
    { s: 'Home Economics', q: 'Name a form of saving or investment.', a: [
      ['deposit account', 1, ['savings account', 'bank deposit', 'bank account', 'deposit', 'savings', 'regular saver']], ['credit union', 1, ['credit union savings', 'credit union shares']], ['shares', 2, ['stocks', 'stock market', 'stocks and shares', 'equities', 'share', 'stocks and share']], ['pension', 2, ['pension fund', 'private pension', 'pension plan', 'pensions', 'PRSA']], ['property', 3, ['real estate', 'buy property', 'house', 'land']], ['prize bonds', 3, ['prize bond', 'state savings', 'savings certificates', 'national solidarity bonds', 'post office savings', 'an post']], ['government bonds', 3, ['bonds', 'bond', 'gilts']], ['term deposit', 3, ['fixed term deposit', 'fixed deposit', 'fixed term account']], ['life assurance policy', 4, ['endowment policy', 'endowment', 'life assurance', 'life insurance savings', 'savings policy']], ['mutual fund', 4, ['unit trust', 'investment fund', 'funds', 'ETF', 'exchange traded fund', 'unit linked fund', 'index fund']], ['SSIA', 4, ['special savings incentive account']], ['gold', 4, ['precious metals', 'art', 'antiques', 'jewellery', 'collectibles']]] },
    { s: 'Home Economics', q: 'Name a tax or deduction paid by consumers in Ireland.', a: [
      ['PAYE', 1, ['pay as you earn', 'income tax']], ['PRSI', 1, ['pay related social insurance', 'social insurance']], ['USC', 1, ['universal social charge']], ['VAT', 1, ['value added tax']], ['local property tax', 2, ['LPT', 'property tax']], ['DIRT', 2, ['deposit interest retention tax']], ['excise duty', 2, ['excise', 'excise tax', 'duty']], ['motor tax', 3, ['car tax', 'vehicle registration tax', 'VRT']], ['capital gains tax', 3, ['CGT']], ['capital acquisitions tax', 3, ['CAT', 'inheritance tax', 'gift tax']], ['stamp duty', 3], ['carbon tax', 4], ['customs duty', 4, ['import duty', 'tariff', 'customs duties']], ['television licence', 4, ['tv licence', 'tv license', 'television license']]] },
    { s: 'Home Economics', q: 'Name a consumer right.', a: [
      ['right to safety', 1, ['safety', 'to be safe', 'right to be safe', 'safe goods']], ['right to be informed', 1, ['information', 'right to information', 'to be informed', 'right to accurate information', 'right to know']], ['right to choose', 1, ['choice', 'right to choice', 'to choose', 'freedom of choice']], ['right to be heard', 2, ['to be heard', 'representation', 'right to representation', 'right to be listened to']], ['right to redress', 2, ['redress', 'compensation', 'right to compensation', 'right to a remedy', 'remedy', 'right to complain', 'refund', 'right to a refund']], ['right to consumer education', 3, ['consumer education', 'education', 'right to education', 'right to be educated']], ['right to quality goods', 3, ['quality', 'right to quality', 'goods of satisfactory quality', 'right to satisfactory quality']], ['right to a healthy environment', 4, ['healthy environment', 'environment', 'right to a clean environment']], ['right to basic needs', 4, ['basic needs', 'right to satisfaction of basic needs']]] },
    { s: 'Home Economics', q: 'Name a type of light bulb or lamp used in the home.', a: [
      ['LED', 1, ['light emitting diode', 'led bulb', 'led light', 'led lamp', 'led bulbs']], ['incandescent', 1, ['filament', 'tungsten', 'tungsten filament', 'standard bulb', 'incandescent bulb', 'filament bulb', 'edison bulb', 'old fashioned bulb', 'traditional bulb', 'tungsten bulb']], ['halogen', 2, ['halogen bulb', 'tungsten halogen', 'halogen lamp', 'halogen light']], ['fluorescent', 2, ['fluorescent tube', 'strip light', 'strip lighting', 'fluorescent light', 'tube light', 'fluorescent lamp', 'neon']], ['CFL', 3, ['compact fluorescent', 'energy saving bulb', 'energy saver', 'low energy bulb', 'energy saving light bulb', 'energy-saving bulb', 'compact fluorescent lamp', 'low energy light bulb', 'energy saving']], ['sodium', 4, ['sodium lamp', 'sodium vapour', 'sodium vapor', 'high pressure sodium']], ['smart bulb', 4, ['smart light', 'smart lighting', 'smart bulbs', 'smart lights']]] },
    { s: 'Home Economics', q: 'Name one of the Rs of sustainable waste management.', a: [
      ['reduce', 1], ['reuse', 1, ['re-use']], ['recycle', 1], ['repair', 2], ['refuse', 2], ['rethink', 3], ['rot', 3, ['compost']], ['recover', 4, ['recovery']], ['repurpose', 4, ['upcycle', 'repurposing']]] },
    { s: 'Home Economics', q: 'Name a part of a wheat grain.', a: [
      ['bran', 1], ['endosperm', 1], ['germ', 1, ['wheat germ', 'wheatgerm', 'embryo']], ['husk', 3, ['chaff', 'hull']], ['pericarp', 3, ['fruit coat']], ['aleurone layer', 4, ['aleurone']], ['testa', 4, ['seed coat']]] },
    { s: 'Home Economics', q: 'Name a part of an egg.', a: [
      ['shell', 1, ['eggshell']], ['yolk', 1], ['white', 1, ['albumen', 'egg white']], ['air cell', 2, ['air space', 'air pocket', 'air sac']], ['shell membrane', 3, ['membrane', 'inner membrane', 'outer membrane']], ['chalaza', 3, ['chalazae']], ['vitelline membrane', 4, ['yolk membrane']], ['germinal disc', 4, ['blastoderm', 'germ spot', 'blastodisc']], ['cuticle', 4, ['bloom']]] },
    { s: 'Home Economics', q: 'Name a classic knife cut used in cookery.', a: [
      ['julienne', 1, ['matchstick']], ['dice', 1, ['diced', 'dicing']], ['slice', 1], ['brunoise', 2], ['chiffonade', 2], ['paysanne', 3], ['macedoine', 3, ['macédoine']], ['batonnet', 3, ['bâtonnet', 'baton', 'batons']], ['jardinière', 4, ['jardiniere']], ['mince', 4], ['chop', 4]] },
    { s: 'Home Economics', q: 'Name a category of symbol on a clothing care label.', a: [
      ['washing', 1, ['wash', 'wash tub', 'washtub']], ['ironing', 1, ['iron']], ['drying', 2, ['tumble drying', 'tumble dry', 'tumble dryer', 'dry']], ['bleaching', 2, ['bleach', 'triangle']], ['dry cleaning', 3, ['dry clean', 'dry-cleaning', 'circle']], ['natural drying', 4, ['line drying', 'drip dry', 'flat dry']]] },
    { s: 'Home Economics', q: 'Name a type of fat or fatty acid in food.', a: [
      ['saturated', 1, ['saturated fat', 'saturated fatty acid', 'saturates']], ['unsaturated', 1, ['unsaturated fat', 'unsaturated fatty acid']], ['polyunsaturated', 2, ['polyunsaturated fat', 'polyunsaturates', 'PUFA']], ['monounsaturated', 2, ['monounsaturated fat', 'monounsaturates', 'MUFA']], ['trans fat', 3, ['trans', 'trans fatty acid', 'hydrogenated fat', 'hydrogenated', 'trans fats']], ['omega-3', 3, ['omega 3', 'omega-3 fatty acid']], ['omega-6', 4, ['omega 6', 'omega-6 fatty acid']]] },
    { s: 'Home Economics', q: 'Name a part of a three-pin electrical plug.', a: [
      ['live wire', 1, ['live', 'live pin', 'live terminal']], ['neutral wire', 1, ['neutral', 'neutral pin', 'neutral terminal']], ['earth wire', 1, ['earth', 'earth pin', 'earth terminal']], ['fuse', 1], ['cord grip', 2, ['cable grip', 'cable clamp', 'flex grip', 'cord clamp']], ['casing', 3, ['plastic casing', 'plug casing', 'cover', 'housing', 'body']], ['cable', 3, ['flex', 'cord', 'wire']], ['screw', 4, ['terminal screw', 'terminal', 'pins', 'pin', 'cover screw']]] },
    { s: 'Home Economics', q: 'Name a part of a washing machine.', a: [
      ['drum', 1, ['tub', 'inner drum']], ['door', 1, ['porthole', 'door seal']], ['detergent drawer', 1, ['soap drawer', 'dispenser', 'detergent dispenser', 'drawer', 'powder drawer']], ['control panel', 2, ['programme selector', 'program selector', 'dial', 'selector dial', 'controls']], ['pump', 2, ['drain pump']], ['heating element', 2, ['element', 'heater']], ['motor', 3], ['filter', 3, ['lint filter', 'drain filter']], ['inlet valve', 3, ['water inlet valve', 'valve', 'solenoid valve']], ['hose', 4, ['drain hose', 'inlet hose', 'water hose']], ['thermostat', 4]] },
    { s: 'PE', q: 'Name a bone of the upper limb or shoulder girdle.', a: [
      ['humerus', 1], ['radius', 2], ['ulna', 2], ['clavicle', 2, ['collarbone', 'collar bone']], ['scapula', 2, ['shoulder blade']], ['phalanges', 3, ['phalanx']], ['carpals', 3, ['carpal']], ['metacarpals', 3, ['metacarpal']]] },
    { s: 'PE', q: 'Name a function of the skeleton.', a: [
      ['support', 1], ['protection', 1], ['movement', 1, ['muscle attachment', 'attachment for muscles', 'leverage']], ['shape', 2], ['mineral storage', 3, ['storage of minerals', 'calcium storage', 'storage']], ['blood cell production', 3, ['red blood cell production', 'making blood cells', 'haemopoiesis', 'haematopoiesis']], ['fat storage', 4, ['storage of fat']]] },
    { s: 'PE', q: 'Name a part of the respiratory system.', a: [
      ['lungs', 1, ['lung']], ['nose', 1, ['nasal cavity']], ['trachea', 2, ['windpipe']], ['bronchi', 2, ['bronchus']], ['diaphragm', 2], ['mouth', 2], ['bronchioles', 3], ['alveoli', 3, ['alveolus']], ['intercostal muscles', 3], ['pharynx', 4, ['throat']], ['larynx', 4, ['voice box']], ['pleura', 4]] },
    { s: 'PE', q: 'Name a word that the letters of the goal-setting acronym SMART stand for.', a: [
      ['specific', 1], ['measurable', 1], ['achievable', 2, ['attainable', 'agreed']], ['realistic', 2, ['relevant']], ['time-bound', 2, ['timed', 'time bound', 'time-based', 'timely', 'time-related', 'time limited']]] },
    { s: 'PE', q: 'Name a type of golf club.', a: [
      ['driver', 1], ['putter', 1], ['iron', 1, ['3 iron', '5 iron', '7 iron', '9 iron']], ['wedge', 2], ['wood', 2, ['fairway wood', '3 wood']], ['hybrid', 3, ['rescue']], ['sand wedge', 3], ['pitching wedge', 3], ['lob wedge', 4], ['gap wedge', 4]] },
    { s: 'PE', q: 'Name a way a batter can be dismissed in cricket.', a: [
      ['bowled', 1], ['caught', 1], ['lbw', 1, ['leg before wicket']], ['run out', 1], ['stumped', 2], ['hit wicket', 3], ['handled the ball', 4], ['obstructing the field', 4], ['timed out', 4], ['hit the ball twice', 4]] },
    { s: 'PE', q: 'Name a word or number called when scoring points within a game of tennis.', a: [
      ['love', 1], ['fifteen', 1, ['15']], ['thirty', 1, ['30']], ['forty', 1, ['40']], ['deuce', 2], ['advantage', 2, ['ad', 'van in', 'van out']], ['all', 4]] },
    { s: 'PE', q: 'Name a shot in badminton.', a: [
      ['smash', 1], ['clear', 1], ['serve', 1], ['drop shot', 2, ['drop']], ['drive', 2], ['net shot', 2, ['net drop', 'net']], ['lift', 3, ['lob']], ['push', 4], ['block', 4], ['flick', 4], ['net kill', 4, ['kill']]] },
    { s: 'PE', q: 'Name a position in volleyball.', a: [
      ['setter', 1], ['libero', 1], ['outside hitter', 1, ['outside', 'outside spiker', 'left side hitter', 'wing spiker', 'spiker', 'hitter']], ['middle blocker', 2, ['middle', 'middle hitter', 'blocker']], ['opposite hitter', 2, ['opposite', 'right side hitter', 'diagonal']], ['defensive specialist', 3], ['serving specialist', 4]] },
    { s: 'PE', q: 'Name a position in netball.', a: [
      ['goal shooter', 1, ['gs', 'shooter']], ['goalkeeper', 1, ['gk', 'goal keeper']], ['centre', 2, ['c', 'center']], ['goal attack', 2, ['ga']], ['goal defence', 2, ['gd', 'goal defense']], ['wing attack', 3, ['wa']], ['wing defence', 3, ['wd', 'wing defense']]] },
    { s: 'PE', q: 'Name a marking on a soccer pitch.', a: [
      ['halfway line', 1, ['half way line', 'half-way line', 'centre line']], ['centre circle', 1, ['center circle']], ['penalty area', 1, ['penalty box', '18 yard box', 'eighteen yard box', 'box']], ['goal area', 2, ['six yard box', '6 yard box', 'goal box']], ['penalty spot', 2, ['penalty mark']], ['touchline', 2, ['sideline', 'touch line']], ['goal line', 2, ['byline', 'goal-line']], ['centre spot', 3, ['center spot', 'kick-off mark']], ['corner arc', 3, ['corner quadrant', 'corner']], ['penalty arc', 3, ['the d', 'd']]] },
    { s: 'PE', q: 'Name a part of a tennis court.', a: [
      ['baseline', 1], ['net', 1], ['service line', 2], ['tramlines', 2, ['doubles alley', 'alley', 'tramline']], ['sideline', 2], ['service box', 2], ['centre service line', 3, ['center service line', 'centre line']], ['centre mark', 4, ['center mark']], ['net post', 4]] },
    { s: 'PE', q: 'Name a team in the Ulster Senior Football Championship.', a: [
      ['Donegal', 1], ['Tyrone', 1], ['Armagh', 1], ['Down', 2], ['Derry', 2, ['Londonderry']], ['Monaghan', 2], ['Cavan', 2], ['Antrim', 3], ['Fermanagh', 3]] },
    { s: 'PE', q: 'Name a team in the Leinster Senior Football Championship.', a: [
      ['Dublin', 1], ['Kildare', 1], ['Meath', 1], ['Louth', 2], ['Westmeath', 2], ['Laois', 2], ['Offaly', 2], ['Wexford', 2], ['Kilkenny', 3], ['Carlow', 3], ['Longford', 3], ['Wicklow', 3]] },
    { s: 'PE', q: 'Name a team in the Connacht Senior Football Championship.', a: [
      ['Mayo', 1], ['Galway', 1], ['Roscommon', 2], ['Sligo', 2], ['Leitrim', 3], ['London', 4], ['New York', 4]] },
    { s: 'PE', q: 'Name a team in the Munster Senior Football Championship.', a: [
      ['Kerry', 1], ['Cork', 1], ['Clare', 2], ['Limerick', 2], ['Tipperary', 2, ['tipp']], ['Waterford', 3]] },
    { s: 'PE', q: 'Name a country that has won the FIFA Women\'s World Cup.', a: [
      ['USA', 1, ['United States', 'US', 'America', 'United States of America']], ['Germany', 2], ['Spain', 2], ['Norway', 3], ['Japan', 3]] },
    { s: 'PE', q: 'Name an area of activity studied in Leaving Certificate Physical Education.', a: [
      ['games', 1], ['athletics', 1], ['gymnastics', 1], ['dance', 1], ['aquatics', 2, ['swimming']], ['adventure activities', 2, ['outdoor and adventure activities', 'outdoor activities', 'adventure', 'outdoor pursuits']], ['health-related activity', 4, ['health related activity']]] },
    { s: 'PE', q: 'Name a type of stretching.', a: [
      ['static', 1], ['dynamic', 1], ['ballistic', 2], ['PNF', 2, ['proprioceptive neuromuscular facilitation']], ['active', 3], ['passive', 3], ['isometric', 4]] },
    { s: 'PE', q: 'Name an event in the women\'s heptathlon.', a: [
      ['high jump', 1], ['long jump', 1], ['shot put', 1, ['shot']], ['javelin', 1, ['javelin throw']], ['100m hurdles', 2, ['100 metres hurdles', '100 metre hurdles', '100m hurdle']], ['200m', 2, ['200 metres', '200 metre']], ['800m', 2, ['800 metres', '800 metre']]] },
    { s: 'PE', q: 'Name an Olympic cycling discipline.', a: [
      ['road', 1, ['road racing', 'road race']], ['track', 1, ['track cycling']], ['mountain bike', 2, ['mountain biking', 'cross-country', 'mtb']], ['BMX racing', 3, ['bmx']], ['BMX freestyle', 4]] },
    { s: 'PE', q: 'Name a part of a golf course.', a: [
      ['fairway', 1], ['green', 1], ['tee', 1, ['tee box']], ['bunker', 1, ['sand trap']], ['rough', 1], ['hole', 2, ['cup']], ['hazard', 2, ['water hazard']], ['fringe', 3, ['apron', 'collar']], ['out of bounds', 3], ['flagstick', 3, ['pin', 'flag']], ['dogleg', 4], ['first cut', 4, ['semi-rough', 'semi rough']]] },
    { s: 'PE', q: 'Name a bone of the cranium.', a: [
      ['frontal', 1], ['parietal', 2], ['temporal', 2], ['occipital', 2], ['sphenoid', 3], ['ethmoid', 3]] },
    { s: 'PE', q: 'Name a part of a long bone.', a: [
      ['bone marrow', 2, ['marrow', 'red marrow', 'yellow marrow']], ['compact bone', 2], ['spongy bone', 2, ['cancellous bone']], ['articular cartilage', 2], ['diaphysis', 3, ['shaft']], ['epiphysis', 3], ['medullary cavity', 3, ['marrow cavity']], ['periosteum', 3], ['epiphyseal plate', 4, ['growth plate']], ['metaphysis', 4], ['endosteum', 4]] },
    { s: 'PE', q: 'Name a way of restarting play in soccer.', a: [
      ['kick-off', 1], ['throw-in', 1], ['goal kick', 1], ['corner kick', 1, ['corner']], ['free kick', 1, ['direct free kick', 'indirect free kick']], ['penalty kick', 2, ['penalty']], ['drop ball', 3, ['dropped ball']]] },
    { s: 'PE', q: 'Name a way of restarting play in rugby union.', a: [
      ['scrum', 1], ['lineout', 1, ['line-out']], ['kick-off', 2], ['penalty', 2, ['penalty kick', 'tap penalty']], ['free kick', 2], ['drop-out', 3, ['22 drop-out', '22 metre drop out', 'goal-line drop-out']]] },
    { s: 'PE', q: 'Name a shot in tennis.', a: [
      ['forehand', 1], ['backhand', 1], ['serve', 1], ['volley', 2], ['smash', 2, ['overhead']], ['lob', 2], ['drop shot', 3], ['return', 3, ['return of serve']], ['slice', 3], ['half-volley', 4, ['half volley']], ['passing shot', 4], ['groundstroke', 4, ['ground stroke']], ['approach shot', 4]] },
    { s: 'PE', q: 'Name a discipline of Olympic aquatics.', a: [
      ['swimming', 1], ['diving', 1], ['water polo', 1], ['artistic swimming', 2, ['synchronised swimming', 'synchronized swimming', 'synchro']], ['marathon swimming', 3, ['open water swimming', 'open water']]] },
    { s: 'PE', q: 'Name a type of extra in cricket.', a: [
      ['wide', 1], ['no-ball', 1, ['noball', 'no ball']], ['bye', 2], ['leg bye', 2, ['legbye']], ['penalty runs', 4, ['penalty']]] },
    { s: 'PE', q: 'Name a trophy contested in the tiered All-Ireland senior hurling championships.', a: [
      ['Liam MacCarthy Cup', 1, ['Liam MacCarthy', 'Liam McCarthy', 'MacCarthy', 'McCarthy']], ['Joe McDonagh Cup', 2, ['Joe McDonagh', 'McDonagh']], ['Christy Ring Cup', 2, ['Christy Ring', 'Ring']], ['Nicky Rackard Cup', 3, ['Nicky Rackard', 'Rackard']], ['Lory Meagher Cup', 3, ['Lory Meagher', 'Meagher']]] },
    { s: 'PE', q: 'Name a colour on a standard archery target.', a: [
      ['gold', 1, ['yellow']], ['red', 1], ['blue', 1], ['black', 2], ['white', 2]] },
    { s: 'PE', q: 'Name a place on the body where a pulse can be taken.', a: [
      ['wrist', 1, ['radial', 'radial artery', 'radial pulse']], ['neck', 1, ['carotid', 'carotid artery']], ['temple', 2, ['temporal', 'temporal artery']], ['groin', 3, ['femoral', 'femoral artery', 'upper thigh']], ['elbow', 3, ['brachial', 'inner elbow', 'brachial artery', 'upper arm']], ['chest', 3, ['apical', 'heart']], ['behind the knee', 4, ['popliteal', 'back of the knee', 'knee']], ['top of the foot', 4, ['dorsalis pedis', 'foot']], ['ankle', 4, ['posterior tibial', 'tibial']]] },
    { s: 'PE', q: 'Name a lung volume or lung capacity.', a: [
      ['tidal volume', 1], ['vital capacity', 1], ['residual volume', 2], ['minute ventilation', 3, ['minute volume']], ['inspiratory reserve volume', 3], ['expiratory reserve volume', 3], ['total lung capacity', 3], ['functional residual capacity', 4], ['inspiratory capacity', 4]] },
    { s: 'PE', q: 'Name an anatomical directional term.', a: [
      ['anterior', 1, ['front']], ['posterior', 1, ['back']], ['medial', 1], ['lateral', 1], ['superior', 2], ['inferior', 2], ['proximal', 2], ['distal', 2], ['superficial', 3], ['deep', 3], ['dorsal', 3], ['ventral', 3], ['cranial', 4], ['caudal', 4]] },
    { s: 'PE', q: 'Name a match official in a soccer match.', a: [
      ['referee', 1], ['assistant referee', 1, ['linesman', 'lineswoman', 'assistant', 'line judge']], ['fourth official', 2, ['4th official', 'fourth referee']], ['video assistant referee', 3, ['var', 'video referee']], ['additional assistant referee', 4, ['goal-line referee', 'fifth official']]] },
    { s: 'PE', q: 'Name a marking on a basketball court.', a: [
      ['free-throw line', 1, ['foul line']], ['three-point line', 1, ['3-point line', 'three point arc', '3 point line']], ['centre circle', 1, ['center circle']], ['key', 2, ['the key', 'paint', 'lane', 'free-throw lane']], ['halfway line', 2, ['half-court line', 'midcourt line', 'division line']], ['baseline', 2, ['end line', 'endline']], ['sideline', 2, ['touchline']], ['free-throw circle', 3], ['restricted area', 4, ['restricted-area arc', 'charge circle']]] },
    { s: 'PE', q: 'Name a position in ice hockey.', a: [
      ['goaltender', 1, ['goalie', 'goalkeeper']], ['centre', 2, ['center']], ['left wing', 2, ['left winger']], ['right wing', 2, ['right winger']], ['defenceman', 3, ['defender', 'defense', 'defence', 'left defence', 'right defence', 'defenseman']]] },
    { s: 'PE', q: 'Name a country that has won the men\'s Cricket World Cup.', a: [
      ['India', 1], ['Australia', 1], ['West Indies', 2, ['windies']], ['England', 2], ['Pakistan', 3], ['Sri Lanka', 3]] },
    { s: 'PE', q: 'Name a system of the human body.', a: [
      ['skeletal', 1], ['muscular', 1], ['circulatory', 1, ['cardiovascular']], ['respiratory', 1], ['nervous', 1], ['digestive', 2], ['endocrine', 3], ['excretory', 3, ['urinary', 'renal']], ['reproductive', 3], ['lymphatic', 4], ['immune', 4], ['integumentary', 4, ['skin']]] },
    { s: 'PE', q: 'Name a continent that has hosted the Summer Olympic Games.', a: [
      ['Europe', 1], ['North America', 1], ['Asia', 2], ['Oceania', 3, ['Australia', 'Australasia']], ['South America', 3]] },
    { s: 'PE', q: 'Name a country that has hosted or co-hosted the men\'s Rugby World Cup.', a: [
      ['New Zealand', 1], ['England', 1], ['France', 2], ['Australia', 2], ['South Africa', 2], ['Japan', 3], ['Wales', 3], ['Scotland', 3], ['Ireland', 4]] },
    { s: 'PE', q: 'Name a country that has won the men\'s European Championship in football.', a: [
      ['Spain', 1], ['Germany', 1, ['West Germany']], ['Italy', 1], ['France', 2], ['Portugal', 2], ['Netherlands', 2, ['Holland']], ['Denmark', 3], ['Greece', 3], ['Czechoslovakia', 4, ['Czech Republic', 'Czechia']], ['Soviet Union', 4, ['USSR', 'Russia']]] },
    { s: 'PE', q: 'Name a position on a baseball team.', a: [
      ['pitcher', 1], ['catcher', 1], ['shortstop', 2], ['first base', 2, ['first baseman', '1st base']], ['second base', 2, ['second baseman', '2nd base']], ['third base', 2, ['third baseman', '3rd base']], ['left field', 3, ['left fielder']], ['centre field', 3, ['center field', 'centre fielder', 'center fielder']], ['right field', 3, ['right fielder']], ['designated hitter', 4, ['dh']]] },
    { s: 'PE', q: 'Name a way of scoring in American football.', a: [
      ['touchdown', 1], ['field goal', 1], ['extra point', 3, ['point after touchdown', 'pat', 'kick after touchdown']], ['two-point conversion', 3, ['2 point conversion']], ['safety', 4]] },
    { s: 'PE', q: 'Name an Olympic track cycling event at Paris 2024.', a: [
      ['sprint', 1], ['team sprint', 2], ['keirin', 2], ['team pursuit', 3], ['madison', 3], ['omnium', 4]] },
    { s: 'Art', q: 'Name a type of colour harmony (colour scheme).', a: [
      ['complementary', 1, ['complementary colours', 'complementary colour scheme']], ['analogous', 1, ['analogous colours', 'analogus']], ['monochromatic', 2, ['monochrome']], ['triadic', 2, ['triad']], ['split-complementary', 3, ['split complementary']], ['tetradic', 4, ['double complementary', 'rectangular', 'square']]] },
    { s: 'Art', q: 'Name one of Johannes Itten\'s seven kinds of colour contrast.', a: [
      ['hue', 1, ['contrast of hue']], ['light and dark', 1, ['light-dark', 'contrast of light and dark', 'value', 'light dark']], ['warm and cool', 2, ['cold-warm', 'cold and warm', 'warm cool', 'temperature']], ['complementary', 2, ['contrast of complementaries', 'complementaries']], ['simultaneous', 3, ['simultaneous contrast']], ['saturation', 3, ['contrast of saturation', 'intensity']], ['extension', 4, ['contrast of extension', 'proportion']]] },
    { s: 'Art', q: 'Name a type of perspective used in drawing and painting.', a: [
      ['linear', 1, ['linear perspective']], ['one-point', 1, ['one point', 'single point', '1 point']], ['two-point', 2, ['two point', '2 point']], ['aerial', 2, ['atmospheric', 'aerial perspective', 'atmospheric perspective']], ['three-point', 3, ['three point', '3 point']], ['foreshortening', 3], ['curvilinear', 4, ['fisheye', 'fish-eye']], ['reverse', 4, ['inverse', 'reverse perspective']]] },
    { s: 'Art', q: 'Name a part of a traditional cruciform church or cathedral plan.', a: [
      ['nave', 1], ['transept', 1], ['altar', 1], ['aisle', 2], ['chancel', 2], ['apse', 2], ['choir', 2, ['quire']], ['crossing', 3], ['sanctuary', 3], ['narthex', 3, ['porch', 'vestibule']], ['crypt', 3], ['vestry', 3, ['sacristy']], ['ambulatory', 4]] },
    { s: 'Art', q: 'Name a feature of Gothic cathedral architecture.', a: [
      ['pointed arch', 1, ['gothic arch', 'lancet arch']], ['flying buttress', 1, ['buttress']], ['stained glass', 1, ['stained-glass window', 'stained glass window']], ['rose window', 1], ['ribbed vault', 2, ['rib vault', 'ribbed vaulting']], ['gargoyle', 2], ['spire', 2], ['tracery', 3], ['pinnacle', 3], ['lancet window', 3, ['lancet']], ['clerestory', 3], ['triforium', 4]] },
    { s: 'Art', q: 'Name a part of a classical Greek temple such as the Parthenon.', a: [
      ['column', 1, ['columns']], ['pediment', 1], ['frieze', 2], ['capital', 2], ['entablature', 2], ['cella', 2, ['naos']], ['colonnade', 2, ['peristyle']], ['steps', 2, ['crepidoma']], ['architrave', 3], ['cornice', 3], ['metope', 3], ['triglyph', 3], ['stylobate', 3], ['shaft', 3], ['pronaos', 4], ['opisthodomos', 4], ['abacus', 4], ['echinus', 4], ['acroterion', 4]] },
    { s: 'Art', q: 'Name a part of an Irish high cross.', a: [
      ['shaft', 1], ['head', 1], ['base', 1, ['plinth', 'socle']], ['ring', 2, ['nimbus']], ['arm', 2, ['arms']], ['boss', 3, ['bosses']], ['capstone', 3, ['cap', 'roof']], ['panel', 3, ['carved panel', 'panels']]] },
    { s: 'Art', q: 'Name a decorative motif used in early Irish (Insular) art, such as in the Book of Kells.', a: [
      ['spiral', 1, ['spirals']], ['interlace', 1, ['knotwork', 'knot', 'interlacing']], ['zoomorphic', 2, ['animal interlace', 'zoomorphic interlace']], ['triskele', 2, ['triskelion', 'triskel']], ['key pattern', 3, ['fret', 'key']], ['step pattern', 3, ['stepped', 'steps']], ['trumpet spiral', 3, ['trumpet pattern', 'trumpet']], ['pelta', 4], ['vine scroll', 4, ['vine', 'foliage']]] },
    { s: 'Art', q: 'Name a type of carved motif found on the stones of Newgrange.', a: [
      ['spiral', 1], ['triple spiral', 1, ['tri-spiral', 'triskele']], ['lozenge', 2, ['diamond']], ['zigzag', 2, ['zig-zag', 'zig zag']], ['concentric circles', 2, ['circle', 'concentric circle', 'concentric']], ['chevron', 3], ['serpentine', 3, ['serpentiform', 'snake']], ['dot in circle', 3, ['dots in circles', 'dotted circle', 'dot-in-circle']], ['arcs', 3, ['arc', 'concentric arcs']], ['parallel lines', 4, ['lines', 'parallel']], ['rayed circle', 4, ['radials', 'radial']], ['cupmarks', 4, ['cup marks', 'cup-marks']]] },
    { s: 'Art', q: 'Name a type of Bronze Age gold ornament found in Ireland.', a: [
      ['lunula', 1, ['lunulae']], ['torc', 1, ['torque']], ['gorget', 2], ['sun disc', 2, ['sun-disc', 'sun disk']], ['bracelet', 3], ['dress fastener', 3, ['fastener', 'dress-fastener']], ['hair ring', 3, ['hair-ring']], ['bulla', 4], ['ribbon torc', 4]] },
    { s: 'Art', q: 'Name a building or monument at the monastic site of Glendalough.', a: [
      ['round tower', 1], ['St Kevin\'s Church', 1, ['St Kevin\'s kitchen', 'kitchen', 'Saint Kevin\'s Church']], ['cathedral', 2], ['gateway', 2, ['gatehouse', 'entrance gate']], ['St Mary\'s Church', 3], ['Priest\'s House', 3, ['priests house']], ['Reefert Church', 3, ['Reefert']], ['Trinity Church', 3], ['St Kevin\'s Cross', 3], ['Teampall na Skellig', 4, ['Temple na Skellig']], ['St Saviour\'s Priory', 4, ['St Saviours']], ['St Kevin\'s Bed', 4]] },
    { s: 'Art', q: 'Name a monument or building at the monastic site of Clonmacnoise.', a: [
      ['Cross of the Scriptures', 1, ['Cross of Scriptures', 'Scriptures Cross']], ['South Cross', 2], ['O\'Rourke\'s Tower', 2, ['round tower', 'O Rourkes Tower']], ['cathedral', 2, ['Temple MacDermot', 'Temple Mac Dermot']], ['North Cross', 3], ['Temple Connor', 3, ['Temple Conor']], ['Temple Finghin', 3, ['McCarthy\'s Tower', 'Finghin\'s Tower']], ['Temple Ciarán', 3, ['Temple Kieran', 'Temple Ciaran']], ['Nuns\' Church', 3, ['Nun\'s Church']], ['castle', 3, ['Norman castle']], ['Temple Dowling', 4], ['Temple Melaghlin', 4], ['Temple Hurpan', 4], ['Temple Kelly', 4]] },
    { s: 'Art', q: 'Name a building or monument on the Rock of Cashel.', a: [
      ['Cormac\'s Chapel', 1, ['Cormacs Chapel']], ['round tower', 1], ['cathedral', 2], ['Hall of the Vicars Choral', 3, ['Vicars Choral', 'Vicars Hall']], ['St Patrick\'s Cross', 3, ['high cross', 'Cross of St Patrick']], ['castle', 3, ['tower house']], ['curtain wall', 4, ['walls']], ['graveyard', 4, ['cemetery']]] },
    { s: 'Art', q: 'Name one of the nine central scenes from Genesis on Michelangelo\'s Sistine Chapel ceiling.', a: [
      ['Creation of Adam', 1, ['The Creation of Adam']], ['Fall of Man', 2, ['Temptation and Expulsion', 'Original Sin', 'Expulsion from Eden', 'The Fall', 'Fall']], ['Creation of Eve', 2], ['Great Flood', 2, ['The Deluge', 'Flood', 'Deluge']], ['Drunkenness of Noah', 3], ['Sacrifice of Noah', 3], ['Separation of Light from Darkness', 3, ['Separation of Light and Darkness', 'Creation of Light', 'light from darkness']], ['Creation of the Sun, Moon and Plants', 4, ['Creation of the Sun and Moon', 'Creation of the Sun Moon and Plants']], ['Separation of Land from Sea', 4, ['Separation of the Waters', 'Separation of Land and Water', 'Gathering of the Waters', 'Separation of Waters']]] },
    { s: 'Art', q: 'Name one of the five sibyls painted by Michelangelo on the Sistine Chapel ceiling.', a: [
      ['Delphic', 1, ['Delphic Sibyl', 'Delphica', 'Sibyl of Delphi']], ['Libyan', 2, ['Libyan Sibyl', 'Libica']], ['Persian', 3, ['Persian Sibyl', 'Persica']], ['Cumaean', 3, ['Cumaean Sibyl', 'Cumaea', 'Cumean']], ['Erythraean', 4, ['Erythraean Sibyl', 'Erythrean', 'Erythraea']]] },
    { s: 'Art', q: 'Name one of the twelve apostles shown in Leonardo\'s The Last Supper.', a: [
      ['Peter', 1, ['Simon Peter', 'Saint Peter', 'St Peter']], ['John', 1, ['Saint John', 'St John']], ['Judas', 1, ['Judas Iscariot']], ['Andrew', 2, ['St Andrew']], ['Thomas', 2, ['Doubting Thomas']], ['Philip', 3], ['Bartholomew', 3], ['Matthew', 3], ['James the Greater', 3, ['James the Elder', 'James Major', 'James']], ['James the Less', 3, ['James the Younger', 'James Minor']], ['Thaddeus', 4, ['Jude', 'Thaddaeus', 'Judas Thaddeus', 'Jude Thaddeus']], ['Simon', 4, ['Simon the Zealot']]] },
    { s: 'Art', q: 'Name a figure in Botticelli\'s Primavera.', a: [
      ['Venus', 1], ['Cupid', 2], ['Mercury', 2], ['the Three Graces', 2, ['Graces', 'Three Graces', 'Grace', 'Aglaia', 'Euphrosyne', 'Thalia']], ['Zephyrus', 3, ['Zephyr']], ['Chloris', 3], ['Flora', 3]] },
    { s: 'Art', q: 'Name one of the five surviving paintings of Pieter Bruegel the Elder\'s Months series.', a: [
      ['Hunters in the Snow', 1, ['The Hunters in the Snow', 'Winter']], ['The Harvesters', 2, ['Harvesters', 'Wheat Harvest', 'The Corn Harvest']], ['The Gloomy Day', 2, ['Gloomy Day', 'Dark Day', 'Early Spring']], ['The Hay Harvest', 3, ['Haymaking', 'The Haymakers', 'Hay Harvest', 'Haymakers']], ['The Return of the Herd', 3, ['Return of the Herd', 'Return of the Herds', 'Autumn']]] },
    { s: 'Art', q: 'Name one of John Constable\'s six great canvases ("six-footers") of the Stour valley.', a: [
      ['The Hay Wain', 1, ['Hay Wain']], ['The White Horse', 2, ['White Horse']], ['The Leaping Horse', 2, ['Leaping Horse']], ['Stratford Mill', 3], ['The Lock', 3, ['A Boat Passing a Lock', 'Lock']], ['View on the Stour near Dedham', 4, ['Stour near Dedham', 'The Stour near Dedham', 'View on the Stour']]] },
    { s: 'Art', q: 'Name a subject of one of Claude Monet\'s famous series of paintings.', a: [
      ['water lilies', 1, ['waterlilies', 'water-lilies', 'Nymphéas', 'nympheas']], ['haystacks', 1, ['grainstacks', 'wheatstacks', 'haystack', 'meules']], ['Rouen Cathedral', 1], ['poplars', 2, ['poplar', 'peupliers']], ['Houses of Parliament', 2, ['Parliament', 'Westminster']], ['Waterloo Bridge', 3], ['Charing Cross Bridge', 3], ['Gare Saint-Lazare', 3, ['Saint-Lazare', 'St Lazare', 'Gare St Lazare']], ['Japanese bridge', 3, ['Japanese footbridge']], ['Mornings on the Seine', 4, ['Morning on the Seine', 'Seine']], ['wisteria', 4]] },
    { s: 'Art', q: 'Name a painting by Jacques-Louis David.', a: [
      ['Oath of the Horatii', 1, ['The Oath of the Horatii', 'Horatii']], ['Death of Marat', 1, ['Marat Assassinated', 'The Death of Marat']], ['Napoleon Crossing the Alps', 1, ['Napoleon at the Saint-Bernard Pass']], ['Death of Socrates', 2, ['The Death of Socrates']], ['Coronation of Napoleon', 2, ['The Coronation of Napoleon', 'The Consecration of the Emperor Napoleon']], ['Intervention of the Sabine Women', 3, ['Sabine Women', 'The Sabine Women', 'The Intervention of the Sabine Women']], ['Madame Récamier', 3, ['Portrait of Madame Récamier', 'Madame Recamier']], ['Lictors Bring to Brutus the Bodies of His Sons', 4, ['Brutus']], ['Leonidas at Thermopylae', 4], ['Portrait of Lavoisier', 4, ['Lavoisier and His Wife']], ['Belisarius Begging for Alms', 4, ['Belisarius']], ['Tennis Court Oath', 4, ['The Tennis Court Oath']]] },
    { s: 'Art', q: 'Name one of the named periods or phases of Picasso\'s career.', a: [
      ['Blue Period', 1, ['blue']], ['Rose Period', 1, ['rose', 'pink period']], ['Cubism', 1], ['Analytic Cubism', 2, ['analytical cubism']], ['Synthetic Cubism', 2], ['Classicism', 3, ['neoclassical period', 'classical period', 'Neoclassicism']], ['Surrealism', 4, ['surrealist period']]] },
    { s: 'Art', q: 'Name a member of the German Expressionist group Die Brücke.', a: [
      ['Ernst Ludwig Kirchner', 1, ['Kirchner']], ['Erich Heckel', 2, ['Heckel']], ['Karl Schmidt-Rottluff', 2, ['Schmidt-Rottluff', 'Rottluff', 'Schmidt Rottluff']], ['Emil Nolde', 2, ['Nolde']], ['Max Pechstein', 3, ['Pechstein']], ['Otto Mueller', 3, ['Mueller', 'Müller', 'Otto Müller']], ['Fritz Bleyl', 4, ['Bleyl']], ['Cuno Amiet', 4, ['Amiet']], ['Kees van Dongen', 4, ['van Dongen', 'Dongen']]] },
    { s: 'Art', q: 'Name a member of the Expressionist group Der Blaue Reiter (The Blue Rider).', a: [
      ['Wassily Kandinsky', 1, ['Kandinsky', 'Vasily Kandinsky']], ['Franz Marc', 1, ['Marc']], ['August Macke', 2, ['Macke']], ['Gabriele Münter', 2, ['Münter', 'Munter', 'Gabriele Munter']], ['Paul Klee', 2, ['Klee']], ['Alexej von Jawlensky', 3, ['Jawlensky', 'Alexei Jawlensky']], ['Marianne von Werefkin', 4, ['Werefkin']], ['Alfred Kubin', 4, ['Kubin']], ['Heinrich Campendonk', 4, ['Campendonk']], ['Arnold Schoenberg', 4, ['Schoenberg', 'Schönberg']]] },
    { s: 'Art', q: 'Name a member of the Les Nabis group of Post-Impressionist painters.', a: [
      ['Pierre Bonnard', 1, ['Bonnard']], ['Édouard Vuillard', 1, ['Vuillard', 'Edouard Vuillard']], ['Maurice Denis', 2, ['Denis']], ['Paul Sérusier', 2, ['Sérusier', 'Serusier', 'Paul Serusier']], ['Félix Vallotton', 3, ['Vallotton', 'Felix Vallotton']], ['Ker-Xavier Roussel', 3, ['Roussel', 'Ker Xavier Roussel']], ['Aristide Maillol', 3, ['Maillol']], ['Paul Ranson', 4, ['Ranson']], ['Henri-Gabriel Ibels', 4, ['Ibels']], ['Jan Verkade', 4, ['Verkade']], ['Georges Lacombe', 4, ['Lacombe']]] },
    { s: 'Art', q: 'Name a member of the Dutch De Stijl movement.', a: [
      ['Piet Mondrian', 1, ['Mondrian']], ['Theo van Doesburg', 1, ['van Doesburg', 'Doesburg']], ['Gerrit Rietveld', 2, ['Rietveld']], ['Bart van der Leck', 3, ['van der Leck']], ['J. J. P. Oud', 3, ['Oud', 'JJP Oud']], ['Georges Vantongerloo', 4, ['Vantongerloo']], ['Vilmos Huszár', 4, ['Huszar', 'Vilmos Huszar']], ['Jan Wils', 4, ['Wils']], ['Robert van \'t Hoff', 4, ['van t Hoff', 'van \'t Hoff']]] },
    { s: 'Art', q: 'Name a leading figure of the Italian Futurist movement.', a: [
      ['Filippo Tommaso Marinetti', 1, ['Marinetti']], ['Umberto Boccioni', 1, ['Boccioni']], ['Giacomo Balla', 2, ['Balla']], ['Carlo Carrà', 2, ['Carra', 'Carlo Carra']], ['Luigi Russolo', 3, ['Russolo']], ['Gino Severini', 3, ['Severini']], ['Antonio Sant\'Elia', 4, ['Sant\'Elia', 'Sant Elia']], ['Fortunato Depero', 4, ['Depero']], ['Ardengo Soffici', 4, ['Soffici']]] },
    { s: 'Art', q: 'Name one of Le Corbusier\'s Five Points of a New Architecture.', a: [
      ['pilotis', 1, ['piloti', 'stilts', 'columns']], ['roof garden', 2, ['roof terrace']], ['free plan', 2, ['open plan', 'free floor plan']], ['free façade', 3, ['free facade', 'free design of the facade']], ['ribbon windows', 3, ['horizontal windows', 'strip windows', 'horizontal window', 'long windows', 'ribbon window']]] },
    { s: 'Art', q: 'Name a building designed by Antoni Gaudí.', a: [
      ['Sagrada Família', 1, ['Sagrada Familia', 'Basilica of the Sagrada Familia']], ['Casa Batlló', 1, ['Casa Batllo', 'House of Bones']], ['Casa Milà', 1, ['Casa Mila', 'La Pedrera', 'Pedrera']], ['Park Güell', 1, ['Park Guell', 'Parc Güell', 'Parc Guell']], ['Palau Güell', 3, ['Palau Guell']], ['Casa Vicens', 3], ['Colònia Güell Crypt', 4, ['Colonia Guell', 'Güell Colony', 'Colonia Guell crypt']], ['El Capricho', 4], ['Bellesguard', 4, ['Torre Bellesguard', 'Casa Figueras']], ['Casa Botines', 4], ['Episcopal Palace of Astorga', 4, ['Palacio Episcopal de Astorga', 'Astorga']], ['Casa Calvet', 4]] },
    { s: 'Art', q: 'Name a building designed by Charles Rennie Mackintosh.', a: [
      ['Glasgow School of Art', 1, ['Glasgow School of Arts']], ['Hill House', 2, ['The Hill House']], ['Willow Tearooms', 2, ['Willow Tea Rooms']], ['Scotland Street School', 3], ['Queen\'s Cross Church', 3, ['Queens Cross Church']], ['The Lighthouse', 3, ['Glasgow Herald Building', 'Lighthouse']], ['Windyhill', 4, ['Windy Hill']], ['House for an Art Lover', 4], ['Daily Record Building', 4], ['Martyrs\' Public School', 4, ['Martyrs Public School']], ['Ruchill Church Hall', 4]] },
    { s: 'Art', q: 'Name a part of a letterform in typography.', a: [
      ['ascender', 1], ['descender', 1], ['serif', 1], ['baseline', 2], ['x-height', 2, ['x height']], ['bowl', 3], ['counter', 3], ['stem', 3], ['crossbar', 3], ['terminal', 4], ['apex', 4], ['spine', 4], ['shoulder', 4]] },
    { s: 'Art', q: 'Name a category of typeface.', a: [
      ['serif', 1], ['sans serif', 1, ['sans-serif', 'sans']], ['script', 2], ['display', 2, ['decorative']], ['monospace', 3, ['monospaced', 'mono']], ['slab serif', 3, ['slab', 'Egyptian']], ['blackletter', 4, ['gothic', 'black letter', 'Fraktur']]] },
    { s: 'Art', q: 'Name a term connected with fresco painting.', a: [
      ['buon fresco', 1, ['true fresco', 'fresco']], ['fresco secco', 2, ['secco']], ['cartoon', 2], ['sinopia', 3], ['intonaco', 3], ['arriccio', 4], ['giornata', 4, ['giornate']], ['spolvero', 4, ['pouncing', 'pounce']]] },
    { s: 'Art', q: 'Name a stage of a clay pot between wet clay and finished ware.', a: [
      ['leather hard', 1, ['leather-hard']], ['bone dry', 2, ['bone-dry']], ['greenware', 2, ['green ware']], ['bisque', 2, ['biscuit', 'bisque fired', 'biscuit fired']], ['plastic', 3, ['wet clay', 'workable']], ['glaze fired', 3, ['glost', 'glost fired', 'glazed', 'glaze firing']]] },
    { s: 'Art', q: 'Name a method of forming a clay pot or object.', a: [
      ['coiling', 1, ['coil', 'coil building', 'coil pot']], ['pinch pot', 1, ['pinching', 'pinch']], ['slab building', 1, ['slab', 'slab construction']], ['throwing', 1, ['wheel throwing', 'thrown', 'potter\'s wheel', 'wheel']], ['slip casting', 3, ['casting', 'slip-casting']], ['press moulding', 3, ['press mould', 'moulding', 'press molding']], ['jiggering', 4, ['jollying', 'jolleying', 'jigger']], ['extruding', 4, ['extrusion']], ['paddle and anvil', 4]] },
    { s: 'Art', q: 'Name a part of a loom or a term in weaving.', a: [
      ['warp', 1], ['weft', 1, ['woof', 'filling']], ['shuttle', 2], ['heddle', 3, ['heald']], ['selvedge', 3, ['selvage']], ['reed', 3, ['beater']], ['beam', 3, ['warp beam', 'cloth beam']], ['treadle', 3], ['shed', 4], ['harness', 4], ['bobbin', 4]] },
    { s: 'Art', q: 'Name a term or material used in making stained glass.', a: [
      ['lead came', 1, ['came', 'cames', 'lead']], ['cartoon', 2], ['solder', 3, ['soldering']], ['putty', 3, ['cement']], ['grisaille', 3], ['silver stain', 3], ['pot metal', 3, ['pot-metal']], ['glass paint', 3, ['trace paint', 'vitreous paint']], ['flashed glass', 4, ['flash glass']], ['cut line', 4]] },
    { s: 'Art', q: 'Name one of the eight early Christian monuments of Ravenna on the UNESCO World Heritage list.', a: [
      ['San Vitale', 1, ['Basilica of San Vitale']], ['Mausoleum of Galla Placidia', 1, ['Galla Placidia', 'Galla Placidia Mausoleum']], ['Sant\'Apollinare Nuovo', 2, ['Basilica of Sant\'Apollinare Nuovo', 'Sant Apollinare Nuovo']], ['Sant\'Apollinare in Classe', 2, ['Classe', 'Sant Apollinare in Classe']], ['Neonian Baptistery', 3, ['Orthodox Baptistery', 'Neonian', 'Baptistery of Neon']], ['Arian Baptistery', 3, ['Baptistery of the Arians', 'Arian']], ['Mausoleum of Theodoric', 3, ['Theodoric\'s Mausoleum', 'Tomb of Theodoric', 'Theodoric']], ['Archiepiscopal Chapel', 4, ['Chapel of Sant\'Andrea', 'Archbishop\'s Chapel', 'Archiepiscopal Museum']]] },
    { s: 'Art', q: 'Name an early photographic process of the 19th century.', a: [
      ['daguerreotype', 1], ['calotype', 2, ['talbotype']], ['cyanotype', 3, ['blueprint']], ['ambrotype', 3], ['tintype', 3, ['ferrotype']], ['albumen print', 4, ['albumen']], ['collodion', 4, ['wet plate', 'wet collodion', 'collodion process']], ['gelatin silver print', 4, ['gelatin silver', 'dry plate', 'silver gelatin']], ['platinum print', 4, ['platinotype', 'platinum']], ['salted paper print', 4, ['salted paper']]] },
    { s: 'Art', q: 'Name a type of decorated page found in an illuminated Insular Gospel book.', a: [
      ['carpet page', 1, ['carpet']], ['portrait page', 2, ['evangelist portrait', 'portrait', 'evangelist page']], ['Chi-Rho page', 2, ['Chi Rho', 'chi-rho', 'XPI page']], ['canon table', 3, ['canon tables', 'Eusebian canon table']], ['symbol page', 3, ['evangelist symbol page', 'symbols page']], ['incipit page', 3, ['incipit']], ['decorated initial', 3, ['initial', 'historiated initial', 'illuminated initial']], ['Virgin and Child page', 4, ['Madonna and Child', 'Virgin and Child', 'Madonna']]] },
    { s: 'Art', q: 'Name a part of a Gothic window.', a: [
      ['tracery', 1], ['mullion', 2], ['lancet', 2], ['arch', 2, ['pointed arch', 'head']], ['transom', 3], ['sill', 3], ['jamb', 3], ['foil', 4, ['trefoil', 'quatrefoil', 'cusp', 'cusps']], ['spandrel', 4], ['hood mould', 4, ['label', 'dripstone', 'hood mold']], ['oculus', 4]] },
    { s: 'Art', q: 'Name a sculpture by Auguste Rodin.', a: [
      ['The Thinker', 1, ['Thinker', 'Le Penseur']], ['The Kiss', 1, ['Kiss', 'Le Baiser']], ['The Burghers of Calais', 2, ['Burghers of Calais', 'Burghers']], ['The Gates of Hell', 2, ['Gates of Hell', 'Gates']], ['Balzac', 3, ['Monument to Balzac', 'Monument to Honoré de Balzac']], ['The Age of Bronze', 3, ['Age of Bronze']], ['Eternal Spring', 3, ['L\'Éternel Printemps']], ['Saint John the Baptist', 4, ['St John the Baptist', 'John the Baptist', 'Saint John the Baptist Preaching']], ['The Walking Man', 4, ['Walking Man', 'L\'Homme qui marche']], ['Eve', 4], ['Adam', 4], ['The Cathedral', 4, ['Cathedral']], ['Ugolino and His Sons', 4, ['Ugolino']], ['The Hand of God', 4], ['Fugit Amor', 4], ['The Prodigal Son', 4], ['The Three Shades', 4, ['Three Shades']]] },
    { s: 'Art', q: 'Name a work by Gian Lorenzo Bernini.', a: [
      ['Ecstasy of Saint Teresa', 1, ['Ecstasy of St Teresa', 'Ecstasy of Teresa', 'Saint Teresa in Ecstasy', 'The Ecstasy of Saint Teresa']], ['David', 1], ['Apollo and Daphne', 1, ['Apollo & Daphne']], ['Rape of Proserpina', 2, ['Abduction of Proserpina', 'Rape of Persephone', 'Proserpina']], ['Baldacchino', 2, ['Baldachin', 'St Peter\'s Baldacchino']], ['Fountain of the Four Rivers', 2, ['Four Rivers Fountain', 'Fontana dei Quattro Fiumi']], ['Triton Fountain', 3, ['Fontana del Tritone', 'Triton']], ['St Peter\'s Square', 3, ['colonnade', 'Piazza San Pietro']], ['Elephant and Obelisk', 4, ['Elephant']], ['Cathedra Petri', 4, ['Chair of St Peter', 'Throne of St Peter']], ['Blessed Ludovica Albertoni', 4, ['Ludovica Albertoni']], ['Truth Unveiled', 4], ['Scala Regia', 4], ['Bust of Louis XIV', 4, ['Louis XIV']], ['Fountain of the Moor', 4, ['Moor Fountain']]] },
    { s: 'Art', q: 'Name a building or work by Filippo Brunelleschi.', a: [
      ['Dome of Florence Cathedral', 1, ['Florence Cathedral dome', 'Duomo', 'Santa Maria del Fiore', 'cupola', 'Florence Duomo']], ['Ospedale degli Innocenti', 2, ['Foundling Hospital', 'Hospital of the Innocents', 'Innocenti']], ['San Lorenzo', 2, ['Basilica of San Lorenzo']], ['Santo Spirito', 2, ['Basilica of Santo Spirito']], ['Pazzi Chapel', 3, ['Cappella Pazzi']], ['Old Sacristy', 4, ['Sagrestia Vecchia']], ['Sacrifice of Isaac', 4, ['bronze relief', 'competition panel']], ['Santa Maria degli Angeli', 4], ['Palazzo di Parte Guelfa', 4]] },
    { s: 'French', q: 'Name a present-tense form of avoir.', a: [
      ['ai', 1], ['as', 1], ['a', 1], ['avons', 2], ['avez', 2], ['ont', 2]] },
    { s: 'French', q: 'Name a present-tense form of aller.', a: [
      ['vais', 1], ['vas', 1], ['va', 1], ['allons', 2], ['allez', 2], ['vont', 2]] },
    { s: 'French', q: 'Name a present-tense form of vouloir.', a: [
      ['veux', 1], ['veut', 1], ['voulons', 2], ['voulez', 2], ['veulent', 3]] },
    { s: 'French', q: 'Name a present-tense form of pouvoir.', a: [
      ['peux', 1], ['peut', 1], ['pouvons', 2], ['pouvez', 2], ['peuvent', 3]] },
    { s: 'French', q: 'Name a present-tense form of venir.', a: [
      ['viens', 1], ['vient', 1], ['venons', 2], ['venez', 2], ['viennent', 3]] },
    { s: 'French', q: 'Name a present-tense form of prendre.', a: [
      ['prends', 1], ['prend', 1], ['prenons', 2], ['prenez', 2], ['prennent', 3]] },
    { s: 'French', q: 'Name a present-tense form of faire.', a: [
      ['fais', 1], ['fait', 1], ['faisons', 2], ['faites', 2], ['font', 3]] },
    { s: 'French', q: 'Name a present-tense form of savoir.', a: [
      ['sais', 1], ['sait', 1], ['savons', 2], ['savez', 2], ['savent', 3]] },
    { s: 'French', q: 'Name an imparfait form of être.', a: [
      ['étais', 1], ['était', 1], ['étions', 2], ['étiez', 2], ['étaient', 3]] },
    { s: 'French', q: 'Name an imparfait form of avoir.', a: [
      ['avais', 1], ['avait', 1], ['avions', 2], ['aviez', 2], ['avaient', 3]] },
    { s: 'French', q: 'Name a future-tense form of aller.', a: [
      ['irai', 1], ['iras', 1], ['ira', 1], ['irons', 2], ['irez', 2], ['iront', 3]] },
    { s: 'French', q: 'Name a future-tense form of avoir.', a: [
      ['aurai', 1], ['auras', 1], ['aura', 1], ['aurons', 2], ['aurez', 2], ['auront', 3]] },
    { s: 'French', q: 'Name a future-tense form of être.', a: [
      ['serai', 1], ['seras', 1], ['sera', 1], ['serons', 2], ['serez', 2], ['seront', 3]] },
    { s: 'French', q: 'Name a conditional form of être.', a: [
      ['serais', 1], ['serait', 1], ['serions', 2], ['seriez', 2], ['seraient', 3]] },
    { s: 'French', q: 'Name a present-tense form of dire.', a: [
      ['dis', 1], ['dit', 1], ['disons', 2], ['dites', 2], ['disent', 3]] },
    { s: 'French', q: 'Name a present-tense form of voir.', a: [
      ['vois', 1], ['voit', 1], ['voyons', 2], ['voyez', 2], ['voient', 3]] },
    { s: 'French', q: 'Name a present-tense form of devoir.', a: [
      ['dois', 1], ['doit', 1], ['devons', 2], ['devez', 2], ['doivent', 3]] },
    { s: 'French', q: 'Name a present-tense form of mettre.', a: [
      ['mets', 1], ['met', 1], ['mettons', 2], ['mettez', 2], ['mettent', 3]] },
    { s: 'French', q: 'Name a present-tense form of finir.', a: [
      ['finis', 1], ['finit', 1], ['finissons', 2], ['finissez', 2], ['finissent', 3]] },
    { s: 'French', q: 'Name a present-tense form of vendre.', a: [
      ['vends', 1], ['vend', 1], ['vendons', 2], ['vendez', 2], ['vendent', 3]] },
    { s: 'French', q: 'Name a future-tense form of faire.', a: [
      ['ferai', 1], ['feras', 1], ['fera', 1], ['ferons', 2], ['ferez', 2], ['feront', 3]] },
    { s: 'French', q: 'Name a number from 21 to 30, in French.', a: [
      ['vingt et un', 1, ['vingt-et-un']], ['vingt-deux', 1], ['vingt-trois', 1], ['vingt-quatre', 1], ['vingt-cinq', 2], ['vingt-six', 2], ['vingt-sept', 2], ['vingt-huit', 2], ['vingt-neuf', 2], ['trente', 1]] },
    { s: 'French', q: 'Name a number from 70 to 79, in French.', a: [
      ['soixante-dix', 1], ['soixante et onze', 2, ['soixante-et-onze']], ['soixante-douze', 2], ['soixante-treize', 2], ['soixante-quatorze', 3], ['soixante-quinze', 3], ['soixante-seize', 3], ['soixante-dix-sept', 3], ['soixante-dix-huit', 3], ['soixante-dix-neuf', 3]] },
    { s: 'French', q: 'Name a number from 80 to 89, in French.', a: [
      ['quatre-vingts', 1, ['quatre-vingt']], ['quatre-vingt-un', 2], ['quatre-vingt-deux', 2], ['quatre-vingt-trois', 2], ['quatre-vingt-quatre', 3], ['quatre-vingt-cinq', 3], ['quatre-vingt-six', 3], ['quatre-vingt-sept', 3], ['quatre-vingt-huit', 3], ['quatre-vingt-neuf', 3]] },
    { s: 'French', q: 'Name a number from 90 to 99, in French.', a: [
      ['quatre-vingt-dix', 1], ['quatre-vingt-onze', 2], ['quatre-vingt-douze', 2], ['quatre-vingt-treize', 3], ['quatre-vingt-quatorze', 3], ['quatre-vingt-quinze', 3], ['quatre-vingt-seize', 3], ['quatre-vingt-dix-sept', 4], ['quatre-vingt-dix-huit', 4], ['quatre-vingt-dix-neuf', 4]] },
    { s: 'French', q: 'Name a French demonstrative pronoun.', a: [
      ['celui', 1], ['celle', 1], ['ceux', 1], ['celles', 2], ['ceci', 2], ['cela', 2], ['ça', 1, ['ca']]] },
    { s: 'French', q: 'Name a French indirect object pronoun.', a: [
      ['me', 1], ['te', 1], ['lui', 1], ['nous', 2], ['vous', 2], ['leur', 2]] },
    { s: 'French', q: 'Name a French relative pronoun.', a: [
      ['qui', 1], ['que', 1], ['dont', 2], ['où', 2, ['ou']], ['lequel', 3], ['laquelle', 3], ['lesquels', 4], ['lesquelles', 4]] },
    { s: 'French', q: 'Name a French stressed (disjunctive) pronoun.', a: [
      ['moi', 1], ['toi', 1], ['lui', 1], ['elle', 1], ['nous', 1], ['vous', 1], ['eux', 2], ['elles', 2], ['soi', 3]] },
    { s: 'French', q: 'Name a French article (definite, indefinite or partitive).', a: [
      ['le', 1], ['la', 1], ['les', 1], ['un', 1], ['une', 1], ['des', 1], ['du', 2], ['de la', 2], ['l\'', 2], ['de l\'', 3]] },
    { s: 'French', q: 'Name a French possessive pronoun (masculine singular).', a: [
      ['le mien', 1], ['le tien', 1], ['le sien', 1], ['le nôtre', 2, ['le notre']], ['le vôtre', 2, ['le votre']], ['le leur', 2]] },
    { s: 'French', q: 'Name a French reflexive pronoun.', a: [
      ['me', 1], ['te', 1], ['se', 2], ['nous', 2], ['vous', 2]] },
    { s: 'French', q: 'Name a French coordinating conjunction from the mnemonic "mais ou et donc or ni car".', a: [
      ['mais', 1], ['ou', 1], ['et', 1], ['donc', 1], ['or', 2], ['ni', 2], ['car', 1]] },
    { s: 'French', q: 'Name a meal in French.', a: [
      ['petit déjeuner', 1, ['petit dejeuner']], ['déjeuner', 1, ['dejeuner']], ['dîner', 1, ['diner']], ['goûter', 2, ['gouter']], ['souper', 3]] },
    { s: 'French', q: 'Name a compass direction in French.', a: [
      ['nord', 1], ['sud', 1], ['est', 1], ['ouest', 1], ['nord-est', 2], ['nord-ouest', 2], ['sud-est', 2], ['sud-ouest', 2]] },
    { s: 'French', q: 'Name a piece of furniture in French.', a: [
      ['table', 1], ['chaise', 1], ['lit', 1], ['canapé', 1, ['canape']], ['fauteuil', 2], ['armoire', 2], ['bureau', 2], ['étagère', 3, ['etagere']], ['commode', 3], ['bibliothèque', 3, ['bibliotheque']], ['tabouret', 4], ['buffet', 4]] },
    { s: 'French', q: 'Name a type of meat in French.', a: [
      ['poulet', 1], ['porc', 1], ['bœuf', 1, ['boeuf']], ['agneau', 2], ['jambon', 1], ['saucisse', 2], ['veau', 3], ['canard', 3], ['dinde', 3], ['lapin', 4]] },
    { s: 'French', q: 'Name a drink in French.', a: [
      ['eau', 1], ['lait', 1], ['jus d\'orange', 1], ['café', 1, ['cafe']], ['thé', 1, ['the']], ['vin', 2], ['bière', 2, ['biere']], ['limonade', 2], ['chocolat chaud', 3], ['jus de pomme', 3], ['cidre', 3]] },
    { s: 'French', q: 'Name a mountain range in France.', a: [
      ['les Alpes', 1, ['Alpes', 'Alps']], ['les Pyrénées', 1, ['Pyrénées', 'Pyrenees']], ['le Massif central', 2, ['Massif central']], ['le Jura', 2, ['Jura']], ['les Vosges', 2, ['Vosges']], ['les Ardennes', 4, ['Ardennes']], ['les Cévennes', 4, ['Cévennes', 'Cevennes']]] },
    { s: 'French', q: 'Name a public holiday in France.', a: [
      ['Noël', 1, ['Noel']], ['Pâques', 1, ['Paques']], ['le jour de l\'an', 1, ['jour de l\'an', 'Nouvel An']], ['le 14 juillet', 1, ['14 juillet', 'fête nationale']], ['la Toussaint', 2, ['Toussaint']], ['l\'Armistice', 2, ['Armistice', '11 novembre']], ['la fête du Travail', 2, ['fête du Travail', '1er mai']], ['l\'Ascension', 3, ['Ascension']], ['la Pentecôte', 3, ['Pentecôte', 'Pentecote']], ['l\'Assomption', 3, ['Assomption']], ['la Victoire 1945', 4, ['8 mai']]] },
    { s: 'French', q: 'Name a president of the French Fifth Republic.', a: [
      ['de Gaulle', 1, ['Charles de Gaulle']], ['Pompidou', 2, ['Georges Pompidou']], ['Giscard d\'Estaing', 2, ['Giscard', 'Valéry Giscard d\'Estaing']], ['Mitterrand', 1, ['François Mitterrand']], ['Chirac', 1, ['Jacques Chirac']], ['Sarkozy', 1, ['Nicolas Sarkozy']], ['Hollande', 1, ['François Hollande']], ['Macron', 1, ['Emmanuel Macron']]] },
    { s: 'French', q: 'Name the capital city of a country that borders France, in French.', a: [
      ['Berlin', 1], ['Madrid', 1], ['Rome', 1], ['Bruxelles', 1, ['Brussels']], ['Berne', 2, ['Bern']], ['Luxembourg', 2], ['Monaco', 3], ['Andorre-la-Vieille', 4, ['Andorra la Vella', 'Andorre']]] },
    { s: 'French', q: 'Name a BAGS adjective (beauty, age, goodness, size) that goes before the noun, in the masculine singular.', a: [
      ['beau', 1], ['joli', 1], ['bon', 1], ['mauvais', 1], ['jeune', 1], ['vieux', 1], ['nouveau', 2], ['grand', 1], ['petit', 1], ['gros', 2], ['long', 3], ['haut', 3], ['meilleur', 3]] },
    { s: 'French', q: 'Name a French modal verb (infinitive).', a: [
      ['pouvoir', 1], ['vouloir', 1], ['devoir', 1], ['savoir', 2], ['falloir', 3]] },
    { s: 'Irish', q: 'Name one of the 11 past tense (sé/sí) forms of the irregular verbs in Irish (like bhí).', a: [
      ['bhí', 1], ['chuaigh', 1], ['rinne', 1], ['thug', 2], ['tháinig', 2, ['thánaig']], ['fuair', 2], ['dúirt', 2], ['chonaic', 3], ['d\'ith', 3], ['chuala', 4], ['rug', 4]] },
    { s: 'Irish', q: 'Name one of the 11 future tense (sé/sí) forms of the irregular verbs in Irish (like beidh).', a: [
      ['beidh', 1], ['rachaidh', 1], ['déanfaidh', 1], ['tiocfaidh', 2], ['tabharfaidh', 2], ['gheobhaidh', 2], ['déarfaidh', 3], ['feicfidh', 3], ['íosfaidh', 3], ['cloisfidh', 4, ['cluinfidh']], ['béarfaidh', 4]] },
    { s: 'Irish', q: 'Name one of the 11 present tense (sé/sí) forms of the irregular verbs in Irish (like tá).', a: [
      ['tá', 1], ['téann', 1], ['déanann', 1], ['tagann', 2], ['tugann', 2], ['deir', 2], ['faigheann', 3], ['feiceann', 3], ['itheann', 3], ['cloiseann', 4, ['cluineann']], ['beireann', 4]] },
    { s: 'Irish', q: 'Name one of the 11 verbal nouns of the irregular verbs in Irish (like bheith).', a: [
      ['bheith', 1], ['dul', 1], ['déanamh', 1], ['teacht', 2], ['tabhairt', 2], ['rá', 2], ['fáil', 3], ['feiceáil', 3], ['ithe', 3], ['clos', 4, ['cloisteáil', 'cluinstin']], ['breith', 4]] },
    { s: 'Irish', q: 'Name one of the 11 conditional mood (sé/sí) forms of the irregular verbs in Irish (like bheadh).', a: [
      ['bheadh', 1], ['rachadh', 1], ['dhéanfadh', 1], ['thiocfadh', 2], ['thabharfadh', 2], ['gheobhadh', 2], ['déarfadh', 3], ['d\'fheicfeadh', 3], ['d\'íosfadh', 3], ['chloisfeadh', 4, ['chluinfeadh']], ['bheirfeadh', 4]] },
    { s: 'Irish', q: 'Name one of the 11 negative past tense forms of the irregular verbs in Irish (like ní raibh).', a: [
      ['ní raibh', 1], ['ní dheachaigh', 1], ['ní dhearna', 1], ['níor thug', 2], ['níor tháinig', 2], ['ní bhfuair', 2], ['ní dúirt', 2], ['ní fhaca', 3], ['níor ith', 3], ['níor chuala', 4], ['níor rug', 4]] },
    { s: 'Irish', q: 'Name a form of the verb bí in the present tense with a pronoun (like táim).', a: [
      ['táim', 1, ['tá mé']], ['tá tú', 1], ['tá sé', 1], ['tá sí', 2], ['táimid', 2, ['tá muid']], ['tá sibh', 3], ['tá siad', 3]] },
    { s: 'Irish', q: 'Name one of the 11 present tense muid forms of the irregular verbs in Irish (like táimid).', a: [
      ['táimid', 1], ['téimid', 1], ['déanaimid', 1], ['tagaimid', 2], ['tugaimid', 2], ['deirimid', 2], ['faighimid', 3], ['feicimid', 3], ['ithimid', 3], ['cloisimid', 4, ['cluinimid']], ['beirimid', 4]] },
    { s: 'Irish', q: 'Name one of the 11 past tense muid forms of the irregular verbs in Irish (like bhíomar).', a: [
      ['bhíomar', 1, ['bhí muid']], ['chuamar', 1, ['chuaigh muid']], ['rinneamar', 1, ['rinne muid']], ['thugamar', 2, ['thug muid']], ['thángamar', 2, ['tháinig muid']], ['fuaireamar', 2, ['fuair muid']], ['dúramar', 2, ['dúirt muid']], ['chonaiceamar', 3, ['chonaic muid']], ['d\'itheamar', 3, ['d\'ith muid']], ['chualamar', 4, ['chuala muid']], ['rugamar', 4, ['rug muid']]] },
    { s: 'Irish', q: 'Name a sé/sí form of the verb bí (past, present, habitual, future or conditional), like bhí.', a: [
      ['bhí', 1], ['tá', 1], ['beidh', 1], ['bíonn', 2], ['bhíodh', 3], ['bheadh', 3]] },
    { s: 'Irish', q: 'Name a sé/sí form of the verb téigh (past, present, future, habitual past or conditional), like chuaigh.', a: [
      ['chuaigh', 1], ['téann', 1], ['rachaidh', 2], ['rachadh', 3], ['théadh', 4]] },
    { s: 'Irish', q: 'Name a sé/sí form of the verb déan (past, present, future, habitual past or conditional), like rinne.', a: [
      ['rinne', 1], ['déanann', 1], ['déanfaidh', 2], ['dhéanfadh', 3], ['dhéanadh', 4]] },
    { s: 'Irish', q: 'Name a sé/sí form of the verb tar (past, present, future, habitual past or conditional), like tháinig.', a: [
      ['tháinig', 1], ['tagann', 1], ['tiocfaidh', 2], ['thiocfadh', 3], ['thagadh', 4]] },
    { s: 'Irish', q: 'Name a sé/sí form of the verb tabhair (past, present, future, habitual past or conditional), like thug.', a: [
      ['thug', 1], ['tugann', 1], ['tabharfaidh', 2], ['thabharfadh', 3], ['thugadh', 4]] },
    { s: 'Irish', q: 'Name a sé/sí form of the verb abair (past, present, future, habitual past or conditional), like dúirt.', a: [
      ['dúirt', 1], ['deir', 1], ['déarfaidh', 2], ['déarfadh', 3], ['deireadh', 4]] },
    { s: 'Irish', q: 'Name a sé/sí form of the verb faigh (past, present, future, habitual past or conditional), like fuair.', a: [
      ['fuair', 1], ['faigheann', 2], ['gheobhaidh', 2], ['gheobhadh', 3], ['d\'fhaigheadh', 4]] },
    { s: 'Irish', q: 'Name a sé/sí form of the verb feic (past, present, future, habitual past or conditional), like chonaic.', a: [
      ['chonaic', 1], ['feiceann', 1], ['feicfidh', 2], ['d\'fheicfeadh', 3], ['d\'fheiceadh', 4]] },
    { s: 'Irish', q: 'Name a form of the preposition "as" with a pronoun (like asam).', a: [
      ['asam', 1], ['asat', 1], ['as', 2], ['aisti', 2], ['asainn', 3], ['asaibh', 3], ['astu', 4]] },
    { s: 'Irish', q: 'Name a form of the preposition "de" with a pronoun (like díom).', a: [
      ['díom', 1], ['díot', 1], ['de', 2], ['di', 2], ['dínn', 3], ['díbh', 3], ['díobh', 4]] },
    { s: 'Irish', q: 'Name a form of the preposition "roimh" with a pronoun (like romham).', a: [
      ['romham', 1], ['romhat', 1], ['roimhe', 2], ['roimpi', 2], ['romhainn', 3], ['romhaibh', 3], ['rompu', 4]] },
    { s: 'Irish', q: 'Name a form of the preposition "chuig" with a pronoun (like chugam).', a: [
      ['chugam', 1], ['chugat', 1], ['chuige', 2], ['chuici', 2], ['chugainn', 3], ['chugaibh', 3], ['chucu', 4]] },
    { s: 'Irish', q: 'Name a form of the preposition "thar" with a pronoun (like tharam).', a: [
      ['tharam', 1], ['tharat', 1], ['thairis', 2], ['thairsti', 3], ['tharainn', 3], ['tharaibh', 4], ['tharstu', 4]] },
    { s: 'Irish', q: 'Name a form of the preposition "trí" with a pronoun (like tríom).', a: [
      ['tríom', 1], ['tríot', 1], ['tríd', 2], ['tríthi', 2], ['trínn', 3], ['tríbh', 4], ['tríothu', 4]] },
    { s: 'Irish', q: 'Name a form of the preposition "um" with a pronoun (like umam).', a: [
      ['umam', 1], ['umat', 1], ['uime', 2], ['uimpi', 2], ['umainn', 3], ['umaibh', 4], ['umpu', 4]] },
    { s: 'Irish', q: 'Name a number from 11 to 20 in Irish (counting).', a: [
      ['a haon déag', 1, ['aon déag', 'haon déag']], ['a dó dhéag', 1], ['a trí déag', 2], ['a ceathair déag', 3, ['ceithre déag']], ['a cúig déag', 2], ['a sé déag', 2], ['a seacht déag', 3], ['a hocht déag', 3, ['ocht déag', 'hocht déag']], ['a naoi déag', 3], ['fiche', 1]] },
    { s: 'Irish', q: 'Name an ordinal number from 11th to 20th, in Irish.', a: [
      ['aonú déag', 1], ['dóú déag', 1], ['tríú déag', 2], ['ceathrú déag', 3], ['cúigiú déag', 2], ['séú déag', 2], ['seachtú déag', 3], ['ochtú déag', 3], ['naoú déag', 3], ['fichiú', 1]] },
    { s: 'Irish', q: 'Name a personal number in Irish, used for counting people, from 2 to 10 (like beirt).', a: [
      ['beirt', 1], ['triúr', 1], ['ceathrar', 2], ['cúigear', 2], ['seisear', 2], ['seachtar', 3], ['ochtar', 3], ['naonúr', 4], ['deichniúr', 4]] },
    { s: 'Irish', q: 'Name a planet of the solar system in Irish.', a: [
      ['An Domhan', 1, ['Domhan']], ['Mars', 1], ['Satarn', 1], ['Iúpatar', 2], ['Véineas', 2], ['Mearcair', 2], ['Neiptiún', 3, ['Neipteún']], ['Úránas', 3]] },
    { s: 'Irish', q: 'Name a continent in Irish.', a: [
      ['An Eoraip', 1], ['An Áise', 1], ['An Afraic', 1], ['Meiriceá Thuaidh', 2, ['Mheiriceá Thuaidh']], ['Meiriceá Theas', 2, ['Mheiriceá Theas']], ['An Antartaice', 3, ['An Antartach']], ['An Aigéine', 4]] },
    { s: 'Irish', q: 'Name one of the six Celtic nations, in Irish.', a: [
      ['Éire', 1], ['Albain', 1], ['An Bhreatain Bheag', 2], ['An Bhriotáin', 3], ['Manainn', 4, ['Oileán Mhanann']], ['Corn na Breataine', 4, ['An Chorn']]] },
    { s: 'Irish', q: 'Name one of the five ancient provinces of Ireland in Irish (including Meath).', a: [
      ['Connachta', 1, ['Connacht', 'Cúige Chonnacht']], ['Mumhan', 1, ['Mumha', 'Cúige Mumhan']], ['Laighin', 2, ['Laighean', 'Cúige Laighean']], ['Ulaidh', 2, ['Uladh', 'Cúige Uladh']], ['An Mhí', 4, ['Mide']]] },
    { s: 'Irish', q: 'Name an emphatic pronoun in Irish (like mise).', a: [
      ['mise', 1], ['tusa', 1], ['eisean', 2], ['ise', 2], ['sinne', 3, ['muidne', 'muide']], ['sibhse', 3], ['iadsan', 4, ['siadsan']]] },
    { s: 'Irish', q: 'Name a part of speech in Irish (like briathar).', a: [
      ['briathar', 1], ['ainmfhocal', 1], ['aidiacht', 1], ['forainm', 2], ['réamhfhocal', 2], ['dobhriathar', 3], ['cónasc', 3], ['alt', 3], ['intriacht', 4]] },
    { s: 'Irish', q: 'Name one of the five senses in Irish.', a: [
      ['radharc', 1], ['éisteacht', 1], ['boladh', 2], ['blas', 2], ['tadhall', 3, ['tadhaill']]] },
    { s: 'Irish', q: 'Name one of the five common prescribed poems on the Leaving Cert Irish course.', a: [
      ['Dínit an Bhróin', 1], ['Glaoch Abhaile', 2], ['Iníon', 2], ['Deireadh na Feide', 3], ['Úirchill an Chreagáin', 4]] },
    { s: 'Irish', q: 'Name one of the poets of the five common prescribed poems on the Leaving Cert Irish course.', a: [
      ['Máirtín Ó Direáin', 1, ['Ó Direáin', 'Ó Díreáin', 'Mairtin O Direain']], ['Áine Ní Ghlinn', 2, ['Ní Ghlinn']], ['Áine Durkin', 2, ['Durkin']], ['Ailbhe Ní Ghearbhuigh', 3, ['Ní Ghearbhuigh']], ['Airt Mac Cumhaidh', 4, ['Mac Cumhaidh', 'Art Mac Cumhaigh', 'Mac Cumhaigh']]] },
    { s: 'Irish', q: 'Name one of the five additional poems recommended for Higher Level Leaving Cert Irish.', a: [
      ['Ag Tiomáint Siar', 1], ['Eanáir 1991', 2], ['Anthony Daly', 2], ['Trén bhFearann Breac', 3], ['Dijeridiú', 4]] },
    { s: 'Irish', q: 'Name one of the poets of the five additional poems recommended for Higher Level Leaving Cert Irish.', a: [
      ['Nuala Ní Dhomhnaill', 1, ['Ní Dhomhnaill']], ['Biddy Jenkinson', 2, ['Jenkinson']], ['Louis de Paor', 3, ['de Paor']], ['Colm Breathnach', 3, ['Breathnach']], ['Antaine Raiftearaí', 4, ['Raiftearaí', 'Raifteirí', 'Anthony Raftery', 'Raftery']]] },
    { s: 'Irish', q: 'Name one of the common prescribed prose pieces (including the film) on the Leaving Cert Irish course.', a: [
      ['Clann Lir', 1], ['Athair', 2], ['Glantóir', 2], ['Cuairteoir', 2], ['An tIriseoir', 3, ['Iriseoir']], ['An Bóthar go Santiago', 3], ['Eoinín na nÉan', 3], ['An Féileacán agus an Crann Úll', 4, ['An Féileacán']]] },
    { s: 'Irish', q: 'Name one of the authors of the common prescribed prose texts on the Leaving Cert Irish course.', a: [
      ['Séamus Ó Searcaigh', 1, ['Ó Searcaigh']], ['Mícheál Ó Conghaile', 2, ['Ó Conghaile']], ['Orna Ní Choileáin', 2, ['Ní Choileáin']], ['Michelle Nic Pháidín', 3, ['Nic Pháidín']], ['Seán Ó Muireagáin', 3, ['Ó Muireagáin']], ['Mícheál de Barra', 3, ['de Barra']], ['Mícheál Mac Cárthaigh', 4, ['Mac Cárthaigh']]] },
    { s: 'Irish', q: 'Name one of the five additional prose texts (Prós Breise) recommended for Higher Level Leaving Cert Irish.', a: [
      ['Cóirín na dTonn', 1], ['An Nollaig Thiar', 2], ['Deirdre', 2], ['Dordán', 3], ['Bláth na dTulach', 4]] },
    { s: 'Irish', q: 'Name one of the five short stories from Bláth na dTulach on the Higher Level Leaving Cert Irish course.', a: [
      ['Bréaga', 1], ['Cóco', 2], ['Oileánach', 2], ['Maeirí', 3], ['Ón Spéir Anuas', 4]] },
    { s: 'Irish', q: 'Name one of the authors of the five short stories from Bláth na dTulach on the Higher Level Leaving Cert Irish course.', a: [
      ['Máire Zepf', 1, ['Zepf']], ['Danny Brown', 2, ['Brown']], ['Iarla Mac Aodha Bhuí', 3, ['Mac Aodha Bhuí']], ['Sam Ó Fearraigh', 3, ['Ó Fearraigh']], ['Réaltán Ní Leannáin', 4, ['Ní Leannáin', 'Réaltán Ní Leannán']]] },
    { s: 'Irish', q: 'Name one of the authors (or the editor) of the five additional prose texts recommended for Higher Level Leaving Cert Irish.', a: [
      ['Breandán Ó hEithir', 1, ['Ó hEithir']], ['Éilís Ní Dhuibhne', 2, ['Ní Dhuibhne']], ['Celia de Fréine', 2, ['de Fréine']], ['Darach Ó Scolaí', 3, ['Ó Scolaí']], ['Réaltán Ní Leannáin', 4, ['Ní Leannáin', 'Réaltán Ní Leannán']]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb ir.', a: [
      ['voy', 1], ['vas', 1], ['va', 1], ['vamos', 1], ['vais', 2], ['van', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb estar.', a: [
      ['estoy', 1], ['estás', 1], ['está', 1], ['estamos', 1], ['estáis', 2], ['están', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb hacer.', a: [
      ['hago', 1], ['haces', 1], ['hace', 1], ['hacemos', 1], ['hacéis', 2], ['hacen', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb querer.', a: [
      ['quiero', 1], ['quieres', 1], ['quiere', 1], ['queremos', 1], ['queréis', 2], ['quieren', 2]] },
    { s: 'Spanish', q: 'Name a preterite (simple past) form of the verb ir.', a: [
      ['fui', 1], ['fuiste', 2], ['fue', 1], ['fuimos', 2], ['fuisteis', 3], ['fueron', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb poder.', a: [
      ['puedo', 1], ['puedes', 1], ['puede', 1], ['podemos', 1], ['podéis', 2], ['pueden', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb vivir.', a: [
      ['vivo', 1], ['vives', 1], ['vive', 1], ['vivimos', 1], ['vivís', 2], ['viven', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb hablar.', a: [
      ['hablo', 1], ['hablas', 1], ['habla', 1], ['hablamos', 1], ['habláis', 2], ['hablan', 2]] },
    { s: 'Spanish', q: 'Name a future-tense form of the verb ser.', a: [
      ['seré', 1], ['serás', 1], ['será', 1], ['seremos', 2], ['seréis', 3], ['serán', 2]] },
    { s: 'Spanish', q: 'Name a preterite (simple past) form of the verb hacer.', a: [
      ['hice', 1], ['hiciste', 2], ['hizo', 1], ['hicimos', 2], ['hicisteis', 3], ['hicieron', 2]] },
    { s: 'Spanish', q: 'Name an imperfect-tense form of the verb ser.', a: [
      ['era', 1], ['eras', 1], ['éramos', 2], ['erais', 3], ['eran', 2]] },
    { s: 'Spanish', q: 'Name an imperfect-tense form of the verb ir.', a: [
      ['iba', 1], ['ibas', 1], ['íbamos', 2], ['ibais', 3], ['iban', 2]] },
    { s: 'Spanish', q: 'Name a future-tense form of the verb tener.', a: [
      ['tendré', 1], ['tendrás', 1], ['tendrá', 1], ['tendremos', 2], ['tendréis', 3], ['tendrán', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb haber (as used in the perfect tense).', a: [
      ['he', 1], ['has', 1], ['ha', 1], ['hemos', 1], ['habéis', 3], ['han', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb dar.', a: [
      ['doy', 1], ['das', 1], ['da', 1], ['damos', 2], ['dais', 3], ['dan', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb venir.', a: [
      ['vengo', 1], ['vienes', 1], ['viene', 1], ['venimos', 2], ['venís', 3], ['vienen', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb decir.', a: [
      ['digo', 1], ['dices', 1], ['dice', 1], ['decimos', 2], ['decís', 3], ['dicen', 2]] },
    { s: 'Spanish', q: 'Name a preterite (simple past) form of the verb tener.', a: [
      ['tuve', 1], ['tuviste', 2], ['tuvo', 1], ['tuvimos', 2], ['tuvisteis', 3], ['tuvieron', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb comer.', a: [
      ['como', 1], ['comes', 1], ['come', 1], ['comemos', 1], ['coméis', 2], ['comen', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb jugar.', a: [
      ['juego', 1], ['juegas', 1], ['juega', 1], ['jugamos', 2], ['jugáis', 3], ['juegan', 2]] },
    { s: 'Spanish', q: 'Name a conditional-tense form of the verb poder.', a: [
      ['podría', 1], ['podrías', 2], ['podríamos', 2], ['podríais', 3], ['podrían', 2]] },
    { s: 'Spanish', q: 'Name a present subjunctive form of the verb ser.', a: [
      ['sea', 1], ['seas', 2], ['seamos', 2], ['seáis', 3], ['sean', 2]] },
    { s: 'Spanish', q: 'Name a present-tense form of the verb saber.', a: [
      ['sé', 1], ['sabes', 1], ['sabe', 1], ['sabemos', 2], ['sabéis', 3], ['saben', 2]] },
    { s: 'Spanish', q: 'Name a number from 16 to 30 in Spanish.', a: [
      ['veinte', 1], ['treinta', 1], ['veinticinco', 1], ['dieciséis', 2, ['diez y seis']], ['diecisiete', 2], ['dieciocho', 2], ['diecinueve', 2], ['veintiuno', 3, ['veintiún', 'veintiuna']], ['veintidós', 3], ['veintitrés', 3], ['veinticuatro', 3], ['veintiséis', 3], ['veintisiete', 3], ['veintiocho', 3], ['veintinueve', 3]] },
    { s: 'Spanish', q: 'Name a multiple of ten from 10 to 100 in Spanish.', a: [
      ['diez', 1], ['veinte', 1], ['treinta', 1], ['cuarenta', 1], ['cincuenta', 1], ['sesenta', 2], ['setenta', 2], ['ochenta', 2], ['noventa', 2], ['cien', 1, ['ciento']]] },
    { s: 'Spanish', q: 'Name a multiple of one hundred from 200 to 1000 in Spanish.', a: [
      ['doscientos', 1], ['trescientos', 1], ['cuatrocientos', 2], ['quinientos', 2], ['seiscientos', 2], ['setecientos', 3], ['ochocientos', 2], ['novecientos', 3], ['mil', 1]] },
    { s: 'Spanish', q: 'Name a Spanish direct object pronoun.', a: [
      ['lo', 1], ['la', 1], ['los', 1], ['las', 1], ['me', 1], ['te', 1], ['nos', 2], ['os', 2]] },
    { s: 'Spanish', q: 'Name a Spanish indirect object pronoun.', a: [
      ['me', 1], ['te', 1], ['le', 1], ['nos', 2], ['os', 2], ['les', 2]] },
    { s: 'Spanish', q: 'Name a Spanish reflexive pronoun.', a: [
      ['me', 1], ['te', 1], ['se', 1], ['nos', 2], ['os', 2]] },
    { s: 'Spanish', q: 'Name a Spanish demonstrative adjective (like este or aquel).', a: [
      ['este', 1], ['esta', 1], ['estos', 1], ['estas', 1], ['ese', 2], ['esa', 2], ['esos', 2], ['esas', 2], ['aquel', 3], ['aquella', 3], ['aquellos', 3], ['aquellas', 3]] },
    { s: 'Spanish', q: 'Name a drink in Spanish.', a: [
      ['agua', 1], ['leche', 1], ['zumo', 1, ['jugo']], ['café', 1], ['té', 1], ['cerveza', 2], ['vino', 2], ['refresco', 2], ['limonada', 3], ['chocolate', 3], ['horchata', 4], ['sangría', 4]] },
    { s: 'Spanish', q: 'Name a job or profession in Spanish.', a: [
      ['médico', 1, ['doctor']], ['profesor', 1, ['maestro']], ['enfermero', 1, ['enfermera']], ['policía', 1], ['bombero', 2], ['abogado', 2], ['camarero', 2], ['cocinero', 2], ['dentista', 3], ['periodista', 3], ['ingeniero', 3], ['mecánico', 3], ['arquitecto', 4], ['peluquero', 4]] },
    { s: 'Spanish', q: 'Name a musical instrument in Spanish.', a: [
      ['guitarra', 1], ['piano', 1], ['violín', 1], ['flauta', 2], ['trompeta', 2], ['batería', 2], ['tambor', 3], ['arpa', 3], ['saxofón', 3], ['violonchelo', 3], ['clarinete', 3], ['acordeón', 4]] },
    { s: 'Spanish', q: 'Name a piece of furniture in Spanish.', a: [
      ['mesa', 1], ['silla', 1], ['cama', 1], ['sofá', 1], ['armario', 2], ['estantería', 3], ['escritorio', 3], ['sillón', 3], ['cómoda', 4], ['mesilla', 4]] },
    { s: 'Spanish', q: 'Name a time of day in Spanish.', a: [
      ['mañana', 1], ['tarde', 1], ['noche', 1], ['mediodía', 2], ['medianoche', 2], ['madrugada', 3], ['amanecer', 3], ['atardecer', 4], ['anochecer', 4]] },
    { s: 'Spanish', q: 'Name a compass point in Spanish.', a: [
      ['norte', 1], ['sur', 1], ['este', 1], ['oeste', 1], ['noreste', 3], ['noroeste', 3], ['sureste', 3], ['suroeste', 3]] },
    { s: 'Spanish', q: 'Name a Spanish negative word (like nada or nunca).', a: [
      ['nada', 1], ['nunca', 1], ['nadie', 1], ['ninguno', 2, ['ninguna', 'ningún']], ['tampoco', 2], ['jamás', 3], ['ni', 3]] },
    { s: 'Spanish', q: 'Name a meal of the day in Spanish.', a: [
      ['desayuno', 1], ['almuerzo', 1], ['comida', 1], ['cena', 1], ['merienda', 2]] },
    { s: 'Spanish', q: 'Name a country in South America where Spanish is an official language.', a: [
      ['Argentina', 1], ['Chile', 1], ['Colombia', 1], ['Perú', 1, ['Peru']], ['Venezuela', 2], ['Ecuador', 2], ['Bolivia', 2], ['Uruguay', 3], ['Paraguay', 3]] },
    { s: 'Spanish', q: 'Name a Central American country where Spanish is an official language.', a: [
      ['Costa Rica', 1], ['Guatemala', 1], ['Panamá', 1], ['Honduras', 2], ['Nicaragua', 2], ['El Salvador', 2]] },
    { s: 'Spanish', q: 'Name one of the Canary Islands.', a: [
      ['Tenerife', 1], ['Gran Canaria', 1], ['Lanzarote', 1], ['Fuerteventura', 2], ['La Palma', 3], ['La Gomera', 3], ['El Hierro', 3], ['La Graciosa', 4]] },
    { s: 'Spanish', q: 'Name one of the Balearic Islands.', a: [
      ['Mallorca', 1, ['Majorca']], ['Ibiza', 1, ['Eivissa']], ['Menorca', 1, ['Minorca']], ['Formentera', 2], ['Cabrera', 4]] },
    { s: 'Spanish', q: 'Name a province of Andalusia in Spain.', a: [
      ['Sevilla', 1, ['Seville']], ['Málaga', 1], ['Granada', 1], ['Córdoba', 2], ['Cádiz', 2], ['Almería', 3], ['Huelva', 3], ['Jaén', 3]] },
    { s: 'Spanish', q: 'Name a major river of Spain.', a: [
      ['Ebro', 1], ['Tajo', 1, ['Tagus']], ['Duero', 2, ['Douro']], ['Guadalquivir', 2], ['Guadiana', 3], ['Júcar', 3], ['Segura', 3], ['Miño', 4, ['Minho']]] },
    // ---------------------------------------------------------------- Accounting
    { s: 'Accounting', q: 'Name an accounting concept or convention on the Leaving Cert course.', a: [
      ['going concern', 1, ['going concern concept']], ['accruals', 1, ['accruals concept', 'accrual', 'matching', 'matching concept']],
      ['prudence', 1, ['prudence concept', 'conservatism']], ['consistency', 2, ['consistency concept']],
      ['business entity', 2, ['entity', 'entity concept', 'separate entity', 'business entity concept']], ['money measurement', 3, ['money measurement concept']],
      ['materiality', 3, ['materiality concept']], ['realisation', 3, ['realization', 'realisation concept', 'realization concept']],
      ['period of account', 4, ['periodicity', 'accounting period', 'period of account convention', 'time period']],
      ['double entry', 3, ['duality', 'dual aspect', 'double-entry', 'double entry bookkeeping']], ['historical cost', 4, ['cost concept', 'historic cost']]] },
    { s: 'Accounting', q: 'Name one of the six types of error that leave the trial balance agreeing.', a: [
      ['error of omission', 1, ['omission', 'complete omission', 'error of complete omission']], ['error of commission', 2, ['commission']],
      ['error of principle', 2, ['principle']], ['error of original entry', 3, ['original entry']],
      ['compensating errors', 3, ['compensating error', 'compensating']], ['complete reversal of entries', 4, ['complete reversal', 'reversal of entries', 'reversal']]] },
    { s: 'Accounting', q: 'Name a heading in an FRS 1 cash flow statement.', a: [
      ['operating activities', 1, ['operating']], ['returns on investments and servicing of finance', 4, ['returns on investment and servicing of finance', 'servicing of finance', 'returns on investments']],
      ['taxation', 2, ['tax']], ['capital expenditure and financial investment', 3, ['capital expenditure', 'investing activities', 'investing']],
      ['acquisitions and disposals', 4], ['equity dividends paid', 3, ['dividends paid', 'equity dividends', 'dividends']],
      ['management of liquid resources', 4, ['liquid resources']], ['financing', 1, ['financing activities']]] },
    { s: 'Accounting', q: 'Name a book of first entry.', a: [
      ['sales day book', 1, ['sales book', 'sales journal', 'sales daybook']], ['purchases day book', 1, ['purchases book', 'purchases journal', 'purchases daybook']],
      ['sales returns book', 3, ['returns inwards book', 'sales returns day book', 'sales returns journal']],
      ['purchases returns book', 3, ['returns outwards book', 'purchases returns day book', 'purchases returns journal']],
      ['cash book', 1, ['analysed cash book', 'cashbook']], ['petty cash book', 4, ['petty cash']], ['general journal', 2, ['journal', 'the journal']]] },
    { s: 'Accounting', q: 'Name one of the five groups of accounting ratios on the Leaving Cert course.', a: [
      ['profitability', 1, ['profitability ratios', 'profitability and efficiency', 'profitability and efficiency ratios', 'efficiency', 'efficiency ratios']],
      ['liquidity', 1, ['liquidity ratios', 'solvency', 'solvency ratios', 'liquidity and solvency', 'liquidity/solvency']],
      ['gearing', 2, ['gearing ratios', 'capital structure']], ['working capital', 3, ['working capital ratios', 'activity ratios']],
      ['investment', 3, ['investment ratios', 'shareholder ratios', "shareholders' ratios"]]] },
    { s: 'Accounting', q: 'Name an investment (shareholder) ratio on the Leaving Cert course.', a: [
      ['earnings per share', 1, ['eps']], ['dividend per share', 2, ['dps']], ['price earnings ratio', 2, ['p/e ratio', 'pe ratio', 'p/e', 'price-earnings ratio', 'price/earnings ratio']],
      ['dividend yield', 2], ['dividend cover', 3], ['dividend payout ratio', 4, ['payout ratio', 'dividend payout']]] },
    { s: 'Accounting', q: 'Name a liquidity or working capital ratio on the Leaving Cert course.', a: [
      ['current ratio', 1, ['working capital ratio']], ['acid test ratio', 1, ['acid test', 'quick ratio', 'quick asset ratio', 'liquid ratio']],
      ['stock turnover', 2, ['rate of stock turnover', 'stock turnover ratio', 'inventory turnover']],
      ['debtors collection period', 3, ['debtors period', 'period of credit given to debtors', 'debtor days', 'average collection period']],
      ['creditors payment period', 3, ['creditors collection period', 'creditors period', 'period of credit received from creditors', 'creditor days']]] },
    { s: 'Biology', q: 'Name an organ in the human body.', a: [
      ['heart', 1], ['lung', 1], ['brain', 1], ['liver', 1], ['kidney', 1], ['stomach', 1], ['skin', 1], ['small intestine', 2, ['small bowel']], ['large intestine', 2, ['large bowel', 'colon']], ['bladder', 2, ['urinary bladder']], ['pancreas', 2], ['eye', 2], ['tongue', 2], ['intestine', 2, ['bowel', 'gut']], ['spleen', 3], ['gall bladder', 3, ['gallbladder']], ['appendix', 3], ['uterus', 3, ['womb']], ['ovary', 3], ['oesophagus', 3, ['esophagus', 'gullet']], ['ear', 3], ['thyroid', 3, ['thyroid gland']], ['thymus', 4], ['prostate', 4, ['prostate gland']], ['testis', 4, ['testicle', 'testes']], ['adrenal gland', 4, ['adrenal']], ['pituitary gland', 4, ['pituitary']], ['larynx', 4, ['voice box']], ['trachea', 4, ['windpipe']], ['diaphragm', 4]] },
    { s: 'Chemistry', q: 'Name an element that is a gas at room temperature.', a: [
      ['oxygen', 1, ['O']], ['hydrogen', 1, ['H']], ['nitrogen', 1, ['N']], ['helium', 2, ['He']], ['chlorine', 2, ['Cl']], ['neon', 2, ['Ne']], ['argon', 3, ['Ar']], ['fluorine', 3, ['F']], ['krypton', 4, ['Kr']], ['xenon', 4, ['Xe']], ['radon', 4, ['Rn']]] },
    { s: 'Physics', q: 'Name a physical quantity (something you can measure, like mass).', a: [
      ['mass', 1], ['speed', 1], ['time', 1], ['temperature', 1], ['length', 1, ['distance']], ['weight', 1], ['force', 2], ['energy', 2], ['volume', 2], ['velocity', 2], ['acceleration', 2], ['power', 2], ['pressure', 2], ['current', 2, ['electric current']], ['voltage', 2, ['potential difference']], ['area', 2], ['density', 3], ['resistance', 3], ['momentum', 3], ['frequency', 3], ['wavelength', 3], ['charge', 3, ['electric charge']], ['work', 3], ['heat', 3], ['displacement', 3], ['amplitude', 4], ['capacitance', 4], ['impulse', 4], ['moment', 4, ['torque']], ['specific heat capacity', 4], ['latent heat', 4], ['half-life', 4, ['half life']], ['luminous intensity', 4], ['angular velocity', 4], ['magnetic flux density', 4], ['resistivity', 4], ['period', 4]] },
    { s: 'Geography', q: 'Name a country in Africa.', a: [
      ['Egypt', 1], ['South Africa', 1], ['Kenya', 1], ['Nigeria', 1], ['Morocco', 1], ['Ethiopia', 2], ['Ghana', 2], ['Uganda', 2], ['Tanzania', 2], ['Algeria', 2], ['Tunisia', 2], ['Libya', 2], ['Somalia', 2], ['Sudan', 2], ['Zimbabwe', 2], ['Congo', 2, ['Republic of the Congo', 'DR Congo', 'Democratic Republic of the Congo', 'DRC']], ['Madagascar', 2], ['Senegal', 2], ['Cameroon', 2], ['Zambia', 3], ['Mozambique', 3], ['Angola', 3], ['Namibia', 3], ['Botswana', 3], ['Rwanda', 3], ['Mali', 3], ['Niger', 3], ['Ivory Coast', 3, ['Côte d\'Ivoire', 'Cote dIvoire']], ['Sierra Leone', 3], ['Liberia', 3], ['Malawi', 3], ['Chad', 3], ['South Sudan', 3], ['Eritrea', 3], ['Gambia', 3], ['Mauritius', 3], ['Burkina Faso', 4], ['Benin', 4], ['Togo', 4], ['Guinea', 4], ['Guinea-Bissau', 4, ['Guinea Bissau']], ['Equatorial Guinea', 4], ['Gabon', 4], ['Central African Republic', 4, ['CAR']], ['Burundi', 4], ['Djibouti', 4], ['Lesotho', 4], ['Eswatini', 4, ['Swaziland']], ['Mauritania', 4], ['Cape Verde', 4, ['Cabo Verde']], ['Comoros', 4], ['Seychelles', 4], ['São Tomé and Príncipe', 4, ['Sao Tome and Principe', 'Sao Tome']]] },
    { s: 'History', q: 'Name a country that fought in World War I.', a: [
      ['Germany', 1], ['France', 1], ['Britain', 1, ['United Kingdom', 'UK', 'Great Britain', 'England']], ['Russia', 1], ['United States', 1, ['USA', 'US', 'America']], ['Italy', 2], ['Austria-Hungary', 2, ['Austria', 'Hungary']], ['Ottoman Empire', 2, ['Turkey']], ['Belgium', 2], ['Serbia', 2], ['Japan', 2], ['Canada', 3], ['Australia', 3], ['New Zealand', 3], ['Bulgaria', 3], ['Romania', 3], ['Portugal', 3], ['Greece', 3], ['India', 3], ['Montenegro', 4], ['Siam', 4, ['Thailand']], ['Brazil', 4], ['China', 4], ['South Africa', 4]] },
    { s: 'English', q: 'Name a book by Roald Dahl.', a: [
      ['Matilda', 1], ['The BFG', 1, ['BFG']], ['Charlie and the Chocolate Factory', 1], ['The Twits', 1], ['George\'s Marvellous Medicine', 1, ['Georges Marvelous Medicine']], ['Fantastic Mr Fox', 1, ['Fantastic Mr. Fox']], ['The Witches', 1], ['James and the Giant Peach', 2], ['Danny the Champion of the World', 2], ['Charlie and the Great Glass Elevator', 2], ['Esio Trot', 2], ['The Enormous Crocodile', 3], ['Boy', 3], ['Going Solo', 3], ['The Magic Finger', 3], ['Revolting Rhymes', 3], ['The Minpins', 4], ['The Giraffe and the Pelly and Me', 4], ['Dirty Beasts', 4], ['Tales of the Unexpected', 4], ['The Vicar of Nibbleswicke', 4], ['The Gremlins', 4], ['Rhyme Stew', 4], ['My Uncle Oswald', 4]] },
    { s: 'Maths', q: 'Name a type of number.', a: [
      ['even', 1], ['odd', 1], ['prime', 1], ['negative', 1], ['positive', 1], ['whole number', 2], ['square number', 2, ['square']], ['fraction', 2], ['decimal', 2], ['integer', 2], ['natural number', 3, ['natural']], ['rational number', 3, ['rational']], ['irrational number', 3, ['irrational']], ['composite number', 3, ['composite']], ['cube number', 3, ['cube']], ['real number', 3, ['real']], ['triangular number', 4, ['triangular']], ['complex number', 4, ['complex']], ['imaginary number', 4, ['imaginary']], ['perfect number', 4, ['perfect']], ['surd', 4]] },
    { s: 'Home Economics', q: 'Name an electrical appliance found in a kitchen.', a: [
      ['kettle', 1], ['toaster', 1], ['microwave', 1, ['microwave oven']], ['fridge', 1, ['refrigerator']], ['oven', 1, ['cooker']], ['freezer', 2], ['dishwasher', 2], ['blender', 2, ['liquidiser', 'liquidizer']], ['air fryer', 2], ['food processor', 2], ['electric whisk', 2, ['hand mixer', 'electric mixer']], ['hob', 3], ['grill', 3], ['coffee machine', 3, ['coffee maker']], ['slow cooker', 3, ['crock pot']], ['sandwich maker', 3, ['toastie maker']], ['deep fat fryer', 3, ['deep fryer']], ['stand mixer', 3, ['food mixer']], ['extractor fan', 3, ['cooker hood']], ['juicer', 4], ['bread maker', 4, ['breadmaker']], ['pressure cooker', 4], ['rice cooker', 4], ['soup maker', 4], ['electric can opener', 4], ['waffle maker', 4]] },
    { s: 'PE', q: 'Name a muscle in the human body.', a: [
      ['biceps', 1], ['triceps', 1], ['quadriceps', 1, ['quads']], ['hamstrings', 1, ['hamstring']], ['abdominals', 1, ['abs']], ['gastrocnemius', 2, ['calf']], ['gluteus maximus', 2, ['glutes']], ['pectorals', 2, ['pecs', 'pectoralis major']], ['deltoid', 2, ['delts']], ['trapezius', 2, ['traps']], ['heart', 2, ['cardiac muscle']], ['latissimus dorsi', 3, ['lats']], ['obliques', 3], ['soleus', 3], ['hip flexors', 3, ['iliopsoas']], ['diaphragm', 3], ['rectus abdominis', 3], ['sartorius', 4], ['tibialis anterior', 4], ['rhomboids', 4], ['erector spinae', 4], ['rotator cuff', 4], ['adductors', 4], ['brachialis', 4], ['masseter', 4]] },
    { s: 'Art', q: 'Name a painting by Vincent van Gogh.', a: [
      ['The Starry Night', 1, ['Starry Night']], ['Sunflowers', 1], ['Self-Portrait with Bandaged Ear', 2, ['self-portrait', 'self portrait']], ['Café Terrace at Night', 2, ['Cafe Terrace']], ['The Bedroom', 2, ['Bedroom in Arles']], ['Wheatfield with Crows', 2], ['The Potato Eaters', 3], ['Irises', 3], ['Almond Blossoms', 3, ['Almond Blossom']], ['The Night Café', 3], ['Starry Night Over the Rhône', 3, ['Starry Night Over the Rhone']], ['Portrait of Dr Gachet', 4, ['Dr Gachet']], ['The Yellow House', 4], ['The Church at Auvers', 4], ['The Sower', 4], ['Café Terrace on the Place du Forum', 4]] },
    { s: 'French', q: 'Name a European country in French.', a: [
      ['France', 1], ['Espagne', 1], ['Irlande', 1], ['Allemagne', 1], ['Italie', 1], ['Angleterre', 1], ['Belgique', 2], ['Suisse', 2], ['Portugal', 2], ['Écosse', 2], ['Pays de Galles', 2], ['Royaume-Uni', 2], ['Grèce', 2], ['Pays-Bas', 2, ['Hollande']], ['Autriche', 2], ['Pologne', 2], ['Suède', 3], ['Norvège', 3], ['Danemark', 3], ['Finlande', 3], ['Russie', 3], ['Ukraine', 3], ['Luxembourg', 3], ['Croatie', 3], ['Hongrie', 3], ['Roumanie', 3], ['Turquie', 3], ['République tchèque', 3, ['Tchéquie']], ['Islande', 3], ['Slovaquie', 4], ['Slovénie', 4], ['Bulgarie', 4], ['Serbie', 4], ['Albanie', 4], ['Lituanie', 4], ['Lettonie', 4], ['Estonie', 4], ['Monaco', 4], ['Andorre', 4], ['Liechtenstein', 4], ['Malte', 4], ['Chypre', 4], ['Moldavie', 4], ['Biélorussie', 4], ['Monténégro', 4], ['Macédoine du Nord', 4, ['Macédoine']], ['Bosnie-Herzégovine', 4, ['Bosnie']], ['Saint-Marin', 4], ['Vatican', 4]] },
    { s: 'Irish', q: 'Name a fruit in Irish.', a: [
      ['úll', 1], ['oráiste', 1], ['banana', 1], ['sú talún', 2, ['sútha talún']], ['piorra', 2], ['líomóid', 2], ['fíonchaor', 2, ['caora fíniúna']], ['anann', 2, ['ananas']], ['silín', 3], ['pléascóg', 3], ['sú craobh', 3], ['mealbhacán', 3], ['peitseog', 3], ['aibreog', 4], ['fíge', 4], ['plúma', 4], ['mangó', 4], ['cnó cócó', 4], ['spíonán', 4]] },
    { s: 'Spanish', q: 'Name a European country in Spanish.', a: [
      ['España', 1], ['Francia', 1], ['Irlanda', 1], ['Alemania', 1], ['Italia', 1], ['Inglaterra', 1], ['Portugal', 2], ['Bélgica', 2], ['Suiza', 2], ['Escocia', 2], ['Gales', 2, ['País de Gales']], ['Reino Unido', 2], ['Grecia', 2], ['Países Bajos', 2, ['Holanda']], ['Austria', 2], ['Polonia', 2], ['Suecia', 3], ['Noruega', 3], ['Dinamarca', 3], ['Finlandia', 3], ['Rusia', 3], ['Ucrania', 3], ['Luxemburgo', 3], ['Croacia', 3], ['Hungría', 3], ['Rumanía', 3, ['Rumania']], ['Turquía', 3], ['República Checa', 3, ['Chequia']], ['Islandia', 3], ['Eslovaquia', 4], ['Eslovenia', 4], ['Bulgaria', 4], ['Serbia', 4], ['Albania', 4], ['Lituania', 4], ['Letonia', 4], ['Estonia', 4], ['Mónaco', 4], ['Andorra', 4], ['Liechtenstein', 4], ['Malta', 4], ['Chipre', 4], ['Moldavia', 4], ['Bielorrusia', 4], ['Montenegro', 4], ['Macedonia del Norte', 4, ['Macedonia']], ['Bosnia y Herzegovina', 4, ['Bosnia']], ['San Marino', 4], ['Vaticano', 4]] },
    { s: 'Biology', q: 'Name a part of the human face.', a: [
      ['eye', 1], ['nose', 1], ['mouth', 1], ['ear', 1], ['lip', 1], ['cheek', 2], ['chin', 2], ['forehead', 2], ['eyebrow', 2], ['eyelash', 2], ['eyelid', 2], ['tongue', 2], ['tooth', 2, ['teeth']], ['nostril', 3], ['jaw', 3, ['jawline']], ['temple', 3], ['pupil', 3], ['iris', 3], ['earlobe', 3], ['cheekbone', 3], ['gum', 3], ['hairline', 3], ['bridge of the nose', 4, ['nose bridge']], ['philtrum', 4], ['cornea', 4]] },
    { s: 'Biology', q: 'Name a part of the human arm or hand.', a: [
      ['hand', 1], ['finger', 1], ['thumb', 1], ['elbow', 1], ['wrist', 1], ['shoulder', 1], ['forearm', 2], ['upper arm', 2], ['palm', 2], ['knuckle', 2], ['fingernail', 2, ['nail']], ['armpit', 2], ['bicep', 2, ['biceps']], ['index finger', 3, ['forefinger']], ['middle finger', 3], ['ring finger', 3], ['little finger', 3, ['pinky', 'pinkie']], ['fingertip', 3], ['tricep', 3, ['triceps']], ['fingerprint', 3], ['humerus', 4], ['radius', 4], ['ulna', 4], ['collarbone', 4, ['clavicle']]] },
    { s: 'Biology', q: 'Name a part of the human leg or foot.', a: [
      ['foot', 1], ['toe', 1], ['knee', 1], ['ankle', 1], ['thigh', 1], ['heel', 1], ['calf', 1], ['shin', 1], ['hip', 2], ['sole', 2], ['big toe', 2], ['kneecap', 2, ['patella']], ['toenail', 2], ['instep', 3], ['arch', 3], ['ball of the foot', 3], ['hamstring', 3], ['quadricep', 3, ['quadriceps', 'quad']], ['achilles tendon', 3, ['achilles']], ['little toe', 3], ['femur', 4], ['tibia', 4], ['fibula', 4], ['groin', 4]] },
    { s: 'Biology', q: 'Name a body fluid.', a: [
      ['blood', 1], ['sweat', 1, ['perspiration']], ['saliva', 1, ['spit']], ['urine', 1, ['wee']], ['tears', 1, ['tear']], ['mucus', 2, ['snot', 'phlegm']], ['bile', 2], ['vomit', 2], ['pus', 2], ['breast milk', 2, ['milk']], ['semen', 2, ['sperm']], ['lymph', 3], ['plasma', 3, ['blood plasma']], ['gastric juice', 3, ['stomach acid']], ['amniotic fluid', 3], ['cerebrospinal fluid', 3], ['synovial fluid', 3], ['earwax', 3], ['serum', 4], ['tissue fluid', 4, ['interstitial fluid']], ['pleural fluid', 4], ['sebum', 4]] },
    { s: 'Biology', q: 'Name a tree that is native to Ireland.', a: [
      ['oak', 1, ['sessile oak', 'pedunculate oak']], ['ash', 1], ['birch', 1, ['silver birch', 'downy birch']], ['hazel', 1], ['holly', 1], ['willow', 1], ['yew', 2], ['rowan', 2, ['mountain ash']], ['hawthorn', 2, ['whitethorn']], ['scots pine', 2, ['pine']], ['alder', 2], ['elm', 2, ['wych elm']], ['blackthorn', 2], ['aspen', 3], ['juniper', 3], ['strawberry tree', 3], ['wild cherry', 3, ['gean']], ['crab apple', 3], ['elder', 3], ['spindle', 4], ['whitebeam', 4], ['bird cherry', 4]] },
    { s: 'Biology', q: 'Name a disease caused by a virus.', a: [
      ['flu', 1, ['influenza']], ['common cold', 1, ['cold']], ['covid-19', 1, ['covid', 'coronavirus', 'covid 19']], ['chickenpox', 1], ['measles', 1], ['mumps', 2], ['rubella', 2, ['german measles']], ['HIV', 2, ['AIDS', 'HIV/AIDS']], ['hepatitis', 2], ['polio', 2, ['poliomyelitis']], ['rabies', 2], ['ebola', 2], ['smallpox', 2], ['cold sore', 3, ['herpes']], ['shingles', 3], ['HPV', 3, ['human papillomavirus', 'warts', 'verruca']], ['glandular fever', 3, ['mono', 'mononucleosis']], ['dengue', 3], ['yellow fever', 3], ['zika', 3], ['norovirus', 3], ['rotavirus', 3], ['RSV', 4], ['croup', 4], ['hand foot and mouth', 4], ['SARS', 4], ['west nile', 4], ['mpox', 4, ['monkeypox']]] },
    { s: 'Biology', q: 'Name a disease caused by bacteria.', a: [
      ['tuberculosis', 1, ['TB']], ['tetanus', 1, ['lockjaw']], ['salmonella', 1, ['food poisoning']], ['E. coli', 1, ['ecoli']], ['strep throat', 2, ['streptococcus']], ['cholera', 2], ['whooping cough', 2, ['pertussis']], ['diphtheria', 2], ['typhoid', 2], ['meningitis', 2], ['MRSA', 2], ['pneumonia', 2], ['syphilis', 2], ['gonorrhoea', 2], ['chlamydia', 2], ['plague', 2, ['bubonic plague', 'black death']], ['leprosy', 3], ['lyme disease', 3], ['anthrax', 3], ['botulism', 3], ['scarlet fever', 3], ['impetigo', 3], ['legionnaires disease', 3, ['legionella']], ['listeria', 3], ['campylobacter', 3], ['urinary tract infection', 3, ['UTI', 'cystitis']], ['tooth decay', 3, ['cavities', 'dental caries']], ['C. diff', 4, ['clostridium difficile']], ['trachoma', 4], ['brucellosis', 4], ['sepsis', 4]] },
    { s: 'Biology', q: 'Name a type of cancer.', a: [
      ['lung cancer', 1, ['lung']], ['breast cancer', 1, ['breast']], ['skin cancer', 1, ['skin']], ['bowel cancer', 1, ['bowel', 'colon cancer', 'colorectal cancer']], ['prostate cancer', 2, ['prostate']], ['leukaemia', 2, ['leukemia', 'blood cancer']], ['cervical cancer', 2, ['cervical']], ['ovarian cancer', 2, ['ovarian']], ['pancreatic cancer', 2, ['pancreatic']], ['brain cancer', 2, ['brain tumour', 'brain tumor']], ['liver cancer', 2, ['liver']], ['stomach cancer', 2, ['stomach']], ['bladder cancer', 2, ['bladder']], ['melanoma', 2], ['kidney cancer', 3, ['kidney']], ['throat cancer', 3, ['throat']], ['thyroid cancer', 3, ['thyroid']], ['testicular cancer', 3, ['testicular']], ['lymphoma', 3, ['hodgkin lymphoma']], ['oesophageal cancer', 3, ['oesophagus cancer']], ['bone cancer', 3, ['bone']], ['mouth cancer', 3, ['oral cancer']], ['womb cancer', 3, ['uterine cancer', 'endometrial cancer']], ['myeloma', 4], ['sarcoma', 4], ['mesothelioma', 4], ['neuroblastoma', 4]] },
    { s: 'Biology', q: 'Name a farm animal.', a: [
      ['cow', 1, ['cattle', 'bull', 'calf', 'heifer', 'bullock']], ['sheep', 1, ['lamb', 'ewe', 'ram']], ['pig', 1, ['sow', 'hog']], ['horse', 1, ['pony']], ['chicken', 1, ['hen', 'rooster', 'cockerel']], ['goat', 1], ['duck', 2], ['goose', 2], ['turkey', 2], ['donkey', 2], ['sheepdog', 3, ['farm dog']], ['farm cat', 3], ['llama', 3], ['alpaca', 3], ['rabbit', 3], ['bee', 3, ['honeybee']], ['mule', 4], ['ostrich', 4], ['buffalo', 4, ['water buffalo']], ['yak', 4], ['guinea fowl', 4], ['quail', 4]] },
    { s: 'Biology', q: 'Name a primate.', a: [
      ['monkey', 1], ['chimpanzee', 1, ['chimp']], ['gorilla', 1], ['orangutan', 1, ['orang-utan']], ['ape', 2], ['human', 2, ['homo sapiens']], ['baboon', 2], ['gibbon', 2], ['lemur', 2], ['bonobo', 3], ['macaque', 3, ['rhesus monkey']], ['marmoset', 3], ['mandrill', 3], ['capuchin', 3], ['howler monkey', 3], ['spider monkey', 3], ['squirrel monkey', 3], ['tarsier', 4], ['loris', 4], ['bushbaby', 4, ['galago']], ['tamarin', 4], ['colobus', 4], ['langur', 4], ['siamang', 4], ['proboscis monkey', 4], ['aye-aye', 4], ['sifaka', 4]] },
    { s: 'Biology', q: 'Name a member of the cat family.', a: [
      ['lion', 1], ['tiger', 1, ['bengal tiger', 'siberian tiger']], ['cat', 1, ['domestic cat', 'house cat', 'kitten']], ['leopard', 1], ['cheetah', 1], ['jaguar', 2], ['puma', 2, ['cougar', 'mountain lion']], ['lynx', 2], ['snow leopard', 2], ['panther', 2, ['black panther']], ['bobcat', 3], ['ocelot', 3], ['serval', 3], ['caracal', 3], ['wildcat', 3], ['clouded leopard', 3], ['margay', 4], ['jaguarundi', 4], ['sand cat', 4], ['pallas cat', 4, ['manul']], ['fishing cat', 4]] },
    { s: 'Biology', q: 'Name a member of the dog family.', a: [
      ['dog', 1], ['wolf', 1, ['grey wolf', 'timber wolf']], ['fox', 1, ['red fox']], ['coyote', 2], ['jackal', 2], ['dingo', 3], ['arctic fox', 3], ['fennec fox', 3], ['african wild dog', 3, ['painted dog', 'wild dog']], ['dhole', 4], ['maned wolf', 4], ['raccoon dog', 4, ['tanuki']], ['bush dog', 4], ['bat-eared fox', 4], ['ethiopian wolf', 4], ['red wolf', 4], ['grey fox', 4, ['gray fox']], ['swift fox', 4]] },
    { s: 'Biology', q: 'Name an amphibian.', a: [
      ['frog', 1, ['common frog']], ['toad', 1, ['common toad']], ['newt', 1, ['smooth newt']], ['salamander', 2, ['tiger salamander']], ['tree frog', 2], ['bullfrog', 2], ['cane toad', 2], ['axolotl', 3], ['natterjack toad', 3, ['natterjack']], ['poison dart frog', 3, ['dart frog', 'poison arrow frog']], ['fire salamander', 3], ['hellbender', 4], ['mudpuppy', 4], ['olm', 4], ['caecilian', 4], ['midwife toad', 4], ['spadefoot toad', 4], ['giant salamander', 4]] },
    { s: 'Biology', q: 'Name a wild mammal found in Ireland.', a: [
      ['fox', 1], ['badger', 1], ['rabbit', 1], ['hedgehog', 1], ['red squirrel', 1, ['squirrel']], ['mouse', 1, ['wood mouse', 'field mouse', 'house mouse']], ['rat', 1, ['brown rat']], ['hare', 1, ['irish hare', 'mountain hare']], ['deer', 1], ['red deer', 2], ['otter', 2], ['bat', 2, ['pipistrelle']], ['stoat', 2], ['pine marten', 2], ['seal', 2, ['grey seal', 'common seal']], ['shrew', 2, ['pygmy shrew']], ['grey squirrel', 2], ['dolphin', 2], ['whale', 2], ['vole', 3, ['bank vole']], ['mink', 3], ['fallow deer', 3], ['sika deer', 3, ['sika']], ['porpoise', 3, ['harbour porpoise']], ['feral goat', 3], ['wallaby', 4]] },
    { s: 'Biology', q: 'Name a bird of prey.', a: [
      ['eagle', 1, ['golden eagle', 'bald eagle', 'white-tailed eagle']], ['hawk', 1], ['falcon', 1], ['owl', 1, ['barn owl', 'tawny owl', 'snowy owl']], ['buzzard', 2], ['kestrel', 2], ['vulture', 2], ['osprey', 2], ['kite', 2, ['red kite']], ['sparrowhawk', 2], ['peregrine falcon', 2, ['peregrine']], ['harrier', 3, ['hen harrier']], ['merlin', 3], ['goshawk', 3], ['condor', 3], ['hobby', 4], ['secretary bird', 4], ['caracara', 4], ['lammergeier', 4, ['bearded vulture']], ['gyrfalcon', 4]] },
    { s: 'Biology', q: 'Name a bird commonly seen in an Irish garden.', a: [
      ['robin', 1], ['sparrow', 1, ['house sparrow']], ['blackbird', 1], ['wren', 1], ['magpie', 1], ['crow', 1, ['hooded crow']], ['pigeon', 1, ['woodpigeon']], ['starling', 2], ['blue tit', 2], ['great tit', 2], ['thrush', 2, ['song thrush']], ['chaffinch', 2], ['goldfinch', 2], ['jackdaw', 2], ['rook', 2], ['finch', 2], ['collared dove', 3], ['greenfinch', 3], ['dunnock', 3, ['hedge sparrow']], ['bullfinch', 3], ['coal tit', 3], ['long-tailed tit', 3], ['siskin', 3], ['swallow', 3], ['wagtail', 3, ['pied wagtail']], ['goldcrest', 3], ['house martin', 4], ['swift', 4], ['mistle thrush', 4], ['redwing', 4], ['fieldfare', 4], ['blackcap', 4], ['treecreeper', 4]] },
    { s: 'Biology', q: 'Name a freshwater fish found in Irish rivers or lakes.', a: [
      ['salmon', 1], ['trout', 1, ['brown trout', 'rainbow trout', 'sea trout']], ['pike', 1], ['perch', 2], ['eel', 2], ['roach', 2], ['bream', 2], ['stickleback', 2], ['minnow', 2], ['carp', 2], ['tench', 3], ['rudd', 3], ['char', 3, ['arctic char']], ['lamprey', 3], ['gudgeon', 3], ['dace', 3], ['pollan', 4], ['gillaroo', 4], ['dollaghan', 4], ['shad', 4], ['stone loach', 4, ['loach']], ['bullhead', 4]] },
    { s: 'Biology', q: 'Name a type of shark.', a: [
      ['great white', 1, ['white shark', 'great white shark']], ['hammerhead', 1, ['hammerhead shark']], ['tiger shark', 1, ['tiger']], ['whale shark', 1], ['bull shark', 2], ['basking shark', 2], ['nurse shark', 2], ['mako', 2, ['mako shark', 'shortfin mako']], ['blue shark', 2], ['thresher', 3, ['thresher shark']], ['lemon shark', 3], ['greenland shark', 3], ['goblin shark', 3], ['blacktip shark', 3, ['blacktip reef shark']], ['whitetip shark', 3, ['whitetip reef shark', 'oceanic whitetip']], ['porbeagle', 3], ['dogfish', 3, ['spurdog']], ['megalodon', 3], ['tope', 4], ['cookiecutter shark', 4], ['megamouth', 4], ['frilled shark', 4], ['leopard shark', 4], ['angel shark', 4], ['wobbegong', 4], ['zebra shark', 4], ['sand tiger shark', 4]] },
    { s: 'Biology', q: 'Name a dinosaur.', a: [
      ['tyrannosaurus rex', 1, ['t rex', 'tyrannosaurus', 'trex']], ['triceratops', 1], ['stegosaurus', 1], ['velociraptor', 1, ['raptor']], ['diplodocus', 2], ['brachiosaurus', 2], ['spinosaurus', 2], ['ankylosaurus', 2], ['allosaurus', 2], ['iguanodon', 2], ['apatosaurus', 3, ['brontosaurus']], ['parasaurolophus', 3], ['pachycephalosaurus', 3], ['compsognathus', 3], ['gallimimus', 3], ['dilophosaurus', 3], ['megalosaurus', 3], ['giganotosaurus', 3], ['carnotaurus', 3], ['archaeopteryx', 3], ['deinonychus', 3], ['protoceratops', 4], ['oviraptor', 4], ['utahraptor', 4], ['baryonyx', 4], ['therizinosaurus', 4], ['argentinosaurus', 4], ['maiasaura', 4], ['microraptor', 4], ['plateosaurus', 4], ['coelophysis', 4]] },
    { s: 'Biology', q: 'Name a biome or major type of habitat on Earth.', a: [
      ['rainforest', 1, ['tropical rainforest', 'jungle', 'rain forest']], ['desert', 1], ['tundra', 1], ['grassland', 1], ['ocean', 1, ['sea', 'marine']], ['savanna', 2, ['savannah']], ['taiga', 2, ['boreal forest']], ['temperate forest', 2, ['deciduous forest', 'woodland', 'forest']], ['coral reef', 2], ['wetland', 2, ['marsh', 'swamp', 'bog']], ['freshwater', 2, ['lake', 'river']], ['polar', 2, ['arctic', 'antarctic']], ['mountain', 2, ['alpine']], ['mangrove', 3], ['steppe', 3], ['prairie', 3], ['chaparral', 3, ['scrubland']], ['estuary', 3], ['coniferous forest', 3], ['heathland', 3, ['moorland']], ['cloud forest', 4], ['kelp forest', 4], ['pampas', 4], ['peatland', 4], ['salt marsh', 4]] },
    { s: 'Biology', q: 'Name a fungus.', a: [
      ['mushroom', 1, ['toadstool', 'button mushroom']], ['yeast', 1], ['mould', 1, ['mold', 'bread mould']], ['penicillium', 2], ['portobello', 2, ['portobello mushroom']], ['field mushroom', 2], ['puffball', 3], ['fly agaric', 3, ['amanita']], ['death cap', 3], ['shiitake', 3], ['oyster mushroom', 3], ['chanterelle', 3], ['truffle', 3], ['morel', 3], ['porcini', 3, ['cep', 'penny bun']], ['candida', 3], ['mildew', 3, ['powdery mildew']], ['honey fungus', 3], ['bracket fungus', 3], ['rust', 4], ['smut', 4], ['ergot', 4], ['cordyceps', 4], ['stinkhorn', 4], ['enoki', 4], ['saccharomyces', 4], ['aspergillus', 4], ['dry rot', 4]] },
    { s: 'Biology', q: 'Name an insect.', a: [
      ['ant', 1], ['bee', 1, ['honeybee', 'bumblebee']], ['wasp', 1], ['fly', 1, ['housefly']], ['butterfly', 1], ['moth', 1], ['beetle', 1], ['mosquito', 1], ['ladybird', 1, ['ladybug']], ['grasshopper', 2], ['dragonfly', 2], ['cricket', 2], ['cockroach', 2], ['flea', 2], ['louse', 2, ['lice', 'head lice']], ['aphid', 2, ['greenfly', 'blackfly']], ['midge', 2], ['earwig', 2], ['termite', 2], ['crane fly', 2, ['daddy long legs']], ['praying mantis', 3, ['mantis']], ['stick insect', 3], ['cicada', 3], ['firefly', 3], ['damselfly', 3], ['mayfly', 3], ['lacewing', 3], ['hoverfly', 3], ['bluebottle', 3], ['horsefly', 3, ['cleg']], ['hornet', 3], ['locust', 3], ['weevil', 3], ['bedbug', 3], ['silverfish', 3], ['stag beetle', 3], ['sawfly', 4], ['thrips', 4], ['water boatman', 4], ['pond skater', 4], ['froghopper', 4], ['katydid', 4]] },
    { s: 'Biology', q: 'Name a marsupial.', a: [
      ['kangaroo', 1, ['red kangaroo']], ['koala', 1, ['koala bear']], ['wallaby', 2], ['wombat', 2], ['tasmanian devil', 2], ['opossum', 2, ['possum']], ['bandicoot', 3], ['quokka', 3], ['sugar glider', 3], ['numbat', 3], ['bilby', 3], ['thylacine', 3, ['tasmanian tiger']], ['quoll', 4], ['tree kangaroo', 4], ['cuscus', 4], ['potoroo', 4], ['wallaroo', 4], ['bettong', 4], ['dunnart', 4], ['marsupial mole', 4]] },
    { s: 'Biology', q: 'Name a type of deer.', a: [
      ['red deer', 1], ['reindeer', 1, ['caribou']], ['fallow deer', 2], ['roe deer', 2], ['sika deer', 2, ['sika']], ['moose', 2, ['elk']], ['white-tailed deer', 3, ['whitetail']], ['muntjac', 3], ['irish elk', 3, ['giant deer']], ['chital', 3, ['axis deer', 'spotted deer']], ['wapiti', 4], ['water deer', 4], ['pudu', 4], ['sambar', 4], ['mule deer', 4], ['musk deer', 4], ['hog deer', 4], ['brocket', 4], ['marsh deer', 4]] },
    { s: 'Biology', q: 'Name a conifer or evergreen tree.', a: [
      ['pine', 1, ['scots pine']], ['spruce', 1, ['sitka spruce', 'norway spruce']], ['fir', 1, ['douglas fir']], ['christmas tree', 1], ['yew', 2], ['cedar', 2], ['cypress', 2, ['leylandii']], ['holly', 2], ['larch', 2], ['juniper', 3], ['redwood', 3, ['sequoia']], ['hemlock', 3], ['monkey puzzle', 3], ['laurel', 3], ['holm oak', 4], ['arbutus', 4, ['strawberry tree']], ['thuja', 4], ['lodgepole pine', 4], ['bristlecone pine', 4]] },
    { s: 'Biology', q: 'Name a mollusc.', a: [
      ['snail', 1], ['slug', 1], ['octopus', 1], ['squid', 1], ['mussel', 1], ['oyster', 1], ['clam', 2], ['cockle', 2], ['limpet', 2], ['whelk', 2], ['scallop', 2], ['cuttlefish', 2], ['periwinkle', 2, ['winkle']], ['nautilus', 3], ['razor clam', 3, ['razor shell']], ['abalone', 3], ['sea slug', 3], ['conch', 3], ['top shell', 3], ['cowrie', 3], ['dog whelk', 3], ['chiton', 4], ['giant squid', 4], ['nudibranch', 4], ['tusk shell', 4], ['sea hare', 4]] },
    { s: 'Biology', q: 'Name a crustacean.', a: [
      ['crab', 1, ['shore crab', 'edible crab']], ['lobster', 1], ['prawn', 1], ['shrimp', 1], ['barnacle', 2], ['woodlouse', 2, ['woodlice', 'slater']], ['crayfish', 2], ['krill', 2], ['langoustine', 2, ['dublin bay prawn', 'scampi']], ['hermit crab', 2], ['water flea', 3, ['daphnia']], ['copepod', 3], ['spider crab', 3], ['sandhopper', 3], ['freshwater shrimp', 3, ['gammarus']], ['pill bug', 3], ['fairy shrimp', 4], ['brine shrimp', 4, ['sea monkey']], ['isopod', 4], ['amphipod', 4], ['fish louse', 4]] },
    { s: 'Biology', q: 'Name a bird that cannot fly.', a: [
      ['ostrich', 1], ['penguin', 1], ['emu', 1], ['kiwi', 1], ['rhea', 2], ['cassowary', 2], ['dodo', 2], ['kakapo', 4], ['takahe', 4], ['moa', 4], ['elephant bird', 4], ['great auk', 4], ['steamer duck', 4], ['galapagos cormorant', 4, ['flightless cormorant']]] },
    { s: 'Biology', q: 'Name a rodent.', a: [
      ['mouse', 1], ['rat', 1], ['squirrel', 1, ['red squirrel', 'grey squirrel']], ['hamster', 1], ['guinea pig', 1], ['beaver', 2], ['porcupine', 2], ['gerbil', 2], ['chipmunk', 2], ['vole', 2], ['capybara', 2], ['chinchilla', 3], ['lemming', 3], ['dormouse', 3], ['groundhog', 3, ['woodchuck', 'marmot']], ['prairie dog', 3], ['gopher', 3], ['coypu', 3], ['muskrat', 3], ['agouti', 4], ['paca', 4], ['jerboa', 4], ['naked mole rat', 4], ['springhare', 4], ['degu', 4], ['cavy', 4], ['mara', 4]] },
    { s: 'Biology', q: 'Name a snake.', a: [
      ['cobra', 1, ['king cobra']], ['python', 1], ['anaconda', 1], ['rattlesnake', 1], ['boa constrictor', 1, ['boa']], ['viper', 2], ['adder', 2], ['mamba', 2, ['black mamba']], ['grass snake', 2], ['sea snake', 2], ['garter snake', 2], ['corn snake', 2], ['king snake', 3], ['coral snake', 3], ['copperhead', 3], ['cottonmouth', 3, ['water moccasin']], ['smooth snake', 3], ['taipan', 3], ['tree snake', 3], ['milk snake', 3], ['sidewinder', 3], ['boomslang', 4], ['bushmaster', 4], ['fer-de-lance', 4], ['krait', 4], ['gaboon viper', 4], ['hognose snake', 4], ['whip snake', 4], ['rat snake', 4]] },
    { s: 'Biology', q: 'Name a part of a tree.', a: [
      ['root', 1], ['trunk', 1], ['branch', 1], ['leaf', 1], ['bark', 1], ['twig', 2], ['bud', 2], ['crown', 2], ['canopy', 2], ['fruit', 2], ['seed', 2], ['flower', 2], ['stump', 2], ['sap', 2], ['tree ring', 3, ['ring', 'growth ring', 'annual ring']], ['heartwood', 3], ['sapwood', 3], ['cone', 3], ['acorn', 3], ['cambium', 3], ['knot', 3], ['blossom', 3], ['xylem', 4], ['phloem', 4], ['taproot', 4], ['root hair', 4], ['lenticel', 4], ['sucker', 4]] },
    { s: 'Biology', q: 'Name a part of a bird\'s body.', a: [
      ['beak', 1, ['bill']], ['wing', 1], ['feather', 1], ['tail', 1], ['claw', 1, ['talon']], ['eye', 1], ['leg', 1], ['foot', 1], ['head', 1], ['breast', 2], ['neck', 2], ['crest', 2], ['egg', 3], ['gizzard', 3], ['crop', 3], ['nostril', 3], ['toe', 2], ['back', 2], ['belly', 2], ['chest', 2], ['wishbone', 3], ['keel', 3], ['down', 3], ['syrinx', 4], ['cloaca', 4], ['preen gland', 4], ['primary feather', 4], ['wattle', 4], ['comb', 4]] },
    { s: 'Biology', q: 'Name a part of a fish.', a: [
      ['fin', 1], ['tail', 1], ['gill', 1], ['scale', 1], ['eye', 1], ['mouth', 1], ['dorsal fin', 2], ['pectoral fin', 2], ['pelvic fin', 2], ['anal fin', 2], ['tail fin', 2, ['caudal fin']], ['head', 2], ['skin', 2], ['body', 2], ['swim bladder', 3, ['air bladder']], ['lateral line', 3], ['gill cover', 3, ['operculum']], ['nostril', 3], ['backbone', 3, ['spine']], ['heart', 3], ['whiskers', 3, ['barbel']], ['teeth', 3, ['tooth']], ['adipose fin', 4], ['gill raker', 4], ['fin ray', 4], ['slime', 4, ['mucus']], ['roe', 4]] },
    { s: 'Biology', q: 'Name a type of whale.', a: [
      ['blue whale', 1], ['humpback whale', 1, ['humpback']], ['killer whale', 1, ['orca']], ['sperm whale', 1], ['minke whale', 2, ['minke']], ['fin whale', 2], ['beluga', 2, ['white whale']], ['narwhal', 2], ['pilot whale', 2], ['right whale', 2], ['sei whale', 3], ['bowhead whale', 3, ['bowhead']], ['grey whale', 3, ['gray whale']], ['bryde\'s whale', 3], ['beaked whale', 3], ['pygmy sperm whale', 4], ['false killer whale', 4], ['melon-headed whale', 4], ['cuvier\'s beaked whale', 4]] },
    { s: 'Biology', q: 'Name a seabird or waterbird.', a: [
      ['swan', 1, ['mute swan', 'whooper swan']], ['duck', 1, ['mallard']], ['goose', 1, ['brent goose']], ['seagull', 1, ['gull']], ['penguin', 1], ['heron', 2], ['cormorant', 2], ['puffin', 2], ['gannet', 2], ['pelican', 2], ['flamingo', 2], ['albatross', 2], ['kingfisher', 2], ['moorhen', 2], ['coot', 2], ['tern', 3], ['grebe', 3], ['guillemot', 3], ['razorbill', 3], ['curlew', 3], ['oystercatcher', 3], ['fulmar', 3], ['shag', 3], ['egret', 3], ['stork', 3], ['crane', 3], ['kittiwake', 3], ['sandpiper', 3], ['plover', 3], ['storm petrel', 4], ['shearwater', 4], ['skua', 4], ['diver', 4, ['loon']], ['dipper', 4], ['avocet', 4], ['bittern', 4], ['spoonbill', 4]] },
    { s: 'Biology', q: 'Name a tree that grows fruit.', a: [
      ['apple', 1, ['apple tree']], ['pear', 1], ['plum', 1], ['cherry', 1], ['orange', 1, ['orange tree']], ['lemon', 1], ['peach', 2], ['apricot', 2], ['fig', 2], ['lime', 2], ['olive', 2], ['mango', 2], ['coconut', 2, ['coconut palm']], ['date palm', 2, ['date']], ['pomegranate', 3], ['mulberry', 3], ['quince', 3], ['grapefruit', 3], ['damson', 3], ['nectarine', 3], ['avocado', 3], ['medlar', 3], ['mandarin', 3, ['clementine', 'tangerine', 'satsuma']], ['crab apple', 3], ['walnut', 3], ['almond', 3], ['chestnut', 3], ['persimmon', 4], ['papaya', 4], ['lychee', 4], ['guava', 4], ['cashew', 4], ['cacao', 4, ['cocoa']], ['jackfruit', 4], ['greengage', 4], ['kumquat', 4], ['bergamot', 4]] },
    { s: 'Biology', q: 'Name a mammal native to Africa.', a: [
      ['lion', 1], ['elephant', 1, ['african elephant']], ['giraffe', 1], ['zebra', 1], ['hippo', 1, ['hippopotamus']], ['rhino', 1, ['rhinoceros']], ['cheetah', 2], ['leopard', 2], ['gorilla', 2], ['buffalo', 2, ['cape buffalo']], ['hyena', 2], ['wildebeest', 2, ['gnu']], ['antelope', 2], ['gazelle', 2], ['meerkat', 2], ['warthog', 2], ['baboon', 2], ['chimpanzee', 2, ['chimp']], ['monkey', 2], ['impala', 3], ['springbok', 3], ['kudu', 3], ['eland', 3], ['aardvark', 3], ['lemur', 3], ['mongoose', 3], ['jackal', 3], ['okapi', 3], ['serval', 3], ['bush baby', 3], ['pangolin', 4], ['bongo', 4], ['oryx', 4], ['hyrax', 4], ['aardwolf', 4], ['bonobo', 4], ['fennec fox', 4], ['dik-dik', 4], ['wild dog', 4], ['mandrill', 4]] },
    { s: 'Chemistry', q: 'Name an element whose name begins with A.', a: [
      ['aluminium', 1, ['aluminum']], ['argon', 1], ['arsenic', 1], ['antimony', 3], ['astatine', 3], ['actinium', 4], ['americium', 3]] },
    { s: 'Chemistry', q: 'Name an element whose name begins with B.', a: [
      ['beryllium', 1], ['boron', 1], ['bromine', 1], ['barium', 2], ['bismuth', 3], ['berkelium', 4], ['bohrium', 4]] },
    { s: 'Chemistry', q: 'Name an element whose name begins with C.', a: [
      ['carbon', 1], ['chlorine', 1], ['calcium', 1], ['chromium', 2], ['cobalt', 2], ['copper', 1], ['cadmium', 2], ['caesium', 3, ['cesium']], ['cerium', 3], ['curium', 3], ['californium', 3], ['copernicium', 4]] },
    { s: 'Chemistry', q: 'Name an element whose name begins with M.', a: [
      ['magnesium', 1], ['manganese', 1], ['molybdenum', 3], ['mercury', 1], ['mendelevium', 4], ['meitnerium', 4], ['moscovium', 4]] },
    { s: 'Chemistry', q: 'Name an element whose name begins with N.', a: [
      ['nitrogen', 1], ['neon', 1], ['nickel', 1], ['niobium', 3], ['neodymium', 3], ['neptunium', 4], ['nobelium', 4], ['nihonium', 4]] },
    { s: 'Chemistry', q: 'Name an element whose name begins with P.', a: [
      ['phosphorus', 1], ['potassium', 1], ['palladium', 3], ['praseodymium', 4], ['promethium', 4], ['platinum', 1], ['polonium', 3], ['protactinium', 4], ['plutonium', 2]] },
    { s: 'Chemistry', q: 'Name an element whose name begins with S.', a: [
      ['sodium', 1], ['silicon', 1], ['sulfur', 1, ['sulphur']], ['scandium', 3], ['selenium', 3], ['strontium', 3], ['silver', 1], ['samarium', 4], ['seaborgium', 4]] },
    { s: 'Chemistry', q: 'Name an element whose name begins with T.', a: [
      ['titanium', 1], ['technetium', 3], ['tin', 1], ['tellurium', 3], ['terbium', 4], ['thulium', 4], ['tantalum', 3], ['tungsten', 1], ['thallium', 3], ['thorium', 3], ['tennessine', 4]] },
    { s: 'Chemistry', q: 'Name an element whose name begins with a vowel.', a: [
      ['oxygen', 1], ['aluminium', 1, ['aluminum']], ['argon', 2], ['iron', 1], ['arsenic', 2], ['indium', 4], ['antimony', 3], ['iodine', 2], ['europium', 3], ['erbium', 4], ['osmium', 3], ['iridium', 3], ['astatine', 3], ['actinium', 4], ['uranium', 1], ['americium', 3], ['einsteinium', 3], ['oganesson', 4]] },
    { s: 'Chemistry', q: 'Name an element whose name ends in -ium.', a: [
      ['helium', 1], ['lithium', 1], ['beryllium', 2], ['sodium', 1], ['magnesium', 1], ['aluminium', 1, ['aluminum']], ['potassium', 1], ['calcium', 1], ['scandium', 3], ['titanium', 2], ['vanadium', 3], ['chromium', 2], ['gallium', 3], ['germanium', 3], ['selenium', 3], ['rubidium', 3], ['strontium', 3], ['yttrium', 3], ['zirconium', 3], ['niobium', 3], ['technetium', 3], ['ruthenium', 4], ['rhodium', 3], ['palladium', 3], ['cadmium', 2], ['indium', 4], ['tellurium', 3], ['caesium', 3, ['cesium']], ['barium', 2], ['cerium', 3], ['praseodymium', 4], ['neodymium', 3], ['promethium', 4], ['samarium', 4], ['europium', 3], ['gadolinium', 4], ['terbium', 4], ['dysprosium', 4], ['holmium', 4], ['erbium', 4], ['thulium', 4], ['ytterbium', 4], ['lutetium', 4], ['hafnium', 4], ['rhenium', 4], ['osmium', 3], ['iridium', 3], ['thallium', 3], ['polonium', 3], ['francium', 3], ['radium', 2], ['actinium', 4], ['thorium', 3], ['protactinium', 4], ['uranium', 1], ['neptunium', 4], ['plutonium', 2], ['americium', 3], ['curium', 3], ['berkelium', 4], ['californium', 3], ['einsteinium', 3], ['fermium', 4], ['mendelevium', 4], ['nobelium', 4], ['lawrencium', 4], ['rutherfordium', 4], ['dubnium', 4], ['seaborgium', 4], ['bohrium', 4], ['hassium', 4], ['meitnerium', 4], ['darmstadtium', 4], ['roentgenium', 4], ['copernicium', 4], ['nihonium', 4], ['flerovium', 4], ['moscovium', 4], ['livermorium', 4]] },
    { s: 'Chemistry', q: 'Name an element that is radioactive.', a: [
      ['technetium', 3], ['promethium', 4], ['polonium', 2], ['astatine', 3], ['radon', 2], ['francium', 3], ['radium', 1], ['actinium', 4], ['thorium', 2], ['protactinium', 4], ['uranium', 1], ['neptunium', 3], ['plutonium', 1], ['americium', 3], ['curium', 3], ['berkelium', 4], ['californium', 3], ['einsteinium', 3], ['fermium', 4], ['mendelevium', 4], ['nobelium', 4], ['lawrencium', 4], ['rutherfordium', 4], ['dubnium', 4], ['seaborgium', 4], ['bohrium', 4], ['hassium', 4], ['meitnerium', 4], ['darmstadtium', 4], ['roentgenium', 4], ['copernicium', 4], ['nihonium', 4], ['flerovium', 4], ['moscovium', 4], ['livermorium', 4], ['tennessine', 4], ['oganesson', 4]] },
    { s: 'Chemistry', q: 'Name a metal.', a: [
      ['lithium', 1], ['beryllium', 2], ['sodium', 1], ['magnesium', 1], ['aluminium', 1, ['aluminum']], ['potassium', 1], ['calcium', 1], ['scandium', 3], ['titanium', 2], ['vanadium', 3], ['chromium', 2], ['manganese', 2], ['iron', 1], ['cobalt', 2], ['nickel', 2], ['copper', 1], ['zinc', 1], ['gallium', 3], ['germanium', 3], ['rubidium', 3], ['strontium', 3], ['yttrium', 3], ['zirconium', 3], ['niobium', 3], ['molybdenum', 3], ['technetium', 3], ['ruthenium', 4], ['rhodium', 3], ['palladium', 3], ['silver', 1], ['cadmium', 2], ['indium', 4], ['tin', 1], ['antimony', 3], ['caesium', 3, ['cesium']], ['barium', 2], ['lanthanum', 4], ['cerium', 3], ['praseodymium', 4], ['neodymium', 3], ['promethium', 4], ['samarium', 4], ['europium', 3], ['gadolinium', 4], ['terbium', 4], ['dysprosium', 4], ['holmium', 4], ['erbium', 4], ['thulium', 4], ['ytterbium', 4], ['lutetium', 4], ['hafnium', 4], ['tantalum', 3], ['tungsten', 2], ['rhenium', 4], ['osmium', 3], ['iridium', 3], ['platinum', 2], ['gold', 1], ['mercury', 1], ['thallium', 3], ['lead', 1], ['bismuth', 3], ['polonium', 3], ['astatine', 3], ['francium', 3], ['radium', 2], ['actinium', 4], ['thorium', 3], ['protactinium', 4], ['uranium', 1], ['neptunium', 4], ['plutonium', 2], ['americium', 3], ['curium', 3], ['berkelium', 4], ['californium', 3], ['einsteinium', 3], ['fermium', 4], ['mendelevium', 4], ['nobelium', 4], ['lawrencium', 4], ['rutherfordium', 4], ['dubnium', 4], ['seaborgium', 4], ['bohrium', 4], ['hassium', 4], ['meitnerium', 4], ['darmstadtium', 4], ['roentgenium', 4], ['copernicium', 4], ['nihonium', 4], ['flerovium', 4], ['moscovium', 4], ['livermorium', 4], ['tennessine', 4], ['oganesson', 4]] },
    { s: 'Chemistry', q: 'Name a type of mixture.', a: [
      ['solution', 1], ['alloy', 1], ['suspension', 2], ['colloid', 2], ['emulsion', 2], ['foam', 3], ['aerosol', 3], ['gel', 3], ['homogeneous mixture', 3, ['homogeneous']], ['heterogeneous mixture', 3, ['heterogeneous']], ['sol', 4], ['slurry', 4], ['amalgam', 4]] },
    { s: 'Chemistry', q: 'Name a type of chemical reaction.', a: [
      ['combustion', 1, ['burning']], ['neutralisation', 1, ['neutralization']], ['oxidation', 1], ['reduction', 2], ['decomposition', 2], ['displacement', 2, ['single displacement']], ['precipitation', 2], ['redox', 2], ['synthesis', 2, ['combination']], ['fermentation', 2], ['respiration', 2], ['photosynthesis', 2], ['corrosion', 2, ['rusting']], ['exothermic', 2], ['endothermic', 2], ['addition', 3], ['substitution', 3], ['polymerisation', 3, ['polymerization']], ['hydrolysis', 3], ['esterification', 3], ['cracking', 3], ['thermal decomposition', 3], ['electrolysis', 3], ['acid-base', 3, ['acid base']], ['reversible', 3], ['saponification', 4], ['condensation', 4], ['hydrogenation', 4], ['double displacement', 4], ['elimination', 4], ['halogenation', 4], ['dehydration', 4]] },
    { s: 'Chemistry', q: 'Name a compound that is a gas at room temperature.', a: [
      ['carbon dioxide', 1, ['CO2']], ['carbon monoxide', 1], ['methane', 1, ['CH4']], ['ammonia', 2, ['NH3']], ['sulfur dioxide', 2, ['sulphur dioxide', 'SO2']], ['propane', 2], ['butane', 2], ['nitrogen dioxide', 3, ['NO2']], ['nitric oxide', 3, ['nitrogen monoxide']], ['nitrous oxide', 3, ['laughing gas', 'N2O']], ['hydrogen chloride', 3, ['HCl']], ['hydrogen sulfide', 3, ['hydrogen sulphide', 'H2S']], ['ethane', 3], ['ethene', 3, ['ethylene']], ['ethyne', 3, ['acetylene']], ['phosphine', 4], ['hydrogen bromide', 4], ['silane', 4], ['chloromethane', 4, ['methyl chloride']], ['methanal', 4, ['formaldehyde']], ['chlorine dioxide', 4], ['phosgene', 4], ['hydrogen iodide', 4], ['arsine', 4]] },
    { s: 'Chemistry', q: 'Name a type of fire extinguisher.', a: [
      ['water', 1], ['foam', 1], ['carbon dioxide', 1, ['CO2']], ['dry powder', 2, ['powder', 'ABC powder', 'dry chemical']], ['fire blanket', 2], ['wet chemical', 3], ['sand', 3, ['sand bucket']], ['halon', 4], ['water mist', 4], ['clean agent', 4]] },
    { s: 'Chemistry', q: 'Name a colour that universal indicator can turn.', a: [
      ['red', 1], ['green', 1], ['blue', 1], ['purple', 1, ['violet']], ['orange', 2], ['yellow', 2], ['indigo', 3], ['dark blue', 3, ['navy']], ['dark green', 4], ['dark purple', 4]] },
    { s: 'Chemistry', q: 'Name a number prefix used in chemical names (like di- in carbon dioxide).', a: [
      ['mono', 1], ['di', 1], ['tri', 1], ['tetra', 2], ['penta', 2], ['hexa', 2], ['hepta', 3], ['octa', 3], ['nona', 3], ['deca', 3], ['undeca', 4], ['dodeca', 4]] },
    { s: 'Chemistry', q: 'Name a fuel used in vehicles.', a: [
      ['petrol', 1, ['gasoline', 'gas']], ['diesel', 1], ['electricity', 1, ['electric', 'battery']], ['hydrogen', 2], ['LPG', 2, ['liquefied petroleum gas', 'autogas']], ['biodiesel', 2], ['biofuel', 2], ['ethanol', 2, ['bioethanol', 'E85']], ['natural gas', 3, ['CNG', 'compressed natural gas']], ['kerosene', 3, ['jet fuel', 'aviation fuel']], ['propane', 3], ['methanol', 4], ['coal', 4], ['fuel oil', 4, ['heavy fuel oil']], ['avgas', 4], ['ammonia', 4]] },
    { s: 'Chemistry', q: 'Name a type of variable in an experiment.', a: [
      ['independent', 1, ['independent variable']], ['dependent', 1, ['dependent variable']], ['control', 1, ['controlled', 'controlled variable', 'control variable']], ['constant', 2], ['confounding', 3, ['extraneous', 'lurking']], ['categorical', 3, ['qualitative']], ['continuous', 3], ['discrete', 3], ['quantitative', 3, ['numerical']], ['nominal', 4], ['ordinal', 4], ['interval', 4], ['moderator', 4], ['mediator', 4]] },
    { s: 'Chemistry', q: 'Name a poisonous gas.', a: [
      ['carbon monoxide', 1], ['chlorine', 1], ['ammonia', 2], ['hydrogen sulfide', 2, ['hydrogen sulphide']], ['sulfur dioxide', 2, ['sulphur dioxide']], ['carbon dioxide', 2], ['nitrogen dioxide', 3], ['hydrogen cyanide', 3], ['hydrogen chloride', 3], ['mustard gas', 3], ['tear gas', 3], ['ozone', 3], ['radon', 3], ['fluorine', 3], ['sarin', 4, ['nerve gas']], ['phosgene', 4], ['phosphine', 4], ['arsine', 4], ['nitric oxide', 4, ['nitrogen monoxide']], ['hydrogen fluoride', 4], ['formaldehyde', 4, ['methanal']], ['chlorine dioxide', 4]] },
    { s: 'Chemistry', q: 'Name a flammable gas.', a: [
      ['hydrogen', 1], ['methane', 1], ['propane', 1], ['butane', 1], ['natural gas', 2], ['LPG', 2], ['ethyne', 2, ['acetylene']], ['carbon monoxide', 2], ['ethene', 3, ['ethylene']], ['ethane', 3], ['hydrogen sulfide', 3, ['hydrogen sulphide']], ['biogas', 3], ['ammonia', 4], ['town gas', 4, ['coal gas']], ['syngas', 4], ['phosphine', 4], ['silane', 4]] },
    { s: 'Chemistry', q: 'Name an acid found in food, drink or the human body.', a: [
      ['citric acid', 1, ['citric']], ['ethanoic acid', 1, ['acetic acid', 'ethanoic', 'acetic']], ['lactic acid', 2, ['lactic']], ['carbonic acid', 2, ['carbonic']], ['ascorbic acid', 2, ['ascorbic']], ['hydrochloric acid', 2, ['hydrochloric', 'gastric acid', 'stomach acid']], ['malic acid', 3, ['malic']], ['tartaric acid', 3, ['tartaric']], ['phosphoric acid', 3, ['phosphoric']], ['methanoic acid', 3, ['formic acid', 'methanoic', 'formic']], ['oxalic acid', 3, ['oxalic', 'ethanedioic acid']], ['benzoic acid', 3, ['benzoic']], ['amino acid', 3, ['amino acids']], ['fatty acid', 3, ['fatty acids']], ['sorbic acid', 4], ['tannic acid', 4, ['tannic']], ['folic acid', 4, ['folic']], ['uric acid', 4, ['uric']], ['nucleic acid', 4, ['nucleic acids']], ['butanoic acid', 4, ['butyric acid']], ['oleic acid', 4], ['linoleic acid', 4], ['glutamic acid', 4]] },
    { s: 'Chemistry', q: 'Name a product of burning a fuel.', a: [
      ['carbon dioxide', 1, ['CO2']], ['water', 1, ['steam', 'water vapour', 'water vapor']], ['heat', 1, ['energy']], ['carbon monoxide', 2], ['soot', 2, ['carbon']], ['light', 2], ['smoke', 2], ['ash', 2], ['sulfur dioxide', 3, ['sulphur dioxide']], ['nitrogen oxides', 3, ['nitrogen dioxide', 'NOx']], ['particulates', 3, ['particulate matter']], ['unburnt hydrocarbons', 4, ['unburned hydrocarbons']]] },
    { s: 'Chemistry', q: 'Name a physical property of a substance.', a: [
      ['melting point', 1], ['boiling point', 1], ['colour', 1, ['color']], ['density', 2], ['solubility', 2], ['hardness', 2], ['conductivity', 2, ['electrical conductivity', 'thermal conductivity']], ['state', 2, ['state of matter']], ['odour', 2, ['smell', 'odor']], ['mass', 2], ['lustre', 3, ['shininess', 'luster']], ['malleability', 3], ['ductility', 3], ['magnetism', 3], ['viscosity', 3], ['brittleness', 3], ['volume', 3], ['texture', 3], ['transparency', 3], ['freezing point', 3], ['opacity', 4], ['specific heat capacity', 4], ['vapour pressure', 4], ['crystal structure', 4]] },
    { s: 'Chemistry', q: 'Name a property of metals.', a: [
      ['shiny', 1, ['lustrous', 'shininess', 'lustre']], ['strong', 1, ['strength']], ['conducts electricity', 1, ['electrical conductor', 'good conductor of electricity', 'conductive']], ['conducts heat', 1, ['thermal conductor', 'good conductor of heat']], ['hard', 2], ['malleable', 2, ['malleability']], ['ductile', 2, ['ductility']], ['solid', 2, ['solid at room temperature']], ['high melting point', 2], ['dense', 2, ['high density', 'density']], ['sonorous', 3, ['rings when struck']], ['magnetic', 3], ['high boiling point', 3], ['forms positive ions', 3, ['loses electrons']], ['reacts with acids', 3], ['opaque', 4], ['tensile strength', 4], ['forms basic oxides', 4]] },
    { s: 'Chemistry', q: 'Name a sign that a chemical reaction has taken place.', a: [
      ['colour change', 1, ['color change']], ['bubbles', 1, ['gas produced', 'fizzing', 'effervescence', 'gas given off']], ['temperature change', 1, ['heat', 'gets hot', 'gets cold']], ['precipitate', 2, ['solid forms', 'cloudiness', 'cloudy']], ['light', 2, ['flame', 'glowing']], ['smell', 2, ['new smell', 'odour']], ['sound', 3, ['explosion', 'bang']], ['smoke', 3], ['solid disappears', 3, ['dissolving']], ['new substance formed', 4, ['new substance']]] },
    { s: 'Chemistry', q: 'Name a gemstone.', a: [
      ['diamond', 1], ['ruby', 1], ['emerald', 1], ['sapphire', 1], ['amethyst', 2], ['topaz', 2], ['opal', 2], ['garnet', 2], ['pearl', 2], ['jade', 2], ['turquoise', 2], ['aquamarine', 3], ['peridot', 3], ['quartz', 3], ['agate', 3], ['onyx', 3], ['amber', 3], ['citrine', 3], ['moonstone', 3], ['lapis lazuli', 3, ['lapis']], ['jasper', 3], ['tanzanite', 4], ['tourmaline', 4], ['zircon', 4], ['spinel', 4], ['alexandrite', 4], ['bloodstone', 4], ['jet', 4], ['coral', 4], ['obsidian', 4]] },
    { s: 'Chemistry', q: 'Name a metal used in coins or jewellery.', a: [
      ['gold', 1], ['silver', 1], ['copper', 1], ['platinum', 2], ['bronze', 2], ['brass', 2], ['steel', 2, ['stainless steel']], ['nickel', 2], ['zinc', 3], ['aluminium', 3, ['aluminum']], ['titanium', 3], ['tin', 3], ['palladium', 3], ['rhodium', 4], ['cupronickel', 4, ['copper-nickel']], ['white gold', 3], ['rose gold', 3], ['sterling silver', 3], ['pewter', 4], ['nickel silver', 4]] },
    { s: 'Chemistry', q: 'Name a chemical you would find in a household cleaning cupboard.', a: [
      ['bleach', 1], ['washing-up liquid', 1, ['washing up liquid', 'dish soap', 'detergent']], ['soap', 1], ['vinegar', 2], ['baking soda', 2, ['bicarbonate of soda', 'sodium bicarbonate']], ['ammonia', 2], ['disinfectant', 2], ['washing powder', 2, ['laundry detergent', 'washing liquid']], ['oven cleaner', 3], ['drain cleaner', 3, ['drain unblocker']], ['limescale remover', 3, ['descaler']], ['toilet cleaner', 3], ['window cleaner', 3, ['glass cleaner']], ['fabric softener', 3], ['caustic soda', 3, ['sodium hydroxide', 'lye']], ['white spirit', 4], ['methylated spirits', 4], ['citric acid', 4], ['borax', 4], ['hydrogen peroxide', 4]] },
    { s: 'Chemistry', q: 'Name a compound by its everyday name.', a: [
      ['salt', 1, ['table salt']], ['water', 1], ['sugar', 1], ['baking soda', 2, ['bicarbonate of soda']], ['chalk', 2], ['bleach', 2], ['vinegar', 2], ['limestone', 2], ['rust', 2], ['marble', 3], ['quicklime', 3], ['slaked lime', 3], ['washing soda', 3], ['caustic soda', 3, ['lye']], ['laughing gas', 3], ['dry ice', 3], ['lime water', 3, ['limewater']], ['plaster of Paris', 3], ['epsom salts', 4, ['epsom salt']], ['bluestone', 4], ['brine', 4], ['sand', 4, ['silica']], ['fool\'s gold', 4]] },
    { s: 'Chemistry', q: 'Name a gas used in everyday life.', a: [
      ['oxygen', 1], ['helium', 1], ['carbon dioxide', 1], ['natural gas', 2], ['hydrogen', 2], ['nitrogen', 2], ['propane', 2], ['butane', 2], ['methane', 2], ['chlorine', 2], ['neon', 3], ['argon', 3], ['ammonia', 3], ['LPG', 3], ['nitrous oxide', 3, ['laughing gas']], ['ethyne', 4, ['acetylene']], ['krypton', 4], ['xenon', 4], ['ozone', 4], ['ethene', 4]] },
    { s: 'Chemistry', q: 'Name a colour seen in a flame test.', a: [
      ['yellow', 1], ['orange', 1], ['red', 1], ['green', 1], ['blue', 2], ['lilac', 2, ['purple', 'violet', 'pink']], ['crimson', 3], ['brick red', 3], ['blue-green', 3, ['blue green', 'turquoise']], ['apple green', 3], ['golden yellow', 3, ['gold']], ['white', 4], ['carmine', 4], ['yellow-green', 4]] },
    { s: 'Chemistry', q: 'Name a substance in the kitchen that is acidic.', a: [
      ['vinegar', 1], ['lemon juice', 1, ['lemon']], ['orange juice', 2, ['orange']], ['tomato', 2, ['tomatoes', 'tomato ketchup', 'ketchup']], ['coffee', 2], ['tea', 3], ['cola', 2, ['coca-cola', 'fizzy drink', 'fizzy drinks', 'soft drink']], ['lime juice', 2, ['lime']], ['apple', 3, ['apple juice']], ['grapefruit', 3], ['yoghurt', 3, ['yogurt']], ['buttermilk', 3], ['wine', 3], ['pickles', 3, ['pickle', 'pickled onions']], ['sauerkraut', 4], ['sour milk', 4], ['grapes', 4, ['grape juice']], ['rhubarb', 4], ['pineapple', 4, ['pineapple juice']], ['strawberries', 4]] },
    { s: 'Chemistry', q: 'Name a substance in the home that is alkaline.', a: [
      ['soap', 1], ['bleach', 1], ['baking soda', 1, ['bicarbonate of soda', 'sodium bicarbonate']], ['toothpaste', 2], ['ammonia', 2], ['washing powder', 2, ['laundry detergent', 'washing liquid']], ['oven cleaner', 2], ['drain cleaner', 3], ['antacid', 2, ['indigestion tablet', 'milk of magnesia', 'gaviscon']], ['shampoo', 3], ['hand wash', 3, ['handwash', 'hand soap']], ['washing-up liquid', 3, ['washing up liquid', 'dish soap']], ['caustic soda', 3, ['sodium hydroxide', 'lye']], ['lime', 3, ['limewater', 'lime water']], ['egg white', 4], ['borax', 4], ['dishwasher tablet', 4], ['window cleaner', 4], ['wood ash', 4]] },
    { s: 'Chemistry', q: 'Name a material used to make a kitchen pot, pan or cutlery.', a: [
      ['stainless steel', 1, ['steel']], ['aluminium', 1, ['aluminum']], ['copper', 1], ['iron', 2, ['cast iron']], ['non-stick', 2, ['non stick', 'teflon', 'ptfe']], ['glass', 2], ['ceramic', 2, ['pottery', 'earthenware']], ['silver', 2], ['wood', 2], ['plastic', 2], ['silicone', 3], ['enamel', 3], ['titanium', 3], ['pyrex', 3], ['stoneware', 3], ['carbon steel', 4], ['clay', 3], ['bamboo', 3], ['nickel silver', 4], ['tin', 4]] },
    { s: 'Chemistry', q: 'Name a colour of a chemical solid or solution seen in the laboratory.', a: [
      ['blue', 1], ['white', 1], ['green', 1], ['black', 1], ['brown', 2], ['yellow', 2], ['orange', 2], ['red', 2], ['purple', 2, ['violet']], ['pink', 3], ['grey', 3, ['gray']], ['silver', 3], ['colourless', 3, ['colorless', 'clear']], ['cream', 4], ['lilac', 4], ['turquoise', 4]] },
    { s: 'Chemistry', q: 'Name a type of water.', a: [
      ['tap water', 1, ['tap']], ['rain water', 1, ['rainwater', 'rain']], ['sea water', 1, ['seawater', 'salt water', 'sea', 'saltwater']], ['bottled water', 2, ['bottled']], ['hard water', 2, ['hard']], ['soft water', 2, ['soft']], ['distilled water', 2, ['distilled']], ['fresh water', 2, ['freshwater', 'fresh']], ['spring water', 2, ['spring']], ['mineral water', 2, ['mineral']], ['drinking water', 2, ['drinking']], ['river water', 3, ['river']], ['deionised water', 3, ['deionized water', 'deionised', 'deionized']], ['groundwater', 3, ['ground water']], ['waste water', 3, ['wastewater', 'sewage']], ['sparkling water', 3, ['sparkling']], ['brackish water', 4, ['brackish']], ['heavy water', 4], ['grey water', 4, ['greywater', 'gray water']], ['lime water', 4, ['limewater']]] },
    { s: 'Physics', q: 'Name a type of power station.', a: [
      ['coal', 1, ['coal-fired', 'coal fired']], ['nuclear', 1], ['wind', 1, ['wind farm']], ['solar', 1, ['solar farm', 'solar power']], ['hydroelectric', 1, ['hydro', 'hydropower', 'hydro-electric']], ['gas', 2, ['natural gas', 'gas-fired']], ['oil', 2, ['oil-fired']], ['peat', 2, ['turf']], ['tidal', 2, ['tidal barrage']], ['wave', 2, ['wave power']], ['geothermal', 3], ['biomass', 3, ['wood', 'wood chip']], ['diesel', 3], ['pumped storage', 3, ['pumped hydro']], ['waste', 4, ['waste to energy', 'incinerator']], ['biogas', 4]] },
    { s: 'Physics', q: 'Name a type of motion.', a: [
      ['linear', 1, ['straight line', 'straight-line', 'rectilinear']], ['circular', 1], ['rotational', 1, ['rotation', 'spinning']], ['vibration', 2, ['vibrational', 'vibrating']], ['oscillation', 2, ['oscillating']], ['falling', 2, ['free fall']], ['projectile', 2, ['projectile motion']], ['random', 3], ['periodic', 3], ['orbital', 3, ['orbit']], ['uniform', 3, ['constant velocity', 'constant speed']], ['accelerated', 3, ['acceleration', 'uniform acceleration']], ['pendulum', 3, ['swinging']], ['simple harmonic', 4, ['SHM', 'simple harmonic motion']], ['Brownian', 4, ['brownian motion']], ['curvilinear', 4]] },
    { s: 'Physics', q: 'Name a unit of pressure.', a: [
      ['pascal', 1, ['Pa']], ['bar', 1], ['atmosphere', 2, ['atm']], ['psi', 2, ['pounds per square inch', 'pound per square inch']], ['millibar', 2, ['mbar', 'mb']], ['kilopascal', 2, ['kPa']], ['hectopascal', 3, ['hPa']], ['newton per square metre', 3, ['N/m2', 'N/m^2', 'newtons per square metre']], ['torr', 4], ['millimetre of mercury', 4, ['mmHg', 'mm of mercury']], ['megapascal', 4, ['MPa']]] },
    { s: 'Physics', q: 'Name a unit of power.', a: [
      ['watt', 1, ['W']], ['kilowatt', 1, ['kW']], ['megawatt', 2, ['MW']], ['horsepower', 2, ['hp', 'horse power']], ['gigawatt', 3, ['GW']], ['milliwatt', 3], ['joule per second', 3, ['J/s', 'joules per second']], ['terawatt', 4, ['TW']], ['BTU per hour', 4, ['BTU/h', 'btu/hr']]] },
    { s: 'Physics', q: 'Name a type or size of battery.', a: [
      ['AA', 1], ['AAA', 1], ['alkaline', 1], ['9 volt', 1, ['9V', 'PP3', '9-volt']], ['button cell', 2, ['coin cell', 'watch battery', 'coin battery']], ['rechargeable', 2], ['lithium-ion', 2, ['lithium ion', 'Li-ion', 'lithium']], ['C', 2, ['C cell']], ['D', 2, ['D cell']], ['car battery', 2, ['lead-acid', 'lead acid']], ['zinc-carbon', 3, ['zinc carbon', 'carbon-zinc', 'dry cell']], ['nickel-metal hydride', 3, ['NiMH', 'nickel metal hydride']], ['nickel-cadmium', 3, ['NiCd', 'nicad', 'nickel cadmium']], ['CR2032', 3, ['2032']], ['lithium polymer', 4, ['LiPo', 'Li-Po']], ['mercury cell', 4], ['silver oxide', 4], ['solid-state', 4, ['solid state']]] },
    { s: 'Physics', q: 'Name a part of an aeroplane.', a: [
      ['wing', 1], ['engine', 1], ['tail', 1], ['cockpit', 1, ['flight deck']], ['fuselage', 2, ['body']], ['window', 2], ['landing gear', 2, ['undercarriage', 'wheels']], ['door', 2], ['seat', 2], ['nose', 2], ['propeller', 3], ['cabin', 3], ['rudder', 3], ['flap', 3, ['flaps']], ['aileron', 3], ['elevator', 3], ['fin', 3, ['vertical stabiliser', 'vertical stabilizer']], ['jet engine', 3, ['turbine']], ['cargo hold', 3, ['hold']], ['slat', 4, ['slats']], ['spoiler', 4], ['black box', 4, ['flight recorder']], ['winglet', 4], ['tailplane', 4, ['horizontal stabiliser', 'horizontal stabilizer']], ['fuel tank', 4]] },
    { s: 'Physics', q: 'Name a part of a bicycle.', a: [
      ['wheel', 1], ['pedal', 1], ['chain', 1], ['handlebars', 1, ['handlebar']], ['saddle', 1, ['seat']], ['brake', 1], ['tyre', 1, ['tire']], ['frame', 2], ['spoke', 2], ['gear', 2, ['gears', 'derailleur']], ['bell', 2], ['light', 2, ['lamp']], ['mudguard', 2, ['fender']], ['reflector', 2], ['fork', 3], ['crank', 3, ['crankset']], ['sprocket', 3, ['chainring', 'cog']], ['hub', 3], ['rim', 3], ['inner tube', 3, ['tube']], ['valve', 3], ['kickstand', 3, ['stand']], ['brake lever', 3], ['stem', 4], ['bottom bracket', 4], ['bearings', 4, ['ball bearings', 'bearing']], ['seat post', 4, ['seatpost']], ['cassette', 4]] },
    { s: 'Physics', q: 'Name a part of a car.', a: [
      ['wheel', 1], ['engine', 1], ['door', 1], ['window', 1], ['steering wheel', 1], ['seat', 1], ['tyre', 1, ['tire']], ['brake', 1, ['brakes']], ['windscreen', 1, ['windshield']], ['boot', 2, ['trunk']], ['bonnet', 2, ['hood']], ['bumper', 2], ['headlight', 2, ['headlamp', 'lights']], ['gearstick', 2, ['gear stick', 'gear lever', 'gearbox', 'gear shift']], ['clutch', 2], ['accelerator', 2, ['gas pedal', 'throttle']], ['seatbelt', 2, ['seat belt']], ['airbag', 2, ['air bag']], ['wiper', 2, ['windscreen wiper', 'wipers']], ['mirror', 2, ['wing mirror', 'rear view mirror', 'rear-view mirror']], ['radiator', 3], ['battery', 3], ['exhaust', 3, ['exhaust pipe', 'silencer', 'muffler']], ['dashboard', 3], ['axle', 3], ['suspension', 3], ['spark plug', 3], ['fuel tank', 3, ['petrol tank']], ['handbrake', 3, ['parking brake']], ['speedometer', 3], ['alternator', 4], ['catalytic converter', 4], ['piston', 4], ['crankshaft', 4], ['carburettor', 4, ['carburetor']], ['differential', 4]] },
    { s: 'Physics', q: 'Name a part of a smartphone.', a: [
      ['screen', 1, ['display', 'touchscreen', 'touch screen']], ['battery', 1], ['camera', 1], ['speaker', 1], ['microphone', 1, ['mic']], ['button', 2, ['buttons', 'power button', 'home button', 'volume button']], ['charging port', 2, ['charger port', 'USB port', 'port', 'lightning port', 'USB-C']], ['SIM card', 2, ['SIM', 'sim tray']], ['case', 2, ['cover', 'casing', 'body']], ['headphone jack', 3, ['headphone socket', 'audio jack']], ['antenna', 3, ['aerial']], ['processor', 3, ['CPU', 'chip']], ['memory', 3, ['RAM', 'storage']], ['flash', 3, ['camera flash', 'torch']], ['fingerprint sensor', 3, ['fingerprint reader']], ['vibration motor', 4, ['vibrator', 'haptic motor']], ['accelerometer', 4], ['gyroscope', 4], ['GPS', 4, ['GPS receiver']], ['proximity sensor', 4], ['circuit board', 4, ['motherboard']]] },
    { s: 'Physics', q: 'Name a type of engine or motor.', a: [
      ['petrol', 1, ['petrol engine', 'gasoline']], ['diesel', 1, ['diesel engine']], ['electric', 1, ['electric motor']], ['steam', 2, ['steam engine']], ['jet', 2, ['jet engine']], ['hybrid', 2], ['rocket', 2, ['rocket engine']], ['turbine', 3, ['gas turbine', 'steam turbine']], ['internal combustion', 3, ['internal combustion engine']], ['two-stroke', 3, ['two stroke']], ['four-stroke', 3, ['four stroke']], ['rotary', 3, ['Wankel']], ['turbofan', 4], ['turboprop', 4], ['ramjet', 4], ['Stirling', 4, ['Stirling engine']], ['ion thruster', 4, ['ion engine']], ['external combustion', 4]] },
    { s: 'Physics', q: 'Name a wireless technology.', a: [
      ['Wi-Fi', 1, ['wifi', 'wi fi', 'WLAN']], ['Bluetooth', 1], ['radio', 1], ['mobile phone', 1, ['cellular', 'mobile network', 'mobile']], ['television', 2, ['TV', 'television broadcast']], ['GPS', 2, ['satellite navigation', 'satnav']], ['5G', 2], ['4G', 2], ['3G', 3], ['infrared', 3, ['IR', 'remote control']], ['NFC', 3, ['near field communication', 'near-field communication', 'contactless']], ['satellite', 3, ['satellite communication']], ['microwave', 3], ['radar', 3], ['walkie-talkie', 3, ['walkie talkie', 'two-way radio']], ['RFID', 4], ['Zigbee', 4], ['LTE', 4], ['AirDrop', 4], ['LoRa', 4]] },
    { s: 'Physics', q: 'Name a use of satellites.', a: [
      ['weather forecasting', 1, ['weather', 'weather forecast', 'meteorology']], ['communications', 1, ['communication', 'telecommunications', 'phone calls', 'telephone']], ['GPS', 1, ['navigation', 'satnav', 'satellite navigation', 'sat nav']], ['television', 1, ['TV', 'satellite TV', 'broadcasting', 'satellite television']], ['spying', 2, ['military', 'surveillance', 'espionage', 'reconnaissance']], ['internet', 2, ['broadband', 'satellite internet']], ['mapping', 2, ['maps', 'Google Earth', 'cartography']], ['astronomy', 2, ['space telescope', 'telescope', 'observing space']], ['radio', 3, ['satellite radio']], ['Earth observation', 3, ['remote sensing', 'earth monitoring']], ['monitoring climate', 3, ['climate monitoring', 'climate change', 'climate']], ['disaster monitoring', 3, ['natural disasters', 'monitoring disasters']], ['scientific research', 3, ['research', 'science']], ['search and rescue', 4, ['rescue']], ['tracking ships', 4, ['tracking', 'ship tracking']], ['agriculture', 4, ['crop monitoring']]] },
    { s: 'Physics', q: 'Name a use of an electromagnet.', a: [
      ['scrapyard crane', 1, ['crane', 'scrap yard crane', 'scrapyard', 'lifting scrap metal', 'junkyard crane']], ['electric motor', 1, ['motor']], ['doorbell', 1, ['door bell', 'bell', 'electric bell']], ['loudspeaker', 2, ['speaker', 'speakers', 'headphones']], ['generator', 2, ['dynamo']], ['MRI scanner', 2, ['MRI']], ['relay', 2], ['maglev train', 3, ['maglev', 'magnetic levitation', 'levitating train']], ['circuit breaker', 3, ['trip switch']], ['microphone', 3], ['transformer', 3], ['hard drive', 3, ['hard disk', 'disk drive']], ['lock', 3, ['electromagnetic lock', 'magnetic lock', 'door lock']], ['particle accelerator', 4, ['cyclotron', 'LHC']], ['magnetic separator', 4, ['recycling', 'sorting metals', 'metal sorting']], ['solenoid valve', 4, ['solenoid']], ['telegraph', 4], ['mass spectrometer', 4]] },
    { s: 'Physics', q: 'Name a way to reduce friction.', a: [
      ['oil', 1, ['oiling']], ['lubricant', 1, ['lubrication', 'lubricate', 'lubricating']], ['grease', 1, ['greasing']], ['polishing', 2, ['polish', 'smooth surface', 'smoothing']], ['wheels', 2, ['wheel']], ['ball bearings', 2, ['bearings', 'bearing']], ['wax', 2, ['waxing']], ['water', 2], ['rollers', 3, ['roller']], ['streamlining', 3, ['streamline', 'streamlined shape', 'aerodynamic', 'aerodynamic shape']], ['air cushion', 3, ['hovercraft', 'air bearing', 'air track']], ['talcum powder', 3, ['powder', 'talc', 'graphite']], ['ice', 3], ['Teflon', 3, ['PTFE', 'non-stick', 'non stick coating']], ['magnetic levitation', 4, ['maglev', 'magnetic bearing']], ['skis', 4, ['ski', 'skates', 'ice skates']], ['sanding', 4], ['soap', 4]] },
    { s: 'Physics', q: 'Name a device that converts electrical energy into sound.', a: [
      ['speaker', 1, ['loudspeaker', 'speakers']], ['headphones', 1, ['earphones', 'earbuds', 'headset', 'earpiece', 'headphone']], ['radio', 1], ['television', 1, ['TV']], ['doorbell', 2, ['door bell', 'electric bell', 'bell']], ['alarm', 2, ['fire alarm', 'smoke alarm', 'burglar alarm', 'siren', 'alarm clock', 'smoke detector']], ['mobile phone', 2, ['phone', 'smartphone', 'telephone']], ['buzzer', 2], ['computer', 3, ['laptop']], ['musical instrument', 3, ['electric guitar', 'keyboard', 'synthesizer', 'synthesiser']], ['hearing aid', 3], ['stereo', 3, ['hi-fi', 'hifi', 'music system', 'sound system']], ['car horn', 3, ['horn']], ['microwave beep', 3, ['microwave']], ['intercom', 4], ['megaphone', 4, ['PA system', 'public address system', 'tannoy']], ['sonar', 4], ['ultrasonic transducer', 4, ['piezoelectric', 'piezo', 'transducer']]] },
    { s: 'Physics', q: 'Name a device that supplies electrical energy.', a: [
      ['battery', 1, ['cell', 'batteries']], ['generator', 1, ['petrol generator', 'diesel generator']], ['solar panel', 1, ['solar cell', 'photovoltaic', 'PV panel', 'solar']], ['wind turbine', 1, ['turbine', 'wind generator']], ['socket', 2, ['plug socket', 'wall socket', 'mains', 'power outlet', 'outlet']], ['power station', 2, ['power plant']], ['dynamo', 2, ['bicycle dynamo', 'hub dynamo']], ['alternator', 3], ['power bank', 3, ['portable charger', 'battery pack']], ['hydroelectric dam', 3, ['hydro', 'hydroelectric', 'dam']], ['fuel cell', 3], ['wave machine', 4, ['wave energy converter', 'wave generator']], ['thermocouple', 4, ['thermoelectric']], ['Van de Graaff generator', 4, ['Van de Graaff']], ['transformer', 4], ['inverter', 4], ['UPS', 4, ['uninterruptible power supply']]] },
    { s: 'Physics', q: 'Name a type of magnet.', a: [
      ['bar magnet', 1, ['bar']], ['horseshoe', 1, ['horseshoe magnet', 'U-shaped magnet']], ['fridge magnet', 1, ['refrigerator magnet']], ['electromagnet', 1], ['permanent magnet', 2, ['permanent']], ['disc magnet', 2, ['disk magnet', 'round magnet', 'button magnet']], ['ring magnet', 2, ['donut magnet', 'doughnut magnet']], ['neodymium', 3, ['neodymium magnet', 'rare earth magnet', 'rare-earth magnet', 'neo magnet']], ['ceramic', 3, ['ferrite', 'ceramic magnet', 'ferrite magnet']], ['temporary magnet', 3, ['temporary']], ['alnico', 3, ['alnico magnet']], ['samarium cobalt', 4, ['samarium-cobalt', 'SmCo']], ['superconducting magnet', 4, ['superconducting', 'superconductor magnet']], ['flexible magnet', 4, ['magnetic strip', 'rubber magnet']], ['cylinder magnet', 4, ['rod magnet', 'cylindrical magnet']], ['Earth', 4, ['the Earth', 'earth magnet', 'natural magnet', 'lodestone', 'loadstone']]] },
    { s: 'Physics', q: 'Name a device that measures time.', a: [
      ['clock', 1, ['wall clock']], ['watch', 1, ['wristwatch', 'wrist watch']], ['stopwatch', 1, ['stop watch']], ['alarm clock', 2], ['timer', 2, ['kitchen timer', 'egg timer', 'countdown timer']], ['sundial', 2, ['sun dial']], ['hourglass', 2, ['sand timer', 'sandglass']], ['calendar', 2], ['phone', 3, ['mobile phone', 'smartphone']], ['digital clock', 3, ['digital watch']], ['pendulum clock', 3, ['grandfather clock', 'cuckoo clock', 'pendulum']], ['atomic clock', 3], ['water clock', 3, ['clepsydra']], ['candle clock', 4], ['quartz clock', 4, ['quartz watch', 'quartz']], ['ticker timer', 4, ['ticker tape timer', 'ticker-tape']], ['light gate', 4, ['light gates', 'photogate']], ['chronometer', 4], ['metronome', 4]] },
    { s: 'Physics', q: 'Name a light on a car or other road vehicle.', a: [
      ['headlight', 1, ['headlamp', 'headlights', 'head light', 'main beam', 'dipped beam', 'dipped headlights', 'high beam', 'low beam']], ['brake light', 1, ['brake lights', 'stop light', 'braking light']], ['indicator', 1, ['indicators', 'turn signal', 'blinker', 'flasher', 'signal light']], ['tail light', 2, ['rear light', 'taillight', 'tail lights', 'rear lights', 'back light']], ['hazard lights', 2, ['hazards', 'hazard light', 'hazard warning', 'hazard warning lights', 'emergency flashers']], ['fog light', 2, ['fog lights', 'fog lamp', 'foglight']], ['reversing light', 3, ['reverse light', 'backup light', 'reversing lights', 'reverse lights', 'reversing lamp']], ['interior light', 3, ['cabin light', 'dome light', 'courtesy light', 'inside light', 'interior lights']], ['sidelight', 3, ['side light', 'parking light', 'sidelights', 'side lights', 'sidelamp']], ['daytime running lights', 3, ['DRL', 'daytime running light', 'running lights']], ['number plate light', 4, ['licence plate light', 'license plate light', 'registration light', 'number plate lamp']], ['dashboard light', 4, ['warning light', 'dashboard lights', 'warning lights']], ['reflector', 4, ['reflectors']], ['third brake light', 4, ['high-level brake light', 'centre brake light']], ['roof light', 4, ['roof lights', 'beacon', 'blue light', 'flashing light']]] },
    { s: 'Physics', q: 'Name a type of telescope.', a: [
      ['reflecting', 1, ['reflector', 'reflecting telescope', 'reflector telescope']], ['refracting', 1, ['refractor', 'refracting telescope', 'refractor telescope']], ['radio', 1, ['radio telescope']], ['space', 1, ['space telescope', 'Hubble', 'James Webb', 'Webb', 'Hubble Space Telescope']], ['optical', 2, ['optical telescope']], ['infrared', 2, ['infrared telescope']], ['X-ray', 3, ['x ray telescope', 'x-ray telescope']], ['ultraviolet', 3, ['UV telescope', 'ultraviolet telescope']], ['gamma ray', 3, ['gamma-ray', 'gamma ray telescope', 'gamma-ray telescope']], ['Newtonian', 3, ['Newtonian telescope', 'Newton telescope']], ['Cassegrain', 4, ['Cassegrain telescope']], ['Galilean', 4, ['Galilean telescope', 'Galileo telescope']], ['Keplerian', 4, ['Keplerian telescope', 'Kepler telescope']], ['Schmidt-Cassegrain', 4, ['Schmidt Cassegrain', 'Schmidt']], ['catadioptric', 4, ['compound telescope']], ['neutrino', 4, ['neutrino telescope', 'neutrino detector']], ['microwave', 4, ['microwave telescope']]] },
    { s: 'Physics', q: 'Name a household appliance that has an electric heating element.', a: [
      ['kettle', 1, ['electric kettle']], ['toaster', 1], ['oven', 1, ['electric oven', 'cooker', 'electric cooker', 'stove']], ['hairdryer', 1, ['hair dryer', 'blow dryer', 'hair drier']], ['iron', 1, ['clothes iron', 'steam iron']], ['electric heater', 1, ['heater', 'fan heater', 'radiator', 'electric fire', 'bar heater', 'oil-filled radiator', 'storage heater', 'convector heater']], ['hob', 2, ['electric hob', 'cooker hob', 'ceramic hob']], ['grill', 2, ['electric grill']], ['immersion', 2, ['immersion heater', 'immersion boiler', 'water heater']], ['dishwasher', 2], ['tumble dryer', 2, ['dryer', 'clothes dryer', 'tumble drier', 'drier']], ['washing machine', 2], ['slow cooker', 3, ['crock pot', 'crockpot']], ['sandwich toaster', 3, ['toastie maker', 'sandwich maker', 'toasted sandwich maker']], ['electric blanket', 3, ['heated blanket', 'heated pad', 'heat pad']], ['hair straightener', 3, ['straighteners', 'hair straighteners', 'curling tongs', 'curling iron', 'hair curler', 'hair tongs']], ['deep fat fryer', 3, ['air fryer', 'fryer', 'deep fryer', 'chip pan']], ['rice cooker', 4], ['coffee machine', 4, ['coffee maker', 'espresso machine']], ['waffle maker', 4, ['waffle iron']], ['soldering iron', 4], ['hot plate', 4, ['hotplate']], ['towel rail', 4, ['heated towel rail']], ['hot water bottle', 4], ['microwave', 4, ['microwave oven']]] },
    { s: 'Physics', q: 'Name a household appliance that contains an electric motor.', a: [
      ['washing machine', 1], ['vacuum cleaner', 1, ['hoover', 'vacuum', 'Dyson']], ['fan', 1, ['electric fan', 'desk fan', 'ceiling fan', 'extractor fan']], ['hairdryer', 1, ['hair dryer', 'blow dryer']], ['fridge', 2, ['refrigerator', 'freezer', 'fridge freezer']], ['blender', 2, ['liquidiser', 'liquidizer', 'smoothie maker', 'nutribullet']], ['food mixer', 2, ['mixer', 'stand mixer', 'hand mixer', 'electric whisk', 'whisk', 'food processor', 'kitchen mixer']], ['dishwasher', 2], ['tumble dryer', 2, ['dryer', 'clothes dryer', 'tumble drier']], ['drill', 2, ['electric drill', 'power drill', 'screwdriver', 'electric screwdriver', 'power tool']], ['electric toothbrush', 3, ['toothbrush']], ['electric shaver', 3, ['shaver', 'razor', 'electric razor', 'hair clippers', 'clippers', 'trimmer']], ['lawnmower', 3, ['electric lawnmower', 'mower', 'lawn mower', 'strimmer', 'hedge trimmer']], ['CD player', 3, ['DVD player', 'record player', 'turntable', 'disc drive', 'hard drive', 'games console']], ['air conditioner', 3, ['AC', 'air conditioning', 'dehumidifier']], ['juicer', 3, ['juice machine']], ['can opener', 4, ['electric can opener', 'tin opener', 'electric tin opener']], ['garage door', 4, ['garage door opener', 'automatic gate']], ['sewing machine', 4], ['printer', 4], ['electric toy car', 4, ['remote control car', 'toy car', 'toy', 'drone']], ['coffee grinder', 4, ['coffee machine', 'grinder']], ['pump', 4, ['water pump', 'central heating pump', 'shower pump', 'heating pump']]] },
    { s: 'Physics', q: 'Name a type of cable or connector used with electronic devices.', a: [
      ['USB', 1, ['USB cable', 'USB-A', 'USB A']], ['HDMI', 1, ['HDMI cable']], ['charger', 1, ['charging cable', 'power cable', 'phone charger', 'power lead', 'mains lead', 'plug', 'power cord']], ['USB-C', 2, ['USB C', 'type-C', 'type C', 'USB type-C']], ['headphone jack', 2, ['jack', 'audio jack', '3.5mm', '3.5mm jack', 'aux cable', 'aux', 'aux lead']], ['ethernet', 2, ['ethernet cable', 'LAN cable', 'network cable', 'cat5', 'cat6', 'RJ45', 'broadband cable']], ['micro USB', 2, ['micro-USB', 'microUSB']], ['lightning', 2, ['lightning cable', 'lightning connector']], ['coaxial', 3, ['coax', 'coaxial cable', 'aerial cable', 'TV aerial cable']], ['VGA', 3, ['VGA cable']], ['DisplayPort', 3, ['display port']], ['SCART', 3, ['scart lead']], ['optical', 3, ['optical cable', 'fibre optic', 'fibre optic cable', 'toslink', 'fiber optic', 'optical fibre']], ['DVI', 4, ['DVI cable']], ['mini USB', 4, ['mini-USB', 'miniUSB']], ['phono', 4, ['RCA', 'RCA cable', 'phono cable', 'composite', 'composite cable']], ['Thunderbolt', 4], ['FireWire', 4, ['firewire']], ['serial', 4, ['serial cable', 'RS232', 'serial port']], ['PS/2', 4, ['PS2']], ['MIDI', 4], ['XLR', 4]] },
    { s: 'Physics', q: 'Name a type of screen or display technology.', a: [
      ['LCD', 1, ['liquid crystal display', 'liquid crystal']], ['LED', 1, ['LED screen', 'LED display']], ['plasma', 1, ['plasma screen', 'plasma display', 'plasma TV']], ['OLED', 2, ['AMOLED', 'organic LED', 'organic light emitting diode']], ['CRT', 2, ['cathode ray tube', 'tube TV']], ['touchscreen', 2, ['touch screen', 'touch display']], ['QLED', 3, ['quantum dot', 'quantum dot display']], ['e-ink', 3, ['e-paper', 'electronic paper', 'E Ink', 'eink', 'epaper']], ['projector', 3, ['projection', 'video projector', 'projector screen']], ['HD', 3, ['high definition', '1080p', 'full HD']], ['4K', 3, ['UHD', 'ultra HD', 'ultra high definition']], ['HDR', 4], ['mini LED', 4, ['mini-LED', 'miniLED']], ['microLED', 4, ['micro LED', 'micro-LED']], ['TFT', 4, ['thin film transistor', 'TFT LCD']], ['8K', 4], ['retina', 4, ['retina display']], ['IPS', 4, ['IPS panel', 'IPS LCD']], ['VR headset', 4, ['VR', 'virtual reality', 'virtual reality headset']], ['nixie tube', 4, ['nixie']], ['seven-segment', 4, ['7-segment', 'seven segment', 'seven segment display']]] },
    { s: 'Physics', q: 'Name a part of a wind turbine.', a: [
      ['blade', 1, ['blades', 'rotor blade', 'rotor blades']], ['tower', 1, ['pole', 'mast', 'column']], ['generator', 1], ['rotor', 2, ['propeller']], ['hub', 2, ['rotor hub']], ['nacelle', 2, ['housing', 'casing', 'cover']], ['gearbox', 2, ['gear box', 'gears']], ['shaft', 3, ['drive shaft', 'main shaft', 'low-speed shaft', 'high-speed shaft', 'low speed shaft', 'high speed shaft']], ['transformer', 3], ['brake', 3, ['braking system', 'brakes']], ['foundation', 3, ['base', 'concrete base', 'foundations']], ['anemometer', 3, ['wind speed sensor']], ['wind vane', 3, ['weather vane', 'wind direction sensor', 'vane']], ['yaw drive', 4, ['yaw motor', 'yaw system', 'yaw']], ['pitch system', 4, ['pitch', 'pitch drive', 'pitch control']], ['controller', 4, ['control system', 'computer', 'control unit']], ['cables', 4, ['cable', 'power cable', 'wiring']], ['bearings', 4, ['bearing']], ['slip ring', 4]] },
    { s: 'Physics', q: 'Name a part of a rocket.', a: [
      ['engine', 1, ['rocket engine', 'motor', 'rocket motor', 'thruster']], ['nose cone', 1, ['nosecone', 'nose', 'fairing', 'payload fairing']], ['fuel tank', 1, ['fuel', 'tank', 'propellant tank', 'fuel tanks']], ['fins', 1, ['fin', 'stabilisers', 'stabilizers', 'tail fins']], ['booster', 2, ['boosters', 'solid rocket booster', 'solid rocket boosters', 'SRB', 'side boosters', 'booster rocket']], ['capsule', 2, ['crew capsule', 'crew module', 'command module', 'spacecraft', 'crew compartment', 'cabin', 'cockpit', 'command capsule']], ['payload', 2, ['satellite', 'cargo']], ['stage', 2, ['first stage', 'second stage', 'upper stage', 'stages', 'third stage']], ['nozzle', 3, ['exhaust nozzle', 'engine bell', 'bell', 'thrust nozzle', 'rocket nozzle']], ['oxidiser', 3, ['oxidizer', 'oxygen tank', 'liquid oxygen tank', 'oxidiser tank', 'LOX tank', 'oxidizer tank']], ['combustion chamber', 3, ['thrust chamber', 'chamber']], ['escape tower', 3, ['launch escape system', 'escape system', 'escape rocket', 'abort system']], ['heat shield', 3, ['thermal protection', 'thermal shield', 'tiles', 'heat tiles']], ['guidance system', 4, ['guidance', 'navigation system', 'flight computer', 'computer', 'avionics', 'onboard computer', 'control system']], ['turbopump', 4, ['pump', 'fuel pump', 'turbo pump']], ['interstage', 4, ['inter-stage']], ['parachute', 4, ['parachutes']], ['landing legs', 4, ['legs', 'landing gear', 'landing leg']], ['grid fins', 4, ['grid fin']], ['service module', 4, ['lunar module', 'lander', 'service section']]] },
    { s: 'Physics', q: 'Name a part of a guitar.', a: [
      ['string', 1, ['strings']], ['neck', 1], ['body', 1], ['fret', 2, ['frets', 'fretboard', 'fingerboard']], ['bridge', 2], ['sound hole', 2, ['soundhole']], ['headstock', 2, ['head', 'machine head', 'machine heads']], ['tuning peg', 2, ['tuning pegs', 'peg', 'pegs', 'tuner', 'tuners', 'tuning machine', 'tuning keys', 'tuning key']], ['pickup', 3, ['pickups', 'pick up', 'pick-up']], ['nut', 3], ['strap button', 3, ['strap pin', 'strap', 'strap peg']], ['pickguard', 3, ['scratchplate', 'scratch plate', 'pick guard', 'pick-guard']], ['saddle', 3], ['knob', 3, ['knobs', 'volume knob', 'tone knob', 'volume control', 'tone control', 'control knob', 'controls']], ['output jack', 4, ['jack', 'jack socket', 'input jack', 'input socket', 'output socket']], ['truss rod', 4], ['tailpiece', 4, ['tail piece']], ['whammy bar', 4, ['tremolo arm', 'tremolo', 'vibrato arm', 'tremolo bar', 'vibrato bar']], ['selector switch', 4, ['switch', 'pickup selector', 'toggle switch', 'pickup switch']], ['binding', 4], ['capo', 4], ['plectrum', 4, ['pick', 'guitar pick']]] },
    { s: 'Physics', q: 'Name a part of a torch.', a: [
      ['battery', 1, ['batteries', 'cell', 'cells']], ['bulb', 1, ['light bulb', 'lamp', 'LED', 'light']], ['switch', 1, ['button', 'on/off switch', 'push button', 'power button', 'on off switch']], ['case', 2, ['casing', 'body', 'barrel', 'housing', 'shell', 'tube', 'handle', 'cover']], ['lens', 2, ['glass', 'front glass', 'cover glass', 'lens cover', 'window']], ['reflector', 2, ['mirror', 'reflective cone', 'cone', 'parabolic reflector', 'shiny cone']], ['spring', 3, ['contact spring']], ['contact', 3, ['contacts', 'metal contact', 'terminal', 'terminals', 'metal strip', 'connector', 'contact strip']], ['cap', 3, ['lid', 'end cap', 'battery cap', 'battery cover', 'battery compartment', 'back cap', 'tail cap']], ['wire', 3, ['wires', 'wiring', 'circuit']], ['lanyard', 4, ['strap', 'wrist strap', 'lanyard hole', 'clip', 'belt clip', 'hook', 'hanging loop', 'loop']], ['O-ring', 4, ['o ring', 'seal', 'gasket', 'rubber seal', 'waterproof seal']], ['circuit board', 4, ['PCB', 'driver', 'resistor']], ['filament', 4, ['bulb filament']], ['focus ring', 4, ['focusing ring', 'focus', 'zoom', 'adjustable head']], ['holder', 4, ['bulb holder', 'bulb socket', 'socket', 'lamp holder']], ['charging port', 4, ['USB port', 'USB', 'charger', 'port', 'charging socket']], ['rubber grip', 4, ['grip']]] },
    { s: 'Physics', q: 'Name a type of aircraft or flying machine.', a: [
      ['aeroplane', 1, ['airplane', 'plane', 'aircraft', 'jet', 'passenger plane', 'airliner', 'jumbo jet', 'passenger jet']], ['helicopter', 1, ['chopper', 'copter']], ['hot air balloon', 1, ['balloon', 'hot-air balloon', 'air balloon']], ['rocket', 2], ['glider', 2, ['sailplane']], ['drone', 2, ['UAV', 'unmanned aerial vehicle', 'quadcopter', 'multicopter']], ['hang glider', 2, ['hang-glider', 'hang gliding']], ['paraglider', 2, ['paragliding', 'paramotor', 'parachute']], ['airship', 3, ['blimp', 'zeppelin', 'dirigible']], ['seaplane', 3, ['floatplane', 'sea plane', 'flying boat', 'float plane']], ['microlight', 3, ['ultralight', 'micro-light', 'ultra-light', 'light aircraft', 'microlight aircraft']], ['biplane', 3, ['bi-plane', 'triplane']], ['space shuttle', 3, ['shuttle', 'spaceplane', 'spacecraft']], ['fighter jet', 3, ['fighter', 'military jet', 'warplane', 'fighter plane', 'bomber', 'jet fighter', 'stealth bomber']], ['gyrocopter', 4, ['autogyro', 'gyroplane']], ['jetpack', 4, ['jet pack', 'rocket pack']], ['kite', 4], ['wingsuit', 4, ['wing suit']], ['tiltrotor', 4, ['tilt-rotor', 'Osprey', 'V-22']], ['ornithopter', 4], ['hovercraft', 4], ['VTOL', 4, ['vertical takeoff', 'Harrier', 'Harrier jet', 'jump jet']], ['airbus', 4, ['Boeing', 'Concorde', 'Spitfire']]] },
    { s: 'Physics', q: 'Name a vehicle that travels on water.', a: [
      ['boat', 1, ['rowing boat', 'rowboat', 'motorboat', 'speedboat', 'fishing boat', 'dinghy']], ['ship', 1, ['cruise ship', 'ocean liner', 'liner', 'cargo ship', 'container ship', 'tanker', 'battleship', 'warship']], ['ferry', 1], ['yacht', 1, ['sailing boat', 'sailboat', 'sailing yacht']], ['canoe', 2], ['kayak', 2], ['submarine', 2, ['sub']], ['jet ski', 2, ['jetski', 'jet-ski', 'water scooter', 'personal watercraft']], ['raft', 2, ['life raft', 'liferaft', 'inflatable raft', 'rubber dinghy']], ['paddleboard', 3, ['paddle board', 'stand-up paddleboard', 'SUP', 'surfboard', 'paddle-board']], ['hovercraft', 3], ['barge', 3, ['narrowboat', 'canal boat', 'narrow boat']], ['lifeboat', 3, ['life boat', 'RNLI boat']], ['catamaran', 3, ['trimaran']], ['hydrofoil', 3], ['tugboat', 3, ['tug', 'tug boat']], ['gondola', 3], ['pedalo', 3, ['pedal boat', 'pedal-o', 'swan boat']], ['rowing scull', 4, ['scull', 'rowing shell', 'racing shell', 'eight']], ['trawler', 4, ['fishing trawler', 'fishing vessel']], ['icebreaker', 4, ['ice breaker']], ['currach', 4, ['curragh', 'coracle']], ['windsurfer', 4, ['windsurf board', 'windsurf', 'sailboard']], ['aircraft carrier', 4, ['carrier']], ['dhow', 4, ['junk', 'longship', 'Viking ship', 'galleon', 'schooner', 'clipper', 'frigate']], ['amphibious vehicle', 4, ['amphibious car', 'duck boat', 'amphicar']], ['bathyscaphe', 4, ['submersible', 'bathysphere']]] },
    { s: 'Physics', q: 'Name a colour used in the resistor colour code.', a: [
      ['black', 1], ['brown', 1], ['red', 1], ['orange', 1], ['yellow', 1], ['green', 1], ['blue', 1], ['violet', 2, ['purple']], ['grey', 2, ['gray']], ['white', 2], ['gold', 3], ['silver', 3]] },
    { s: 'Physics', q: 'Name a particle found in an atom.', a: [
      ['proton', 1], ['neutron', 1], ['electron', 1], ['nucleon', 3], ['up quark', 3, ['u quark']], ['down quark', 3, ['d quark']], ['quark', 2, ['quarks']], ['gluon', 4], ['photon', 4]] },
    { s: 'Physics', q: 'Name a radio band or type of radio broadcast.', a: [
      ['FM', 1, ['frequency modulation']], ['AM', 1, ['amplitude modulation']], ['long wave', 1, ['LW', 'longwave', 'LF']], ['medium wave', 2, ['MW', 'mediumwave', 'MF']], ['short wave', 2, ['SW', 'shortwave', 'HF']], ['DAB', 2, ['digital radio', 'DAB+', 'digital audio broadcasting']], ['UHF', 3], ['VHF', 3, ['very high frequency']], ['internet radio', 4], ['satellite radio', 4], ['CB radio', 4, ['citizens band']], ['ham radio', 4, ['amateur radio']]] },
    { s: 'Physics', q: 'Name a gauge or warning light on a car dashboard.', a: [
      ['speedometer', 1, ['speed', 'speed gauge']], ['fuel gauge', 1, ['fuel', 'petrol gauge', 'fuel level', 'fuel light', 'low fuel', 'fuel warning']], ['engine warning', 2, ['check engine', 'engine light', 'engine management', 'engine warning light']], ['battery warning', 2, ['battery light', 'battery']], ['oil warning', 2, ['oil light', 'oil pressure', 'oil']], ['rev counter', 2, ['tachometer', 'revs', 'rpm']], ['temperature gauge', 2, ['engine temperature', 'coolant temperature', 'temperature', 'coolant']], ['odometer', 3, ['mileometer', 'mileage', 'milometer', 'trip meter', 'trip']], ['seatbelt warning', 3, ['seat belt light', 'seatbelt light', 'seat belt warning']], ['handbrake warning', 3, ['handbrake light', 'brake warning', 'brake light', 'parking brake light']], ['airbag warning', 3, ['airbag light']], ['ABS', 3, ['ABS light', 'ABS warning']], ['indicator', 3, ['indicators', 'indicator light', 'indicator lights']], ['full beam', 3, ['main beam', 'headlight indicator']], ['tyre pressure', 4, ['TPMS', 'tire pressure', 'tyre pressure warning']], ['clock', 4], ['fog light', 4, ['fog lights', 'fog lamp']], ['door open', 4, ['door warning', 'door ajar']], ['glow plug', 4, ['glow plug light']]] },
    { s: 'Physics', q: 'Name a way of heating a home.', a: [
      ['central heating', 1], ['radiator', 1, ['radiators']], ['open fire', 1, ['fire', 'fireplace', 'coal fire', 'turf fire']], ['stove', 1, ['wood stove', 'wood burning stove', 'multi-fuel stove', 'solid fuel stove', 'wood burner']], ['electric heater', 2, ['heater', 'fan heater', 'electric fire', 'bar heater', 'convector heater']], ['gas fire', 2], ['boiler', 2, ['oil boiler', 'gas boiler', 'oil heating', 'gas heating']], ['underfloor heating', 2], ['storage heater', 3, ['night storage heater', 'night storage']], ['heat pump', 3, ['air source heat pump', 'ground source heat pump', 'geothermal']], ['solar heating', 4, ['solar panels', 'solar thermal']], ['district heating', 4], ['immersion', 4, ['immersion heater']], ['infrared heater', 4, ['patio heater']], ['Aga', 4, ['range', 'range cooker']]] },
    { s: 'Physics', q: 'Name a scalar quantity.', a: [
      ['mass', 1], ['speed', 1], ['distance', 1], ['time', 1], ['temperature', 1], ['length', 1], ['energy', 2], ['volume', 2], ['density', 2], ['area', 2], ['power', 2], ['work', 3], ['pressure', 3], ['charge', 3, ['electric charge']], ['potential difference', 3, ['voltage']], ['electric current', 3, ['current']], ['resistance', 3], ['frequency', 3], ['heat', 4], ['entropy', 4], ['specific heat capacity', 4], ['wavelength', 4], ['luminosity', 4, ['brightness']]] },
    { s: 'Physics', q: 'Name a type of light bulb or lamp.', a: [
      ['LED', 1, ['LED bulb', 'light emitting diode']], ['energy-saving bulb', 1, ['energy saving bulb', 'energy saver']], ['filament bulb', 1, ['incandescent', 'incandescent bulb', 'filament', 'old bulb']], ['fluorescent tube', 2, ['fluorescent', 'fluorescent bulb', 'strip light', 'tube light']], ['halogen', 2, ['halogen bulb', 'halogen lamp']], ['smart bulb', 2], ['compact fluorescent', 3, ['CFL']], ['neon light', 3, ['neon', 'neon lamp']], ['UV lamp', 3, ['black light', 'ultraviolet lamp']], ['heat lamp', 3, ['infrared lamp']], ['sodium lamp', 4, ['sodium vapour lamp', 'street light']], ['xenon lamp', 4, ['xenon']], ['mercury vapour lamp', 4, ['mercury lamp']], ['arc lamp', 4]] },
    { s: 'Geography', q: 'Name a country in Asia.', a: [
      ['China', 1], ['India', 1], ['Japan', 1], ['Russia', 1, ['Russian Federation']], ['Thailand', 1], ['Vietnam', 1], ['South Korea', 2, ['Korea']], ['North Korea', 2], ['Pakistan', 2], ['Indonesia', 2], ['Philippines', 2], ['Saudi Arabia', 2], ['Iran', 2], ['Iraq', 2], ['Israel', 2], ['Turkey', 2, ['Türkiye']], ['Afghanistan', 2], ['Nepal', 2], ['Bangladesh', 2], ['Malaysia', 2], ['Singapore', 2], ['Sri Lanka', 2], ['United Arab Emirates', 2, ['UAE', 'Dubai']], ['Mongolia', 2], ['Syria', 2], ['Cambodia', 3], ['Laos', 3], ['Myanmar', 3, ['Burma']], ['Jordan', 3], ['Lebanon', 3], ['Kuwait', 3], ['Qatar', 3], ['Yemen', 3], ['Oman', 3], ['Bhutan', 3], ['Taiwan', 3], ['Kazakhstan', 3], ['Uzbekistan', 3], ['Cyprus', 3], ['Brunei', 3], ['Maldives', 3], ['Georgia', 3], ['Armenia', 3], ['Azerbaijan', 3], ['Bahrain', 3], ['Palestine', 3], ['Kyrgyzstan', 4], ['Tajikistan', 4], ['Turkmenistan', 4], ['Timor-Leste', 4, ['East Timor']]] },
    { s: 'Geography', q: 'Name a country in Europe.', a: [
      ['France', 1], ['Germany', 1], ['Spain', 1], ['Italy', 1], ['United Kingdom', 1, ['UK', 'Britain', 'Great Britain']], ['England', 1], ['Ireland', 1], ['Portugal', 2], ['Netherlands', 2, ['Holland']], ['Belgium', 2], ['Switzerland', 2], ['Sweden', 2], ['Norway', 2], ['Denmark', 2], ['Poland', 2], ['Greece', 2], ['Austria', 2], ['Russia', 2], ['Finland', 2], ['Scotland', 2], ['Wales', 2], ['Northern Ireland', 2], ['Iceland', 2], ['Ukraine', 2], ['Turkey', 2], ['Czech Republic', 3, ['Czechia']], ['Hungary', 3], ['Romania', 3], ['Bulgaria', 3], ['Croatia', 3], ['Serbia', 3], ['Slovakia', 3], ['Slovenia', 3], ['Lithuania', 3], ['Latvia', 3], ['Estonia', 3], ['Belarus', 3], ['Luxembourg', 3], ['Malta', 3], ['Cyprus', 3], ['Albania', 3], ['Bosnia and Herzegovina', 3, ['Bosnia']], ['Moldova', 4], ['Montenegro', 4], ['North Macedonia', 4, ['Macedonia']], ['Kosovo', 4], ['Andorra', 4], ['Monaco', 4], ['Liechtenstein', 4], ['San Marino', 4], ['Vatican City', 4, ['Vatican']], ['Georgia', 4], ['Armenia', 4], ['Azerbaijan', 4]] },
    { s: 'Geography', q: 'Name a state of the United States of America.', a: [
      ['California', 1], ['Texas', 1], ['Florida', 1], ['New York', 1], ['Hawaii', 1], ['Alaska', 1], ['Nevada', 2], ['Arizona', 2], ['Colorado', 2], ['Georgia', 2], ['Ohio', 2], ['Illinois', 2], ['Michigan', 2], ['Washington', 2], ['Oregon', 2], ['Utah', 2], ['Louisiana', 2], ['Virginia', 2], ['Pennsylvania', 2], ['Massachusetts', 2], ['Alabama', 2], ['Tennessee', 2], ['Kentucky', 2], ['Montana', 2], ['Wyoming', 2], ['Oklahoma', 2], ['Kansas', 2], ['Nebraska', 2], ['New Jersey', 2], ['New Mexico', 2], ['Indiana', 2], ['Wisconsin', 2], ['Minnesota', 2], ['Iowa', 2], ['Missouri', 2], ['Arkansas', 2], ['Mississippi', 2], ['South Carolina', 2], ['North Carolina', 2], ['Idaho', 3], ['Maine', 3], ['Vermont', 3], ['New Hampshire', 3], ['Connecticut', 3], ['Rhode Island', 3], ['Delaware', 3], ['Maryland', 3], ['West Virginia', 3], ['North Dakota', 3], ['South Dakota', 3]] },
    { s: 'Geography', q: 'Name a province or territory of Canada.', a: [
      ['Ontario', 1], ['Quebec', 1], ['British Columbia', 1], ['Alberta', 1], ['Manitoba', 2], ['Saskatchewan', 2], ['Nova Scotia', 2], ['New Brunswick', 2], ['Newfoundland and Labrador', 2, ['Newfoundland']], ['Prince Edward Island', 2], ['Yukon', 3], ['Northwest Territories', 3], ['Nunavut', 3]] },
    { s: 'Geography', q: 'Name the capital city of an African country.', a: [
      ['Cairo', 1], ['Nairobi', 1], ['Pretoria', 1], ['Abuja', 1], ['Accra', 2], ['Addis Ababa', 2], ['Rabat', 2], ['Algiers', 2], ['Tunis', 2], ['Tripoli', 2], ['Khartoum', 2], ['Kampala', 2], ['Dakar', 2], ['Harare', 2], ['Lusaka', 2], ['Cape Town', 2], ['Kinshasa', 2], ['Luanda', 2], ['Maputo', 2], ['Windhoek', 2], ['Antananarivo', 2], ['Lagos', 2], ['Dar es Salaam', 2], ['Abidjan', 2], ['Bamako', 3], ['Niamey', 3], ['Ouagadougou', 3], ['Lome', 3, ['Lomé']], ['Conakry', 3], ['Freetown', 3], ['Monrovia', 3], ['Banjul', 3], ['Bissau', 3], ['Nouakchott', 3], ['Mogadishu', 3], ['Kigali', 3], ['Gitega', 3], ['Bujumbura', 3], ['Lilongwe', 3], ['Gaborone', 3], ['Maseru', 3], ['Mbabane', 3], ['Dodoma', 3], ['Juba', 3], ['Asmara', 3], ['Djibouti', 3], ['Libreville', 3], ['Brazzaville', 3], ['Yaounde', 3, ['Yaoundé']], ['Bangui', 3], ['Ndjamena', 3, ['N\'Djamena']], ['Malabo', 3], ['Port Louis', 3], ['Moroni', 3], ['Victoria', 3], ['Praia', 3], ['Yamoussoukro', 3], ['Bloemfontein', 3], ['Porto-Novo', 4], ['Cotonou', 4], ['Sao Tome', 4, ['São Tomé']]] },
    { s: 'Geography', q: 'Name a river in Ireland.', a: [
      ['Shannon', 1], ['Liffey', 1], ['Lee', 1], ['Boyne', 1], ['Barrow', 2], ['Nore', 2], ['Suir', 2], ['Blackwater', 2], ['Slaney', 2], ['Corrib', 2], ['Bann', 2], ['Foyle', 2], ['Lagan', 2], ['Erne', 2], ['Moy', 2], ['Dodder', 2], ['Tolka', 2], ['Bandon', 2], ['Laune', 2], ['Feale', 3], ['Maigue', 3], ['Brosna', 3], ['Inny', 3], ['Suck', 3], ['Fergus', 3], ['Mulkear', 3], ['Camac', 3], ['Avoca', 3], ['Avonmore', 3], ['Finn', 3], ['Mourne', 3], ['Roe', 3], ['Deel', 3], ['Flesk', 3], ['Dargle', 3], ['Vartry', 3], ['Owenmore', 3], ['Clare', 3], ['Fane', 3], ['Glyde', 3], ['Dee', 3], ['Nanny', 3], ['Ballisodare', 3], ['Garavogue', 3], ['Bush', 3], ['Maine', 3], ['Funshion', 4], ['Galey', 4], ['Awbeg', 4], ['Allow', 4], ['Araglin', 4], ['Clodiagh', 4], ['Colligan', 4], ['Duag', 4], ['Owenboy', 4], ['Ilen', 4]] },
    { s: 'Geography', q: 'Name a mountain in Ireland.', a: [
      ['Carrauntoohil', 1, ['Carrantuohill', 'Carrauntuohill']], ['Croagh Patrick', 1], ['Errigal', 1], ['Slieve Donard', 1], ['Lugnaquilla', 2], ['Mweelrea', 2], ['Nephin', 2], ['Brandon', 2, ['Mount Brandon']], ['Galtymore', 2], ['Benbulbin', 2, ['Ben Bulben']], ['Slieve League', 2], ['Mangerton', 2], ['Knocknarea', 2], ['Slievenamon', 2], ['Cuilcagh', 2], ['Djouce', 2], ['Sugarloaf', 2], ['Muckish', 2], ['Slemish', 2], ['Divis', 2], ['Cave Hill', 2], ['Knockmealdown', 3], ['Slieve Gullion', 3], ['Truskmore', 3], ['Mount Leinster', 3], ['Beenkeragh', 3], ['Caher', 3], ['Purple Mountain', 3], ['Binevenagh', 3], ['Keeper Hill', 3], ['Croghan Kinsella', 3], ['Musheramore', 3], ['Brandon Peak', 3], ['Slieve Bloom', 3], ['Slieve Binnian', 4], ['Slieve Commedagh', 4], ['Maumturk', 4], ['Tonelagee', 4], ['Mullaghcleevaun', 4], ['Lugduff', 4], ['Bencorr', 4], ['Arderin', 4]] },
    { s: 'Geography', q: 'Name an island off the coast of Ireland.', a: [
      ['Aran Islands', 1, ['Aran']], ['Inishmore', 1, ['Inis Mor']], ['Achill', 1], ['Valentia', 1], ['Skellig Michael', 1, ['Skellig']], ['Great Blasket', 1, ['Blasket']], ['Tory', 1], ['Rathlin', 1], ['Inishmaan', 2, ['Inis Meain']], ['Inisheer', 2, ['Inis Oirr']], ['Clare Island', 2], ['Inishbofin', 2], ['Cape Clear', 2], ['Sherkin', 2], ['Spike Island', 2], ['Bere Island', 2], ['Dursey', 2], ['Lambay', 2], ['Ireland\'s Eye', 2], ['Dalkey Island', 2], ['Garinish', 2], ['Fastnet', 2], ['Saltee Islands', 2, ['Saltees']], ['Arranmore', 2], ['Inishturk', 3], ['Inishtrahull', 3], ['Copeland Islands', 3], ['Tuskar Rock', 3], ['Scattery Island', 3], ['Mutton Island', 3], ['Coney Island', 3], ['Horse Island', 3], ['Illauntannig', 3], ['Skerries', 3], ['Inishkea', 3], ['Inishvickillane', 3], ['Little Skellig', 3], ['Inishglora', 3], ['Inishmurray', 3], ['Tearaght', 3], ['Inishnabro', 3], ['Beginish', 3], ['Inishtooskert', 3]] },
    { s: 'Geography', q: 'Name a major river of the world.', a: [
      ['Nile', 1], ['Amazon', 1], ['Thames', 1], ['Mississippi', 1], ['Yangtze', 2], ['Danube', 2], ['Rhine', 2], ['Seine', 2], ['Ganges', 2], ['Congo', 2], ['Volga', 2], ['Mekong', 2], ['Tigris', 2], ['Euphrates', 2], ['Murray', 2], ['Zambezi', 2], ['Niger', 2], ['Indus', 2], ['Yellow River', 2, ['Huang He']], ['Colorado', 2], ['Hudson', 2], ['Missouri', 2], ['Jordan', 2], ['Shannon', 2], ['Loire', 2], ['Rhone', 2, ['Rhône']], ['Tiber', 2], ['Ohio', 2], ['Orinoco', 3], ['Parana', 3, ['Paraná']], ['Elbe', 3], ['Po', 3], ['Ebro', 3], ['Tagus', 3], ['Douro', 3], ['Oder', 3], ['Vistula', 3], ['Dnieper', 3], ['Don', 3], ['Ob', 3], ['Lena', 3], ['Yenisei', 3], ['Amur', 3], ['Irrawaddy', 3], ['Brahmaputra', 3], ['Limpopo', 3], ['Orange', 3], ['St Lawrence', 3, ['Saint Lawrence']], ['Yukon', 3], ['Mackenzie', 3], ['Rio Grande', 3], ['Murrumbidgee', 3], ['Darling', 3], ['Sao Francisco', 3], ['Magdalena', 3], ['Mersey', 3], ['Severn', 3], ['Clyde', 3], ['Zhujiang', 4, ['Pearl River']], ['Salween', 4], ['Oxus', 4, ['Amu Darya']], ['Syr Darya', 4], ['Kolyma', 4], ['Jhelum', 4], ['Sutlej', 4], ['Yarra', 4], ['Waikato', 4], ['Fraser', 4], ['Columbia', 4], ['Snake', 4], ['Arkansas', 4], ['Platte', 4]] },
    { s: 'Geography', q: 'Name a famous mountain.', a: [
      ['Mount Everest', 1, ['Everest']], ['Kilimanjaro', 1], ['Mont Blanc', 1], ['Ben Nevis', 1], ['Snowdon', 1], ['Matterhorn', 1], ['Mount Fuji', 1, ['Fuji']], ['K2', 2], ['Denali', 2, ['Mount McKinley']], ['Aconcagua', 2], ['Elbrus', 2], ['Vesuvius', 2], ['Etna', 2, ['Mount Etna']], ['Olympus', 2, ['Mount Olympus']], ['Table Mountain', 2], ['Mount Kenya', 2], ['Carrauntoohil', 2], ['Croagh Patrick', 2], ['Annapurna', 2], ['Eiger', 2], ['Mount St Helens', 2], ['Mount Rushmore', 2], ['Mount Sinai', 2], ['Mount Ararat', 2, ['Ararat']], ['Uluru', 2, ['Ayers Rock']], ['Kangchenjunga', 3], ['Lhotse', 3], ['Makalu', 3], ['Cho Oyu', 3], ['Nanga Parbat', 3], ['Kosciuszko', 3, ['Mount Kosciuszko']], ['Mount Cook', 3, ['Aoraki']], ['Rainier', 3, ['Mount Rainier']], ['Mount Whitney', 3], ['Jungfrau', 3], ['Monte Rosa', 3], ['Zugspitze', 3], ['Scafell Pike', 3], ['Triglav', 3], ['Mauna Kea', 3], ['Mauna Loa', 3], ['Stromboli', 3], ['Krakatoa', 3], ['Popocatepetl', 3], ['Cotopaxi', 3], ['Kinabalu', 3], ['Mount Kinabalu', 3], ['Mount Logan', 3], ['Mount Elbert', 3], ['Mount Vinson', 3], ['Puncak Jaya', 3], ['Mount Erebus', 3], ['Mount Hood', 3], ['Mount Kailash', 3], ['Gran Paradiso', 4], ['Pico de Teide', 4, ['Teide']], ['Grossglockner', 4], ['Mount Toubkal', 4, ['Toubkal']], ['Mount Meru', 4]] },
    { s: 'Geography', q: 'Name an island in the Mediterranean Sea.', a: [
      ['Sicily', 1], ['Sardinia', 1], ['Corsica', 1], ['Crete', 1], ['Cyprus', 1], ['Malta', 1], ['Majorca', 1, ['Mallorca']], ['Ibiza', 2], ['Menorca', 2, ['Minorca']], ['Rhodes', 2], ['Corfu', 2], ['Santorini', 2], ['Mykonos', 2], ['Capri', 2], ['Elba', 2], ['Gozo', 2], ['Lesbos', 2], ['Kos', 2], ['Formentera', 2], ['Naxos', 3], ['Zakynthos', 3, ['Zante']], ['Cephalonia', 3, ['Kefalonia']], ['Ischia', 3], ['Lampedusa', 3], ['Euboea', 3], ['Paros', 3], ['Ios', 3], ['Skiathos', 3], ['Thassos', 3], ['Samos', 3], ['Chios', 3], ['Pantelleria', 3], ['Lipari', 3], ['Stromboli', 3], ['Djerba', 3], ['Comino', 3], ['Santa Maria', 3], ['Hvar', 3], ['Brac', 3], ['Krk', 3], ['Cres', 3], ['Korcula', 3, ['Korčula']], ['Vis', 3], ['Mljet', 3], ['Lastovo', 3], ['Ustica', 3], ['Giglio', 4], ['Ponza', 4], ['Capraia', 4], ['Gorgona', 4], ['Montecristo', 4], ['Pianosa', 4], ['Linosa', 4], ['Tabarka', 4], ['Lampedusa Island', 4]] },
    { s: 'Geography', q: 'Name a volcano.', a: [
      ['Vesuvius', 1], ['Etna', 1, ['Mount Etna']], ['Mount St Helens', 1, ['St Helens']], ['Krakatoa', 1], ['Mount Fuji', 1, ['Fuji']], ['Stromboli', 2], ['Kilauea', 2], ['Mauna Loa', 2], ['Pinatubo', 2, ['Mount Pinatubo']], ['Eyjafjallajokull', 2, ['Eyjafjallajökull']], ['Heklae', 2, ['Pelée']], ['Santorini', 2], ['Tambora', 2], ['Popocatepetl', 2], ['Mount Rainier', 2, ['Rainier']], ['Mount Hood', 2], ['Kilimanjaro', 2], ['Cotopaxi', 3], ['Nyiragongo', 3], ['Teide', 3, ['Pico de Teide']], ['Mount Erebus', 3, ['Erebus']], ['Mount Mayon', 3, ['Mayon']], ['Merapi', 3], ['Taal', 3], ['Katla', 3], ['Surtsey', 3], ['Mauna Kea', 3], ['Mount Shasta', 3, ['Shasta']], ['Paricutin', 3], ['Mount Agung', 3, ['Agung']], ['Mount Unzen', 3, ['Unzen']], ['Mount Bromo', 3, ['Bromo']], ['Sakurajima', 3], ['Mount Ruapehu', 3, ['Ruapehu']], ['Mount Cameroon', 3], ['Mount Nyamuragira', 3, ['Nyamuragira']], ['Mount Lassen', 3], ['Mount Baker', 3], ['Soufriere', 3, ['Soufrière']], ['Mount Aso', 3, ['Aso']], ['Mount Ontake', 3], ['Mount Ararat', 3], ['Ararat', 3], ['Kelud', 3], ['Colima', 3], ['Villarrica', 3], ['Eldfell', 3], ['Grimsvotn', 3], ['Laki', 3], ['Mount Vulcano', 3, ['Vulcano']], ['Mount Katmai', 3], ['Mount Spurr', 3], ['Mount Pele', 3]] },
    { s: 'Geography', q: 'Name a type of natural hazard.', a: [
      ['Earthquake', 1], ['Flood', 1, ['Flooding']], ['Volcanic Eruption', 1, ['Volcano']], ['Tsunami', 1], ['Hurricane', 1], ['Tornado', 1], ['Drought', 1], ['Landslide', 2, ['Mudslide']], ['Avalanche', 2], ['Wildfire', 2, ['Forest Fire']], ['Cyclone', 2], ['Typhoon', 2], ['Storm', 2], ['Blizzard', 2], ['Heatwave', 2], ['Famine', 2], ['Sinkhole', 3], ['Hailstorm', 3, ['Hail']], ['Lightning', 3], ['Tidal Surge', 3, ['Storm Surge']], ['Coastal Erosion', 3], ['Cold Snap', 3], ['Dust Storm', 3], ['Sandstorm', 3], ['Fog', 3], ['Ice Storm', 3], ['Rock Fall', 3], ['Pyroclastic Flow', 4], ['Lahar', 4], ['Liquefaction', 4], ['Subsidence', 4], ['Water Spout', 4, ['Waterspout']], ['Meteor Strike', 4, ['Asteroid Impact']], ['Lava Flow', 4]] },
    { s: 'Geography', q: 'Name a waterfall.', a: [
      ['Niagara Falls', 1, ['Niagara']], ['Victoria Falls', 1], ['Angel Falls', 1], ['Powerscourt Waterfall', 1, ['Powerscourt']], ['Iguazu Falls', 2, ['Iguazu', 'Iguacu']], ['Torc Waterfall', 2, ['Torc']], ['Gullfoss', 2], ['Horseshoe Falls', 2], ['Yosemite Falls', 2], ['Kaieteur Falls', 2, ['Kaieteur']], ['Glencar Waterfall', 2, ['Glencar']], ['Aasleagh Falls', 2, ['Aasleagh']], ['Dettifoss', 2], ['Skogafoss', 2, ['Skógafoss']], ['Seljalandsfoss', 3], ['Reichenbach Falls', 3], ['Rhine Falls', 3], ['Plitvice', 3], ['Krimml Falls', 3], ['Sutherland Falls', 3], ['Tugela Falls', 3], ['Bridal Veil Falls', 3], ['Multnomah Falls', 3], ['Havasu Falls', 3], ['Gavarnie', 3], ['Staubbach', 3], ['Trummelbach', 3], ['Murchison Falls', 3], ['Blue Nile Falls', 3], ['Jog Falls', 3], ['Dudhsagar', 3], ['Detian', 3], ['Huangguoshu', 3], ['Yellowstone Falls', 3], ['Shoshone Falls', 3], ['Kjosfossen', 3], ['Voringfossen', 3], ['Nohkalikai', 3], ['Bigar', 3], ['Mardalsfossen', 3], ['Wallaman Falls', 3], ['Cascata delle Marmore', 3], ['Assaranca Waterfall', 3, ['Assaranca']], ['Mahon Falls', 3], ['Glenariff Waterfall', 3, ['Glenariff']], ['Glenevin Waterfall', 3, ['Glenevin']]] },
    { s: 'Geography', q: 'Name a lake or lough in Ireland.', a: [
      ['Lough Neagh', 1], ['Lough Corrib', 1, ['Corrib']], ['Lough Derg', 1, ['Derg']], ['Lough Ree', 1, ['Ree']], ['Lough Erne', 1, ['Erne']], ['Lough Mask', 1, ['Mask']], ['Killarney Lakes', 1, ['Lough Leane', 'Leane']], ['Lough Conn', 2, ['Conn']], ['Lough Allen', 2, ['Allen']], ['Lough Gill', 2, ['Gill']], ['Lough Gartan', 2, ['Gartan']], ['Lough Currane', 2, ['Currane']], ['Lough Ennell', 2, ['Ennell']], ['Lough Owel', 2, ['Owel']], ['Lough Sheelin', 2, ['Sheelin']], ['Lough Muckno', 2, ['Muckno']], ['Lough Key', 2, ['Key']], ['Lough Arrow', 2, ['Arrow']], ['Lough Gur', 2, ['Gur']], ['Strangford Lough', 2, ['Strangford']], ['Carlingford Lough', 2, ['Carlingford']], ['Belfast Lough', 2], ['Lough Swilly', 2, ['Swilly']], ['Lough Foyle', 2, ['Foyle']], ['Lough Melvin', 3, ['Melvin']], ['Lough Cullin', 3, ['Cullin']], ['Lough Carra', 3, ['Carra']], ['Lough Derravaragh', 3, ['Derravaragh']], ['Lough Ramor', 3, ['Ramor']], ['Lough Inchiquin', 3, ['Inchiquin']], ['Lough Caragh', 3, ['Caragh']], ['Lough Lene', 3, ['Lene']], ['Lough Oughter', 3, ['Oughter']], ['Lough Eske', 3, ['Eske']], ['Lough Veagh', 3, ['Veagh']], ['Lough Dan', 3, ['Dan']], ['Lough Tay', 3, ['Tay']], ['Lough Bray', 3, ['Bray']], ['Poulaphouca Reservoir', 3, ['Blessington Lakes']], ['Upper Lake', 3, ['Glendalough']], ['Lough Ine', 3, ['Ine']], ['Lough Hyne', 3, ['Hyne']], ['Lough Beg', 3, ['Beg']], ['Lough Fea', 3], ['Lough Finn', 3], ['Lough Doon', 3], ['Lough Ouler', 3], ['Lough Belshade', 3], ['Muckross Lake', 3, ['Muckross']], ['Lough Funshinagh', 4], ['Lough Egish', 4], ['Lough Ross', 4], ['Lough Scur', 4], ['Lough Gowna', 4, ['Gowna']], ['Lough Kinale', 4], ['Lough Iron', 4], ['Lough Bane', 4]] },
    { s: 'Geography', q: 'Name an airport in Ireland.', a: [
      ['Dublin Airport', 1, ['Dublin']], ['Shannon Airport', 1, ['Shannon']], ['Cork Airport', 1, ['Cork']], ['Belfast International', 1, ['Aldergrove']], ['George Best Belfast City', 1, ['Belfast City', 'Belfast']], ['Ireland West Airport Knock', 2, ['Knock']], ['Kerry Airport', 2, ['Kerry', 'Farranfore']], ['Donegal Airport', 2, ['Donegal', 'Carrickfinn']], ['City of Derry Airport', 2, ['Derry']], ['Waterford Airport', 2, ['Waterford']], ['Sligo Airport', 2, ['Sligo']], ['Weston Airport', 3, ['Weston']], ['Inishmore Airport', 3, ['Inishmore']], ['Inisheer Airport', 3, ['Inisheer']], ['Inishmaan Airport', 3, ['Inishmaan']], ['Baldonnel Casement Aerodrome', 3, ['Casement']]] },
    { s: 'Geography', q: 'Name a biome or type of natural vegetation region.', a: [
      ['Desert', 1], ['Rainforest', 1, ['Tropical Rainforest']], ['Grassland', 1], ['Tundra', 1], ['Forest', 1], ['Savanna', 2, ['Savannah']], ['Taiga', 2, ['Boreal Forest']], ['Temperate Forest', 2, ['Deciduous Forest']], ['Steppe', 2], ['Prairie', 2], ['Mountain', 2, ['Alpine']], ['Mediterranean', 3, ['Chaparral']], ['Mangrove', 3], ['Pampas', 3], ['Veldt', 3, ['Veld']], ['Ice Cap', 3, ['Polar']], ['Coniferous Forest', 3], ['Wetland', 3, ['Marsh']], ['Scrubland', 3, ['Scrub']], ['Heathland', 4, ['Heath']], ['Bog', 4], ['Coral Reef', 4], ['Savanna Grassland', 4], ['Montane', 4], ['Cloud Forest', 4], ['Tropical Dry Forest', 4], ['Temperate Rainforest', 4], ['Moorland', 4, ['Moor']], ['Scrub Woodland', 4]] },
    { s: 'Geography', q: 'Name a mineral or ore that is mined.', a: [
      ['Coal', 1], ['Gold', 1], ['Iron', 1, ['Iron Ore']], ['Diamond', 1], ['Silver', 1], ['Copper', 1], ['Salt', 2], ['Zinc', 2], ['Lead', 2], ['Tin', 2], ['Bauxite', 2, ['Aluminium']], ['Limestone', 2], ['Uranium', 2], ['Sand', 2], ['Gravel', 2], ['Clay', 2], ['Gypsum', 2], ['Nickel', 3], ['Platinum', 3], ['Potash', 3], ['Lithium', 3], ['Cobalt', 3], ['Manganese', 3], ['Graphite', 3], ['Tungsten', 3], ['Chromite', 3, ['Chromium']], ['Titanium', 3], ['Phosphate', 3], ['Slate', 3], ['Granite', 3], ['Marble', 3], ['Peat', 3], ['Sulphur', 3, ['Sulfur']], ['Barytes', 3], ['Dolomite', 3], ['Asbestos', 3], ['Quartz', 3], ['Rare Earth Elements', 4, ['Rare Earths']], ['Cinnabar', 4], ['Galena', 4], ['Sphalerite', 4], ['Hematite', 4], ['Magnetite', 4], ['Malachite', 4], ['Pitchblende', 4], ['Mica', 4], ['Feldspar', 4], ['Fluorite', 4], ['Talc', 4], ['Kaolin', 4], ['Tantalum', 4], ['Coltan', 4], ['Vanadium', 4], ['Molybdenum', 4], ['Antimony', 4], ['Mercury', 4]] },
    { s: 'Geography', q: 'Name a bay on the coast of Ireland.', a: [
      ['Dublin Bay', 1], ['Galway Bay', 1], ['Bantry Bay', 1], ['Dingle Bay', 1], ['Donegal Bay', 1], ['Clew Bay', 2], ['Tralee Bay', 2], ['Kenmare Bay', 2], ['Sligo Bay', 2], ['Killala Bay', 2], ['Dundalk Bay', 2], ['Wexford Bay', 2], ['Roaringwater Bay', 2], ['Courtmacsherry Bay', 2], ['Dungarvan Bay', 2], ['Smerwick Harbour', 2, ['Smerwick Bay']], ['Brandon Bay', 2], ['Blacksod Bay', 2], ['Broadhaven Bay', 2], ['Ventry Bay', 2], ['Castlemaine Harbour', 2], ['Ballinskelligs Bay', 2], ['Tramore Bay', 2], ['Youghal Bay', 2], ['Cork Harbour', 2], ['Waterford Harbour', 2], ['Rosslare Bay', 2], ['Killiney Bay', 2], ['Dundrum Bay', 2], ['Carlingford Lough', 2], ['Belfast Lough', 2], ['Strangford Lough', 2], ['Lough Swilly', 2], ['Lough Foyle', 2], ['Clifden Bay', 3], ['Kilkieran Bay', 3], ['Bertraghboy Bay', 3], ['Ballyheigue Bay', 3], ['Ballycotton Bay', 3], ['Glandore Bay', 3], ['Dunmanus Bay', 3], ['Berehaven', 3], ['Valentia Harbour', 3], ['Trawbreaga Bay', 3], ['Sheephaven Bay', 3], ['Mulroy Bay', 3], ['Gweebarra Bay', 3], ['Ballycastle Bay', 3], ['Murlough Bay', 3], ['Red Bay', 3], ['Bannow Bay', 3], ['Ballyteige Bay', 3], ['Helvick Bay', 3], ['Ardmore Bay', 3], ['Whiting Bay', 3], ['Kinsale Harbour', 3], ['Oysterhaven', 3], ['Castletownshend', 3], ['Glengarriff Bay', 3]] },
    { s: 'Geography', q: 'Name an official language of the European Union.', a: [
      ['English', 1], ['French', 1], ['German', 1], ['Spanish', 1], ['Italian', 1], ['Irish', 1, ['Gaeilge']], ['Portuguese', 2], ['Dutch', 2], ['Polish', 2], ['Greek', 2], ['Swedish', 2], ['Danish', 2], ['Finnish', 2], ['Czech', 3], ['Hungarian', 3], ['Romanian', 3], ['Bulgarian', 3], ['Croatian', 3], ['Slovak', 3], ['Slovenian', 3, ['Slovene']], ['Lithuanian', 3], ['Latvian', 3], ['Estonian', 3], ['Maltese', 3]] },
    { s: 'Geography', q: 'Name a part or feature of a volcano.', a: [
      ['Crater', 1], ['Lava', 1], ['Vent', 1], ['Magma Chamber', 1, ['Magma']], ['Cone', 1], ['Ash', 1, ['Ash Cloud']], ['Caldera', 2], ['Fissure', 2], ['Main Vent', 2], ['Secondary Vent', 2], ['Secondary Cone', 2], ['Conduit', 2, ['Pipe']], ['Side Vent', 2], ['Pyroclastic Flow', 3], ['Lava Flow', 3], ['Sill', 3], ['Dyke', 3, ['Dike']], ['Gases', 3, ['Gas']], ['Magma Pipe', 3], ['Layers of Ash', 3], ['Vent Pipe', 3], ['Bomb', 4, ['Volcanic Bomb']], ['Lapilli', 4], ['Parasitic Cone', 4], ['Lahar', 4], ['Crater Lake', 4], ['Lava Dome', 4]] },
    { s: 'Geography', q: 'Name a type of settlement.', a: [
      ['Village', 1], ['Town', 1], ['City', 1], ['Hamlet', 1], ['Capital City', 2, ['Capital']], ['Megacity', 2], ['Metropolis', 2], ['Conurbation', 2], ['Suburb', 2], ['Farm', 2, ['Farmstead']], ['Market Town', 3], ['Port Town', 3], ['Nucleated Settlement', 3], ['Linear Settlement', 3], ['Dispersed Settlement', 3], ['Ghost Town', 3], ['New Town', 3], ['Satellite Town', 3], ['Dormitory Town', 3, ['Commuter Town']], ['Garrison Town', 3], ['Mining Town', 3], ['Resort Town', 3], ['Satellite City', 3], ['Isolated Dwelling', 4], ['Rural Settlement', 4], ['Urban Settlement', 4], ['Primate City', 4], ['World City', 4, ['Global City']], ['Slum', 4], ['Shanty Town', 4, ['Favela']], ['Gated Community', 4], ['Cluster Settlement', 4], ['Clustered Settlement', 4], ['Ring Settlement', 4], ['Cross Roads Settlement', 4]] },
    { s: 'Geography', q: 'Name a city in the United Kingdom.', a: [
      ['London', 1], ['Manchester', 1], ['Birmingham', 1], ['Liverpool', 1], ['Edinburgh', 1], ['Glasgow', 1], ['Cardiff', 1], ['Belfast', 1], ['Leeds', 2], ['Sheffield', 2], ['Bristol', 2], ['Newcastle', 2], ['Nottingham', 2], ['Oxford', 2], ['Cambridge', 2], ['York', 2], ['Bath', 2], ['Aberdeen', 2], ['Dundee', 2], ['Swansea', 2], ['Derry', 2, ['Londonderry']], ['Southampton', 2], ['Portsmouth', 2], ['Leicester', 2], ['Coventry', 2], ['Brighton', 2], ['Canterbury', 2], ['Norwich', 2], ['Plymouth', 2], ['Exeter', 2], ['Inverness', 2], ['Stirling', 3], ['Perth', 3], ['Newport', 3], ['Armagh', 3], ['Lisburn', 3], ['Newry', 3], ['Bangor', 3], ['Chester', 3], ['Durham', 3], ['Lancaster', 3], ['Lincoln', 3], ['Carlisle', 3], ['Wakefield', 3], ['Bradford', 3], ['Hull', 3, ['Kingston upon Hull']], ['Sunderland', 3], ['Wolverhampton', 3], ['Stoke-on-Trent', 3], ['Salford', 3], ['Derby', 3], ['Peterborough', 3], ['Gloucester', 3], ['Worcester', 3], ['Winchester', 3], ['Salisbury', 3], ['Wells', 3], ['Truro', 3], ['Chichester', 3], ['Hereford', 3], ['Lichfield', 3], ['Ripon', 3], ['Ely', 3], ['St Albans', 3], ['Chelmsford', 3], ['Colchester', 3], ['Preston', 3], ['Doncaster', 3], ['Milton Keynes', 3], ['Southend-on-Sea', 3], ['Westminster', 3], ['Wrexham', 3], ['St Davids', 3], ['St Asaph', 3]] },
    { s: 'Geography', q: 'Name an element of the weather.', a: [
      ['Rain', 1, ['Rainfall']], ['Temperature', 1], ['Wind', 1], ['Sunshine', 1, ['Sun']], ['Snow', 1], ['Cloud', 1], ['Humidity', 2], ['Pressure', 2, ['Air Pressure']], ['Fog', 2], ['Hail', 2], ['Frost', 2], ['Wind Speed', 2], ['Wind Direction', 2], ['Storm', 2], ['Visibility', 3], ['Mist', 3], ['Precipitation', 3], ['Sleet', 3], ['Dew', 3], ['Thunder', 3], ['Lightning', 3], ['Cloud Cover', 3], ['Drizzle', 3], ['Ice', 3], ['Dew Point', 4], ['Sun Hours', 4], ['Relative Humidity', 4], ['Atmospheric Pressure', 4], ['Barometric Pressure', 4], ['Wind Chill', 4]] },
    { s: 'Geography', q: 'Name a famous lake in the world.', a: [
      ['Lake Superior', 1], ['Lake Victoria', 1], ['Lake Geneva', 1], ['Loch Ness', 1], ['Lough Neagh', 1], ['Lake Michigan', 1], ['Dead Sea', 1], ['Lake Huron', 2], ['Lake Erie', 2], ['Lake Ontario', 2], ['Lake Windermere', 2], ['Lake Como', 2], ['Lake Garda', 2], ['Lake Baikal', 2], ['Lake Titicaca', 2], ['Lake Tanganyika', 2], ['Caspian Sea', 2], ['Lake Malawi', 2], ['Lake Constance', 2], ['Lake Balaton', 2], ['Lake Maggiore', 2], ['Great Salt Lake', 2], ['Lake Chad', 2], ['Lake Tahoe', 2], ['Lake Louise', 2], ['Lake Lucerne', 2], ['Lake Zurich', 2], ['Lake Ladoga', 3], ['Lake Onega', 3], ['Lake Ohrid', 3], ['Lake Lugano', 3], ['Lake Eyre', 3], ['Lake Taupo', 3], ['Lake Maracaibo', 3], ['Lake Turkana', 3], ['Lake Nasser', 3], ['Lake Albert', 3], ['Lake Kivu', 3], ['Lake Volta', 3], ['Lake Kariba', 3], ['Lake Nicaragua', 3], ['Lake Champlain', 3], ['Lake Placid', 3], ['Lake Okeechobee', 3], ['Lake Powell', 3], ['Lake Mead', 3], ['Lake Vanern', 3], ['Lake Vattern', 3], ['Lake Saimaa', 3], ['Lake Peipus', 3], ['Lake Lomond', 3], ['Loch Lomond', 3], ['Lake Annecy', 3], ['Lake Bled', 3], ['Lake Aral', 3], ['Aral Sea', 3], ['Lake Toba', 3], ['Lake Biwa', 3]] },
    { s: 'Geography', q: 'Name a peninsula in the world.', a: [
      ['Iberian Peninsula', 1, ['Iberia']], ['Italian Peninsula', 1, ['Italy']], ['Florida', 1], ['Scandinavian Peninsula', 1, ['Scandinavia']], ['Arabian Peninsula', 1, ['Arabia']], ['Balkan Peninsula', 2, ['Balkans']], ['Korean Peninsula', 2, ['Korea']], ['Indian Subcontinent', 2, ['India']], ['Kamchatka', 2], ['Yucatan', 2, ['Yucatan Peninsula']], ['Jutland', 2], ['Baja California', 2], ['Malay Peninsula', 2, ['Malaysia']], ['Crimea', 2], ['Sinai', 2, ['Sinai Peninsula']], ['Cornwall', 2], ['Brittany', 2], ['Dingle Peninsula', 2, ['Dingle']], ['Iveragh Peninsula', 2, ['Iveragh', 'Ring of Kerry']], ['Beara Peninsula', 2, ['Beara']], ['Inishowen', 2], ['Labrador', 3], ['Alaska Peninsula', 3], ['Cape York Peninsula', 3, ['Cape York']], ['Anatolia', 3, ['Asia Minor']], ['Normandy', 3, ['Cotentin']], ['Gower Peninsula', 3, ['Gower']], ['Wirral', 3], ['Antarctic Peninsula', 3], ['Kola Peninsula', 3, ['Kola']], ['Taymyr Peninsula', 3, ['Taymyr']], ['Peloponnese', 3], ['Indochina', 3, ['Indochinese Peninsula']], ['Howth', 3], ['Mizen Head Peninsula', 3, ['Mizen']], ['Hook Peninsula', 3, ['Hook']], ['Sheep\'s Head Peninsula', 3], ['Cooley Peninsula', 3, ['Cooley']], ['Ards Peninsula', 3, ['Ards']], ['Loop Head', 3, ['Loop Head Peninsula']], ['Dursey', 3], ['Kowloon Peninsula', 3, ['Kowloon']], ['Shandong Peninsula', 3, ['Shandong']], ['Liaodong Peninsula', 3], ['Gaspe Peninsula', 3, ['Gaspé']], ['Olympic Peninsula', 3], ['Delmarva Peninsula', 3, ['Delmarva']], ['Kenai Peninsula', 3, ['Kenai']], ['Cape Cod', 3], ['Upper Peninsula', 3, ['Michigan Upper Peninsula']], ['Kintyre', 3, ['Mull of Kintyre']], ['Gallipoli', 3], ['Halkidiki', 3, ['Chalkidiki']], ['Istria', 3], ['Pelješac', 3, ['Peljesac']], ['Sorrento Peninsula', 3], ['Salento', 3], ['Gargano', 3], ['Cape Peninsula', 3, ['Cape of Good Hope']], ['Horn of Africa', 3], ['Arabian', 3], ['Eyre Peninsula', 3], ['Yorke Peninsula', 3], ['Mornington Peninsula', 3], ['Coromandel Peninsula', 3, ['Coromandel']], ['Banks Peninsula', 3]] },
    { s: 'Geography', q: 'Name a country that begins with the letter S.', a: [
      ['Spain', 1], ['Sweden', 1], ['Switzerland', 1], ['Scotland', 1], ['South Africa', 1], ['Saudi Arabia', 1], ['Singapore', 2], ['Senegal', 2], ['Serbia', 2], ['Slovakia', 2], ['Slovenia', 2], ['Somalia', 2], ['South Korea', 2, ['Korea']], ['Sri Lanka', 2], ['Sudan', 2], ['Syria', 2], ['Samoa', 2], ['Seychelles', 2], ['South Sudan', 3], ['Sierra Leone', 3], ['San Marino', 3], ['Solomon Islands', 3], ['Suriname', 3], ['Saint Lucia', 3, ['St Lucia']], ['Sao Tome and Principe', 3, ['Sao Tome']], ['Saint Kitts and Nevis', 3, ['St Kitts and Nevis']], ['Saint Vincent and the Grenadines', 3, ['St Vincent and the Grenadines']]] },
    { s: 'Geography', q: 'Name a country that begins with the letter C.', a: [
      ['China', 1], ['Canada', 1], ['Cuba', 1], ['Chile', 1], ['Colombia', 1], ['Croatia', 1], ['Cyprus', 1], ['Czech Republic', 2, ['Czechia']], ['Costa Rica', 2], ['Cameroon', 2], ['Cambodia', 2], ['Chad', 2], ['Congo', 2], ['Central African Republic', 3], ['Cape Verde', 3, ['Cabo Verde']], ['Comoros', 3], ['Cote d\'Ivoire', 3, ['Ivory Coast']]] },
    { s: 'Geography', q: 'Name a country that begins with the letter B.', a: [
      ['Brazil', 1], ['Belgium', 1], ['Bulgaria', 1], ['Bangladesh', 1], ['Bolivia', 1], ['Belarus', 1], ['Bahamas', 2], ['Bahrain', 2], ['Barbados', 2], ['Belize', 2], ['Benin', 2], ['Bhutan', 2], ['Botswana', 2], ['Brunei', 2], ['Burkina Faso', 2], ['Burundi', 2], ['Bosnia and Herzegovina', 3, ['Bosnia']]] },
    { s: 'Geography', q: 'Name a country that begins with the letter A.', a: [
      ['Australia', 1], ['Austria', 1], ['Argentina', 1], ['Afghanistan', 1], ['Algeria', 1], ['Albania', 1], ['Angola', 2], ['Armenia', 2], ['Azerbaijan', 2], ['Andorra', 2], ['Antigua and Barbuda', 3]] },
    { s: 'Geography', q: 'Name a country in the Middle East.', a: [
      ['Israel', 1], ['Iran', 1], ['Iraq', 1], ['Saudi Arabia', 1], ['Egypt', 1], ['Turkey', 1, ['Türkiye']], ['United Arab Emirates', 2, ['UAE', 'Dubai']], ['Qatar', 2], ['Kuwait', 2], ['Syria', 2], ['Jordan', 2], ['Lebanon', 2], ['Yemen', 2], ['Oman', 2], ['Palestine', 2], ['Bahrain', 3], ['Cyprus', 3]] },
    { s: 'Geography', q: 'Name a country where English is an official language.', a: [
      ['United Kingdom', 1, ['UK', 'Britain', 'England']], ['Ireland', 1], ['United States of America', 1, ['USA', 'United States', 'America']], ['Canada', 1], ['Australia', 1], ['New Zealand', 1], ['India', 2], ['South Africa', 2], ['Nigeria', 2], ['Jamaica', 2], ['Kenya', 2], ['Ghana', 2], ['Pakistan', 2], ['Singapore', 2], ['Philippines', 2], ['Malta', 2], ['Uganda', 2], ['Zimbabwe', 2], ['Zambia', 3], ['Malawi', 3], ['Botswana', 3], ['Namibia', 3], ['Tanzania', 3], ['Rwanda', 3], ['Liberia', 3], ['Sierra Leone', 3], ['Gambia', 3], ['Cameroon', 3], ['Fiji', 3], ['Papua New Guinea', 3], ['Bahamas', 3], ['Barbados', 3], ['Belize', 3], ['Guyana', 3], ['Trinidad and Tobago', 3], ['Lesotho', 3], ['Eswatini', 3, ['Swaziland']], ['South Sudan', 3], ['Samoa', 3], ['Seychelles', 3], ['Mauritius', 3], ['Antigua and Barbuda', 4], ['Dominica', 4], ['Grenada', 4], ['Saint Lucia', 4, ['St Lucia']], ['Saint Kitts and Nevis', 4, ['St Kitts and Nevis']], ['Saint Vincent and the Grenadines', 4, ['St Vincent and the Grenadines']], ['Solomon Islands', 4], ['Vanuatu', 4], ['Kiribati', 4], ['Tuvalu', 4], ['Nauru', 4], ['Palau', 4], ['Marshall Islands', 4], ['Micronesia', 4], ['Tonga', 4]] },
    { s: 'Geography', q: 'Name a country that the equator passes through.', a: [
      ['Brazil', 1], ['Kenya', 1], ['Ecuador', 1], ['Indonesia', 1], ['Colombia', 2], ['Uganda', 2], ['Somalia', 2], ['Gabon', 2], ['Democratic Republic of the Congo', 2, ['DRC', 'DR Congo']], ['Republic of the Congo', 3, ['Congo']], ['Sao Tome and Principe', 3], ['Maldives', 3], ['Kiribati', 3]] },
    { s: 'Geography', q: 'Name an Irish county with a coastline.', a: [
      ['Cork', 1], ['Kerry', 1], ['Dublin', 1], ['Galway', 1], ['Donegal', 1], ['Mayo', 1], ['Clare', 1], ['Wexford', 1], ['Waterford', 1], ['Antrim', 1], ['Down', 1], ['Sligo', 2], ['Wicklow', 2], ['Louth', 2], ['Limerick', 2], ['Derry', 2, ['Londonderry']], ['Meath', 3], ['Leitrim', 3]] },
    { s: 'Geography', q: 'Name a country with only red, white and blue on its flag.', a: [
      ['United Kingdom', 1, ['UK', 'Britain']], ['United States of America', 1, ['USA', 'United States', 'America']], ['France', 1], ['Netherlands', 1, ['Holland']], ['Russia', 1], ['Australia', 1], ['New Zealand', 1], ['Norway', 2], ['Iceland', 2], ['Czech Republic', 2, ['Czechia']], ['Slovakia', 2], ['Cuba', 2], ['Thailand', 2], ['Chile', 2], ['Panama', 2], ['Luxembourg', 2], ['North Korea', 2], ['Costa Rica', 3], ['Laos', 3], ['Liberia', 3], ['Taiwan', 3], ['Samoa', 3], ['Nepal', 3], ['Croatia', 3], ['Slovenia', 3], ['Serbia', 3], ['Paraguay', 3], ['Dominican Republic', 3], ['Fiji', 3], ['Cambodia', 3]] },
    { s: 'Geography', q: 'Name one of the 30 largest cities in the United States.', a: [
      ['New York', 1], ['Los Angeles', 1], ['Chicago', 1], ['Houston', 1], ['Philadelphia', 2], ['Phoenix', 2], ['San Antonio', 2], ['San Diego', 2], ['Dallas', 2], ['San Francisco', 2], ['Seattle', 2], ['Boston', 2], ['Las Vegas', 2], ['Washington DC', 2, ['Washington']], ['Jacksonville', 3], ['Fort Worth', 3], ['San Jose', 3], ['Austin', 3], ['Charlotte', 3], ['Columbus', 3], ['Indianapolis', 3], ['Denver', 3], ['Oklahoma City', 3], ['Nashville', 3], ['El Paso', 3], ['Portland', 3], ['Detroit', 3], ['Louisville', 3], ['Memphis', 3], ['Baltimore', 3]] },
    { s: 'History', q: 'Name an ancient civilisation.', a: [
      ['Egyptians', 1, ['Ancient Egypt', 'Egyptian', 'Egypt']], ['Romans', 1, ['Roman', 'Rome', 'Ancient Rome', 'Roman Empire']], ['Greeks', 1, ['Greek', 'Greece', 'Ancient Greece']], ['Aztecs', 2, ['Aztec']], ['Maya', 2, ['Mayans', 'Mayan']], ['Incas', 2, ['Inca']], ['Persians', 3, ['Persia', 'Persian Empire']], ['Sumerians', 3, ['Sumer']], ['Babylonians', 3, ['Babylon']], ['Assyrians', 3, ['Assyria']], ['Phoenicians', 3], ['Mesopotamians', 3, ['Mesopotamia']], ['Minoans', 4, ['Minoan']], ['Carthaginians', 4, ['Carthage']], ['Hittites', 4], ['Etruscans', 4], ['Indus Valley', 4, ['Harappan', 'Indus Valley Civilisation']], ['Olmecs', 4]] },
    { s: 'History', q: 'Name a city-state of ancient Greece.', a: [
      ['Athens', 1], ['Sparta', 1], ['Corinth', 2], ['Thebes', 2], ['Argos', 3], ['Syracuse', 3], ['Mycenae', 3], ['Megara', 4], ['Miletus', 4], ['Ephesus', 4], ['Eretria', 4], ['Aegina', 4], ['Rhodes', 4], ['Samos', 4], ['Byzantium', 4]] },
    { s: 'History', q: 'Name a town or city in Ireland founded or developed by the Vikings.', a: [
      ['Dublin', 1], ['Waterford', 1], ['Limerick', 2], ['Wexford', 2], ['Cork', 2], ['Wicklow', 3], ['Arklow', 4], ['Youghal', 4], ['Strangford', 4], ['Annagassan', 4, ['Linn Duachaill']]] },
    { s: 'History', q: 'Name a country that fought in the Korean War.', a: [
      ['North Korea', 1, ['DPRK']], ['South Korea', 1, ['Republic of Korea', 'ROK']], ['United States', 1, ['USA', 'US', 'America']], ['China', 1], ['United Kingdom', 2, ['UK', 'Britain', 'Great Britain']], ['Canada', 2], ['Australia', 2], ['Turkey', 3], ['France', 3], ['Soviet Union', 3, ['USSR', 'Russia']], ['Philippines', 3], ['Thailand', 3], ['Greece', 3], ['New Zealand', 3], ['Ethiopia', 4], ['Belgium', 4], ['Netherlands', 4], ['Colombia', 4], ['South Africa', 4], ['Luxembourg', 4]] },
    { s: 'History', q: 'Name a country that fought in the Vietnam War.', a: [
      ['North Vietnam', 1], ['South Vietnam', 1], ['United States', 1, ['USA', 'US', 'America']], ['Australia', 2], ['South Korea', 2], ['China', 3], ['Soviet Union', 3, ['USSR', 'Russia']], ['New Zealand', 3], ['Thailand', 3], ['Philippines', 3], ['Cambodia', 4], ['Laos', 4], ['North Korea', 4]] },
    { s: 'History', q: 'Name a crisis, conflict or major event of the Cold War.', a: [
      ['Cuban Missile Crisis', 1, ['Cuban Crisis']], ['Berlin Wall', 1, ['Building of the Berlin Wall']], ['Vietnam War', 1, ['Vietnam']], ['Korean War', 1, ['Korea']], ['Berlin Blockade', 2, ['Berlin Airlift', 'Berlin Crisis']], ['Bay of Pigs', 2, ['Bay of Pigs Invasion']], ['Space Race', 2], ['Arms Race', 2, ['Nuclear Arms Race']], ['Hungarian Uprising', 3, ['Hungarian Revolution', 'Hungary 1956']], ['Prague Spring', 3], ['Suez Crisis', 3, ['Suez']], ['Soviet invasion of Afghanistan', 3, ['Afghanistan', 'Soviet-Afghan War']], ['U-2 Incident', 4, ['U2 Incident', 'U-2 Crisis']], ['Greek Civil War', 4], ['Solidarity', 4, ['Polish Solidarity']], ['Cuban Revolution', 4]] },
    { s: 'History', q: 'Name a part of a medieval castle.', a: [
      ['Keep', 1, ['Donjon']], ['Moat', 1], ['Drawbridge', 1], ['Tower', 1], ['Dungeon', 1], ['Battlements', 2, ['Crenellations']], ['Portcullis', 2], ['Turret', 2], ['Gatehouse', 2], ['Arrow slit', 2, ['Arrow loop', 'Loophole']], ['Curtain wall', 3, ['Wall', 'Castle wall']], ['Bailey', 3, ['Courtyard', 'Ward']], ['Great hall', 3, ['Hall']], ['Murder hole', 3], ['Chapel', 3], ['Ramparts', 3, ['Rampart']], ['Barbican', 4], ['Oubliette', 4], ['Garderobe', 4], ['Machicolation', 4], ['Parapet', 4]] },
    { s: 'History', q: 'Name a piece of armour worn by a medieval knight.', a: [
      ['Helmet', 1, ['Helm']], ['Shield', 1], ['Chainmail', 1, ['Chain mail', 'Mail']], ['Breastplate', 1, ['Chest plate', 'Cuirass']], ['Gauntlets', 2], ['Plate armour', 2, ['Plate', 'Full plate']], ['Visor', 3], ['Greaves', 3, ['Shin guards']], ['Pauldron', 3, ['Shoulder guard']], ['Vambrace', 4], ['Gorget', 4], ['Cuisses', 4], ['Coif', 4], ['Sabatons', 4, ['Solleret']], ['Surcoat', 4], ['Tabard', 4]] },
    { s: 'History', q: 'Name a weapon used in medieval warfare.', a: [
      ['Sword', 1], ['Bow', 1, ['Bow and arrow', 'Arrows', 'Arrow']], ['Crossbow', 1], ['Spear', 1], ['Axe', 1, ['Battle axe', 'Battleaxe']], ['Longbow', 2, ['Long bow']], ['Dagger', 2], ['Mace', 2], ['Lance', 2], ['Catapult', 2], ['Trebuchet', 2], ['Battering ram', 2, ['Ram']], ['Halberd', 3], ['Pike', 3], ['Flail', 3, ['Morning star']], ['War hammer', 3, ['Warhammer']], ['Ballista', 3], ['Cannon', 3], ['Siege tower', 3], ['Sling', 4], ['Mangonel', 4], ['Javelin', 4], ['Greek fire', 4]] },
    { s: 'History', q: 'Name a famous Roman building or structure.', a: [
      ['Colosseum', 1, ['Coliseum']], ['Aqueduct', 1], ['Roman baths', 1, ['Baths', 'Thermae']], ['Roman road', 1, ['Road']], ['Forum', 2, ['Roman Forum']], ['Pantheon', 2], ['Hadrian\'s Wall', 2], ['Villa', 2], ['Temple', 2], ['Triumphal arch', 2, ['Arch', 'Arch of Constantine', 'Arch of Titus']], ['Theatre', 2, ['Theater']], ['Fort', 2, ['Castrum', 'Roman fort']], ['Amphitheatre', 3], ['Circus Maximus', 3, ['Circus']], ['Basilica', 3], ['Bridge', 3, ['Roman bridge']], ['Antonine Wall', 3], ['Sewer', 4, ['Cloaca Maxima']], ['Trajan\'s Column', 4], ['Insula', 4]] },
    { s: 'History', q: 'Name a weapon or military vehicle used in World War I.', a: [
      ['Machine gun', 1, ['Maxim gun']], ['Tank', 1], ['Rifle', 1], ['Poison gas', 1, ['Gas', 'Mustard gas', 'Chlorine gas']], ['Aeroplane', 1, ['Airplane', 'Plane', 'Aircraft', 'Biplane']], ['Submarine', 1, ['U-boat', 'U boat']], ['Grenade', 2, ['Hand grenade']], ['Artillery', 2, ['Cannon']], ['Bayonet', 2], ['Zeppelin', 2, ['Airship']], ['Battleship', 2, ['Dreadnought']], ['Pistol', 2, ['Revolver', 'Handgun']], ['Flamethrower', 3], ['Mortar', 3], ['Howitzer', 3], ['Barbed wire', 3], ['Landmine', 3, ['Mine']], ['Torpedo', 3], ['Destroyer', 4], ['Big Bertha', 4, ['Paris Gun']]] },
    { s: 'History', q: 'Name a people who invaded or settled in Britain before 1100.', a: [
      ['Romans', 1], ['Vikings', 1], ['Normans', 1], ['Anglo-Saxons', 1, ['Anglo Saxons']], ['Celts', 2, ['Britons']], ['Angles', 2], ['Saxons', 2], ['Danes', 2], ['Jutes', 3], ['Beaker people', 4, ['Beaker folk']]] },
    { s: 'History', q: 'Name a god or goddess of ancient Egypt.', a: [
      ['Ra', 1, ['Re', 'Amun-Ra', 'Amun Ra']], ['Anubis', 1], ['Osiris', 1], ['Isis', 1], ['Horus', 2], ['Seth', 2, ['Set']], ['Thoth', 2], ['Bastet', 2, ['Bast']], ['Hathor', 3], ['Ptah', 3], ['Amun', 3, ['Amon', 'Amen']], ['Sekhmet', 3], ['Sobek', 3], ['Aten', 3], ['Maat', 3], ['Nut', 4], ['Geb', 4], ['Nephthys', 4], ['Khnum', 4], ['Tefnut', 4], ['Khonsu', 4], ['Atum', 4], ['Taweret', 4]] },
    { s: 'History', q: 'Name a god or goddess of ancient Greece.', a: [
      ['Zeus', 1], ['Poseidon', 1], ['Athena', 1], ['Apollo', 1], ['Hades', 1], ['Hera', 2], ['Artemis', 2], ['Ares', 2], ['Aphrodite', 2], ['Hermes', 2], ['Hephaestus', 3], ['Demeter', 3], ['Dionysus', 3], ['Persephone', 3], ['Pan', 3], ['Nike', 3], ['Gaia', 3], ['Hestia', 4], ['Hecate', 4], ['Helios', 4], ['Uranus', 4], ['Cronus', 4, ['Kronos']], ['Nemesis', 4], ['Hypnos', 4], ['Selene', 4]] },
    { s: 'History', q: 'Name a god or goddess of ancient Rome.', a: [
      ['Jupiter', 1], ['Mars', 1], ['Venus', 1], ['Neptune', 1], ['Mercury', 1], ['Juno', 2], ['Minerva', 2], ['Diana', 2], ['Apollo', 2], ['Vulcan', 2], ['Bacchus', 2], ['Pluto', 2], ['Saturn', 2], ['Cupid', 2], ['Ceres', 3], ['Vesta', 3], ['Janus', 3], ['Luna', 3], ['Aurora', 4], ['Fortuna', 4], ['Bellona', 4], ['Faunus', 4], ['Flora', 4], ['Victoria', 4], ['Somnus', 4]] },
    { s: 'History', q: 'Name a type of person in medieval society.', a: [
      ['King', 1], ['Knight', 1], ['Peasant', 1], ['Lord', 1], ['Serf', 2], ['Baron', 2], ['Bishop', 2], ['Monk', 2], ['Priest', 2], ['Noble', 2, ['Nobleman']], ['Vassal', 3], ['Squire', 3], ['Page', 3], ['Nun', 3], ['Villein', 3], ['Earl', 3], ['Duke', 3], ['Blacksmith', 3], ['Miller', 3], ['Yeoman', 3], ['Abbot', 3], ['Archer', 3], ['Steward', 4], ['Bailiff', 4], ['Reeve', 4], ['Freeman', 4]] },
    { s: 'History', q: 'Name a city-state of Renaissance Italy.', a: [
      ['Florence', 1], ['Venice', 1], ['Milan', 1], ['Genoa', 2], ['Naples', 2], ['Rome', 2, ['Papal States', 'Papal State']], ['Pisa', 2], ['Siena', 3], ['Bologna', 3], ['Mantua', 3], ['Ferrara', 3], ['Urbino', 3], ['Padua', 3], ['Verona', 3], ['Parma', 3], ['Lucca', 4], ['Modena', 4], ['Turin', 4, ['Savoy', 'Piedmont']], ['Perugia', 4], ['Ravenna', 4], ['Amalfi', 4]] },
    { s: 'History', q: 'Name a member of the Commonwealth of Nations.', a: [
      ['United Kingdom', 1, ['UK', 'Britain', 'Great Britain']], ['Canada', 1], ['Australia', 1], ['India', 1], ['New Zealand', 2], ['South Africa', 2], ['Nigeria', 2], ['Jamaica', 2], ['Kenya', 2], ['Pakistan', 2], ['Ghana', 3], ['Malta', 3], ['Cyprus', 3], ['Singapore', 3], ['Malaysia', 3], ['Bangladesh', 3], ['Sri Lanka', 3], ['Uganda', 3], ['Tanzania', 3], ['Zambia', 3], ['Fiji', 3], ['Barbados', 3], ['Bahamas', 3, ['The Bahamas']], ['Trinidad and Tobago', 3, ['Trinidad']], ['Botswana', 4], ['Malawi', 4], ['Mozambique', 4], ['Rwanda', 4], ['Cameroon', 4], ['Gabon', 4], ['Togo', 4], ['Namibia', 4], ['Lesotho', 4], ['Eswatini', 4, ['Swaziland']], ['Sierra Leone', 4], ['Gambia', 4, ['The Gambia']], ['Seychelles', 4], ['Mauritius', 4], ['Maldives', 4], ['Brunei', 4], ['Samoa', 4], ['Tonga', 4], ['Tuvalu', 4], ['Nauru', 4], ['Kiribati', 4], ['Vanuatu', 4], ['Solomon Islands', 4], ['Papua New Guinea', 4, ['PNG']], ['Belize', 4], ['Guyana', 4], ['Grenada', 4], ['Dominica', 4], ['Antigua and Barbuda', 4, ['Antigua']], ['Saint Lucia', 4, ['St Lucia']], ['Saint Kitts and Nevis', 4, ['St Kitts and Nevis', 'St Kitts', 'Saint Kitts']], ['Saint Vincent and the Grenadines', 4, ['St Vincent', 'Saint Vincent', 'St Vincent and the Grenadines']]] },
    { s: 'History', q: 'Name an epidemic or pandemic from history.', a: [
      ['Black Death', 1, ['Plague', 'The Plague', 'Bubonic plague', 'Black Plague']], ['Spanish flu', 1, ['Spanish influenza', '1918 flu', '1918 influenza']], ['COVID-19', 1, ['Covid', 'Coronavirus', 'Covid 19']], ['Smallpox', 2], ['Cholera', 2], ['HIV/AIDS', 2, ['AIDS', 'HIV']], ['Tuberculosis', 2, ['TB', 'Consumption']], ['Typhus', 3], ['Swine flu', 3, ['H1N1']], ['SARS', 3], ['Ebola', 3], ['Polio', 3, ['Poliomyelitis']], ['Measles', 3], ['Great Plague', 3, ['Great Plague of London', 'Plague of London']], ['Malaria', 3], ['Yellow fever', 3], ['Asian flu', 4], ['Hong Kong flu', 4], ['Justinian Plague', 4, ['Plague of Justinian']], ['Antonine Plague', 4], ['Leprosy', 4], ['Zika', 4]] },
    { s: 'History', q: 'Name a United States president who died in office.', a: [
      ['Abraham Lincoln', 1, ['Lincoln']], ['John F. Kennedy', 1, ['JFK', 'Kennedy', 'John Kennedy']], ['Franklin D. Roosevelt', 1, ['FDR', 'Franklin Roosevelt', 'Roosevelt']], ['William McKinley', 2, ['McKinley']], ['James Garfield', 2, ['Garfield']], ['Warren Harding', 3, ['Harding', 'Warren G. Harding']], ['William Henry Harrison', 4, ['Harrison', 'William Harrison']], ['Zachary Taylor', 4, ['Taylor']]] },
    { s: 'History', q: 'Name a country that fought in the Pacific War of World War II.', a: [
      ['Japan', 1], ['United States', 1, ['USA', 'US', 'America']], ['China', 2], ['United Kingdom', 2, ['UK', 'Britain', 'Great Britain']], ['Australia', 2], ['New Zealand', 3], ['Netherlands', 3, ['Dutch', 'Dutch East Indies']], ['Philippines', 3], ['Canada', 3], ['India', 3], ['Thailand', 3], ['Soviet Union', 3, ['USSR', 'Russia']], ['Mongolia', 4], ['Burma', 4], ['Malaya', 4, ['Malaysia']], ['Mexico', 4]] },
    { s: 'History', q: 'Name a country in Africa that was once a British colony.', a: [
      ['Nigeria', 1], ['Kenya', 1], ['South Africa', 1], ['Egypt', 2], ['Ghana', 2, ['Gold Coast']], ['Uganda', 2], ['Zimbabwe', 2, ['Rhodesia', 'Southern Rhodesia']], ['Sudan', 3], ['Tanzania', 3, ['Tanganyika', 'Zanzibar']], ['Zambia', 3, ['Northern Rhodesia']], ['Malawi', 3, ['Nyasaland']], ['Botswana', 3], ['Sierra Leone', 3], ['Gambia', 3, ['The Gambia']], ['Lesotho', 4], ['Eswatini', 4, ['Swaziland']], ['Somalia', 4, ['British Somaliland']], ['Mauritius', 4], ['Seychelles', 4], ['Namibia', 4], ['Cameroon', 4]] },
    { s: 'History', q: 'Name a country that was once a Spanish colony.', a: [
      ['Mexico', 1], ['Cuba', 1], ['Philippines', 1], ['Peru', 2], ['Argentina', 2], ['Chile', 2], ['Colombia', 2], ['Venezuela', 2], ['Bolivia', 3], ['Ecuador', 3], ['Paraguay', 3], ['Uruguay', 3], ['Panama', 3], ['Costa Rica', 3], ['Guatemala', 3], ['Honduras', 3], ['Nicaragua', 3], ['El Salvador', 3], ['Dominican Republic', 3], ['Puerto Rico', 3], ['Guam', 4], ['Equatorial Guinea', 4]] },
    { s: 'History', q: 'Name a country that large numbers of Irish people emigrated to in the 19th or 20th century.', a: [
      ['United States', 1, ['USA', 'US', 'America', 'United States of America']], ['England', 1, ['Britain', 'UK', 'Great Britain', 'United Kingdom']], ['Australia', 1], ['Canada', 1], ['New Zealand', 2], ['Argentina', 3], ['South Africa', 3], ['Scotland', 3], ['Wales', 4], ['Newfoundland', 4], ['Brazil', 4], ['Chile', 4], ['Mexico', 4]] },
    { s: 'History', q: 'Name a ruler or leader known as "the Great".', a: [
      ['Alexander the Great', 1, ['Alexander']], ['Alfred the Great', 1, ['Alfred']], ['Peter the Great', 1, ['Peter']], ['Catherine the Great', 1, ['Catherine']], ['Frederick the Great', 2, ['Frederick']], ['Cyrus the Great', 3, ['Cyrus']], ['Constantine the Great', 3, ['Constantine']], ['Herod the Great', 3, ['Herod']], ['Pompey the Great', 3, ['Pompey']], ['Akbar the Great', 3, ['Akbar']], ['Canute the Great', 3, ['Canute', 'Cnut', 'Cnut the Great']], ['Ivan the Great', 4, ['Ivan']], ['Darius the Great', 4, ['Darius']], ['Casimir the Great', 4, ['Casimir']]] },
    { s: 'History', q: 'Name a royal house or dynasty that ruled England or Britain.', a: [
      ['Tudor', 1, ['House of Tudor', 'Tudors']], ['Stuart', 1, ['Stewart', 'House of Stuart', 'Stuarts']], ['Windsor', 1, ['House of Windsor']], ['Plantagenet', 2, ['House of Plantagenet', 'Plantagenets']], ['Hanover', 2, ['House of Hanover', 'Hannover']], ['Lancaster', 2, ['House of Lancaster', 'Lancastrians']], ['York', 2, ['House of York', 'Yorkists']], ['Norman', 2, ['House of Normandy', 'Normandy', 'Normans']], ['Wessex', 3, ['House of Wessex']], ['Saxe-Coburg and Gotha', 3, ['Saxe-Coburg', 'Saxe Coburg Gotha']], ['Angevin', 3, ['Anjou']], ['Blois', 4, ['House of Blois']], ['Godwin', 4], ['Orange', 4, ['Orange-Nassau']]] },
    { s: 'History', q: 'Name a leader or figure of the US Civil Rights Movement.', a: [
      ['Martin Luther King', 1, ['MLK', 'Martin Luther King Jr', 'King', 'Dr King']], ['Rosa Parks', 1, ['Parks']], ['Malcolm X', 1, ['Malcolm']], ['Jesse Jackson', 3], ['Medgar Evers', 3, ['Evers']], ['John Lewis', 3], ['Ruby Bridges', 3], ['Coretta Scott King', 3, ['Coretta King']], ['Angela Davis', 3], ['Ralph Abernathy', 4, ['Abernathy']], ['Stokely Carmichael', 4, ['Carmichael']], ['Thurgood Marshall', 4], ['Ella Baker', 4], ['Bayard Rustin', 4, ['Rustin']], ['Fannie Lou Hamer', 4, ['Hamer']], ['James Meredith', 4], ['Huey Newton', 4], ['Claudette Colvin', 4]] },
    { s: 'History', q: 'Name a battle of World War I on the Western Front.', a: [
      ['Somme', 1, ['Battle of the Somme']], ['Verdun', 1, ['Battle of Verdun']], ['Ypres', 1, ['Battle of Ypres']], ['Passchendaele', 2, ['Third Battle of Ypres']], ['Marne', 2, ['Battle of the Marne']], ['Mons', 2, ['Battle of Mons']], ['Arras', 3], ['Cambrai', 3], ['Loos', 3], ['Vimy Ridge', 3, ['Vimy']], ['Messines', 3], ['Amiens', 3], ['Aisne', 3], ['Neuve Chapelle', 4], ['Belleau Wood', 4], ['Meuse-Argonne', 4, ['Argonne']], ['Saint-Mihiel', 4, ['St Mihiel']], ['Hundred Days Offensive', 4, ['Hundred Days']]] },
    { s: 'English', q: 'Name a Hogwarts professor in the Harry Potter books.', a: [
      ['Snape', 1, ['Severus Snape', 'Professor Snape']], ['Dumbledore', 1, ['Albus Dumbledore']], ['McGonagall', 1, ['Minerva McGonagall']], ['Hagrid', 1, ['Rubeus Hagrid']], ['Lupin', 2, ['Remus Lupin']], ['Lockhart', 2, ['Gilderoy Lockhart']], ['Umbridge', 2, ['Dolores Umbridge']], ['Flitwick', 2, ['Filius Flitwick']], ['Sprout', 2, ['Pomona Sprout']], ['Slughorn', 2, ['Horace Slughorn']], ['Quirrell', 2, ['Quirinus Quirrell']], ['Trelawney', 2, ['Sybill Trelawney']], ['Moody', 2, ['Mad-Eye Moody', 'Alastor Moody']], ['Binns', 3, ['Professor Binns']], ['Madam Hooch', 3, ['Hooch']], ['Firenze', 3], ['Grubbly-Plank', 4, ['Professor Grubbly-Plank']], ['Sinistra', 4], ['Vector', 4, ['Professor Vector']], ['Burbage', 4, ['Charity Burbage']], ['Kettleburn', 4]] },
    { s: 'English', q: 'Name a student at Hogwarts in the Harry Potter books.', a: [
      ['Harry Potter', 1, ['Harry']], ['Ron Weasley', 1, ['Ron']], ['Hermione Granger', 1, ['Hermione']], ['Draco Malfoy', 1, ['Draco']], ['Neville Longbottom', 2, ['Neville']], ['Luna Lovegood', 2, ['Luna']], ['Ginny Weasley', 2, ['Ginny']], ['Fred Weasley', 2, ['Fred']], ['George Weasley', 2, ['George']], ['Cedric Diggory', 2, ['Cedric']], ['Cho Chang', 2, ['Cho']], ['Seamus Finnigan', 3, ['Seamus']], ['Dean Thomas', 3], ['Lavender Brown', 3, ['Lavender']], ['Parvati Patil', 3, ['Parvati']], ['Crabbe', 3, ['Vincent Crabbe']], ['Goyle', 3, ['Gregory Goyle']], ['Colin Creevey', 3], ['Percy Weasley', 3, ['Percy']], ['Oliver Wood', 3], ['Pansy Parkinson', 4, ['Pansy']], ['Blaise Zabini', 4], ['Padma Patil', 4], ['Hannah Abbott', 4], ['Susan Bones', 4], ['Ernie Macmillan', 4], ['Terry Boot', 4], ['Katie Bell', 4], ['Angelina Johnson', 4], ['Lee Jordan', 4]] },
    { s: 'English', q: 'Name a magical creature in the Harry Potter books.', a: [
      ['dragon', 1], ['house-elf', 1, ['house elf', 'elf']], ['phoenix', 1], ['centaur', 1], ['giant', 1], ['troll', 1], ['unicorn', 1], ['werewolf', 1], ['goblin', 1], ['dementor', 1], ['hippogriff', 2], ['basilisk', 2], ['thestral', 2], ['boggart', 2], ['merpeople', 2, ['merperson', 'mermaid']], ['ghost', 2], ['owl', 2], ['three-headed dog', 2, ['Fluffy']], ['acromantula', 3, ['giant spider']], ['niffler', 3], ['bowtruckle', 3], ['pixie', 3, ['Cornish pixie']], ['gnome', 3, ['garden gnome']], ['poltergeist', 3, ['Peeves']], ['blast-ended skrewt', 4, ['skrewt']], ['kneazle', 4], ['grindylow', 4], ['hinkypunk', 4], ['salamander', 4], ['occamy', 4], ['demiguise', 4], ['erumpent', 4]] },
    { s: 'English', q: 'Name a book by Dr. Seuss.', a: [
      ['The Cat in the Hat', 1, ['Cat in the Hat']], ['Green Eggs and Ham', 1], ['The Lorax', 1, ['Lorax']], ['How the Grinch Stole Christmas', 1, ['The Grinch', 'Grinch']], ['Horton Hears a Who', 1], ['One Fish Two Fish Red Fish Blue Fish', 2, ['One Fish Two Fish']], ['Oh, the Places You\'ll Go', 2, ['Oh the Places Youll Go']], ['Fox in Socks', 2], ['Hop on Pop', 2], ['Horton Hatches the Egg', 2], ['The Cat in the Hat Comes Back', 2], ['The Sneetches', 3], ['Yertle the Turtle', 3], ['And to Think That I Saw It on Mulberry Street', 3, ['Mulberry Street']], ['The Foot Book', 3], ['Mr. Brown Can Moo! Can You?', 3, ['Mr Brown Can Moo']], ['There\'s a Wocket in My Pocket', 3, ['Wocket in My Pocket']], ['Dr. Seuss\'s ABC', 3, ['Dr Seuss ABC']], ['The Butter Battle Book', 4], ['Bartholomew and the Oobleck', 4], ['If I Ran the Zoo', 4], ['The 500 Hats of Bartholomew Cubbins', 4, ['500 Hats of Bartholomew Cubbins']], ['Hunches in Bunches', 4], ['McElligot\'s Pool', 4]] },
    { s: 'English', q: 'Name a children\'s book by Julia Donaldson.', a: [
      ['The Gruffalo', 1, ['Gruffalo']], ['Room on the Broom', 1], ['The Gruffalo\'s Child', 1, ['Gruffalos Child']], ['Stick Man', 1], ['Zog', 2], ['The Snail and the Whale', 2], ['Superworm', 2], ['A Squash and a Squeeze', 2], ['The Highway Rat', 2], ['Monkey Puzzle', 2], ['Tiddler', 2], ['What the Ladybird Heard', 2], ['Tabby McTat', 3], ['The Smartest Giant in Town', 3], ['Charlie Cook\'s Favourite Book', 3, ['Charlie Cooks Favourite Book']], ['The Detective Dog', 3], ['Cave Baby', 3], ['The Scarecrows\' Wedding', 3, ['The Scarecrows Wedding']], ['Sharing a Shell', 3], ['The Singing Mermaid', 4], ['Tyrannosaurus Drip', 4], ['The Troll', 4], ['Spiderman', 4], ['The Paper Dolls', 4], ['The Rhyming Rabbit', 4], ['The Giants and the Joneses', 4]] },
    { s: 'English', q: 'Name a children\'s book by David Walliams.', a: [
      ['Gangsta Granny', 1], ['Billionaire Boy', 1], ['Mr Stink', 1], ['The Boy in the Dress', 1], ['Demon Dentist', 1], ['Awful Auntie', 1], ['Ratburger', 2], ['Grandpa\'s Great Escape', 2, ['Grandpas Great Escape']], ['The Midnight Gang', 2], ['Bad Dad', 2], ['The Ice Monster', 2], ['Fing', 2], ['Slime', 2], ['The World\'s Worst Children', 2, ['Worlds Worst Children']], ['The Beast of Buckingham Palace', 3], ['Code Name Bananas', 3], ['Megamonster', 3], ['Gangsta Granny Strikes Again', 3], ['Spaceboy', 3], ['Robodad', 3], ['Time Travelling Granny', 3], ['The Blunders', 3], ['The Bolds', 4], ['The Slightly Annoying Elephant', 4], ['The First Hippo on the Moon', 4], ['The Bear Who Went Boo', 4], ['The Platypus Police Squad', 4], ['Prince Albert\'s Great Adventure', 4]] },
    { s: 'English', q: 'Name a character in The Hunger Games books.', a: [
      ['Katniss Everdeen', 1, ['Katniss']], ['Peeta Mellark', 1, ['Peeta']], ['Gale Hawthorne', 1, ['Gale']], ['President Snow', 1, ['Snow', 'Coriolanus Snow']], ['Primrose Everdeen', 2, ['Prim', 'Primrose']], ['Haymitch Abernathy', 2, ['Haymitch']], ['Effie Trinket', 2, ['Effie']], ['Rue', 2], ['Cinna', 2], ['Finnick Odair', 2, ['Finnick']], ['Cato', 2], ['Clove', 2], ['Foxface', 3], ['Glimmer', 3], ['Marvel', 3], ['Thresh', 3], ['Johanna Mason', 3, ['Johanna']], ['President Coin', 3, ['Alma Coin', 'Coin']], ['Caesar Flickerman', 3, ['Caesar']], ['Beetee', 3], ['Mags', 3], ['Annie Cresta', 3], ['Plutarch Heavensbee', 4, ['Plutarch']], ['Seneca Crane', 4], ['Lucy Gray Baird', 4, ['Lucy Gray']], ['Wiress', 4], ['Cashmere', 4], ['Gloss', 4], ['Madge Undersee', 4, ['Madge']], ['Buttercup', 4], ['Claudius Templesmith', 4]] },
    { s: 'English', q: 'Name a character in the Twilight books.', a: [
      ['Bella Swan', 1, ['Bella']], ['Edward Cullen', 1, ['Edward']], ['Jacob Black', 1, ['Jacob']], ['Alice Cullen', 2, ['Alice']], ['Carlisle Cullen', 2, ['Carlisle']], ['Esme Cullen', 2, ['Esme']], ['Rosalie Hale', 2, ['Rosalie']], ['Emmett Cullen', 2, ['Emmett']], ['Jasper Hale', 2, ['Jasper']], ['Renesmee', 2], ['Charlie Swan', 2, ['Charlie']], ['Aro', 3], ['Victoria', 3], ['James', 3], ['Laurent', 3], ['Billy Black', 3, ['Billy']], ['Renee', 3], ['Jessica Stanley', 3, ['Jessica']], ['Mike Newton', 3, ['Mike']], ['Angela Weber', 3, ['Angela']], ['Sam Uley', 3, ['Sam']], ['Jane', 3], ['Seth Clearwater', 3, ['Seth']], ['Leah Clearwater', 3, ['Leah']], ['Caius', 4], ['Marcus', 4], ['Alec', 4], ['Embry Call', 4, ['Embry']], ['Quil Ateara', 4, ['Quil']], ['Eric Yorkie', 4], ['Tyler Crowley', 4], ['Demetri', 4], ['Felix', 4]] },
    { s: 'English', q: 'Name a character in Alice\'s Adventures in Wonderland.', a: [
      ['Alice', 1], ['White Rabbit', 1], ['Mad Hatter', 1, ['Hatter']], ['Cheshire Cat', 1], ['Queen of Hearts', 1], ['Caterpillar', 2], ['March Hare', 2], ['Dormouse', 2], ['Duchess', 2], ['King of Hearts', 2], ['Knave of Hearts', 2], ['Dodo', 2], ['Tweedledum', 3], ['Tweedledee', 3], ['Humpty Dumpty', 3], ['Jabberwocky', 3, ['Jabberwock']], ['Red Queen', 3], ['White Queen', 3], ['Mock Turtle', 3], ['Gryphon', 3], ['Dinah', 3], ['Bill the Lizard', 4], ['White Knight', 4], ['Walrus', 4], ['Carpenter', 4], ['Bandersnatch', 4], ['Mouse', 4]] },
    { s: 'English', q: 'Name a character in Peter Pan.', a: [
      ['Peter Pan', 1, ['Peter']], ['Wendy', 1, ['Wendy Darling']], ['Captain Hook', 1, ['Hook']], ['Tinker Bell', 1, ['Tinkerbell']], ['Smee', 2, ['Mr Smee']], ['John', 2, ['John Darling']], ['Michael', 2, ['Michael Darling']], ['Tiger Lily', 2], ['Nana', 2], ['the crocodile', 2, ['crocodile', 'Tick-Tock']], ['Mr Darling', 2, ['George Darling']], ['Mrs Darling', 2, ['Mary Darling']], ['Tootles', 3], ['Nibs', 3], ['Slightly', 3], ['Curly', 3], ['the Twins', 3, ['Twins']], ['Starkey', 3], ['Cecco', 3], ['Noodler', 3]] },
    { s: 'English', q: 'Name a character in The Jungle Book.', a: [
      ['Mowgli', 1], ['Baloo', 1], ['Bagheera', 1], ['Shere Khan', 1], ['Kaa', 1], ['King Louie', 1, ['Louie']], ['Akela', 2], ['Colonel Hathi', 2, ['Hathi']], ['Raksha', 2], ['Rikki-Tikki-Tavi', 2, ['Rikki Tikki Tavi']], ['Tabaqui', 3], ['Grey Brother', 3], ['Shanti', 3], ['Messua', 3], ['Chil', 3], ['Mang', 4], ['Nag', 4], ['Nagaina', 4], ['Toomai', 4], ['Kotick', 4]] },
    { s: 'English', q: 'Name a character in Winnie-the-Pooh.', a: [
      ['Winnie-the-Pooh', 1, ['Winnie the Pooh', 'Pooh', 'Pooh Bear']], ['Piglet', 1], ['Eeyore', 1], ['Tigger', 1], ['Christopher Robin', 1], ['Rabbit', 2], ['Owl', 2], ['Kanga', 2], ['Roo', 2], ['Gopher', 3], ['Heffalump', 3], ['Woozle', 3], ['Lumpy', 3], ['Darby', 4], ['Small', 4], ['Wol', 4], ['Alexander Beetle', 4], ['Tigger\'s Mother', 4]] },
    { s: 'English', q: 'Name a character in The Wizard of Oz.', a: [
      ['Dorothy', 1, ['Dorothy Gale']], ['Toto', 1], ['Scarecrow', 1], ['Tin Man', 1, ['Tin Woodman']], ['Cowardly Lion', 1, ['Lion']], ['Wizard of Oz', 1, ['Wizard', 'Oz']], ['Wicked Witch of the West', 1], ['Glinda', 2, ['Good Witch', 'Good Witch of the North']], ['Wicked Witch of the East', 2], ['Munchkins', 2, ['Munchkin']], ['Flying Monkeys', 2, ['Winged Monkeys']], ['Aunt Em', 2], ['Uncle Henry', 2], ['Professor Marvel', 3], ['Hunk', 3], ['Hickory', 3], ['Zeke', 3], ['Miss Gulch', 3], ['Ozma', 4], ['Tik-Tok', 4], ['Jack Pumpkinhead', 4], ['Billina', 4], ['Nome King', 4]] },
    { s: 'English', q: 'Name a character in The Hobbit.', a: [
      ['Bilbo Baggins', 1, ['Bilbo']], ['Gandalf', 1], ['Smaug', 1], ['Gollum', 1], ['Thorin Oakenshield', 1, ['Thorin']], ['Balin', 2], ['Dwalin', 2], ['Fili', 2], ['Kili', 2], ['Bombur', 2], ['Bofur', 2], ['Bifur', 2], ['Dori', 2], ['Nori', 2], ['Ori', 2], ['Oin', 2], ['Gloin', 2], ['Beorn', 2], ['Elrond', 2], ['Bard', 3, ['Bard the Bowman']], ['Thranduil', 3], ['Great Goblin', 3], ['Azog', 3], ['Radagast', 3], ['Tom', 3, ['Bert', 'Bill']], ['William', 4], ['Master of Lake-town', 4], ['Necromancer', 4], ['Bolg', 4], ['Roac', 4], ['Carc', 4]] },
    { s: 'English', q: 'Name a character in Matilda by Roald Dahl.', a: [
      ['Matilda', 1, ['Matilda Wormwood']], ['Miss Trunchbull', 1, ['Trunchbull', 'Agatha Trunchbull']], ['Miss Honey', 1, ['Jennifer Honey']], ['Bruce Bogtrotter', 1, ['Bruce']], ['Mr Wormwood', 2, ['Harry Wormwood']], ['Mrs Wormwood', 2, ['Zinnia Wormwood']], ['Michael Wormwood', 2, ['Michael']], ['Lavender', 2], ['Amanda Thripp', 2, ['Amanda']], ['Mrs Phelps', 2], ['Hortensia', 3], ['Nigel', 3], ['Eric Ironside', 3, ['Eric']], ['Rudolpho', 3], ['Sergei', 3], ['Miss Plimsoll', 3], ['Magnus', 4], ['Brian', 4], ['Wally', 4], ['Mr Phelps', 4], ['Mr Hiddle', 4], ['Mr Trunchbull', 4, ['Magnus Trunchbull']]] },
    { s: 'English', q: 'Name a character in Oliver Twist by Charles Dickens.', a: [
      ['Oliver Twist', 1, ['Oliver']], ['Fagin', 1], ['Artful Dodger', 1, ['Jack Dawkins', 'Dodger']], ['Bill Sikes', 1, ['Sikes']], ['Nancy', 1], ['Mr Bumble', 2, ['Bumble']], ['Mr Brownlow', 2, ['Brownlow']], ['Charley Bates', 2], ['Noah Claypole', 2], ['Bull\'s-eye', 2, ['Bullseye']], ['Rose Maylie', 3, ['Rose']], ['Monks', 3], ['Mrs Corney', 3], ['Mr Sowerberry', 3], ['Mrs Mann', 3], ['Mr Grimwig', 3], ['Mrs Bedwin', 3], ['Mr Fang', 3], ['Toby Crackit', 4], ['Harry Maylie', 4], ['Mrs Maylie', 4], ['Bet', 4], ['Charlotte', 4], ['Agnes Fleming', 4], ['Noah', 4]] },
    { s: 'English', q: 'Name a character in Little Women.', a: [
      ['Jo March', 1, ['Jo', 'Josephine']], ['Meg March', 1, ['Meg', 'Margaret']], ['Beth March', 1, ['Beth', 'Elizabeth']], ['Amy March', 1, ['Amy']], ['Laurie', 1, ['Theodore Laurence', 'Teddy']], ['Marmee', 2, ['Mrs March']], ['Aunt March', 2], ['Professor Bhaer', 2, ['Friedrich Bhaer', 'Bhaer']], ['John Brooke', 2, ['Mr Brooke', 'Brooke']], ['Mr Laurence', 2, ['Laurence']], ['Hannah', 3], ['Mr March', 3], ['Daisy', 4], ['Demi', 4], ['Fred Vaughn', 4], ['Mrs Kirke', 4], ['Dashwood', 4], ['Sallie Gardiner', 4]] },
    { s: 'English', q: 'Name a character in the Sherlock Holmes stories.', a: [
      ['Sherlock Holmes', 1, ['Sherlock', 'Holmes']], ['Dr Watson', 1, ['Watson', 'John Watson']], ['Moriarty', 1, ['Professor Moriarty']], ['Mrs Hudson', 2], ['Mycroft Holmes', 2, ['Mycroft']], ['Irene Adler', 2], ['Inspector Lestrade', 2, ['Lestrade']], ['Colonel Moran', 3, ['Sebastian Moran', 'Moran']], ['Mary Morstan', 3], ['Inspector Gregson', 3, ['Gregson']], ['Toby', 3], ['Wiggins', 3], ['Inspector Hopkins', 4], ['Jabez Wilson', 4], ['Sir Henry Baskerville', 4], ['Stapleton', 4], ['Jefferson Hope', 4], ['Dr Mortimer', 4]] },
    { s: 'English', q: 'Name a character created by Beatrix Potter.', a: [
      ['Peter Rabbit', 1, ['Peter']], ['Jemima Puddle-Duck', 1, ['Jemima Puddle Duck', 'Jemima']], ['Benjamin Bunny', 1, ['Benjamin']], ['Squirrel Nutkin', 1, ['Nutkin']], ['Mr McGregor', 1, ['McGregor']], ['Mrs Tiggy-Winkle', 2, ['Mrs Tiggy Winkle', 'Tiggy-Winkle']], ['Tom Kitten', 2], ['Jeremy Fisher', 2, ['Mr Jeremy Fisher']], ['Flopsy', 2], ['Mopsy', 2], ['Cotton-tail', 2, ['Cottontail']], ['Mr Tod', 3], ['Tommy Brock', 3], ['Samuel Whiskers', 3], ['Mrs Tittlemouse', 3], ['Pigling Bland', 3], ['Tabitha Twitchit', 3], ['Timmy Tiptoes', 3], ['Hunca Munca', 3], ['Tom Thumb', 3], ['Johnny Town-Mouse', 4], ['Ginger', 4], ['Pickles', 4], ['Ribby', 4], ['Mr Jackson', 4], ['Miss Moppet', 4]] },
    { s: 'English', q: 'Name a book by John Green.', a: [
      ['The Fault in Our Stars', 1], ['Looking for Alaska', 1], ['Paper Towns', 1], ['An Abundance of Katherines', 2], ['Turtles All the Way Down', 2], ['Will Grayson, Will Grayson', 2, ['Will Grayson Will Grayson']], ['Let It Snow', 3], ['The Anthropocene Reviewed', 3]] },
    { s: 'English', q: 'Name a genre of fiction.', a: [
      ['fantasy', 1], ['science fiction', 1, ['sci-fi', 'scifi']], ['horror', 1], ['romance', 1], ['mystery', 1], ['thriller', 1], ['crime', 1, ['detective']], ['adventure', 1], ['historical fiction', 1], ['comedy', 2], ['western', 2], ['dystopian', 2], ['fairy tale', 2], ['fable', 2], ['young adult', 2, ['YA']], ['gothic', 2], ['tragedy', 2], ['satire', 3], ['myth', 3], ['legend', 3], ['folk tale', 3, ['folktale']], ['realistic fiction', 3], ['magical realism', 3], ['noir', 3], ['dark fantasy', 3], ['bildungsroman', 4], ['epistolary', 4], ['picaresque', 4], ['steampunk', 4], ['cyberpunk', 4], ['utopian', 4], ['allegory', 4], ['tall tale', 4], ['farce', 4]] },
    { s: 'English', q: 'Name a type of composition you can be asked to write in Leaving Cert English Paper 1.', a: [
      ['short story', 1, ['story', 'narrative']], ['speech', 1, ['talk']], ['article', 1, ['newspaper article', 'magazine article']], ['letter', 1], ['essay', 1], ['diary entry', 1, ['diary']], ['personal essay', 2], ['discursive essay', 2, ['discursive']], ['persuasive essay', 2, ['persuasive']], ['descriptive essay', 2, ['descriptive']], ['review', 2], ['blog', 2, ['blog post']], ['report', 2], ['email', 2], ['interview', 3], ['feature article', 3, ['feature']], ['dialogue', 3], ['opinion piece', 3, ['op-ed']], ['formal letter', 3], ['informal letter', 3], ['news report', 3], ['pitch', 4], ['proposal', 4], ['monologue', 4], ['podcast script', 4, ['podcast']], ['brochure', 4], ['leaflet', 4], ['reflective essay', 4]] },
    { s: 'English', q: 'Name a verb tense in English.', a: [
      ['present', 1, ['present tense', 'simple present']], ['past', 1, ['past tense', 'simple past']], ['future', 1, ['future tense', 'simple future']], ['present continuous', 2, ['present progressive']], ['past continuous', 2, ['past progressive']], ['future continuous', 2, ['future progressive']], ['present perfect', 3], ['past perfect', 3, ['pluperfect']], ['future perfect', 3], ['present perfect continuous', 4, ['present perfect progressive']], ['past perfect continuous', 4, ['past perfect progressive']], ['future perfect continuous', 4, ['future perfect progressive']]] },
    { s: 'English', q: 'Name a title character in a Shakespeare play.', a: [
      ['Hamlet', 1], ['Macbeth', 1], ['Romeo', 1], ['Juliet', 1], ['Othello', 1], ['King Lear', 1, ['Lear']], ['Julius Caesar', 1, ['Caesar']], ['Cleopatra', 2], ['Antony', 2, ['Mark Antony']], ['Richard III', 2, ['Richard the Third']], ['Henry V', 2, ['Henry the Fifth']], ['Richard II', 2], ['Henry IV', 2], ['Henry VIII', 2], ['Henry VI', 3], ['King John', 3], ['Coriolanus', 3], ['Titus Andronicus', 3, ['Titus']], ['Timon of Athens', 3, ['Timon']], ['Pericles', 3], ['Cymbeline', 4], ['Troilus', 4], ['Cressida', 4]] },
    { s: 'English', q: 'Name a Disney film based on a book, story or fairy tale.', a: [
      ['Cinderella', 1], ['Snow White and the Seven Dwarfs', 1, ['Snow White']], ['Sleeping Beauty', 1], ['Beauty and the Beast', 1], ['The Little Mermaid', 1, ['Little Mermaid']], ['The Jungle Book', 1, ['Jungle Book']], ['Alice in Wonderland', 1], ['Peter Pan', 1], ['Aladdin', 1], ['Pinocchio', 1], ['101 Dalmatians', 2, ['One Hundred and One Dalmatians']], ['Frozen', 2], ['Tangled', 2], ['Mary Poppins', 2], ['Winnie the Pooh', 2], ['Bambi', 2], ['Tarzan', 2], ['The Hunchback of Notre Dame', 2, ['Hunchback of Notre Dame']], ['Mulan', 2], ['Dumbo', 2], ['Maleficent', 2], ['Cruella', 2], ['Hercules', 2], ['The Sword in the Stone', 3, ['Sword in the Stone']], ['The Princess and the Frog', 3], ['Bedknobs and Broomsticks', 3], ['Treasure Planet', 3], ['The Black Cauldron', 3], ['Treasure Island', 3], ['Robin Hood', 3], ['Pocahontas', 3], ['The Wind in the Willows', 4, ['Mr Toad', 'Ichabod and Mr Toad']], ['The Rescuers', 4], ['The Great Mouse Detective', 4], ['Oliver and Company', 4], ['Lady and the Tramp', 4], ['The Aristocats', 4], ['Christopher Robin', 4], ['A Wrinkle in Time', 4]] },
    { s: 'English', q: 'Name a character in The Chronicles of Narnia.', a: [
      ['Aslan', 1], ['Lucy Pevensie', 1, ['Lucy']], ['Edmund Pevensie', 1, ['Edmund']], ['Peter Pevensie', 1, ['Peter']], ['Susan Pevensie', 1, ['Susan']], ['White Witch', 1, ['Jadis', 'the Witch']], ['Mr Tumnus', 1, ['Tumnus']], ['Prince Caspian', 2, ['Caspian']], ['Reepicheep', 2], ['Eustace Scrubb', 2, ['Eustace']], ['Mr Beaver', 2], ['Mrs Beaver', 2], ['Digory Kirke', 2, ['Digory']], ['Polly Plummer', 2, ['Polly']], ['Jill Pole', 2, ['Jill']], ['Father Christmas', 2], ['Puddleglum', 3], ['Shasta', 3], ['Aravis', 3], ['Bree', 3], ['Hwin', 3], ['Trumpkin', 3], ['Maugrim', 3], ['Uncle Andrew', 3], ['Miraz', 3], ['Rilian', 3], ['Tirian', 4], ['Shift', 4], ['Puzzle', 4], ['Tash', 4], ['Emeth', 4], ['Fledge', 4], ['Nikabrik', 4], ['Trufflehunter', 4]] },
    { s: 'English', q: 'Name a book in the Diary of a Wimpy Kid series.', a: [
      ['Diary of a Wimpy Kid', 1], ['Rodrick Rules', 1], ['The Last Straw', 2], ['Dog Days', 2], ['The Ugly Truth', 2], ['Cabin Fever', 2], ['The Third Wheel', 2], ['Hard Luck', 2], ['The Long Haul', 2], ['Old School', 3], ['Double Down', 3], ['The Getaway', 3], ['The Meltdown', 3], ['Wrecking Ball', 3], ['The Deep End', 3], ['Big Shot', 4], ['Diper Overlode', 4], ['No Brainer', 4], ['Diary of an Awesome Friendly Kid', 4]] },
    { s: 'English', q: 'Name a series of children\'s books by Enid Blyton.', a: [
      ['Famous Five', 1, ['The Famous Five']], ['Secret Seven', 1, ['The Secret Seven']], ['Noddy', 1], ['Malory Towers', 1], ['The Magic Faraway Tree', 2, ['Faraway Tree', 'The Enchanted Wood']], ['St Clare\'s', 2, ['St Clares']], ['The Naughtiest Girl', 2, ['Naughtiest Girl']], ['Five Find-Outers', 3, ['The Five Find-Outers', 'Five Find Outers']], ['The Wishing-Chair', 3, ['Wishing Chair']], ['The Adventure series', 3, ['Adventure series']], ['Amelia Jane', 3], ['Mr Pink-Whistle', 3], ['The Barney Mysteries', 4, ['Barney Mysteries']], ['The Mr Meddle books', 4, ['Mr Meddle']], ['Brer Rabbit', 4], ['The Folk of the Faraway Tree', 4], ['The Island of Adventure', 4], ['The Twins at St Clare\'s', 4]] },
    { s: 'English', q: 'Name a children\'s book by Michael Morpurgo.', a: [
      ['War Horse', 1], ['Private Peaceful', 1], ['Kensuke\'s Kingdom', 1, ['Kensukes Kingdom']], ['Born to Run', 2], ['The Butterfly Lion', 2], ['Why the Whales Came', 2], ['Running Wild', 2], ['Shadow', 2], ['Friend or Foe', 3], ['Little Foxes', 3], ['The Wreck of the Zanzibar', 3], ['Farm Boy', 3], ['Listen to the Moon', 3], ['An Elephant in the Garden', 3], ['Alone on a Wide Wide Sea', 3], ['Toro! Toro!', 4, ['Toro Toro']], ['Cool!', 4], ['Dear Olly', 4], ['Out of the Ashes', 4], ['The Amazing Story of Adolphus Tips', 4], ['Billy the Kid', 4], ['The Mozart Question', 4]] },
    { s: 'English', q: 'Name a children\'s book by Jacqueline Wilson.', a: [
      ['The Story of Tracy Beaker', 1, ['Tracy Beaker']], ['Double Act', 1], ['The Illustrated Mum', 1], ['Hetty Feather', 1], ['Girls in Love', 2], ['Vicky Angel', 2], ['The Suitcase Kid', 2], ['Lola Rose', 2], ['Bad Girls', 2], ['Candyfloss', 2], ['Midnight', 3], ['Cookie', 3], ['Clean Break', 3], ['Sleepovers', 3], ['The Worry Website', 3], ['Dustbin Baby', 3], ['Katy', 3], ['Sapphire Battersea', 3], ['Little Darlings', 4], ['The Cat Mummy', 4], ['Secrets', 4], ['Buried Alive!', 4, ['Buried Alive']], ['Love Lessons', 4], ['Diamond', 4], ['Opal Plumstead', 4]] },
    { s: 'English', q: 'Name a character in Charlie and the Chocolate Factory.', a: [
      ['Charlie Bucket', 1, ['Charlie']], ['Willy Wonka', 1, ['Wonka']], ['Augustus Gloop', 1, ['Augustus']], ['Veruca Salt', 1, ['Veruca']], ['Violet Beauregarde', 1, ['Violet']], ['Mike Teavee', 1, ['Mike TV', 'Mike']], ['Grandpa Joe', 1], ['Oompa Loompas', 1, ['Oompa Loompa']], ['Mr Bucket', 2], ['Mrs Bucket', 2], ['Grandma Josephine', 2], ['Grandpa George', 2], ['Grandma Georgina', 2], ['Mr Salt', 2], ['Mrs Gloop', 2], ['Mr Beauregarde', 3], ['Mrs Teavee', 3], ['Slugworth', 3], ['Fickelgruber', 3], ['Prodnose', 4], ['Mr Gloop', 4], ['Mrs Beauregarde', 4], ['Mr Teavee', 4]] },
    { s: 'English', q: 'Name a character in Pinocchio.', a: [
      ['Pinocchio', 1], ['Geppetto', 1], ['Jiminy Cricket', 1, ['Jiminy']], ['Blue Fairy', 1], ['Monstro', 2], ['Stromboli', 2], ['Figaro', 2], ['Cleo', 2], ['Honest John', 2], ['Gideon', 3], ['Lampwick', 3], ['the Coachman', 3, ['Coachman']], ['Talking Cricket', 3], ['Fire-Eater', 3], ['the Fox and the Cat', 3, ['Fox', 'Cat']], ['Candlewick', 4], ['Mangiafuoco', 4], ['Mastro Cherry', 4], ['Medoro', 4]] },
    { s: 'English', q: 'Name a character in Beauty and the Beast.', a: [
      ['Belle', 1], ['Beast', 1, ['the Beast']], ['Gaston', 1], ['Lumiere', 1], ['Cogsworth', 1], ['Mrs Potts', 1], ['Chip', 1], ['LeFou', 2], ['Maurice', 2], ['Philippe', 2], ['Wardrobe', 2, ['Madame de la Grande Bouche']], ['Babette', 2], ['Featherduster', 2], ['Plumette', 3], ['Cadenza', 3], ['Fifi', 3], ['Sultan', 3], ['Footstool', 3], ['Monsieur D\'Arque', 3, ['D\'Arque', 'Darque']], ['Enchantress', 3], ['Forte', 4], ['Angelique', 4], ['Madame Bavarde', 4]] },
    { s: 'English', q: 'Name a character in Cinderella.', a: [
      ['Cinderella', 1], ['Fairy Godmother', 1], ['Prince Charming', 1, ['Prince']], ['Lady Tremaine', 1, ['Stepmother', 'Evil Stepmother', 'wicked stepmother']], ['Anastasia', 1], ['Drizella', 1], ['Gus', 2], ['Jaq', 2], ['Lucifer', 2], ['Bruno', 2], ['the King', 2, ['King']], ['Grand Duke', 2], ['Major', 2], ['Perla', 3], ['Suzy', 3], ['Mert', 3], ['Bert', 3], ['Octavia', 4], ['Prince Henry', 4], ['Ella', 4]] },
    { s: 'English', q: 'Name a character in The Little Mermaid.', a: [
      ['Ariel', 1], ['Ursula', 1], ['Sebastian', 1], ['Flounder', 1], ['Prince Eric', 1, ['Eric']], ['King Triton', 1, ['Triton']], ['Scuttle', 1], ['Flotsam', 2], ['Jetsam', 2], ['Max', 2], ['Grimsby', 2], ['Vanessa', 2], ['Carlotta', 3], ['Chef Louis', 3, ['Louis']], ['Aquata', 3], ['Andrina', 3], ['Arista', 3], ['Attina', 3], ['Adella', 3], ['Alana', 3], ['Melody', 4], ['Morgana', 4], ['Sea Witch', 4], ['Queen Athena', 4, ['Athena']]] },
    { s: 'Maths', q: 'Name a number from one to twenty, in words.', a: [
      ['one', 1, ['1']], ['two', 1, ['2']], ['three', 1, ['3']], ['five', 1, ['5']], ['ten', 1, ['10']], ['four', 2, ['4']], ['six', 2, ['6']], ['seven', 2, ['7']], ['eight', 2, ['8']], ['nine', 2, ['9']], ['twelve', 2, ['12']], ['twenty', 3, ['20']], ['eleven', 3, ['11']], ['fifteen', 3, ['15']], ['thirteen', 3, ['13']], ['fourteen', 3, ['14']], ['sixteen', 3, ['16']], ['seventeen', 4, ['17']], ['eighteen', 4, ['18']], ['nineteen', 4, ['19']]] },
    { s: 'Maths', q: 'Name an even number from 2 to 40, in words.', a: [
      ['two', 1, ['2']], ['four', 1, ['4']], ['six', 1, ['6']], ['eight', 1, ['8']], ['ten', 1, ['10']], ['twelve', 2, ['12']], ['fourteen', 2, ['14']], ['sixteen', 2, ['16']], ['eighteen', 2, ['18']], ['twenty', 2, ['20']], ['twenty-two', 2, ['22', 'twenty two']], ['twenty-four', 3, ['24', 'twenty four']], ['twenty-six', 3, ['26', 'twenty six']], ['twenty-eight', 3, ['28', 'twenty eight']], ['thirty', 3, ['30']], ['thirty-two', 3, ['32', 'thirty two']], ['thirty-four', 3, ['34', 'thirty four']], ['thirty-six', 4, ['36', 'thirty six']], ['thirty-eight', 4, ['38', 'thirty eight']], ['forty', 4, ['40']]] },
    { s: 'Maths', q: 'Name an odd number from 1 to 39, in words.', a: [
      ['one', 1, ['1']], ['three', 1, ['3']], ['five', 1, ['5']], ['seven', 1, ['7']], ['nine', 1, ['9']], ['eleven', 2, ['11']], ['thirteen', 2, ['13']], ['fifteen', 2, ['15']], ['seventeen', 2, ['17']], ['nineteen', 2, ['19']], ['twenty-one', 2, ['21', 'twenty one']], ['twenty-three', 3, ['23', 'twenty three']], ['twenty-five', 3, ['25', 'twenty five']], ['twenty-seven', 3, ['27', 'twenty seven']], ['twenty-nine', 3, ['29', 'twenty nine']], ['thirty-one', 3, ['31', 'thirty one']], ['thirty-three', 3, ['33', 'thirty three']], ['thirty-five', 4, ['35', 'thirty five']], ['thirty-seven', 4, ['37', 'thirty seven']], ['thirty-nine', 4, ['39', 'thirty nine']]] },
    { s: 'Maths', q: 'Name a multiple of 3 up to 60, in words.', a: [
      ['three', 1, ['3']], ['six', 1, ['6']], ['nine', 1, ['9']], ['twelve', 1, ['12']], ['fifteen', 1, ['15']], ['eighteen', 2, ['18']], ['twenty-one', 2, ['21', 'twenty one']], ['twenty-four', 2, ['24', 'twenty four']], ['twenty-seven', 2, ['27', 'twenty seven']], ['thirty', 2, ['30']], ['thirty-three', 2, ['33', 'thirty three']], ['thirty-six', 3, ['36', 'thirty six']], ['thirty-nine', 3, ['39', 'thirty nine']], ['forty-two', 3, ['42', 'forty two']], ['forty-five', 3, ['45', 'forty five']], ['forty-eight', 3, ['48', 'forty eight']], ['fifty-one', 3, ['51', 'fifty one']], ['fifty-four', 4, ['54', 'fifty four']], ['fifty-seven', 4, ['57', 'fifty seven']], ['sixty', 4, ['60']]] },
    { s: 'Maths', q: 'Name a multiple of 4 up to 80, in words.', a: [
      ['four', 1, ['4']], ['eight', 1, ['8']], ['twelve', 1, ['12']], ['sixteen', 1, ['16']], ['twenty', 1, ['20']], ['twenty-four', 2, ['24', 'twenty four']], ['twenty-eight', 2, ['28', 'twenty eight']], ['thirty-two', 2, ['32', 'thirty two']], ['thirty-six', 2, ['36', 'thirty six']], ['forty', 2, ['40']], ['forty-four', 2, ['44', 'forty four']], ['forty-eight', 3, ['48', 'forty eight']], ['fifty-two', 3, ['52', 'fifty two']], ['fifty-six', 3, ['56', 'fifty six']], ['sixty', 3, ['60']], ['sixty-four', 3, ['64', 'sixty four']], ['sixty-eight', 3, ['68', 'sixty eight']], ['seventy-two', 4, ['72', 'seventy two']], ['seventy-six', 4, ['76', 'seventy six']], ['eighty', 4, ['80']]] },
    { s: 'Maths', q: 'Name a multiple of 5 up to 100, in words.', a: [
      ['five', 1, ['5']], ['ten', 1, ['10']], ['fifteen', 1, ['15']], ['twenty', 1, ['20']], ['twenty-five', 1, ['25', 'twenty five']], ['thirty', 2, ['30']], ['thirty-five', 2, ['35', 'thirty five']], ['forty', 2, ['40']], ['forty-five', 2, ['45', 'forty five']], ['fifty', 2, ['50']], ['fifty-five', 2, ['55', 'fifty five']], ['sixty', 3, ['60']], ['sixty-five', 3, ['65', 'sixty five']], ['seventy', 3, ['70']], ['seventy-five', 3, ['75', 'seventy five']], ['eighty', 3, ['80']], ['eighty-five', 3, ['85', 'eighty five']], ['ninety', 4, ['90']], ['ninety-five', 4, ['95', 'ninety five']], ['one hundred', 4, ['100']]] },
    { s: 'Maths', q: 'Name a multiple of 9 up to 108, in words.', a: [
      ['nine', 1, ['9']], ['eighteen', 1, ['18']], ['twenty-seven', 1, ['27', 'twenty seven']], ['thirty-six', 1, ['36', 'thirty six']], ['forty-five', 2, ['45', 'forty five']], ['fifty-four', 2, ['54', 'fifty four']], ['sixty-three', 2, ['63', 'sixty three']], ['seventy-two', 3, ['72', 'seventy two']], ['eighty-one', 3, ['81', 'eighty one']], ['ninety', 3, ['90']], ['ninety-nine', 3, ['99', 'ninety nine']], ['one hundred and eight', 4, ['108', 'one hundred eight']]] },
    { s: 'Maths', q: 'Name a multiple of 11 up to 132, in words.', a: [
      ['eleven', 1, ['11']], ['twenty-two', 1, ['22', 'twenty two']], ['thirty-three', 1, ['33', 'thirty three']], ['forty-four', 1, ['44', 'forty four']], ['fifty-five', 2, ['55', 'fifty five']], ['sixty-six', 2, ['66', 'sixty six']], ['seventy-seven', 2, ['77', 'seventy seven']], ['eighty-eight', 3, ['88', 'eighty eight']], ['ninety-nine', 3, ['99', 'ninety nine']], ['one hundred and ten', 3, ['110', 'one hundred ten']], ['one hundred and twenty-one', 3, ['121', 'one hundred and twenty one', 'one hundred twenty-one', 'one hundred twenty one']], ['one hundred and thirty-two', 4, ['132', 'one hundred and thirty two', 'one hundred thirty-two', 'one hundred thirty two']]] },
    { s: 'Maths', q: 'Name a multiple of 12 up to 144, in words.', a: [
      ['twelve', 1, ['12']], ['twenty-four', 1, ['24', 'twenty four']], ['thirty-six', 1, ['36', 'thirty six']], ['forty-eight', 1, ['48', 'forty eight']], ['sixty', 2, ['60']], ['seventy-two', 2, ['72', 'seventy two']], ['eighty-four', 2, ['84', 'eighty four']], ['ninety-six', 3, ['96', 'ninety six']], ['one hundred and eight', 3, ['108', 'one hundred eight']], ['one hundred and twenty', 3, ['120', 'one hundred twenty']], ['one hundred and thirty-two', 3, ['132', 'one hundred and thirty two', 'one hundred thirty-two', 'one hundred thirty two']], ['one hundred and forty-four', 4, ['144', 'one hundred and forty four', 'one hundred forty-four', 'one hundred forty four']]] },
    { s: 'Maths', q: 'Name a multiple of 15 up to 300, in words.', a: [
      ['fifteen', 1, ['15']], ['thirty', 1, ['30']], ['forty-five', 1, ['45', 'forty five']], ['sixty', 1, ['60']], ['seventy-five', 1, ['75', 'seventy five']], ['ninety', 2, ['90']], ['one hundred and five', 2, ['105', 'one hundred five']], ['one hundred and twenty', 2, ['120', 'one hundred twenty']], ['one hundred and thirty-five', 2, ['135', 'one hundred and thirty five', 'one hundred thirty-five', 'one hundred thirty five']], ['one hundred and fifty', 2, ['150', 'one hundred fifty']], ['one hundred and sixty-five', 2, ['165', 'one hundred and sixty five', 'one hundred sixty-five', 'one hundred sixty five']], ['one hundred and eighty', 3, ['180', 'one hundred eighty']], ['one hundred and ninety-five', 3, ['195', 'one hundred and ninety five', 'one hundred ninety-five', 'one hundred ninety five']], ['two hundred and ten', 3, ['210', 'two hundred ten']], ['two hundred and twenty-five', 3, ['225', 'two hundred and twenty five', 'two hundred twenty-five', 'two hundred twenty five']], ['two hundred and forty', 3, ['240', 'two hundred forty']], ['two hundred and fifty-five', 3, ['255', 'two hundred and fifty five', 'two hundred fifty-five', 'two hundred fifty five']], ['two hundred and seventy', 4, ['270', 'two hundred seventy']], ['two hundred and eighty-five', 4, ['285', 'two hundred and eighty five', 'two hundred eighty-five', 'two hundred eighty five']], ['three hundred', 4, ['300']]] },
    { s: 'Maths', q: 'Name a multiple of 25 up to 500, in words.', a: [
      ['twenty-five', 1, ['25', 'twenty five']], ['fifty', 1, ['50']], ['seventy-five', 1, ['75', 'seventy five']], ['one hundred', 1, ['100']], ['one hundred and twenty-five', 1, ['125', 'one hundred and twenty five', 'one hundred twenty-five', 'one hundred twenty five']], ['one hundred and fifty', 2, ['150', 'one hundred fifty']], ['one hundred and seventy-five', 2, ['175', 'one hundred and seventy five', 'one hundred seventy-five', 'one hundred seventy five']], ['two hundred', 2, ['200']], ['two hundred and twenty-five', 2, ['225', 'two hundred and twenty five', 'two hundred twenty-five', 'two hundred twenty five']], ['two hundred and fifty', 2, ['250', 'two hundred fifty']], ['two hundred and seventy-five', 2, ['275', 'two hundred and seventy five', 'two hundred seventy-five', 'two hundred seventy five']], ['three hundred', 3, ['300']], ['three hundred and twenty-five', 3, ['325', 'three hundred and twenty five', 'three hundred twenty-five', 'three hundred twenty five']], ['three hundred and fifty', 3, ['350', 'three hundred fifty']], ['three hundred and seventy-five', 3, ['375', 'three hundred and seventy five', 'three hundred seventy-five', 'three hundred seventy five']], ['four hundred', 3, ['400']], ['four hundred and twenty-five', 3, ['425', 'four hundred and twenty five', 'four hundred twenty-five', 'four hundred twenty five']], ['four hundred and fifty', 4, ['450', 'four hundred fifty']], ['four hundred and seventy-five', 4, ['475', 'four hundred and seventy five', 'four hundred seventy-five', 'four hundred seventy five']], ['five hundred', 4, ['500']]] },
    { s: 'Maths', q: 'Name a factor of 120, in words.', a: [
      ['one', 1, ['1']], ['two', 1, ['2']], ['three', 1, ['3']], ['four', 1, ['4']], ['five', 2, ['5']], ['six', 2, ['6']], ['eight', 2, ['8']], ['ten', 2, ['10']], ['twelve', 2, ['12']], ['fifteen', 3, ['15']], ['twenty', 3, ['20']], ['twenty-four', 3, ['24', 'twenty four']], ['thirty', 3, ['30']], ['forty', 3, ['40']], ['sixty', 4, ['60']], ['one hundred and twenty', 4, ['120', 'one hundred twenty']]] },
    { s: 'Maths', q: 'Name a number of sides that a polygon can have, from 3 to 20, in words.', a: [
      ['three', 1, ['3']], ['four', 1, ['4']], ['five', 1, ['5']], ['six', 1, ['6']], ['seven', 1, ['7']], ['eight', 2, ['8']], ['nine', 2, ['9']], ['ten', 2, ['10']], ['eleven', 2, ['11']], ['twelve', 2, ['12']], ['thirteen', 3, ['13']], ['fourteen', 3, ['14']], ['fifteen', 3, ['15']], ['sixteen', 3, ['16']], ['seventeen', 3, ['17']], ['eighteen', 3, ['18']], ['nineteen', 4, ['19']], ['twenty', 4, ['20']]] },
    { s: 'Maths', q: 'Name an angle size in degrees that is a multiple of 10 up to 180, in words.', a: [
      ['ten', 1, ['10']], ['twenty', 1, ['20']], ['thirty', 1, ['30']], ['forty', 1, ['40']], ['fifty', 1, ['50']], ['sixty', 2, ['60']], ['seventy', 2, ['70']], ['eighty', 2, ['80']], ['ninety', 2, ['90']], ['one hundred', 2, ['100']], ['one hundred and ten', 3, ['110', 'one hundred ten']], ['one hundred and twenty', 3, ['120', 'one hundred twenty']], ['one hundred and thirty', 3, ['130', 'one hundred thirty']], ['one hundred and forty', 3, ['140', 'one hundred forty']], ['one hundred and fifty', 3, ['150', 'one hundred fifty']], ['one hundred and sixty', 3, ['160', 'one hundred sixty']], ['one hundred and seventy', 4, ['170', 'one hundred seventy']], ['one hundred and eighty', 4, ['180', 'one hundred eighty']]] },
    { s: 'Maths', q: 'Name a place value in a number, such as units or tens.', a: [
      ['units', 1, ['ones', 'unit']], ['tens', 1], ['hundreds', 1], ['thousands', 1], ['tenths', 2], ['hundredths', 2], ['millions', 2], ['ten thousands', 3], ['hundred thousands', 3], ['thousandths', 3], ['billions', 3], ['ten millions', 4], ['hundred millions', 4], ['ten thousandths', 4]] },
    { s: 'Maths', q: 'Name a unit fraction in words, such as a half or a quarter.', a: [
      ['half', 1, ['a half', 'one half']], ['quarter', 1, ['a quarter', 'one quarter', 'fourth']], ['third', 1, ['a third', 'one third']], ['fifth', 2], ['sixth', 2], ['eighth', 2], ['tenth', 2], ['seventh', 3], ['ninth', 3], ['twelfth', 3], ['hundredth', 3], ['sixteenth', 3], ['eleventh', 4], ['fifteenth', 4], ['twentieth', 4], ['thousandth', 4]] },
    { s: 'Maths', q: 'Name a mathematical symbol, in words.', a: [
      ['plus', 1, ['add', 'addition', 'plus sign']], ['minus', 1, ['subtract', 'subtraction', 'minus sign', 'take away']], ['times', 1, ['multiply', 'multiplication', 'multiplied by']], ['divide', 1, ['division', 'divided by', 'obelus']], ['equals', 1, ['equal', 'equals sign', 'equal sign']], ['percent', 2, ['percentage', 'per cent']], ['pi', 2], ['square root', 2, ['root', 'radical']], ['less than', 2], ['greater than', 2, ['more than']], ['brackets', 2, ['bracket', 'parentheses']], ['decimal point', 2, ['decimal', 'dot']], ['degrees', 2, ['degree', 'degree sign']], ['infinity', 3], ['not equal to', 3, ['not equal', 'does not equal']], ['plus or minus', 3, ['plus minus']], ['less than or equal to', 3], ['greater than or equal to', 3], ['factorial', 4, ['exclamation mark']], ['sigma', 4, ['summation', 'sum']], ['integral', 4, ['integral sign']], ['approximately equal to', 4, ['approximately equal', 'approximately']]] },
    { s: 'Maths', q: 'Name a button on a basic calculator.', a: [
      ['zero', 1, ['0', 'nought']], ['one', 1, ['1']], ['two', 1, ['2']], ['three', 1, ['3']], ['four', 1, ['4']], ['five', 1, ['5']], ['six', 1, ['6']], ['seven', 1, ['7']], ['eight', 1, ['8']], ['nine', 1, ['9']], ['plus', 1, ['add']], ['minus', 1, ['subtract']], ['times', 1, ['multiply']], ['divide', 1, ['division']], ['equals', 1, ['equal']], ['decimal point', 2, ['point', 'dot']], ['percent', 2, ['percentage']], ['square root', 2, ['root']], ['clear', 2, ['c', 'all clear', 'ac']], ['on', 2, ['power', 'on off']], ['delete', 3, ['del', 'backspace']], ['memory plus', 3, ['m plus']], ['memory minus', 3, ['m minus']], ['memory recall', 4, ['mr', 'memory']], ['plus or minus', 4, ['change sign', 'negative']]] },
    { s: 'Maths', q: 'Name an imperial unit of measurement.', a: [
      ['inch', 1], ['foot', 1, ['feet', 'ft']], ['yard', 1], ['mile', 1], ['ounce', 2, ['oz']], ['pound', 2, ['lb']], ['stone', 2], ['pint', 2], ['gallon', 2], ['acre', 3], ['ton', 3], ['quart', 3], ['fluid ounce', 3], ['hundredweight', 4, ['cwt']], ['furlong', 4], ['chain', 4], ['rod', 4, ['perch', 'pole']], ['league', 4], ['gill', 4]] },
    { s: 'Maths', q: 'Name a possible total when two ordinary dice are rolled, in words.', a: [
      ['seven', 1, ['7']], ['six', 1, ['6']], ['eight', 1, ['8']], ['five', 2, ['5']], ['nine', 2, ['9']], ['four', 2, ['4']], ['ten', 2, ['10']], ['three', 3, ['3']], ['eleven', 3, ['11']], ['two', 4, ['2']], ['twelve', 4, ['12']]] },
    { s: 'Maths', q: 'Name a card value in a standard pack of playing cards.', a: [
      ['ace', 1], ['king', 1], ['queen', 1], ['jack', 1, ['knave']], ['two', 2, ['deuce', '2']], ['three', 2, ['3']], ['four', 2, ['4']], ['five', 2, ['5']], ['six', 2, ['6']], ['seven', 2, ['7']], ['eight', 3, ['8']], ['nine', 3, ['9']], ['ten', 3, ['10']]] },
    { s: 'Maths', q: 'Name a number on the face of an ordinary clock, in words.', a: [
      ['twelve', 1, ['12']], ['six', 1, ['6']], ['three', 1, ['3']], ['nine', 1, ['9']], ['one', 2, ['1']], ['two', 2, ['2']], ['four', 2, ['4']], ['five', 2, ['5']], ['seven', 3, ['7']], ['eight', 3, ['8']], ['ten', 3, ['10']], ['eleven', 3, ['11']]] },
    { s: 'Maths', q: 'Name a percentage from 5 to 100 that is a multiple of 5, in words.', a: [
      ['fifty percent', 1, ['fifty', '50', '50%', 'fifty per cent']], ['ten percent', 1, ['ten', '10', 'ten per cent']], ['twenty five percent', 1, ['twenty five', '25', 'twenty-five percent', 'twenty-five per cent']], ['one hundred percent', 1, ['one hundred', '100', 'hundred percent', 'a hundred percent']], ['five percent', 2, ['five', '5', 'five per cent']], ['twenty percent', 2, ['twenty', '20', 'twenty per cent']], ['seventy five percent', 2, ['seventy five', '75', 'seventy-five percent', 'seventy-five per cent']], ['thirty percent', 3, ['thirty', '30']], ['forty percent', 3, ['forty', '40']], ['sixty percent', 3, ['sixty', '60']], ['eighty percent', 3, ['eighty', '80']], ['ninety percent', 3, ['ninety', '90']], ['fifteen percent', 4, ['fifteen', '15']], ['thirty five percent', 4, ['thirty five', '35', 'thirty-five percent']], ['forty five percent', 4, ['forty five', '45', 'forty-five percent']], ['fifty five percent', 4, ['fifty five', '55', 'fifty-five percent']], ['sixty five percent', 4, ['sixty five', '65', 'sixty-five percent']], ['eighty five percent', 4, ['eighty five', '85', 'eighty-five percent']], ['ninety five percent', 4, ['ninety five', '95', 'ninety-five percent']]] },
    { s: 'Maths', q: 'Name something you can measure about a shape.', a: [
      ['length', 1], ['width', 1, ['breadth']], ['height', 1], ['area', 1], ['perimeter', 1], ['angle', 2], ['volume', 2], ['diameter', 2], ['radius', 2], ['circumference', 2], ['depth', 2], ['diagonal', 3], ['thickness', 3], ['surface area', 3], ['slant height', 4], ['arc length', 4]] },
    { s: 'Maths', q: 'Name a word for a multiple, such as double or triple.', a: [
      ['double', 1, ['twice', 'twofold']], ['triple', 1, ['treble', 'threefold', 'thrice']], ['quadruple', 2, ['fourfold']], ['single', 2], ['quintuple', 3, ['fivefold']], ['sextuple', 3, ['sixfold']], ['septuple', 4], ['octuple', 4], ['nonuple', 4], ['decuple', 4, ['tenfold']]] },
    { s: 'Maths', q: 'Name a word for how often something happens at regular intervals, such as daily.', a: [
      ['daily', 1, ['every day']], ['weekly', 1, ['every week']], ['monthly', 1, ['every month']], ['yearly', 1, ['annually', 'annual', 'every year']], ['hourly', 2, ['every hour']], ['fortnightly', 2, ['every two weeks']], ['quarterly', 3], ['nightly', 3], ['biweekly', 3], ['bimonthly', 3], ['biannually', 4, ['twice a year', 'semiannually', 'half yearly']], ['biennially', 4], ['triennially', 4]] },
    { s: 'Maths', q: 'Name a word or phrase that describes how likely an event is.', a: [
      ['likely', 1], ['unlikely', 1], ['certain', 1], ['impossible', 1], ['possible', 2], ['probable', 2], ['even chance', 2, ['fifty fifty', 'equally likely', '50 50', 'evens']], ['very likely', 3], ['very unlikely', 3], ['improbable', 3], ['highly likely', 4], ['highly unlikely', 4], ['almost certain', 4], ['almost impossible', 4]] },
    { s: 'Maths', q: 'Name an instrument used for measuring.', a: [
      ['ruler', 1, ['rule', 'meter stick', 'metre stick']], ['tape measure', 1, ['measuring tape']], ['clock', 1, ['watch']], ['scales', 1, ['weighing scales', 'scale', 'weighing scale']], ['thermometer', 1], ['protractor', 2], ['measuring jug', 2, ['measuring cylinder', 'measuring cup']], ['stopwatch', 2], ['speedometer', 2], ['trundle wheel', 3, ['measuring wheel']], ['calipers', 3, ['callipers', 'vernier calipers']], ['barometer', 3], ['ammeter', 3], ['voltmeter', 3], ['odometer', 3], ['micrometer', 4], ['hygrometer', 4], ['anemometer', 4], ['spirit level', 4], ['rain gauge', 4]] },
    { s: 'Maths', q: 'Name a word or phrase that tells you to add in a word problem.', a: [
      ['add', 1, ['adding', 'addition']], ['plus', 1], ['sum', 1], ['total', 1], ['altogether', 2, ['all together']], ['more than', 2], ['increase', 2, ['increased by']], ['combine', 3, ['combined']], ['in all', 3], ['and', 3], ['gain', 3], ['together', 3], ['in total', 4], ['added to', 4], ['grows', 4, ['grew']], ['extra', 4]] },
    { s: 'Maths', q: 'Name a word or phrase that tells you to subtract in a word problem.', a: [
      ['subtract', 1, ['subtraction']], ['minus', 1], ['take away', 1], ['less than', 2], ['difference', 2], ['decrease', 2, ['decreased by']], ['fewer', 2], ['left', 2, ['left over', 'remaining', 'remain']], ['reduce', 3, ['reduced by']], ['deduct', 3, ['deduction']], ['loss', 3, ['lose', 'lost']], ['remove', 3], ['how many more', 4], ['spent', 4], ['fewer than', 4], ['take off', 4]] },
    { s: 'Maths', q: 'Name a word or phrase that tells you to multiply or divide in a word problem.', a: [
      ['times', 1], ['multiply', 1, ['multiplication', 'multiplied by']], ['divide', 1, ['division', 'divided by']], ['share', 1, ['shared equally', 'share equally']], ['product', 2], ['double', 2], ['half', 2], ['each', 2], ['per', 2], ['split', 3], ['quotient', 3], ['triple', 3], ['groups of', 3], ['equal groups', 3], ['of', 4], ['twice', 4], ['every', 4], ['ratio', 4], ['factor', 4], ['into', 4]] },
    { s: 'Maths', q: 'Name a phrase used when telling the time.', a: [
      ['o clock', 1, ['oclock', 'o\'clock']], ['half past', 1], ['quarter past', 1], ['quarter to', 1], ['past', 2], ['to', 2], ['noon', 2, ['midday']], ['midnight', 2], ['a m', 2, ['am']], ['p m', 2, ['pm']], ['five past', 3], ['ten past', 3], ['twenty past', 3], ['twenty five past', 3], ['five to', 3], ['ten to', 3], ['twenty to', 3], ['twenty five to', 3], ['in the morning', 3], ['in the afternoon', 3], ['in the evening', 4], ['at night', 4], ['half an hour', 4], ['on the dot', 4]] },
    { s: 'Maths', q: 'Name a shape you might see on a road sign or a national flag.', a: [
      ['circle', 1], ['triangle', 1], ['rectangle', 1], ['square', 1], ['star', 1], ['cross', 2], ['diamond', 2, ['rhombus']], ['octagon', 2], ['stripe', 2, ['stripes']], ['crescent', 3], ['arrow', 3], ['semicircle', 3, ['half circle']], ['oval', 3, ['ellipse']], ['pentagon', 4], ['hexagon', 4], ['heart', 4], ['trapezium', 4], ['saltire', 4]] },
    { s: 'Maths', q: 'Name a word that describes where something is, such as above or below.', a: [
      ['above', 1], ['below', 1], ['left', 1], ['right', 1], ['next to', 2, ['beside']], ['behind', 2], ['in front of', 2, ['in front']], ['under', 2], ['over', 2], ['between', 2], ['inside', 3], ['outside', 3], ['on top of', 3, ['on top']], ['opposite', 3], ['near', 3], ['far', 3], ['beneath', 4], ['adjacent', 4], ['parallel', 4], ['beyond', 4], ['alongside', 4], ['diagonal', 4]] },
    { s: 'Maths', q: 'Name a word for a set number of things, such as a pair or a dozen.', a: [
      ['pair', 1, ['couple', 'duo']], ['dozen', 1, ['a dozen']], ['half dozen', 2, ['half a dozen']], ['trio', 2, ['triple', 'threesome']], ['quartet', 3], ['score', 3], ['gross', 3], ['brace', 3], ['bakers dozen', 3, ['baker\'s dozen']], ['quintet', 4], ['sextet', 4], ['ream', 4], ['century', 4], ['decade', 4], ['great gross', 4], ['twins', 4]] },
    { s: 'Home Economics', q: 'Name a berry.', a: [
      ['strawberry', 1], ['raspberry', 1], ['blueberry', 1], ['blackberry', 1], ['cranberry', 2], ['gooseberry', 2], ['blackcurrant', 2], ['redcurrant', 2], ['elderberry', 2], ['grape', 2], ['loganberry', 3], ['mulberry', 3], ['bilberry', 3], ['tayberry', 3], ['boysenberry', 3], ['whitecurrant', 3], ['goji berry', 3, ['goji']], ['cloudberry', 4], ['lingonberry', 4], ['huckleberry', 4], ['juniper berry', 4, ['juniper']], ['acai berry', 4, ['acai']]] },
    { s: 'Home Economics', q: 'Name a root vegetable.', a: [
      ['potato', 1], ['carrot', 1], ['parsnip', 1], ['turnip', 1], ['onion', 1], ['beetroot', 2, ['beet']], ['swede', 2], ['radish', 2], ['sweet potato', 2], ['celeriac', 3], ['yam', 3], ['cassava', 3], ['horseradish', 3], ['kohlrabi', 3], ['garlic', 3], ['salsify', 4], ['daikon', 4, ['mooli']], ['jerusalem artichoke', 4], ['ginger', 4], ['turmeric', 4], ['taro', 4]] },
    { s: 'Home Economics', q: 'Name a type of pasta.', a: [
      ['spaghetti', 1], ['lasagne', 1, ['lasagna']], ['macaroni', 1], ['penne', 1], ['tagliatelle', 1], ['fusilli', 2], ['linguine', 2], ['ravioli', 2], ['farfalle', 2], ['tortellini', 2], ['cannelloni', 2], ['fettuccine', 2], ['rigatoni', 2], ['conchiglie', 3, ['shells']], ['pappardelle', 3], ['vermicelli', 3], ['orzo', 3], ['gnocchi', 3], ['cavatappi', 3], ['gemelli', 3], ['bucatini', 3], ['capellini', 3, ['angel hair']], ['orecchiette', 4], ['ditalini', 4], ['manicotti', 4], ['tortelloni', 4], ['ziti', 4], ['paccheri', 4], ['trofie', 4]] },
    { s: 'Home Economics', q: 'Name a way of cooking an egg.', a: [
      ['boiled', 1, ['boil', 'hard boiled', 'soft boiled']], ['fried', 1, ['fry']], ['scrambled', 1, ['scramble']], ['poached', 1, ['poach']], ['omelette', 1, ['omelet']], ['baked', 2, ['bake']], ['coddled', 3, ['coddle']], ['steamed', 3, ['steam']], ['frittata', 3], ['quiche', 3], ['scotch egg', 3], ['shirred', 4], ['devilled', 4, ['deviled']], ['pickled', 4], ['souffle', 4], ['egg in a basket', 4]] },
    { s: 'Home Economics', q: 'Name a kitchen utensil.', a: [
      ['knife', 1], ['spoon', 1, ['wooden spoon']], ['fork', 1], ['whisk', 1], ['spatula', 1], ['grater', 1], ['peeler', 1, ['potato peeler']], ['tongs', 1], ['ladle', 1], ['masher', 2, ['potato masher']], ['sieve', 2], ['colander', 2], ['rolling pin', 2], ['tin opener', 2, ['can opener']], ['measuring jug', 2], ['scales', 2], ['chopping board', 2], ['bottle opener', 2], ['corkscrew', 2], ['garlic press', 3], ['pastry brush', 3], ['slotted spoon', 3], ['fish slice', 3], ['pizza cutter', 3], ['skewer', 3], ['funnel', 3], ['zester', 3], ['palette knife', 3], ['measuring spoon', 3], ['timer', 3], ['mandoline', 4], ['piping bag', 4], ['melon baller', 4], ['apple corer', 4], ['pestle and mortar', 4, ['mortar and pestle']], ['egg slicer', 4], ['nutcracker', 4]] },
    { s: 'Home Economics', q: 'Name an item of cutlery or crockery.', a: [
      ['knife', 1], ['fork', 1], ['spoon', 1], ['plate', 1], ['bowl', 1], ['cup', 1], ['mug', 1], ['teaspoon', 2], ['tablespoon', 2], ['saucer', 2], ['teapot', 2], ['jug', 2], ['side plate', 2], ['dessert spoon', 2], ['soup spoon', 2], ['butter knife', 2], ['steak knife', 2], ['serving dish', 3], ['gravy boat', 3], ['sugar bowl', 3], ['egg cup', 3], ['soup bowl', 3], ['fish knife', 3], ['cake fork', 3], ['tureen', 3], ['ramekin', 3], ['milk jug', 4], ['butter dish', 4], ['cruet', 4], ['salad servers', 4], ['coffee pot', 4], ['toast rack', 4]] },
    { s: 'Home Economics', q: 'Name a spice.', a: [
      ['pepper', 1, ['black pepper']], ['cinnamon', 1], ['chilli', 1, ['chili', 'chilli powder']], ['ginger', 1], ['paprika', 1], ['nutmeg', 1], ['cloves', 1, ['clove']], ['cumin', 2], ['turmeric', 2], ['curry powder', 2], ['mixed spice', 2], ['cayenne', 2, ['cayenne pepper']], ['mustard', 2, ['mustard seed']], ['cardamom', 2], ['coriander seed', 2], ['saffron', 3], ['allspice', 3], ['star anise', 3, ['aniseed', 'anise']], ['vanilla', 3], ['fennel seed', 3], ['garam masala', 3], ['mace', 3], ['caraway', 3], ['fenugreek', 3], ['sumac', 4], ['juniper', 4], ['asafoetida', 4], ['cassia', 4], ['nigella', 4], ['za\'atar', 4]] },
    { s: 'Home Economics', q: 'Name a type of nut.', a: [
      ['peanut', 1], ['almond', 1], ['walnut', 1], ['hazelnut', 1], ['cashew', 1], ['brazil nut', 2, ['brazil']], ['pistachio', 2], ['pecan', 2], ['chestnut', 2], ['coconut', 2], ['macadamia', 2], ['pine nut', 2], ['cob nut', 3], ['acorn', 3], ['beech nut', 3], ['kola nut', 3], ['tiger nut', 3], ['betel nut', 3], ['hickory', 4], ['candlenut', 4]] },
    { s: 'Home Economics', q: 'Name a stone fruit (a fruit with a stone in the middle).', a: [
      ['peach', 1], ['plum', 1], ['cherry', 1], ['apricot', 1], ['nectarine', 1], ['damson', 2], ['greengage', 2], ['olive', 2], ['mango', 2], ['date', 2], ['prune', 2], ['lychee', 3], ['sloe', 3], ['avocado', 3], ['coconut', 3], ['almond', 4], ['mirabelle', 4], ['bullace', 4], ['jujube', 4]] },
    { s: 'Home Economics', q: 'Name a type of bread.', a: [
      ['soda bread', 1, ['soda']], ['brown bread', 1, ['brown']], ['white bread', 1, ['sliced pan', 'white']], ['wholemeal bread', 1, ['wholemeal']], ['toast', 1], ['baguette', 1], ['ciabatta', 2], ['naan', 2, ['naan bread']], ['pitta', 2, ['pita']], ['bagel', 2], ['sourdough', 2], ['rye bread', 2, ['rye']], ['focaccia', 2], ['brioche', 2], ['tortilla', 2, ['wrap']], ['bap', 2], ['batch loaf', 2, ['batch']], ['roll', 2], ['chapati', 3], ['roti', 3], ['flatbread', 3], ['crumpet', 3], ['muffin', 3, ['english muffin']], ['farl', 3, ['soda farl']], ['bloomer', 3], ['cob', 3], ['seeded bread', 3, ['granary']], ['potato bread', 3], ['pumpernickel', 4], ['challah', 4], ['lavash', 4], ['injera', 4], ['bannock', 4], ['malt loaf', 4], ['stottie', 4]] },
    { s: 'Home Economics', q: 'Name a way of cooking or serving potatoes.', a: [
      ['chips', 1, ['fries', 'french fries']], ['mashed', 1, ['mash', 'mashed potato']], ['roast', 1, ['roasted', 'roast potato']], ['boiled', 1, ['boil']], ['baked', 1, ['jacket potato', 'baked potato']], ['crisps', 1], ['wedges', 2], ['hash brown', 2, ['hash browns']], ['croquette', 2, ['croquettes']], ['colcannon', 2], ['champ', 2], ['boxty', 2], ['potato salad', 2], ['steamed', 2], ['fried', 2], ['gratin', 3, ['dauphinoise']], ['rosti', 3], ['gnocchi', 3], ['potato bread', 3], ['duchess potatoes', 3, ['duchess']], ['sauteed', 3], ['curry chips', 3], ['stew', 3], ['soup', 3], ['waffle', 4], ['hasselback', 4], ['latke', 4], ['stamp', 4], ['pomme anna', 4]] },
    { s: 'Home Economics', q: 'Name a salad leaf.', a: [
      ['lettuce', 1], ['spinach', 1], ['rocket', 1], ['cabbage', 1], ['iceberg', 1, ['iceberg lettuce']], ['cos', 2, ['romaine', 'cos lettuce']], ['watercress', 2], ['little gem', 2, ['baby gem']], ['lollo rosso', 2], ['kale', 2], ['butterhead', 2], ['mixed leaves', 2, ['mixed salad']], ['radicchio', 3], ['endive', 3], ['chicory', 3], ['oakleaf', 3], ['chard', 3, ['swiss chard']], ['lamb\'s lettuce', 3, ['corn salad', 'mache']], ['pak choi', 3], ['mizuna', 4], ['frisee', 4], ['cress', 4], ['sorrel', 4], ['tatsoi', 4], ['dandelion', 4]] },
    { s: 'Home Economics', q: 'Name a type of coffee.', a: [
      ['latte', 1], ['cappuccino', 1], ['espresso', 1], ['americano', 1], ['mocha', 1], ['instant', 1, ['instant coffee']], ['flat white', 2], ['macchiato', 2], ['filter', 2, ['filter coffee']], ['decaf', 2, ['decaffeinated']], ['irish coffee', 2], ['iced coffee', 2], ['black coffee', 2], ['white coffee', 2], ['cortado', 3], ['ristretto', 3], ['affogato', 3], ['frappe', 3, ['frappuccino']], ['cold brew', 3], ['turkish coffee', 3], ['lungo', 3], ['long black', 3], ['cafetiere', 3], ['doppio', 4], ['red eye', 4], ['piccolo', 4], ['breve', 4], ['vienna', 4], ['con panna', 4]] },
    { s: 'Home Economics', q: 'Name a type of tea.', a: [
      ['black tea', 1, ['black']], ['green tea', 1, ['green']], ['herbal tea', 1, ['herbal']], ['breakfast tea', 1, ['irish breakfast', 'english breakfast', 'breakfast']], ['earl grey', 1], ['peppermint', 1, ['mint tea', 'peppermint tea']], ['chamomile', 2, ['camomile']], ['white tea', 2, ['white']], ['fruit tea', 2], ['chai', 2], ['iced tea', 2], ['decaf tea', 2], ['redbush', 2, ['rooibos']], ['jasmine', 2, ['jasmine tea']], ['oolong', 3], ['darjeeling', 3], ['assam', 3], ['ceylon', 3], ['matcha', 3], ['lady grey', 3], ['bubble tea', 3], ['ginger tea', 3, ['lemon and ginger']], ['lemon tea', 3], ['lapsang souchong', 4, ['lapsang']], ['pu-erh', 4, ['puerh']], ['yerba mate', 4], ['kombucha', 4], ['sencha', 4], ['tisane', 4]] },
    { s: 'Home Economics', q: 'Name a cut of beef.', a: [
      ['sirloin', 1], ['fillet', 1, ['fillet steak']], ['rump', 1, ['rump steak']], ['ribeye', 1, ['rib eye']], ['mince', 1, ['minced beef']], ['steak', 1], ['brisket', 2], ['topside', 2], ['silverside', 2], ['t-bone', 2, ['t bone']], ['shin', 2], ['flank', 2], ['chuck', 2], ['stewing beef', 2, ['stewing steak']], ['diced beef', 2], ['forerib', 3, ['rib', 'ribs', 'prime rib']], ['skirt', 3], ['oxtail', 3], ['neck', 3], ['cheek', 3], ['thick flank', 3], ['porterhouse', 3], ['tomahawk', 3], ['short rib', 3], ['onglet', 4], ['bavette', 4], ['hanger', 4], ['tenderloin', 4], ['clod', 4], ['flat iron', 4], ['tongue', 4]] },
    { s: 'Home Economics', q: 'Name a type of meat.', a: [
      ['beef', 1], ['lamb', 1], ['pork', 1], ['chicken', 1], ['turkey', 1], ['bacon', 1], ['ham', 1], ['duck', 2], ['sausage', 2], ['veal', 2], ['mutton', 2], ['venison', 2], ['goose', 2], ['rabbit', 2], ['mince', 2], ['salami', 2], ['steak', 2], ['pheasant', 3], ['quail', 3], ['goat', 3], ['hare', 3], ['partridge', 3], ['pigeon', 3], ['guinea fowl', 3], ['chorizo', 3], ['kangaroo', 3], ['ostrich', 3], ['horse', 3], ['wild boar', 4], ['grouse', 4], ['snipe', 4], ['woodcock', 4], ['bison', 4], ['crocodile', 4], ['camel', 4]] },
    { s: 'Home Economics', q: 'Name a type of pizza.', a: [
      ['margherita', 1], ['pepperoni', 1], ['hawaiian', 1], ['meat feast', 1], ['vegetarian', 1, ['veggie']], ['cheese', 1, ['cheese pizza']], ['bbq chicken', 2, ['barbecue chicken']], ['four cheese', 2, ['quattro formaggi', '4 cheese']], ['calzone', 2], ['deep pan', 2], ['stuffed crust', 2], ['thin crust', 2], ['mushroom', 2], ['ham and mushroom', 2], ['marinara', 3], ['quattro stagioni', 3, ['four seasons']], ['capricciosa', 3], ['diavola', 3], ['napoletana', 3, ['neapolitan']], ['fiorentina', 3], ['sicilian', 3], ['chicago deep dish', 3, ['deep dish']], ['spicy', 3], ['prosciutto', 4], ['funghi', 4], ['romana', 4], ['siciliana', 4], ['bianca', 4], ['new york', 4], ['pinsa', 4]] },
    { s: 'Home Economics', q: 'Name a type of fabric.', a: [
      ['cotton', 1], ['wool', 1], ['silk', 1], ['linen', 1], ['denim', 1], ['polyester', 1], ['nylon', 1], ['leather', 1], ['velvet', 2], ['satin', 2], ['acrylic', 2], ['lace', 2], ['fleece', 2], ['corduroy', 2], ['tweed', 2], ['flannel', 2], ['jersey', 2], ['lycra', 2, ['elastane', 'spandex']], ['cashmere', 2], ['viscose', 2, ['rayon']], ['canvas', 2], ['chiffon', 3], ['taffeta', 3], ['muslin', 3], ['calico', 3], ['gabardine', 3], ['damask', 3], ['tulle', 3], ['hemp', 3], ['mohair', 3], ['angora', 3], ['poplin', 3], ['organza', 3], ['suede', 3], ['gingham', 3], ['felt', 3], ['towelling', 3, ['terry']], ['crepe', 4], ['brocade', 4], ['chenille', 4], ['seersucker', 4], ['twill', 4], ['jute', 4], ['georgette', 4], ['voile', 4], ['cheesecloth', 4], ['hessian', 4]] },
    { s: 'Home Economics', q: 'Name a piece of furniture.', a: [
      ['bed', 1], ['table', 1], ['chair', 1], ['sofa', 1, ['couch', 'settee']], ['wardrobe', 1], ['desk', 1], ['armchair', 2], ['bookcase', 2, ['bookshelf']], ['shelf', 2], ['chest of drawers', 2, ['drawers']], ['stool', 2], ['bench', 2], ['dresser', 2], ['locker', 2], ['cot', 2], ['bunk bed', 2], ['coffee table', 2], ['bedside table', 2], ['dining table', 2], ['tv stand', 2], ['sideboard', 3], ['cabinet', 3], ['ottoman', 3], ['footstool', 3], ['futon', 3], ['cupboard', 3], ['dressing table', 3], ['rocking chair', 3], ['bean bag', 3], ['high chair', 3], ['display cabinet', 3], ['recliner', 3], ['chaise longue', 4], ['whatnot', 4], ['credenza', 4], ['tallboy', 4], ['hat stand', 4], ['davenport', 4], ['pouffe', 4], ['headboard', 4], ['chesterfield', 4]] },
    { s: 'Home Economics', q: 'Name a room in a house.', a: [
      ['kitchen', 1], ['bedroom', 1], ['bathroom', 1], ['living room', 1, ['sitting room', 'lounge']], ['hall', 1, ['hallway']], ['dining room', 1], ['toilet', 1], ['utility room', 2], ['attic', 2, ['loft']], ['garage', 2], ['conservatory', 2], ['study', 2, ['office', 'home office']], ['landing', 2], ['playroom', 2], ['porch', 2], ['en suite', 2, ['ensuite']], ['spare room', 2, ['guest room']], ['shower room', 2], ['pantry', 3], ['cellar', 3, ['basement']], ['nursery', 3], ['box room', 3], ['boot room', 3], ['sunroom', 3], ['games room', 3], ['family room', 3], ['parlour', 3], ['larder', 3], ['scullery', 3], ['cloakroom', 3, ['downstairs toilet']], ['den', 4], ['snug', 4], ['vestibule', 4], ['mud room', 4], ['library', 4], ['gym', 4], ['laundry room', 4], ['wine cellar', 4]] },
    { s: 'Home Economics', q: 'Name a hand tool used for DIY.', a: [
      ['hammer', 1], ['screwdriver', 1], ['saw', 1], ['drill', 1], ['spanner', 1, ['wrench']], ['pliers', 1], ['tape measure', 1], ['chisel', 2], ['spirit level', 2, ['level']], ['hacksaw', 2], ['mallet', 2], ['plane', 2], ['sandpaper', 2], ['paintbrush', 2], ['stanley knife', 2, ['utility knife']], ['clamp', 2], ['file', 2], ['axe', 2], ['crowbar', 2], ['allen key', 2], ['paint roller', 2], ['scissors', 2], ['nails', 2], ['set square', 3], ['rasp', 3], ['pincers', 3], ['vice', 3], ['wire cutters', 3], ['trowel', 3], ['staple gun', 3], ['bradawl', 3], ['stud finder', 3], ['jigsaw', 3], ['hand saw', 3], ['putty knife', 3], ['socket set', 3], ['glue gun', 3], ['awl', 4], ['coping saw', 4], ['plumb line', 4], ['tenon saw', 4], ['spokeshave', 4], ['adze', 4], ['scriber', 4]] },
    { s: 'Home Economics', q: 'Name a type of floor covering.', a: [
      ['carpet', 1], ['tiles', 1, ['tile']], ['laminate', 1], ['wooden floor', 1, ['wood', 'hardwood', 'floorboards']], ['rug', 1], ['vinyl', 1], ['lino', 2, ['linoleum']], ['stone', 2, ['stone flags', 'flagstones']], ['concrete', 2], ['marble', 2], ['mat', 2], ['parquet', 2], ['ceramic tiles', 2], ['cork', 2], ['bamboo', 2], ['slate', 2], ['rubber', 3], ['terrazzo', 3], ['seagrass', 3], ['sisal', 3], ['coir', 3], ['jute', 3], ['porcelain', 3], ['engineered wood', 3], ['screed', 3], ['astroturf', 3], ['rush matting', 3], ['tatami', 4], ['granite', 4], ['mosaic', 4], ['resin', 4], ['epoxy', 4], ['mosaic tiles', 4], ['herringbone', 4]] },
    { s: 'Home Economics', q: 'Name a type of sugar.', a: [
      ['caster', 1, ['caster sugar', 'castor sugar']], ['granulated', 1, ['granulated sugar']], ['icing', 1, ['icing sugar', 'confectioners sugar']], ['brown', 1, ['brown sugar', 'light brown', 'dark brown']], ['white', 1, ['white sugar']], ['demerara', 2], ['muscovado', 2], ['cube', 2, ['sugar cube', 'cube sugar', 'sugar lump']], ['golden', 2, ['golden caster', 'golden granulated']], ['raw', 2, ['raw sugar', 'cane sugar']], ['preserving', 2, ['jam sugar', 'preserving sugar']], ['sweetener', 2], ['coconut sugar', 3], ['palm sugar', 3], ['beet sugar', 3], ['maple sugar', 3], ['barbados', 3], ['turbinado', 3], ['vanilla sugar', 3], ['rock sugar', 3, ['candy sugar']], ['jaggery', 4], ['panela', 4], ['treacle', 4], ['pearl sugar', 4], ['sanding sugar', 4], ['date sugar', 4]] },
    { s: 'Home Economics', q: 'Name a type of flour.', a: [
      ['plain', 1, ['plain flour', 'white flour']], ['self-raising', 1, ['self raising', 'self-raising flour']], ['wholemeal', 1, ['wholemeal flour', 'brown flour']], ['strong', 1, ['strong flour', 'bread flour', 'strong white']], ['cornflour', 1, ['corn flour']], ['rye', 2, ['rye flour']], ['spelt', 2, ['spelt flour']], ['gluten free', 2, ['gluten-free flour', 'gluten free flour']], ['oat', 2, ['oat flour']], ['rice', 2, ['rice flour']], ['coconut', 2, ['coconut flour']], ['almond', 2, ['almond flour', 'ground almonds']], ['soda bread', 2, ['soda bread flour']], ['stoneground', 2], ['buckwheat', 3], ['semolina', 3], ['potato', 3, ['potato flour']], ['chickpea', 3, ['gram flour', 'besan']], ['maize', 3, ['maize flour', 'corn']], ['cake', 3, ['cake flour']], ['00', 3, ['double zero', 'pasta flour']], ['granary', 3], ['tapioca', 3], ['teff', 4], ['amaranth', 4], ['quinoa', 4], ['sorghum', 4], ['arrowroot', 4], ['millet', 4], ['chestnut', 4]] },
    { s: 'Home Economics', q: 'Name a type of rice.', a: [
      ['basmati', 1], ['long grain', 1], ['brown', 1, ['brown rice']], ['white', 1, ['white rice']], ['jasmine', 1], ['egg fried', 2, ['fried rice', 'egg fried rice']], ['pilau', 2], ['arborio', 2, ['risotto rice']], ['wild', 2, ['wild rice']], ['short grain', 2], ['pudding', 2, ['pudding rice']], ['sushi', 2, ['sushi rice']], ['easy cook', 2, ['easy-cook']], ['boil in the bag', 2, ['boil-in-bag']], ['wholegrain', 2], ['sticky', 3, ['glutinous', 'sticky rice']], ['paella', 3, ['bomba']], ['carnaroli', 3], ['parboiled', 3, ['converted']], ['red', 3, ['red rice']], ['black', 3, ['black rice']], ['medium grain', 3], ['microwave', 3], ['rice noodles', 3], ['camargue', 4], ['vialone nano', 4], ['forbidden', 4], ['wehani', 4], ['calrose', 4], ['sona masuri', 4]] },
    { s: 'Home Economics', q: 'Name a household bill.', a: [
      ['electricity', 1], ['gas', 1], ['water', 1], ['rent', 1], ['mortgage', 1], ['phone', 1, ['mobile', 'mobile phone', 'landline']], ['broadband', 1, ['internet', 'wifi']], ['oil', 2, ['heating oil', 'home heating oil']], ['tv licence', 2, ['television licence', 'tv license']], ['insurance', 2, ['home insurance', 'house insurance']], ['bin', 2, ['waste', 'bin charges', 'refuse']], ['streaming', 2, ['netflix']], ['cable', 2, ['sky', 'tv']], ['heating', 2], ['car', 2, ['car insurance']], ['health insurance', 2], ['property tax', 3], ['childcare', 3], ['groceries', 3, ['food']], ['management fee', 3, ['service charge']], ['coal', 3], ['turf', 3], ['alarm', 3, ['security']], ['loan', 3, ['credit card']], ['subscription', 3], ['gas bottle', 3], ['life assurance', 4], ['ground rent', 4], ['septic tank', 4], ['sewerage', 4], ['group water scheme', 4], ['pellets', 4]] },
    { s: 'Home Economics', q: 'Name a condiment or table sauce.', a: [
      ['ketchup', 1, ['tomato ketchup', 'tomato sauce']], ['mayonnaise', 1, ['mayo']], ['mustard', 1], ['salt', 1], ['pepper', 1], ['brown sauce', 1, ['hp', 'hp sauce']], ['vinegar', 1], ['relish', 2], ['chutney', 2], ['pickle', 2], ['soy sauce', 2, ['soya sauce']], ['sweet chilli', 2, ['sweet chilli sauce']], ['salad cream', 2], ['bbq sauce', 2, ['barbecue sauce']], ['tartare sauce', 2, ['tartar sauce']], ['mint sauce', 2], ['gravy', 2], ['curry sauce', 2], ['cranberry sauce', 2], ['apple sauce', 2], ['horseradish', 3, ['horseradish sauce']], ['worcestershire sauce', 3, ['worcester sauce']], ['tabasco', 3, ['hot sauce']], ['piccalilli', 3], ['sriracha', 3], ['pesto', 3], ['hummus', 3], ['salsa', 3], ['sweet and sour', 3], ['garlic mayo', 3], ['ranch', 3], ['mango chutney', 4], ['harissa', 4], ['tzatziki', 4], ['wasabi', 4], ['hoisin', 4], ['fish sauce', 4], ['oyster sauce', 4]] },
    { s: 'Home Economics', q: 'Name a type of meal or mealtime.', a: [
      ['breakfast', 1], ['lunch', 1], ['dinner', 1], ['tea', 1], ['supper', 1], ['snack', 1], ['brunch', 1], ['afternoon tea', 2], ['high tea', 2], ['packed lunch', 2, ['lunchbox']], ['takeaway', 2], ['buffet', 2], ['picnic', 2], ['barbecue', 2, ['bbq']], ['fry-up', 2, ['fry up', 'full irish']], ['sunday roast', 2, ['roast dinner']], ['midnight snack', 2], ['elevenses', 3], ['banquet', 3], ['christmas dinner', 3], ['school lunch', 3], ['tasting menu', 3], ['set menu', 3], ['a la carte', 3], ['light bite', 3], ['dinner party', 3], ['canapes', 3, ['canape']], ['fast food', 3], ['ready meal', 3], ['tiffin', 4], ['brekkie', 4], ['linner', 4], ['smorgasbord', 4], ['tapas', 4], ['elevenses tea', 4]] },
    { s: 'Home Economics', q: 'Name a dairy product.', a: [
      ['milk', 1], ['cheese', 1], ['butter', 1], ['yogurt', 1, ['yoghurt']], ['cream', 1], ['ice cream', 1], ['buttermilk', 2], ['custard', 2], ['cottage cheese', 2], ['sour cream', 2], ['fromage frais', 2], ['condensed milk', 2], ['evaporated milk', 2], ['whipped cream', 2], ['milkshake', 2], ['cream cheese', 2], ['spread', 2], ['hot chocolate', 2], ['mozzarella', 2], ['cheddar', 2], ['creme fraiche', 3], ['mascarpone', 3], ['kefir', 3], ['ghee', 3], ['skyr', 3], ['quark', 3], ['whey', 3], ['milk powder', 3, ['powdered milk']], ['curd', 3], ['ricotta', 3], ['paneer', 3], ['feta', 3], ['double cream', 3], ['clotted cream', 3], ['casein', 4], ['lassi', 4], ['labneh', 4], ['junket', 4], ['koumiss', 4], ['curds and whey', 4]] },
    { s: 'Home Economics', q: 'Name a type of mushroom.', a: [
      ['button', 1, ['button mushroom']], ['portobello', 1, ['portabello']], ['field', 1, ['field mushroom']], ['chestnut', 1, ['chestnut mushroom']], ['white', 1, ['white mushroom']], ['shiitake', 2], ['oyster', 2, ['oyster mushroom']], ['flat', 2, ['flat mushroom']], ['cup', 2, ['closed cup', 'cup mushroom']], ['enoki', 2], ['porcini', 2, ['cep', 'ceps']], ['chanterelle', 2], ['truffle', 2], ['wild', 2, ['wild mushroom']], ['morel', 2], ['cremini', 2, ['crimini', 'baby bella']], ['maitake', 3], ['king oyster', 3, ['eryngii']], ['puffball', 3], ['girolle', 3], ['shimeji', 3], ['wood ear', 3], ['horse mushroom', 3], ['pied de mouton', 3], ['blewit', 3], ['hen of the woods', 3], ['lion\'s mane', 4], ['reishi', 4], ['chicken of the woods', 4], ['magic mushroom', 4], ['fly agaric', 4], ['death cap', 4], ['honey fungus', 4]] },
    { s: 'Home Economics', q: 'Name an item of cookware.', a: [
      ['saucepan', 1, ['pot', 'pan', 'sauce pan']], ['frying pan', 1, ['fry pan', 'skillet']], ['casserole dish', 1, ['casserole']], ['roasting tin', 1, ['roasting tray', 'roasting pan']], ['baking tray', 1, ['baking sheet']], ['kettle', 1], ['wok', 1], ['stockpot', 2, ['stock pot']], ['steamer', 2], ['griddle', 2, ['griddle pan']], ['pressure cooker', 2], ['slow cooker', 2, ['crock pot']], ['milk pan', 2], ['cake tin', 2], ['loaf tin', 2], ['muffin tin', 2], ['pie dish', 2], ['oven dish', 2], ['colander', 2], ['mixing bowl', 2], ['lid', 2], ['grill pan', 2], ['air fryer', 2], ['tagine', 3], ['dutch oven', 3], ['saute pan', 3], ['paella pan', 3], ['ramekin', 3], ['flan dish', 3], ['bain marie', 3], ['double boiler', 3], ['pizza stone', 3], ['wire rack', 3], ['sandwich toaster', 3], ['fish kettle', 3], ['sieve', 3], ['souffle dish', 3], ['cast iron pan', 3], ['bamboo steamer', 4], ['chip pan', 4], ['crepe pan', 4], ['tamale steamer', 4], ['cocotte', 4], ['balti dish', 4], ['preserving pan', 4], ['bundt tin', 4], ['fondue set', 4]] },
    { s: 'Home Economics', q: 'Name a type of cake.', a: [
      ['sponge', 1, ['victoria sponge', 'sponge cake']], ['fruit cake', 1, ['fruitcake']], ['chocolate cake', 1], ['carrot cake', 1], ['cheesecake', 1], ['birthday cake', 1], ['cupcake', 1, ['fairy cake', 'butterfly cake']], ['christmas cake', 1], ['madeira', 2, ['madeira cake']], ['swiss roll', 2], ['brownie', 2], ['black forest', 2, ['black forest gateau']], ['lemon drizzle', 2], ['gingerbread', 2], ['coffee cake', 2], ['wedding cake', 2], ['banana bread', 2, ['banana cake']], ['red velvet', 2], ['rock cake', 2], ['muffin', 2], ['apple cake', 2], ['cream cake', 2], ['marble cake', 2], ['angel cake', 2, ['angel food cake']], ['pound cake', 2], ['battenberg', 3], ['dundee', 3, ['dundee cake']], ['simnel', 3, ['simnel cake']], ['bundt', 3, ['bundt cake']], ['genoise', 3], ['eccles cake', 3], ['lamington', 3], ['tiramisu', 3], ['bakewell', 3, ['bakewell tart']], ['barmbrack', 3, ['brack']], ['yule log', 3, ['christmas log']], ['battenburg', 3], ['upside down', 3, ['pineapple upside down cake']], ['chiffon', 3], ['gateau', 3], ['opera cake', 3], ['sachertorte', 4, ['sacher torte']], ['dobos', 4], ['stollen', 4], ['panettone', 4], ['pavlova', 4], ['kugelhopf', 4], ['madeleine', 4], ['battenberg cake', 4]] },
    { s: 'Home Economics', q: 'Name an item that belongs in a first aid kit.', a: [
      ['plaster', 1, ['plasters', 'band aid', 'elastoplast']], ['bandage', 1], ['antiseptic', 1, ['antiseptic cream', 'antiseptic wipes']], ['scissors', 1], ['painkillers', 1, ['paracetamol', 'tablets', 'ibuprofen']], ['gloves', 1, ['latex gloves', 'disposable gloves']], ['tweezers', 2], ['safety pin', 2, ['safety pins']], ['gauze', 2], ['thermometer', 2], ['dressing', 2, ['wound dressing', 'sterile dressing']], ['sling', 2, ['triangular bandage']], ['cotton wool', 2], ['ice pack', 2, ['cold pack']], ['tape', 2, ['medical tape', 'surgical tape']], ['burn gel', 2, ['burn cream']], ['first aid manual', 2, ['first aid book', 'leaflet']], ['eye wash', 3, ['eyewash']], ['cpr mask', 3, ['face shield', 'resuscitation mask']], ['foil blanket', 3, ['space blanket', 'emergency blanket']], ['saline', 3, ['saline solution']], ['eye pad', 3], ['antihistamine', 3], ['hand sanitiser', 3, ['hand sanitizer']], ['wipes', 3], ['splint', 3], ['crepe bandage', 3], ['adhesive tape', 3], ['torch', 3], ['tourniquet', 4], ['defibrillator', 4, ['aed']], ['inhaler', 4], ['epipen', 4, ['adrenaline pen']], ['butterfly stitch', 4, ['butterfly closure', 'steri-strip']], ['whistle', 4]] },
    { s: 'Home Economics', q: 'Name a piece of sewing equipment.', a: [
      ['needle', 1], ['thread', 1, ['cotton', 'reel of thread']], ['scissors', 1], ['pins', 1, ['pin']], ['sewing machine', 1], ['tape measure', 1], ['thimble', 1], ['pin cushion', 2, ['pincushion']], ['safety pin', 2], ['buttons', 2, ['button']], ['zip', 2, ['zipper']], ['iron', 2], ['ironing board', 2], ['bobbin', 2], ['seam ripper', 2, ['unpicker', 'quick unpick']], ['tailor\'s chalk', 2, ['chalk', 'tailors chalk']], ['fabric', 2], ['elastic', 2], ['ruler', 2], ['sewing box', 2, ['sewing kit']], ['pinking shears', 2], ['knitting needles', 2], ['wool', 2], ['crochet hook', 2], ['pattern', 3, ['sewing pattern']], ['tracing wheel', 3], ['dressmaker\'s shears', 3, ['shears']], ['embroidery hoop', 3, ['hoop']], ['bodkin', 3], ['needle threader', 3], ['french curve', 3], ['hem gauge', 3], ['dummy', 3, ['mannequin', 'dress form']], ['interfacing', 3], ['press stud', 3], ['rotary cutter', 3], ['cutting mat', 3], ['bias binding', 3], ['fabric marker', 3], ['overlocker', 3, ['serger']], ['awl', 4], ['stiletto', 4], ['pressing ham', 4], ['tailor\'s clapper', 4], ['loop turner', 4], ['thread snips', 4], ['walking foot', 4]] },
    { s: 'Home Economics', q: 'Name a traditional Irish dish or food.', a: [
      ['irish stew', 1, ['stew']], ['colcannon', 1], ['soda bread', 1], ['boxty', 1], ['champ', 1], ['bacon and cabbage', 1], ['black pudding', 1], ['barmbrack', 1, ['brack']], ['coddle', 1, ['dublin coddle']], ['white pudding', 2], ['potato bread', 2, ['potato farl']], ['soda farl', 2, ['farl']], ['irish breakfast', 2, ['full irish', 'fry']], ['beef and guinness stew', 2, ['guinness stew']], ['apple cake', 2], ['colcannon soup', 2], ['seafood chowder', 2, ['chowder']], ['fish and chips', 2], ['smoked salmon', 2], ['porridge', 2], ['rashers', 2, ['bacon']], ['sausages', 2], ['crubeens', 3], ['drisheen', 3], ['dulse', 3], ['carrageen moss', 3, ['carrageen']], ['spice bag', 3], ['ballymaloe brown bread', 3], ['bread and butter pudding', 3], ['corned beef', 3], ['skirts and kidneys', 3], ['pigs trotters', 3], ['irish coffee', 3], ['gur cake', 3, ['chester cake']], ['blaa', 3], ['goody', 3], ['kerry pie', 4], ['limerick ham', 4], ['yellowman', 4], ['dillisk', 4], ['pratie oaten', 4], ['stirabout', 4], ['bacon and egg pie', 4], ['coddled egg', 4]] },
    { s: 'Home Economics', q: 'Name a pasta sauce.', a: [
      ['bolognese', 1, ['ragu', 'bolognaise']], ['carbonara', 1], ['tomato', 1, ['tomato sauce', 'napolitana', 'neapolitan']], ['cheese', 1, ['cheese sauce']], ['pesto', 1], ['arrabbiata', 2, ['arrabiata']], ['alfredo', 2], ['marinara', 2], ['puttanesca', 2], ['amatriciana', 2], ['creamy mushroom', 2, ['mushroom']], ['white sauce', 2, ['bechamel']], ['cream sauce', 2, ['cream']], ['garlic and oil', 2, ['aglio e olio']], ['chilli', 2], ['pomodoro', 2], ['lasagne sauce', 2], ['vongole', 3], ['primavera', 3], ['cacio e pepe', 3], ['pepper', 3], ['seafood', 3, ['marinara sauce']], ['ragout', 3], ['norma', 3, ['alla norma']], ['vodka sauce', 3, ['alla vodka']], ['salsa verde', 3], ['gorgonzola', 3], ['pizzaiola', 3], ['basil', 3], ['carrettiera', 3], ['genovese', 4], ['gricia', 4], ['aglio olio', 4], ['bottarga', 4], ['nero di seppia', 4], ['sugo', 4], ['cream and ham', 4]] },
    { s: 'PE', q: 'Name a team in the United Rugby Championship.', a: [
      ['Leinster', 1], ['Munster', 1], ['Ulster', 1], ['Connacht', 1], ['Glasgow Warriors', 2, ['Glasgow']], ['Edinburgh', 2], ['Cardiff', 2, ['Cardiff Rugby']], ['Ospreys', 2], ['Scarlets', 2], ['Bulls', 3], ['Lions', 3], ['Sharks', 3], ['Stormers', 3], ['Dragons', 3, ['Dragons RFC']], ['Benetton', 3, ['Benetton Treviso', 'Treviso']], ['Zebre', 4, ['Zebre Parma', 'Parma']]] },
    { s: 'PE', q: 'Name a country that has hosted the men\'s FIFA World Cup.', a: [
      ['England', 1], ['Brazil', 1], ['Germany', 1, ['West Germany']], ['France', 1], ['Italy', 1], ['Spain', 2], ['Mexico', 2], ['USA', 2, ['United States', 'US', 'America', 'United States of America']], ['Argentina', 2], ['Japan', 2], ['South Korea', 2, ['Korea']], ['Qatar', 2], ['Russia', 2], ['South Africa', 2], ['Canada', 3], ['Uruguay', 3], ['Switzerland', 3], ['Sweden', 3], ['Chile', 4]] },
    { s: 'PE', q: 'Name a water sport.', a: [
      ['swimming', 1], ['diving', 1], ['surfing', 1], ['sailing', 1], ['rowing', 1], ['kayaking', 1, ['kayak']], ['canoeing', 2, ['canoe']], ['water polo', 2], ['windsurfing', 2], ['water skiing', 2], ['paddleboarding', 2, ['paddle boarding', 'stand up paddleboarding', 'SUP']], ['kitesurfing', 3, ['kite surfing']], ['wakeboarding', 3], ['jet skiing', 3], ['bodyboarding', 3], ['scuba diving', 3, ['scuba']], ['snorkelling', 3, ['snorkeling']], ['rafting', 3, ['white water rafting']], ['artistic swimming', 3, ['synchronised swimming', 'synchronized swimming']], ['coasteering', 4], ['cliff diving', 4], ['dragon boat racing', 4, ['dragon boat']]] },
    { s: 'PE', q: 'Name a bodyweight exercise (one that needs no equipment).', a: [
      ['push-up', 1, ['press-up', 'push up', 'press up', 'pushup']], ['sit-up', 1, ['sit up', 'situp']], ['squat', 1], ['lunge', 1], ['plank', 1], ['burpee', 2], ['star jump', 2, ['jumping jack']], ['pull-up', 2, ['pull up', 'chin-up', 'chin up']], ['crunch', 2], ['tricep dip', 3, ['dip', 'bench dip']], ['mountain climber', 3], ['wall sit', 3], ['calf raise', 3], ['leg raise', 3], ['glute bridge', 3, ['bridge']], ['bicycle crunch', 3], ['high knees', 3], ['squat jump', 3], ['superman', 4], ['step-up', 4, ['step up']], ['bear crawl', 4], ['side plank', 4], ['handstand', 4]] },
    { s: 'PE', q: 'Name a piece of protective equipment worn in sport.', a: [
      ['helmet', 1], ['gumshield', 1, ['mouthguard', 'mouth guard', 'gum shield']], ['shin guards', 1, ['shin pads', 'shin guard', 'shinguards']], ['gloves', 2], ['goggles', 2], ['knee pads', 2], ['elbow pads', 2], ['shoulder pads', 2], ['pads', 2, ['leg guards', 'batting pads', 'leg pads']], ['headguard', 3, ['head guard', 'headgear']], ['face mask', 3, ['faceguard', 'face guard']], ['groin guard', 3, ['box', 'protective cup', 'abdominal guard']], ['chest guard', 3, ['chest protector']], ['visor', 3], ['wrist guards', 3, ['wrist guard']], ['ankle brace', 4, ['ankle support']], ['back protector', 4, ['spine protector']]] },
    { s: 'PE', q: 'Name a sport played on a court.', a: [
      ['tennis', 1], ['basketball', 1], ['badminton', 1], ['volleyball', 1], ['squash', 2], ['handball', 2, ['gaelic handball']], ['netball', 2], ['padel', 3], ['pickleball', 3], ['racquetball', 3], ['futsal', 3], ['beach volleyball', 3], ['dodgeball', 3], ['korfball', 4], ['fives', 4], ['real tennis', 4], ['floorball', 4]] },
    { s: 'PE', q: 'Name a team sport played on a grass pitch.', a: [
      ['soccer', 1, ['football', 'association football']], ['Gaelic football', 1, ['gaelic', 'gaa football']], ['hurling', 1], ['rugby', 1, ['rugby union']], ['hockey', 2, ['field hockey']], ['camogie', 2], ['cricket', 2], ['ladies Gaelic football', 2, ['ladies football']], ['baseball', 2], ['American football', 2], ['rounders', 2], ['lacrosse', 3], ['shinty', 3], ['softball', 3], ['rugby league', 3], ['Australian rules football', 3, ['aussie rules', 'australian football', 'AFL']], ['polo', 4], ['ultimate frisbee', 4, ['ultimate']], ['Canadian football', 4], ['international rules', 4]] },
    { s: 'PE', q: 'Name a sport in which players try to score goals.', a: [
      ['soccer', 1, ['football', 'association football']], ['hurling', 1], ['Gaelic football', 1], ['hockey', 1, ['field hockey']], ['camogie', 2], ['ice hockey', 2], ['handball', 2, ['team handball']], ['water polo', 2], ['ladies Gaelic football', 2, ['ladies football']], ['lacrosse', 3], ['futsal', 3], ['shinty', 3], ['polo', 3], ['floorball', 4], ['bandy', 4], ['underwater hockey', 4], ['roller hockey', 4], ['Australian rules football', 4, ['aussie rules', 'AFL']]] },
    { s: 'PE', q: 'Name a sport in which the ball is kicked.', a: [
      ['soccer', 1, ['football', 'association football']], ['Gaelic football', 1], ['rugby', 1, ['rugby union']], ['American football', 2], ['rugby league', 2], ['Australian rules football', 2, ['aussie rules', 'australian football', 'AFL']], ['ladies Gaelic football', 2, ['ladies football']], ['futsal', 3], ['Canadian football', 3], ['international rules', 3], ['five-a-side', 3, ['five a side', '5-a-side', '5 a side']], ['rugby sevens', 3, ['sevens']], ['kickball', 4], ['sepak takraw', 4], ['footvolley', 4], ['beach soccer', 4]] },
    { s: 'PE', q: 'Name a joint in the human body.', a: [
      ['knee', 1], ['elbow', 1], ['shoulder', 1], ['hip', 1], ['ankle', 1], ['wrist', 1], ['knuckle', 2], ['neck', 2], ['fingers', 3, ['finger', 'finger joint']], ['toes', 3, ['toe', 'toe joint']], ['spine', 3, ['back']], ['jaw', 3, ['temporomandibular joint', 'TMJ']], ['sacroiliac joint', 4, ['SI joint']], ['pubic symphysis', 4], ['rib joints', 4, ['costal joint']], ['radioulnar joint', 4]] },
    { s: 'PE', q: 'Name a type of aerobic (cardio) exercise.', a: [
      ['running', 1], ['jogging', 1], ['swimming', 1], ['cycling', 1, ['biking']], ['walking', 1, ['brisk walking']], ['skipping', 2, ['rope skipping', 'jump rope']], ['rowing', 2], ['aerobics', 2], ['dancing', 2], ['hiking', 2], ['spinning', 2, ['spin', 'spin class']], ['sprinting', 2], ['elliptical', 3, ['cross trainer', 'cross-trainer']], ['stair climbing', 3, ['stepper', 'stair climber', 'step machine']], ['HIIT', 3, ['high intensity interval training']], ['boxing', 3, ['boxercise']], ['zumba', 3], ['circuit training', 3], ['cross country', 3], ['kickboxing', 3], ['step aerobics', 3], ['rollerblading', 3, ['roller skating', 'inline skating']], ['aqua aerobics', 4], ['power walking', 4]] },
    { s: 'PE', q: 'Name a martial art or combat sport.', a: [
      ['karate', 1], ['judo', 1], ['taekwondo', 1, ['tae kwon do']], ['boxing', 1], ['kickboxing', 2], ['kung fu', 2], ['wrestling', 2], ['MMA', 2, ['mixed martial arts']], ['jiu-jitsu', 3, ['jujitsu', 'ju-jitsu', 'brazilian jiu-jitsu', 'BJJ']], ['muay thai', 3, ['thai boxing']], ['aikido', 3], ['krav maga', 3], ['sumo', 3, ['sumo wrestling']], ['fencing', 3], ['capoeira', 4], ['kendo', 4], ['tai chi', 4], ['wing chun', 4], ['hapkido', 4], ['sambo', 4], ['ninjutsu', 4]] },
    { s: 'PE', q: 'Name a country that played at the 2022 FIFA World Cup in Qatar.', a: [
      ['Brazil', 1], ['England', 1], ['France', 1], ['Argentina', 1], ['Germany', 1], ['Spain', 1], ['Portugal', 1], ['Netherlands', 2, ['Holland']], ['Belgium', 2], ['Croatia', 2], ['USA', 2, ['United States', 'US', 'America', 'United States of America']], ['Mexico', 2], ['Japan', 2], ['Qatar', 2], ['Australia', 2], ['Canada', 2], ['Wales', 2], ['Morocco', 2], ['Poland', 2], ['Senegal', 3], ['Tunisia', 3], ['Cameroon', 3], ['Ghana', 3], ['Iran', 3], ['Serbia', 3], ['Denmark', 3], ['Switzerland', 3], ['South Korea', 3, ['Korea']], ['Uruguay', 3], ['Ecuador', 4], ['Costa Rica', 4], ['Saudi Arabia', 4, ['Saudi']]] },
    { s: 'PE', q: 'Name a country that played at the 2023 Rugby World Cup.', a: [
      ['Ireland', 1], ['New Zealand', 1, ['NZ']], ['South Africa', 1, ['SA', 'Springboks']], ['England', 1], ['France', 1], ['Scotland', 2], ['Wales', 2], ['Australia', 2], ['Argentina', 2], ['Italy', 2], ['Fiji', 3], ['Japan', 3], ['Samoa', 3], ['Tonga', 3], ['Georgia', 4], ['Uruguay', 4], ['Portugal', 4], ['Romania', 4], ['Chile', 4], ['Namibia', 4]] },
    { s: 'PE', q: 'Name a country that played at the 2024 European Championship (Euro 2024).', a: [
      ['England', 1], ['France', 1], ['Germany', 1], ['Spain', 1], ['Italy', 1], ['Portugal', 1], ['Netherlands', 2, ['Holland']], ['Belgium', 2], ['Scotland', 2], ['Croatia', 2], ['Denmark', 2], ['Switzerland', 2], ['Turkey', 2, ['Turkiye']], ['Austria', 3], ['Poland', 3], ['Ukraine', 3], ['Serbia', 3], ['Hungary', 3], ['Czech Republic', 3, ['Czechia']], ['Romania', 4], ['Slovakia', 4], ['Slovenia', 4], ['Georgia', 4], ['Albania', 4]] },
    { s: 'PE', q: 'Name a piece of equipment used in athletics.', a: [
      ['javelin', 1], ['discus', 1], ['shot put', 1, ['shot', 'shotput']], ['baton', 1, ['relay baton']], ['hurdles', 1, ['hurdle']], ['hammer', 2], ['starting blocks', 2, ['blocks', 'starting block']], ['pole vault pole', 2, ['vaulting pole']], ['high jump bar', 2, ['crossbar']], ['landing mat', 2, ['crash mat', 'high jump mat']], ['stopwatch', 2, ['stop watch', 'timer']], ['spikes', 2, ['running spikes']], ['starting pistol', 3, ['starting gun']], ['finish tape', 3, ['finishing tape']], ['measuring tape', 3], ['sandpit', 3, ['sand pit', 'long jump pit']], ['number bib', 3, ['bib', 'race number']], ['take-off board', 4, ['take off board']], ['throwing cage', 4], ['high jump stands', 4, ['uprights']], ['photo finish camera', 4, ['finish camera']]] },
    { s: 'PE', q: 'Name a surface that a sport can be played on.', a: [
      ['grass', 1], ['astro turf', 2, ['astroturf', 'artificial turf', 'artificial grass', 'astro', 'synthetic grass', '3G']], ['clay', 2, ['red clay', 'clay court']], ['hard court', 2], ['sand', 2, ['beach']], ['ice', 2], ['snow', 2], ['water', 2], ['wood', 3, ['wooden floor', 'sprung floor', 'hardwood', 'timber', 'parquet']], ['tarmac', 3, ['asphalt']], ['concrete', 3], ['rubber', 3, ['synthetic track', 'tartan', 'running track', 'all-weather']], ['carpet', 3], ['dirt', 3, ['red dirt', 'dirt track']], ['cinders', 4, ['cinder']], ['shale', 4]] },
    { s: 'PE', q: 'Name a piece of equipment found in a gym.', a: [
      ['treadmill', 1], ['dumbbell', 1, ['dumb bell', 'weights']], ['barbell', 1, ['bar bell']], ['exercise bike', 1, ['stationary bike', 'spin bike', 'bike', 'static bike']], ['rowing machine', 2, ['rower', 'erg', 'ergometer']], ['cross trainer', 2, ['elliptical', 'elliptical trainer', 'cross-trainer']], ['kettlebell', 2], ['bench', 2, ['weights bench', 'weight bench']], ['mat', 2, ['yoga mat', 'exercise mat']], ['medicine ball', 2], ['skipping rope', 2, ['jump rope']], ['swiss ball', 3, ['exercise ball', 'gym ball', 'stability ball', 'fitness ball']], ['resistance bands', 3, ['resistance band', 'elastic band', 'exercise band']], ['pull-up bar', 3, ['chin-up bar', 'pull up bar']], ['squat rack', 3, ['power rack', 'rack', 'squat cage']], ['leg press', 3], ['lat pulldown', 3], ['cable machine', 3, ['cables', 'cable crossover']], ['smith machine', 3], ['stepper', 3, ['stair climber', 'step machine']], ['foam roller', 3], ['weight plates', 3, ['plates', 'weight plate']], ['punch bag', 3, ['punching bag', 'boxing bag', 'heavy bag']], ['battle ropes', 4, ['battle rope']], ['plyo box', 4, ['jump box', 'plyometric box']], ['TRX', 4, ['suspension trainer']], ['ab wheel', 4], ['dip station', 4]] },
    { s: 'PE', q: 'Name a piece of swimming equipment.', a: [
      ['goggles', 1], ['swim cap', 1, ['swimming cap', 'swim hat']], ['swimsuit', 1, ['swimming costume', 'costume', 'trunks', 'swimming trunks', 'togs', 'bathers', 'speedos']], ['armbands', 1, ['arm bands', 'water wings', 'floaties']], ['kickboard', 1, ['float', 'kick board', 'kick float']], ['towel', 2], ['flippers', 2, ['fins', 'swim fins']], ['pull buoy', 2, ['pull-buoy']], ['noodle', 2, ['pool noodle', 'foam noodle']], ['nose clip', 3, ['nose plug']], ['ear plugs', 3, ['earplugs', 'ear plug']], ['snorkel', 3], ['rubber ring', 3, ['swim ring', 'inflatable ring']], ['life jacket', 3, ['lifejacket', 'buoyancy aid']], ['hand paddles', 3, ['paddles', 'swim paddles']], ['starting blocks', 3, ['starting block', 'diving blocks']], ['wetsuit', 3], ['diving brick', 4, ['dive brick']], ['tow float', 4]] },
    { s: 'PE', q: 'Name an event at a primary school sports day.', a: [
      ['egg and spoon race', 1, ['egg and spoon', 'egg & spoon', 'egg-and-spoon']], ['sack race', 1, ['sack']], ['three-legged race', 1, ['3 legged race', 'three legged race']], ['relay', 1, ['relay race']], ['tug of war', 1], ['sprint', 1, ['100m', '100 metres', '100 meters', '100m sprint']], ['long jump', 2], ['high jump', 2], ['obstacle course', 2, ['obstacle race', 'assault course']], ['wheelbarrow race', 2, ['wheelbarrow']], ['skipping race', 2], ['hurdles', 3, ['hurdle race']], ['bean bag race', 3, ['beanbag race']], ['cross country', 3], ['ball throw', 3, ['beanbag throw']], ['hop step and jump', 3, ['triple jump']], ['welly throw', 4, ['welly wanging', 'wellie throw']], ['balloon race', 4], ['shuttle run', 4], ['water relay', 4]] },
    { s: 'PE', q: 'Name a skill in basketball.', a: [
      ['dribble', 1, ['dribbling']], ['pass', 1, ['passing']], ['shoot', 1, ['shooting', 'shot']], ['layup', 2, ['lay-up', 'lay up']], ['rebound', 2, ['rebounding']], ['dunk', 2, ['slam dunk']], ['free throw', 2, ['foul shot', 'free throws']], ['three-pointer', 2, ['3-pointer', 'three pointer', '3 pointer', 'three point shot']], ['block', 3, ['blocking']], ['steal', 3], ['assist', 3], ['pivot', 3, ['pivoting']], ['chest pass', 3], ['bounce pass', 3], ['jump shot', 3, ['jumper']], ['fast break', 3], ['overhead pass', 4], ['screen', 4, ['pick', 'pick and roll']], ['crossover', 4], ['box out', 4], ['alley-oop', 4, ['alley oop']], ['hook shot', 4], ['tip-in', 4]] },
    { s: 'PE', q: 'Name a skill in soccer.', a: [
      ['pass', 1, ['passing']], ['shoot', 1, ['shot', 'shooting']], ['dribble', 1, ['dribbling']], ['tackle', 1, ['tackling']], ['header', 1, ['heading', 'head the ball']], ['control', 2, ['first touch', 'trap', 'trapping', 'receiving']], ['cross', 2, ['crossing']], ['volley', 2], ['chip', 2, ['lob']], ['kick', 2, ['kicking']], ['free kick', 2], ['save', 2], ['penalty', 2, ['penalty kick', 'spot kick']], ['throw-in', 3, ['throw in']], ['slide tackle', 3, ['sliding tackle']], ['turn', 3, ['turning', 'cruyff turn']], ['one-two', 3, ['one two', 'wall pass', 'give and go']], ['interception', 3, ['intercept']], ['clearance', 3, ['clear']], ['marking', 3], ['step over', 4, ['stepover']], ['nutmeg', 4], ['backheel', 4, ['back heel']], ['bicycle kick', 4, ['overhead kick', 'scissor kick']], ['shielding', 4, ['hold up', 'shield the ball']], ['dummy', 4]] },
    { s: 'PE', q: 'Name a skill in Gaelic football.', a: [
      ['hand pass', 1, ['handpass', 'fist pass', 'hand-pass']], ['kick pass', 1, ['kick', 'kicking', 'foot pass', 'long kick']], ['solo', 1, ['solo run', 'soloing', 'solo and go']], ['catch', 1, ['catching', 'fielding', 'high catch']], ['tackle', 1, ['tackling']], ['block', 2, ['blocking']], ['bounce', 2, ['bouncing']], ['shoot', 2, ['shot', 'shooting']], ['free kick', 2, ['free']], ['point', 2], ['mark', 3, ['catching a mark']], ['toe tap', 3, ['toe-tap', 'toe tapping']], ['pick up', 3, ['pickup', 'ground pickup']], ['hop', 3, ['hopping the ball']], ['sidestep', 3, ['side step', 'swerve']], ['dummy', 3, ['dummy solo', 'feint']], ['penalty', 3], ['kick-out', 3, ['kickout', 'kick out']], ['drop kick', 4, ['dropkick']], ['sideline kick', 4], ['give and go', 4, ['one-two']]] },
    { s: 'PE', q: 'Name an item of sports clothing or kit.', a: [
      ['runners', 1, ['trainers', 'sneakers', 'running shoes']], ['shorts', 1], ['jersey', 1, ['shirt', 'top', 't-shirt', 'tee shirt']], ['socks', 1], ['tracksuit', 1, ['track suit', 'tracksuit bottoms', 'tracksuit top', 'trackies']], ['boots', 1, ['football boots', 'studs', 'soccer boots', 'rugby boots']], ['hoodie', 2], ['leggings', 2], ['shin guards', 2, ['shin pads']], ['gloves', 2], ['hat', 2, ['cap', 'beanie']], ['bib', 2, ['training bib', 'bibs']], ['sports bra', 2], ['skirt', 2, ['skort', 'tennis skirt', 'camogie skirt']], ['vest', 2, ['singlet', 'tank top']], ['headband', 3, ['hair band', 'sweatband']], ['wristband', 3, ['wrist band']], ['gumshield', 3, ['mouthguard']], ['spikes', 3, ['running spikes']], ['compression tights', 3, ['tights', 'compression leggings', 'base layer']], ['rain jacket', 3, ['jacket', 'raincoat', 'windbreaker']], ['swimsuit', 3, ['togs', 'swimming costume']]] },
    { s: 'PE', q: 'Name a type of ball used in sport.', a: [
      ['football', 1, ['soccer ball']], ['rugby ball', 1], ['tennis ball', 1], ['basketball', 1], ['golf ball', 1], ['cricket ball', 1], ['sliotar', 1, ['camogie ball']], ['volleyball', 1], ['Gaelic football', 2, ['gaelic ball']], ['handball', 2], ['baseball', 2], ['hockey ball', 2], ['squash ball', 2], ['table tennis ball', 2, ['ping pong ball']], ['snooker ball', 2, ['pool ball', 'billiard ball']], ['softball', 3], ['netball', 3], ['medicine ball', 3], ['bowling ball', 3], ['swiss ball', 3, ['exercise ball', 'gym ball']], ['rounders ball', 3], ['beach ball', 4], ['lacrosse ball', 4], ['polo ball', 4], ['croquet ball', 4], ['water polo ball', 4], ['futsal ball', 4]] },
    { s: 'PE', q: 'Name a type of exercise class offered at a gym.', a: [
      ['yoga', 1], ['pilates', 1], ['zumba', 1], ['spin', 1, ['spinning', 'spin class', 'indoor cycling']], ['aerobics', 2], ['circuits', 2, ['circuit training', 'circuit class']], ['boxercise', 2], ['bootcamp', 2, ['boot camp']], ['body pump', 3, ['bodypump', 'pump']], ['HIIT', 3, ['high intensity interval training']], ['CrossFit', 3, ['cross fit']], ['step aerobics', 3, ['step class', 'step']], ['aqua aerobics', 3, ['aquafit', 'aqua fit']], ['kettlebells', 3, ['kettlebell class']], ['stretch class', 3, ['stretching', 'mobility']], ['kickboxing', 3], ['barre', 4], ['TRX', 4], ['tai chi', 4], ['body combat', 4, ['bodycombat']], ['tabata', 4], ['body toning', 4, ['toning', 'muscle conditioning']]] },
    { s: 'PE', q: 'Name a skill in hurling.', a: [
      ['strike', 1, ['striking', 'pull', 'hit', 'puck']], ['catch', 1, ['catching', 'fielding', 'high catch']], ['solo', 1, ['solo run', 'soloing']], ['block', 1, ['blocking', 'block down']], ['handpass', 2, ['hand pass']], ['hook', 2, ['hooking']], ['tackle', 2, ['tackling']], ['jab lift', 2, ['lift', 'jab-lift']], ['ground strike', 2], ['free', 2, ['free taking', 'free puck']], ['puck-out', 2, ['puck out', 'puckout']], ['overhead strike', 3, ['overhead', 'overhead pull']], ['sideline cut', 3, ['sideline puck']], ['pickup', 3, ['pick up', 'toe lift']], ['balance', 3, ['hop the ball', 'hopping the ball', 'hopping']], ['shoulder charge', 3, ['shouldering']], ['flick', 3, ['flick to hand']], ['penalty', 3, ['penalty puck']], ['dummy', 4, ['feint', 'sidestep']], ['rolling lift', 4]] },
    { s: 'PE', q: 'Name a sport that has the word "ball" in its name.', a: [
      ['football', 1, ['soccer']], ['basketball', 1], ['volleyball', 1], ['handball', 1], ['baseball', 1], ['netball', 1], ['Gaelic football', 2], ['softball', 2], ['dodgeball', 2], ['American football', 2], ['paintball', 2], ['beach volleyball', 2], ['racquetball', 3], ['kickball', 3], ['pickleball', 3], ['korfball', 3], ['goalball', 3], ['wheelchair basketball', 3], ['fistball', 4], ['stoolball', 4], ['tchoukball', 4], ['bossaball', 4], ['ball hockey', 4]] },
    { s: 'PE', q: 'Name a sport in which a helmet is worn.', a: [
      ['cycling', 1, ['biking']], ['American football', 1], ['ice hockey', 1], ['hurling', 1], ['cricket', 1], ['skiing', 1], ['baseball', 2], ['horse riding', 2, ['equestrian', 'show jumping']], ['camogie', 2], ['snowboarding', 2], ['skateboarding', 2], ['motor racing', 2, ['motorsport', 'formula 1', 'motorbike racing']], ['BMX', 2], ['climbing', 2, ['rock climbing']], ['lacrosse', 3], ['bobsleigh', 3, ['bobsled']], ['kayaking', 3], ['canoeing', 3], ['softball', 3], ['rugby', 3], ['boxing', 3], ['mountain biking', 3], ['skeleton', 4], ['luge', 4], ['polo', 4], ['white water rafting', 4, ['rafting']]] },
    { s: 'PE', q: 'Name a type of footwear worn for sport.', a: [
      ['runners', 1, ['trainers', 'running shoes', 'sneakers']], ['football boots', 1, ['soccer boots', 'boots', 'studs', 'cleats']], ['rugby boots', 1], ['spikes', 2, ['running spikes', 'athletics spikes']], ['golf shoes', 2], ['astro boots', 2, ['astros', 'turf shoes', 'astro turfs']], ['skates', 2, ['ice skates', 'roller skates']], ['ski boots', 2], ['sandals', 2, ['flip flops']], ['hiking boots', 2, ['walking boots', 'walking shoes']], ['swimming flippers', 2, ['flippers', 'fins']], ['cycling shoes', 3], ['climbing shoes', 3], ['ballet shoes', 3, ['ballet slippers', 'pointe shoes']], ['tap shoes', 3], ['boxing boots', 3], ['bowling shoes', 3], ['wrestling shoes', 3], ['basketball shoes', 3, ['high tops']], ['indoor trainers', 3, ['gym shoes', 'indoor shoes', 'gutties']], ['tennis shoes', 3], ['snowshoes', 4], ['water shoes', 4, ['aqua shoes']], ['gaelic football boots', 4]] },
    { s: 'PE', q: 'Name a club in the Premier League in 2025-26.', a: [
      ['Arsenal', 1], ['Chelsea', 1], ['Liverpool', 1], ['Manchester United', 1, ['Man United', 'Man Utd', 'Man U']], ['Manchester City', 1, ['Man City']], ['Tottenham', 1, ['Spurs', 'Tottenham Hotspur']], ['Newcastle', 2, ['Newcastle United']], ['Aston Villa', 2, ['Villa']], ['West Ham', 2, ['West Ham United']], ['Everton', 2], ['Leeds', 2, ['Leeds United']], ['Brighton', 2, ['Brighton and Hove Albion']], ['Wolves', 3, ['Wolverhampton Wanderers', 'Wolverhampton']], ['Fulham', 3], ['Crystal Palace', 3, ['Palace']], ['Nottingham Forest', 3, ['Forest']], ['Brentford', 3], ['Bournemouth', 3], ['Burnley', 4], ['Sunderland', 4]] },
    { s: 'PE', q: 'Name a team in Formula 1 in 2025.', a: [
      ['Ferrari', 1], ['Mercedes', 1], ['Red Bull', 1, ['Red Bull Racing']], ['McLaren', 1], ['Aston Martin', 2], ['Alpine', 2], ['Williams', 2], ['Haas', 3], ['Racing Bulls', 4, ['RB', 'VCARB']], ['Kick Sauber', 4, ['Sauber']]] },
    { s: 'PE', q: 'Name a Formula 1 driver who raced in 2025.', a: [
      ['Lewis Hamilton', 1, ['Hamilton']], ['Max Verstappen', 1, ['Verstappen']], ['Charles Leclerc', 1, ['Leclerc']], ['Lando Norris', 1, ['Norris']], ['Oscar Piastri', 2, ['Piastri']], ['George Russell', 2, ['Russell']], ['Fernando Alonso', 2, ['Alonso']], ['Carlos Sainz', 2, ['Sainz']], ['Lance Stroll', 3, ['Stroll']], ['Pierre Gasly', 3, ['Gasly']], ['Alex Albon', 3, ['Albon', 'Alexander Albon']], ['Esteban Ocon', 3, ['Ocon']], ['Nico Hulkenberg', 3, ['Hulkenberg']], ['Yuki Tsunoda', 3, ['Tsunoda']], ['Oliver Bearman', 4, ['Bearman']], ['Liam Lawson', 4, ['Lawson']], ['Isack Hadjar', 4, ['Hadjar']], ['Kimi Antonelli', 4, ['Antonelli', 'Andrea Kimi Antonelli']], ['Gabriel Bortoleto', 4, ['Bortoleto']], ['Franco Colapinto', 4, ['Colapinto']], ['Jack Doohan', 4, ['Doohan']]] },
    { s: 'PE', q: 'Name a country that played at the 2023 FIFA Women\'s World Cup.', a: [
      ['USA', 1, ['United States', 'US', 'America', 'United States of America']], ['England', 1], ['Ireland', 1], ['Spain', 1], ['Germany', 1], ['France', 1], ['Brazil', 1], ['Australia', 2], ['Canada', 2], ['Japan', 2], ['Sweden', 2], ['Netherlands', 2, ['Holland']], ['Norway', 2], ['Denmark', 2], ['Italy', 2], ['New Zealand', 2], ['Nigeria', 3], ['China', 3], ['South Korea', 3, ['Korea']], ['Argentina', 3], ['Colombia', 3], ['Jamaica', 3], ['Switzerland', 3], ['Portugal', 3], ['South Africa', 3], ['Morocco', 3], ['Zambia', 4], ['Haiti', 4], ['Vietnam', 4], ['Philippines', 4], ['Costa Rica', 4], ['Panama', 4]] },
    { s: 'PE', q: 'Name a country that played at the 2025 Women\'s European Championship (Women\'s Euro 2025).', a: [
      ['England', 1], ['Germany', 1], ['France', 1], ['Spain', 1], ['Sweden', 1], ['Italy', 1], ['Netherlands', 2, ['Holland']], ['Norway', 2], ['Denmark', 2], ['Wales', 2], ['Switzerland', 2], ['Belgium', 2], ['Poland', 3], ['Portugal', 3], ['Iceland', 3], ['Finland', 4]] },
    { s: 'PE', q: 'Name a Grand Slam tennis tournament, or a city that hosts one.', a: [
      ['Wimbledon', 1], ['US Open', 1, ['U.S. Open']], ['French Open', 1, ['Roland Garros']], ['Australian Open', 1], ['London', 2], ['Paris', 2], ['New York', 2], ['Melbourne', 2], ['Flushing Meadows', 4, ['Flushing']], ['Melbourne Park', 4]] },
    { s: 'Art', q: 'Name a painting by Pablo Picasso.', a: [
      ['Guernica', 1], ['The Weeping Woman', 1, ['Weeping Woman']], ['Les Demoiselles d\'Avignon', 2, ['Demoiselles d\'Avignon', 'Les Demoiselles']], ['The Old Guitarist', 2, ['Old Guitarist']], ['Three Musicians', 2, ['The Three Musicians']], ['Girl before a Mirror', 3, ['Girl Before a Mirror']], ['The Dream', 3], ['The Tragedy', 3], ['The Blue Room', 3], ['Family of Saltimbanques', 3, ['The Family of Saltimbanques']], ['Three Women at the Spring', 4], ['Portrait of Dora Maar', 4, ['Dora Maar']], ['The Kitchen', 4], ['La Vie', 4], ['Massacre in Korea', 4], ['The Dove', 3, ['Dove of Peace', 'La Colombe']]] },
    { s: 'Art', q: 'Name a painting by Salvador Dalí.', a: [
      ['The Persistence of Memory', 1, ['Persistence of Memory', 'melting clocks', 'soft watches']], ['Swans Reflecting Elephants', 2], ['The Elephants', 2], ['Metamorphosis of Narcissus', 2], ['The Burning Giraffe', 3, ['Burning Giraffe']], ['Christ of Saint John of the Cross', 3, ['Christ of St John of the Cross']], ['The Sacrament of the Last Supper', 3, ['Sacrament of the Last Supper']], ['Soft Construction with Boiled Beans', 3, ['Premonition of Civil War']], ['The Temptation of Saint Anthony', 4, ['Temptation of St Anthony']], ['Galatea of the Spheres', 4], ['Dream Caused by the Flight of a Bee', 4], ['The Great Masturbator', 4, ['Great Masturbator']], ['Swans and Elephants', 3]] },
    { s: 'Art', q: 'Name a painting by Frida Kahlo.', a: [
      ['The Two Fridas', 1, ['Two Fridas']], ['Self-Portrait with Thorn Necklace and Hummingbird', 2, ['Thorn Necklace and Hummingbird', 'Self Portrait with Thorn Necklace']], ['The Broken Column', 2, ['Broken Column']], ['Self-Portrait with Monkeys', 2, ['Self Portrait with Monkeys']], ['Henry Ford Hospital', 3, ['The Flying Bed']], ['Diego and I', 3], ['The Wounded Deer', 3, ['Wounded Deer']], ['Roots', 3], ['What the Water Gave Me', 3], ['My Dress Hangs There', 4], ['Self-Portrait with Cropped Hair', 3, ['Self Portrait with Cropped Hair']], ['Frida and Diego Rivera', 3], ['Without Hope', 4], ['The Little Deer', 4], ['Me and My Parrots', 4], ['Self-Portrait', 1, ['Self Portrait']]] },
    { s: 'Art', q: 'Name a work by Andy Warhol.', a: [
      ['Campbell\'s Soup Cans', 1, ['Campbell\'s Soup', 'Campbells Soup Cans', 'Soup Cans', 'Soup Can']], ['Marilyn Diptych', 1, ['Marilyn Monroe', 'Marilyn', 'Gold Marilyn Monroe']], ['Brillo Boxes', 2, ['Brillo Box']], ['Flowers', 2], ['Banana', 2, ['The Velvet Underground and Nico', 'Velvet Underground Banana']], ['Green Coca-Cola Bottles', 2, ['Coca-Cola', 'Coca Cola Bottles', 'Coke Bottles']], ['Elvis', 2, ['Eight Elvises', 'Triple Elvis', 'Double Elvis']], ['Mao', 3, ['Chairman Mao']], ['Electric Chair', 3, ['Electric Chairs']], ['Orange Car Crash', 4, ['Orange Disaster', 'Car Crash']], ['Jackie', 3, ['Jackie Kennedy', 'Jacqueline Kennedy']], ['Liz', 3, ['Elizabeth Taylor', 'Liz Taylor']], ['Dollar Sign', 4, ['Dollar Signs']], ['Self-Portrait', 3, ['Self Portrait']], ['Mona Lisa', 4], ['Last Supper', 4, ['The Last Supper']], ['Shot Marilyns', 4], ['Cow Wallpaper', 4, ['Cow']], ['Skull', 4, ['Skulls']]] },
    { s: 'Art', q: 'Name a work by the street artist Banksy.', a: [
      ['Girl with Balloon', 1, ['Girl with a Balloon', 'Balloon Girl', 'Love is in the Bin', 'There is Always Hope']], ['Flower Thrower', 1, ['Rage the Flower Thrower', 'Love is in the Air', 'Rage Flower Thrower']], ['Kissing Coppers', 2, ['Kissing Policemen', 'Two Policemen Kissing']], ['Devolved Parliament', 2], ['Dismaland', 2], ['Exit Through the Gift Shop', 2], ['Pulp Fiction', 3, ['Pulp Fiction Gunmen']], ['Mild Mild West', 3], ['Show Me the Monet', 3], ['Laugh Now', 3, ['Monkey Sign', 'Laugh Now Monkey']], ['Napalm', 3, ['Can\'t Beat That Feeling', 'Napalm Girl']], ['Walled Off Hotel', 3], ['The Mobile Lovers', 3, ['Mobile Lovers']], ['Slave Labour', 4, ['Slave Labor']], ['Season\'s Greetings', 4, ['Seasons Greetings']], ['Sweep It Under the Carpet', 4, ['Sweeping It Under the Carpet']], ['Game Changer', 4], ['Girl with Pierced Eardrum', 4], ['Stop and Search', 4], ['Rat', 2, ['Rats', 'Banksy Rat']]] },
    { s: 'Art', q: 'Name a painting by Rembrandt.', a: [
      ['The Night Watch', 1, ['Night Watch']], ['Self-Portrait', 1, ['Self Portrait', 'Self-Portrait at the Age of 63']], ['The Anatomy Lesson of Dr Nicolaes Tulp', 2, ['Anatomy Lesson of Dr Tulp', 'The Anatomy Lesson', 'Anatomy Lesson']], ['The Return of the Prodigal Son', 2, ['Return of the Prodigal Son', 'Prodigal Son']], ['The Jewish Bride', 3, ['Jewish Bride']], ['The Storm on the Sea of Galilee', 3, ['Storm on the Sea of Galilee']], ['The Syndics of the Drapers\' Guild', 3, ['The Syndics', 'Syndics of the Cloth Guild']], ['Belshazzar\'s Feast', 3], ['The Blinding of Samson', 3, ['Blinding of Samson']], ['The Polish Rider', 4, ['Polish Rider']], ['Bathsheba at Her Bath', 4, ['Bathsheba']], ['The Slaughtered Ox', 4, ['Slaughtered Ox']], ['Danae', 4], ['The Three Crosses', 4, ['Three Crosses']], ['Aristotle with a Bust of Homer', 4], ['Saskia as Flora', 4, ['Flora']]] },
    { s: 'Art', q: 'Name a famous museum or art gallery.', a: [
      ['Louvre', 1, ['The Louvre', 'Musée du Louvre']], ['British Museum', 1], ['National Gallery', 1, ['National Gallery London', 'National Gallery of Ireland']], ['Tate Modern', 1, ['Tate', 'Tate Britain']], ['Metropolitan Museum of Art', 2, ['The Met', 'Met', 'Metropolitan Museum']], ['Museum of Modern Art', 2, ['MoMA', 'Moma']], ['Guggenheim', 2, ['Guggenheim Museum', 'Guggenheim Bilbao']], ['Prado', 2, ['Museo del Prado', 'Prado Museum']], ['Uffizi', 2, ['Uffizi Gallery', 'Galleria degli Uffizi']], ['Rijksmuseum', 2], ['Hermitage', 2, ['The Hermitage', 'State Hermitage Museum']], ['Vatican Museums', 3, ['Vatican Museum']], ['Musée d\'Orsay', 3, ['Orsay', 'Musee d\'Orsay']], ['Van Gogh Museum', 3], ['Victoria and Albert Museum', 3, ['V&A', 'V and A']], ['Pompidou Centre', 3, ['Centre Pompidou', 'Pompidou']], ['Smithsonian', 3, ['Smithsonian Institution']], ['Natural History Museum', 3], ['Getty Museum', 3, ['Getty', 'J Paul Getty Museum']], ['Hugh Lane Gallery', 3, ['Hugh Lane']], ['Irish Museum of Modern Art', 3, ['IMMA']], ['Chester Beatty Library', 4, ['Chester Beatty']], ['Reina Sofia', 4, ['Museo Reina Sofia']], ['Pergamon Museum', 4, ['Pergamon']], ['Acropolis Museum', 4], ['Mauritshuis', 4], ['Egyptian Museum', 4, ['Cairo Museum']], ['Vasa Museum', 4], ['Whitney Museum', 4, ['Whitney']], ['Saatchi Gallery', 4, ['Saatchi']]] },
    { s: 'Art', q: 'Name one of the New Seven Wonders of the World.', a: [
      ['Great Wall of China', 1, ['Great Wall']], ['Taj Mahal', 1], ['Colosseum', 1, ['Coliseum', 'Roman Colosseum']], ['Christ the Redeemer', 1], ['Machu Picchu', 2], ['Petra', 2], ['Chichen Itza', 3, ['Chichén Itzá', 'Chichen Itza Pyramid']], ['Great Pyramid of Giza', 3, ['Pyramids of Giza', 'Great Pyramid', 'Giza']]] },
    { s: 'Art', q: 'Name a material used for drawing.', a: [
      ['pencil', 1, ['graphite pencil', 'graphite']], ['pen', 1, ['biro', 'ballpoint pen', 'ballpoint']], ['charcoal', 1], ['felt tip', 1, ['felt-tip', 'felt tip pen', 'marker', 'markers']], ['crayon', 1, ['crayons', 'wax crayon']], ['coloured pencil', 2, ['colour pencil', 'colored pencil', 'colouring pencil']], ['chalk', 2], ['pastel', 2, ['soft pastel', 'pastels']], ['oil pastel', 2], ['ink', 2, ['pen and ink', 'indian ink', 'india ink']], ['fineliner', 3, ['fine liner']], ['conté', 3, ['conte', 'conté crayon']], ['watercolour pencil', 3], ['sepia', 4], ['silverpoint', 4, ['metalpoint']], ['sanguine', 4, ['red chalk']], ['stylus', 4], ['brush pen', 4]] },
    { s: 'Art', q: 'Name a type of paintbrush.', a: [
      ['round', 1, ['round brush']], ['flat', 1, ['flat brush']], ['fan', 1, ['fan brush']], ['filbert', 2], ['angled', 2, ['angle brush', 'angular', 'angled brush']], ['bright', 3], ['rigger', 3, ['liner', 'script liner']], ['mop', 3, ['wash brush']], ['detail', 3, ['detail brush']], ['hog hair', 4, ['bristle']], ['sable', 4], ['house paintbrush', 3, ['household brush', 'decorating brush']], ['sponge brush', 4], ['stippler', 4]] },
    { s: 'Art', q: 'Name an art movement.', a: [
      ['Impressionism', 1], ['Cubism', 1], ['Surrealism', 1], ['Pop Art', 1], ['Renaissance', 2], ['Baroque', 2], ['Realism', 2], ['Romanticism', 2], ['Expressionism', 2], ['Abstract Expressionism', 3], ['Fauvism', 3], ['Dada', 3, ['Dadaism']], ['Art Nouveau', 3], ['Art Deco', 3], ['Futurism', 3], ['Minimalism', 3], ['Pointillism', 3], ['Post-Impressionism', 3], ['Gothic', 3], ['Bauhaus', 3], ['Rococo', 3], ['Neoclassicism', 3, ['Neo-classicism']], ['Mannerism', 4], ['Symbolism', 4], ['Constructivism', 4], ['De Stijl', 4], ['Op Art', 4], ['Pre-Raphaelite', 4, ['Pre-Raphaelites']], ['Conceptual Art', 4], ['Photorealism', 4], ['Suprematism', 4], ['Romanesque', 4], ['Byzantine', 4]] },
    { s: 'Art', q: 'Name a genre of painting.', a: [
      ['portrait', 1], ['landscape', 1], ['still life', 1, ['still-life']], ['seascape', 2, ['marine']], ['self-portrait', 2, ['self portrait']], ['abstract', 2], ['cityscape', 3], ['religious', 3], ['nude', 3], ['history painting', 3, ['historical', 'history']], ['genre painting', 3, ['genre scene']], ['mythological', 3, ['mythology']], ['figure painting', 4, ['figurative']], ['animal painting', 3, ['animals', 'wildlife']], ['floral', 3, ['flower painting', 'flowers']], ['battle scene', 4, ['battle']], ['allegory', 4, ['allegorical']], ['vanitas', 4], ['interior', 4]] },
    { s: 'Art', q: 'Name a type of line used in drawing.', a: [
      ['straight', 1, ['straight line']], ['curved', 1, ['curved line', 'curve']], ['wavy', 1, ['wavy line', 'wave']], ['zigzag', 1, ['zig-zag', 'zig zag']], ['diagonal', 2, ['diagonal line']], ['horizontal', 2, ['horizontal line']], ['vertical', 2, ['vertical line']], ['dotted', 2, ['dotted line', 'dots']], ['dashed', 2, ['dashed line', 'dash']], ['thick', 2, ['thick line']], ['thin', 2, ['thin line']], ['spiral', 3], ['jagged', 3], ['broken', 3, ['broken line']], ['contour', 3, ['contour line', 'outline']], ['hatching', 3, ['hatch', 'hatched']], ['cross-hatching', 3, ['crosshatching', 'cross hatching']], ['parallel', 3, ['parallel lines']], ['implied', 4, ['implied line']], ['gesture', 4, ['gesture line']], ['calligraphic', 4]] },
    { s: 'Art', q: 'Name a genre of photography.', a: [
      ['portrait', 1, ['portraiture']], ['landscape', 1], ['wildlife', 1, ['nature', 'animal']], ['sports', 2, ['sport', 'action']], ['fashion', 2], ['street', 2, ['street photography']], ['macro', 2, ['close-up', 'closeup']], ['still life', 2, ['still-life']], ['black and white', 2, ['black & white', 'monochrome']], ['wedding', 2], ['aerial', 3, ['drone']], ['documentary', 3], ['photojournalism', 3, ['news', 'press']], ['architectural', 3, ['architecture']], ['night', 3, ['night photography', 'long exposure']], ['food', 3], ['astrophotography', 3, ['astro', 'astronomy']], ['panoramic', 3, ['panorama']], ['travel', 3], ['selfie', 3], ['underwater', 4], ['product', 4, ['commercial']], ['abstract', 4], ['time-lapse', 4, ['timelapse', 'time lapse']]] },
    { s: 'Art', q: 'Name a material used by sculptors.', a: [
      ['clay', 1], ['wood', 1, ['timber']], ['stone', 1], ['marble', 1], ['bronze', 1], ['plaster', 2, ['plaster of Paris']], ['metal', 2], ['steel', 2], ['wax', 2], ['glass', 2], ['granite', 2], ['wire', 2], ['paper', 3, ['papier-mâché', 'papier mache']], ['plastic', 3], ['concrete', 3], ['limestone', 3], ['iron', 3], ['copper', 3], ['terracotta', 3], ['alabaster', 3], ['fibreglass', 3, ['fiberglass']], ['resin', 3], ['ice', 3], ['found objects', 3, ['recycled materials', 'junk']], ['cardboard', 3], ['soapstone', 4], ['plasticine', 3], ['aluminium', 4, ['aluminum']], ['ivory', 4], ['sandstone', 4], ['gold', 4], ['silver', 4], ['stainless steel', 4], ['perspex', 4, ['acrylic', 'plexiglass']], ['foam', 4], ['sand', 4]] },
    { s: 'Art', q: 'Name a tool or piece of equipment found in an art room.', a: [
      ['paintbrush', 1, ['brush', 'paint brush', 'brushes']], ['pencil', 1], ['scissors', 1], ['ruler', 1], ['easel', 1], ['eraser', 1, ['rubber']], ['glue', 1, ['glue stick', 'pva']], ['palette', 2, ['paint palette']], ['sharpener', 2, ['pencil sharpener']], ['sketchbook', 2, ['sketch pad', 'sketchpad']], ['apron', 2, ['smock']], ['sponge', 2], ['canvas', 2], ['water pot', 2, ['water container', 'jar']], ['craft knife', 3, ['stanley knife', 'scalpel', 'utility knife']], ['cutting mat', 3], ['palette knife', 3], ['compass', 3], ['set square', 3, ['t-square']], ['drawing board', 3, ['board']], ['kiln', 3], ['potter\'s wheel', 3, ['pottery wheel']], ['masking tape', 3, ['tape']], ['light box', 3, ['lightbox']], ['printing press', 4], ['roller', 4, ['brayer']], ['spray fixative', 4, ['fixative']], ['mahl stick', 4], ['carving tools', 4], ['lino cutter', 4]] },
    { s: 'Art', q: 'Name a famous monument or artefact of ancient Egypt.', a: [
      ['Great Pyramid', 1, ['Pyramids', 'pyramid', 'Great Pyramid of Giza', 'Pyramids of Giza']], ['Sphinx', 1, ['Great Sphinx', 'Great Sphinx of Giza']], ['Tutankhamun\'s mask', 1, ['death mask', 'golden mask', 'mask of Tutankhamun', 'Tutankhamun']], ['mummy', 2, ['mummies']], ['sarcophagus', 2], ['hieroglyphs', 2, ['hieroglyphics']], ['Rosetta Stone', 2], ['Valley of the Kings', 3], ['Abu Simbel', 3], ['Karnak', 3, ['Karnak Temple']], ['Luxor Temple', 3, ['Luxor']], ['bust of Nefertiti', 3, ['Nefertiti']], ['Book of the Dead', 3], ['obelisk', 3, ['Cleopatra\'s Needle', 'obelisks']], ['canopic jars', 3, ['canopic jar']], ['papyrus', 3], ['Step Pyramid', 4, ['Pyramid of Djoser', 'Saqqara', 'Step Pyramid of Djoser']], ['Temple of Hatshepsut', 4, ['Deir el-Bahari']], ['Bent Pyramid', 4], ['Colossi of Memnon', 4], ['Temple of Philae', 4, ['Philae']], ['scarab', 3, ['scarab beetle']], ['ankh', 4]] },
    { s: 'Art', q: 'Name a part of a paintbrush.', a: [
      ['handle', 1], ['bristles', 1, ['bristle', 'hairs', 'hair']], ['ferrule', 2, ['metal band']], ['tip', 2, ['point']], ['belly', 3], ['heel', 3], ['crimp', 3], ['toe', 4], ['butt', 4, ['end cap']], ['head', 3, ['brush head']], ['shaft', 4]] },
    { s: 'Art', q: 'Name a part of a picture\'s composition.', a: [
      ['foreground', 1], ['background', 1], ['middle ground', 2, ['middleground', 'mid ground', 'midground']], ['horizon', 2, ['horizon line']], ['focal point', 2, ['focus', 'centre of interest', 'center of interest']], ['subject', 2], ['frame', 2, ['border']], ['vanishing point', 3], ['centre', 3, ['center']], ['rule of thirds', 3, ['thirds']], ['negative space', 3], ['positive space', 4], ['sky', 3, ['skyline']], ['viewpoint', 4, ['point of view']], ['eye level', 4], ['balance', 3], ['edge', 4, ['edges']]] },
    { s: 'Art', q: 'Name a famous landmark in Rome.', a: [
      ['Colosseum', 1, ['Coliseum', 'Roman Colosseum']], ['Vatican', 1, ['Vatican City']], ['Trevi Fountain', 1], ['Pantheon', 2], ['St Peter\'s Basilica', 2, ['Saint Peter\'s Basilica', 'St Peters', 'St Peter\'s Square']], ['Sistine Chapel', 2], ['Roman Forum', 2, ['Forum']], ['Spanish Steps', 2], ['Castel Sant\'Angelo', 3, ['Castel Sant Angelo']], ['Trajan\'s Column', 3], ['Palatine Hill', 3, ['Palatine']], ['Circus Maximus', 3], ['Piazza Navona', 3], ['Arch of Constantine', 3], ['Baths of Caracalla', 3], ['Capitoline Hill', 3, ['Capitoline Museums', 'Capitoline']], ['Appian Way', 3], ['Villa Borghese', 4, ['Borghese Gallery']], ['Catacombs', 4], ['Altar of the Fatherland', 4, ['Vittoriano']], ['Santa Maria Maggiore', 4], ['Tiber', 3, ['River Tiber']]] },
    { s: 'Art', q: 'Name a famous landmark in Paris.', a: [
      ['Eiffel Tower', 1], ['Louvre', 1, ['The Louvre', 'Louvre Museum']], ['Notre-Dame', 1, ['Notre Dame', 'Notre-Dame Cathedral']], ['Arc de Triomphe', 1], ['Sacré-Cœur', 2, ['Sacre Coeur', 'Sacré-Coeur', 'Sacre-Coeur']], ['Champs-Élysées', 2, ['Champs Elysees', 'Champs-Elysees']], ['Moulin Rouge', 2], ['Montmartre', 2], ['Versailles', 2, ['Palace of Versailles']], ['Seine', 2, ['River Seine']], ['Musée d\'Orsay', 3, ['Orsay', 'Musee d\'Orsay']], ['Pompidou Centre', 3, ['Centre Pompidou', 'Pompidou']], ['Panthéon', 3, ['Pantheon']], ['Sainte-Chapelle', 3, ['Sainte Chapelle']], ['Place de la Concorde', 3, ['Concorde']], ['Les Invalides', 3, ['Invalides']], ['Luxembourg Gardens', 3, ['Jardin du Luxembourg']], ['Opéra Garnier', 3, ['Opera Garnier', 'Palais Garnier']], ['Pont Neuf', 3], ['Latin Quarter', 3], ['Père Lachaise', 4, ['Pere Lachaise']], ['Catacombs', 4], ['Tuileries Garden', 4, ['Tuileries']], ['La Défense', 4, ['La Defense']], ['Place Vendôme', 4, ['Place Vendome']]] },
    { s: 'Art', q: 'Name a famous landmark in London.', a: [
      ['Big Ben', 1, ['Elizabeth Tower']], ['Tower Bridge', 1], ['London Eye', 1], ['Buckingham Palace', 1], ['Tower of London', 2], ['Houses of Parliament', 2, ['Palace of Westminster', 'Parliament']], ['Westminster Abbey', 2], ['St Paul\'s Cathedral', 2, ['Saint Paul\'s Cathedral', 'St Pauls']], ['British Museum', 2], ['Trafalgar Square', 2], ['Piccadilly Circus', 2], ['Thames', 2, ['River Thames']], ['Hyde Park', 3], ['The Shard', 3, ['Shard']], ['Tate Modern', 3], ['Natural History Museum', 3], ['Kensington Palace', 3], ['Covent Garden', 3], ['Nelson\'s Column', 3], ['Marble Arch', 3], ['Millennium Bridge', 3], ['Globe Theatre', 3, ['Shakespeare\'s Globe', 'The Globe']], ['Camden Market', 3, ['Camden']], ['The Gherkin', 4, ['Gherkin', '30 St Mary Axe']], ['Cutty Sark', 4], ['Albert Hall', 4, ['Royal Albert Hall']], ['Tower Hill', 4], ['Wembley Stadium', 3, ['Wembley']], ['Kew Gardens', 4], ['Greenwich Observatory', 4, ['Royal Observatory']]] },
    { s: 'Art', q: 'Name a material used to construct buildings.', a: [
      ['brick', 1, ['bricks']], ['wood', 1, ['timber']], ['stone', 1], ['concrete', 1], ['glass', 1], ['steel', 2], ['cement', 2], ['slate', 2], ['marble', 2], ['granite', 2], ['iron', 2], ['plaster', 2], ['tiles', 2, ['tile']], ['thatch', 3], ['limestone', 3], ['mortar', 3], ['plasterboard', 3, ['drywall', 'gyproc']], ['clay', 3], ['sandstone', 3], ['bamboo', 3], ['adobe', 3, ['mud brick']], ['straw', 3], ['aluminium', 3, ['aluminum']], ['copper', 3], ['lead', 3], ['plastic', 3], ['sand', 3], ['gravel', 3], ['reinforced concrete', 4], ['terracotta', 4], ['cob', 4], ['bitumen', 4, ['tar', 'asphalt']], ['insulation', 3], ['rebar', 4]] },
    { s: 'Art', q: 'Name an architectural style.', a: [
      ['Gothic', 1], ['Georgian', 1], ['Victorian', 1], ['Tudor', 1], ['Modern', 2, ['Modernist', 'Modernism']], ['Romanesque', 2], ['Baroque', 2], ['Renaissance', 2], ['Classical', 2, ['Greek', 'Roman']], ['Norman', 2], ['Art Deco', 3], ['Art Nouveau', 3], ['Neoclassical', 3, ['Neoclassicism', 'Neo-classical']], ['Brutalist', 3, ['Brutalism']], ['Edwardian', 3], ['Byzantine', 3], ['Palladian', 3], ['Regency', 3], ['Bauhaus', 3], ['Rococo', 3], ['Postmodern', 3, ['Postmodernism', 'Post-modern']], ['Elizabethan', 3], ['Colonial', 3], ['Contemporary', 3], ['Minimalist', 3, ['Minimalism']], ['Moorish', 4], ['Deconstructivism', 4, ['Deconstructivist']], ['International Style', 4], ['Queen Anne', 4], ['High-tech', 4, ['High Tech']], ['Mediterranean', 4], ['Tudor Revival', 4], ['Industrial', 4]] },
    { s: 'Art', q: 'Name a type of pattern or print on fabric.', a: [
      ['stripes', 1, ['stripe', 'striped']], ['spots', 1, ['spotted', 'spot']], ['polka dots', 1, ['polka dot', 'polka-dot', 'dots']], ['checks', 1, ['check', 'checked', 'checkered', 'chequered']], ['floral', 1, ['flowers', 'flower print']], ['plaid', 2], ['tartan', 2], ['gingham', 2], ['paisley', 2], ['camouflage', 2, ['camo']], ['animal print', 2, ['leopard print', 'zebra print', 'leopard', 'zebra']], ['herringbone', 3], ['houndstooth', 3, ['dogtooth']], ['chevron', 3], ['argyle', 3], ['damask', 3], ['tie-dye', 3, ['tie dye']], ['geometric', 3], ['zigzag', 3, ['zig-zag']], ['pinstripe', 3, ['pinstripes']], ['toile', 4], ['batik', 4], ['ikat', 4], ['harlequin', 4], ['tessellation', 4, ['tessellated']], ['fair isle', 4], ['gradient', 4, ['ombre', 'ombré']]] },
    { s: 'Art', q: 'Name a painting technique.', a: [
      ['blending', 1, ['blend']], ['wash', 1, ['washes', 'watercolour wash']], ['dry brush', 2, ['drybrush', 'dry-brush']], ['layering', 2, ['layers']], ['stippling', 2, ['stipple', 'dabbing']], ['sponging', 2, ['sponge']], ['splatter', 2, ['splattering', 'spatter', 'flicking']], ['wet on wet', 2, ['wet-on-wet', 'wet in wet']], ['glazing', 3, ['glaze']], ['impasto', 3], ['scumbling', 3], ['stencilling', 3, ['stenciling', 'stencil']], ['pointillism', 3], ['hatching', 3, ['cross-hatching']], ['underpainting', 3], ['sgraffito', 4], ['alla prima', 4], ['tonking', 4], ['wet on dry', 3, ['wet-on-dry']], ['dripping', 3, ['drip painting', 'drip', 'pouring']], ['masking', 3, ['masking fluid', 'resist']], ['chiaroscuro', 4], ['grisaille', 4], ['fresco', 3], ['finger painting', 3], ['spraying', 3, ['spray', 'airbrush']], ['sfumato', 4], ['blotting', 4], ['palette knife', 4], ['scraping', 4]] },
    { s: 'Art', q: 'Name a form of visual art.', a: [
      ['painting', 1], ['drawing', 1], ['sculpture', 1], ['photography', 1, ['photograph']], ['printmaking', 2, ['print', 'printing']], ['collage', 2], ['pottery', 2, ['ceramics']], ['architecture', 2], ['graffiti', 2, ['street art']], ['mural', 2], ['animation', 2], ['mosaic', 3], ['textiles', 3, ['textile']], ['illustration', 3], ['installation', 3], ['digital art', 3], ['film', 3, ['video', 'cinema']], ['comics', 3, ['comic', 'cartoon']], ['calligraphy', 3], ['performance art', 3, ['performance']], ['stained glass', 3], ['jewellery', 3, ['jewelry']], ['tapestry', 3], ['fashion', 3], ['assemblage', 4], ['engraving', 4], ['land art', 4], ['mixed media', 3], ['woodcarving', 4], ['batik', 4]] },
    { s: 'Art', q: 'Name a piece of software used for drawing, design or photo editing.', a: [
      ['Photoshop', 1, ['Adobe Photoshop']], ['Paint', 1, ['MS Paint', 'Microsoft Paint']], ['Canva', 1], ['Illustrator', 2, ['Adobe Illustrator']], ['Procreate', 2], ['InDesign', 3, ['Adobe InDesign']], ['GIMP', 3], ['Lightroom', 3, ['Adobe Lightroom']], ['Figma', 3], ['Blender', 3], ['AutoCAD', 3, ['Autodesk AutoCAD']], ['SketchUp', 3], ['Corel Draw', 3, ['CorelDRAW', 'Coreldraw']], ['Affinity Designer', 3, ['Affinity Photo', 'Affinity']], ['Krita', 4], ['Inkscape', 4], ['Sketch', 4], ['Maya', 4, ['Autodesk Maya']], ['Premiere Pro', 3, ['Adobe Premiere', 'Premiere']], ['After Effects', 4], ['Final Cut Pro', 4, ['Final Cut']], ['Tinkercad', 3], ['Clip Studio Paint', 4, ['Clip Studio']], ['Paint 3D', 4], ['Pixlr', 4], ['Fusion 360', 4], ['Cinema 4D', 4], ['ZBrush', 4], ['Sketchbook', 4, ['Autodesk Sketchbook']]] },
    { s: 'Art', q: 'Name a feature of the human face (for a portrait drawing).', a: [
      ['eye', 1, ['eyes']], ['nose', 1], ['mouth', 1], ['ear', 1, ['ears']], ['eyebrow', 2, ['eyebrows', 'brow']], ['lips', 2, ['lip']], ['forehead', 2], ['cheek', 2, ['cheeks', 'cheekbone', 'cheekbones']], ['chin', 2], ['jaw', 2, ['jawline']], ['eyelash', 3, ['eyelashes', 'lashes']], ['nostril', 3, ['nostrils']], ['hair', 2, ['hairline']], ['pupil', 3], ['iris', 3], ['teeth', 3, ['tooth']], ['eyelid', 3, ['eyelids']], ['temple', 3], ['neck', 3], ['dimple', 4, ['dimples']], ['freckles', 4, ['freckle']], ['wrinkles', 4, ['wrinkle', 'lines']], ['bridge of the nose', 4, ['nose bridge']], ['philtrum', 4], ['tongue', 3]] },
    { s: 'Art', q: 'Name a type of ceramic ware or clay body.', a: [
      ['earthenware', 1, ['pottery']], ['porcelain', 1], ['stoneware', 2], ['terracotta', 2, ['terra cotta']], ['bone china', 3, ['china']], ['raku', 4], ['slipware', 4], ['faience', 4, ['faïence']], ['majolica', 4, ['maiolica']], ['red clay', 3], ['white clay', 3], ['air-dry clay', 3, ['air dry clay', 'self-hardening clay']], ['polymer clay', 3, ['fimo']], ['paper clay', 4], ['celadon', 4], ['delftware', 4, ['delft', 'delft ware']], ['jasperware', 4, ['wedgwood']]] },
    { s: 'Art', q: 'Name a type of camera shot (in photography or film).', a: [
      ['close-up', 1, ['close up', 'closeup']], ['long shot', 1, ['wide shot', 'wide', 'full shot']], ['medium shot', 1, ['mid shot']], ['extreme close-up', 2, ['extreme close up']], ['establishing shot', 2], ['aerial shot', 2, ['aerial', 'bird\'s-eye view', 'birds eye view', 'bird\'s eye', 'drone shot']], ['over the shoulder', 3, ['over-the-shoulder', 'over the shoulder shot']], ['low angle', 3, ['low-angle', 'low angle shot', 'worm\'s eye view']], ['high angle', 3, ['high-angle', 'high angle shot']], ['point of view', 3, ['pov', 'POV shot']], ['two shot', 3, ['two-shot']], ['panning', 3, ['pan', 'pan shot']], ['tracking shot', 3, ['tracking', 'dolly shot']], ['zoom', 3, ['zoom shot', 'zooming']], ['tilt', 3, ['tilt shot']], ['Dutch angle', 4, ['Dutch tilt', 'canted angle']], ['extreme long shot', 4, ['extreme wide shot']], ['cowboy shot', 4, ['american shot']], ['crane shot', 4], ['handheld', 4, ['hand-held']], ['reaction shot', 4], ['cutaway', 4], ['eye level', 3, ['eye-level', 'eye level shot']], ['three-quarter shot', 4, ['medium long shot']]] },
    { s: 'Art', q: 'Name a type of sculpture or three-dimensional artwork.', a: [
      ['statue', 1], ['bust', 1], ['relief', 2, ['bas-relief', 'bas relief', 'high relief']], ['freestanding', 3, ['free-standing', 'in the round']], ['mobile', 2], ['installation', 2], ['monument', 2], ['figurine', 2], ['carving', 2], ['mask', 3], ['totem pole', 3, ['totem']], ['kinetic sculpture', 3, ['kinetic']], ['assemblage', 3], ['abstract sculpture', 3], ['fountain', 3], ['memorial', 3], ['maquette', 4], ['found object', 3, ['ready-made', 'readymade']], ['land art', 4, ['earthwork']], ['stabile', 4], ['ice sculpture', 3], ['sand sculpture', 3, ['sandcastle']], ['topiary', 4], ['gargoyle', 4], ['colossus', 4], ['equestrian statue', 4]] },
    { s: 'Art', q: 'Name a type of paper or card used in art.', a: [
      ['cartridge paper', 1, ['cartridge', 'drawing paper']], ['sugar paper', 1], ['card', 1, ['cardboard']], ['tracing paper', 2], ['watercolour paper', 2, ['watercolor paper']], ['newspaper', 2, ['newsprint']], ['tissue paper', 2], ['crepe paper', 2], ['coloured paper', 2, ['colored paper', 'construction paper']], ['graph paper', 2, ['squared paper']], ['wrapping paper', 3], ['sandpaper', 3], ['kitchen paper', 3, ['kitchen roll']], ['greaseproof paper', 3], ['parchment', 4, ['vellum']], ['rice paper', 3], ['blotting paper', 4], ['mount board', 3, ['mountboard', 'mat board']], ['foam board', 3, ['foamboard', 'foam core']], ['pastel paper', 4], ['cartoon paper', 4], ['handmade paper', 3], ['tape', 4], ['printing paper', 3, ['A4 paper', 'copy paper']], ['lining paper', 4], ['brown paper', 3], ['papyrus', 4], ['acetate', 4]] },
    { s: 'French', q: 'Name a wild animal in French that you might see on safari.', a: [
      ['lion', 1], ['éléphant', 1], ['girafe', 1], ['singe', 1], ['zèbre', 1], ['tigre', 1], ['hippopotame', 2], ['rhinocéros', 2], ['crocodile', 2], ['léopard', 2], ['gorille', 2], ['guépard', 3], ['hyène', 3], ['lionne', 3], ['chameau', 3], ['antilope', 3], ['buffle', 4], ['gnou', 4]] },
    { s: 'French', q: 'Name a sea creature in French.', a: [
      ['requin', 1], ['baleine', 1], ['dauphin', 1], ['poisson', 1], ['crabe', 2], ['pieuvre', 2], ['méduse', 2], ['tortue', 2], ['phoque', 2], ['étoile de mer', 2], ['homard', 3], ['crevette', 3], ['hippocampe', 3], ['raie', 3], ['otarie', 3], ['calmar', 3], ['huître', 3], ['morse', 4], ['anguille', 4]] },
    { s: 'French', q: 'Name a bird in French.', a: [
      ['oiseau', 1], ['canard', 1], ['poule', 1], ['pigeon', 1], ['perroquet', 2], ['aigle', 2], ['hibou', 2], ['cygne', 2], ['oie', 2], ['moineau', 2], ['corbeau', 2], ['pingouin', 2], ['coq', 2], ['autruche', 3], ['mouette', 3], ['pie', 3], ['chouette', 3], ['dinde', 3], ['rossignol', 4], ['flamant rose', 4], ['faucon', 4], ['hirondelle', 4]] },
    { s: 'French', q: 'Name a minibeast in French (insect, spider, snail or worm).', a: [
      ['araignée', 1], ['mouche', 1], ['abeille', 1], ['fourmi', 1], ['papillon', 1], ['escargot', 2], ['moustique', 2], ['coccinelle', 2], ['guêpe', 2], ['ver', 2], ['chenille', 3], ['sauterelle', 3], ['libellule', 3], ['scarabée', 4], ['limace', 4], ['cafard', 4], ['grillon', 4]] },
    { s: 'French', q: 'Name a continent in French.', a: [
      ['Europe', 1], ['Asie', 1], ['Afrique', 1], ['Amérique du Nord', 1], ['Amérique du Sud', 1], ['Océanie', 2], ['Antarctique', 2], ['Amérique', 2]] },
    { s: 'French', q: 'Name a country in North or South America, in French.', a: [
      ['États-Unis', 1, ['USA']], ['Canada', 1], ['Mexique', 1], ['Brésil', 1], ['Argentine', 2], ['Cuba', 2], ['Colombie', 2], ['Pérou', 2], ['Chili', 2], ['Jamaïque', 3], ['Venezuela', 3], ['Équateur', 3], ['Bolivie', 3], ['Uruguay', 3], ['Paraguay', 3], ['Panama', 3], ['Costa Rica', 3], ['Haïti', 4], ['Guatemala', 4], ['Honduras', 4]] },
    { s: 'French', q: 'Name a river in France.', a: [
      ['Seine', 1], ['Loire', 1], ['Rhône', 2], ['Garonne', 2], ['Rhin', 2], ['Marne', 3], ['Dordogne', 3], ['Saône', 3], ['Somme', 3], ['Meuse', 3], ['Moselle', 3], ['Charente', 4], ['Lot', 4], ['Tarn', 4], ['Oise', 4], ['Durance', 4]] },
    { s: 'French', q: 'Name a job in French.', a: [
      ['professeur', 1], ['médecin', 1], ['infirmière', 1, ['infirmier']], ['policier', 1, ['policière']], ['boulanger', 2, ['boulangère']], ['avocat', 2, ['avocate']], ['dentiste', 2], ['facteur', 2], ['pompier', 2], ['cuisinier', 2, ['cuisinière']], ['coiffeur', 2, ['coiffeuse']], ['mécanicien', 2], ['vétérinaire', 2], ['serveur', 2, ['serveuse']], ['ingénieur', 3], ['fermier', 3, ['fermière']], ['journaliste', 3], ['électricien', 3], ['plombier', 3], ['boucher', 3, ['bouchère']], ['architecte', 3], ['pilote', 3], ['acteur', 3, ['actrice']], ['maçon', 4], ['juge', 4]] },
    { s: 'French', q: 'Name a hobby or free-time activity in French.', a: [
      ['lire', 1], ['nager', 1], ['jouer au football', 1, ['jouer au foot']], ['regarder la télé', 1, ['regarder la télévision']], ['écouter de la musique', 1], ['faire du sport', 2], ['danser', 2], ['chanter', 2], ['cuisiner', 2], ['dessiner', 2], ['faire du vélo', 2], ['jouer aux jeux vidéo', 2], ['faire de la natation', 3], ['faire du shopping', 3], ['aller au cinéma', 2], ['jouer de la guitare', 3], ['aller à la pêche', 3], ['faire de la photo', 4], ['faire du judo', 4]] },
    { s: 'French', q: 'Name a place or building in a town in French (not a shop).', a: [
      ['mairie', 1], ['école', 1], ['gare', 1], ['hôpital', 1], ['église', 1], ['poste', 1, ['bureau de poste']], ['cinéma', 1], ['piscine', 1], ['musée', 2], ['bibliothèque', 2], ['parc', 2], ['théâtre', 2], ['stade', 2], ['banque', 2], ['commissariat', 3], ['château', 3], ['office de tourisme', 3], ['cathédrale', 3], ['aéroport', 3], ['place', 3], ['pont', 3], ['caserne de pompiers', 4], ['palais de justice', 4]] },
    { s: 'French', q: 'Name a musical instrument in French.', a: [
      ['guitare', 1], ['piano', 1], ['violon', 1], ['batterie', 1], ['flûte', 1], ['trompette', 2], ['saxophone', 2], ['clarinette', 2], ['violoncelle', 2], ['harpe', 3], ['accordéon', 3], ['tambour', 2], ['trombone', 3], ['harmonica', 3], ['xylophone', 3], ['orgue', 3], ['hautbois', 4], ['basson', 4], ['cor', 4], ['contrebasse', 4]] },
    { s: 'French', q: 'Name a type of French cheese.', a: [
      ['camembert', 1], ['brie', 1], ['roquefort', 1], ['emmental', 2], ['comté', 2], ['chèvre', 2], ['raclette', 3], ['munster', 3], ['reblochon', 3], ['mimolette', 4], ['cantal', 4], ['morbier', 4], ['bleu d\'Auvergne', 4], ['saint-nectaire', 4]] },
    { s: 'French', q: 'Name a pastry or bakery item in French.', a: [
      ['croissant', 1], ['baguette', 1], ['pain au chocolat', 1], ['pain', 1], ['gâteau', 1], ['tarte', 2], ['brioche', 2], ['éclair', 2], ['macaron', 2], ['crêpe', 2], ['beignet', 3], ['tarte aux pommes', 2], ['mille-feuille', 3], ['palmier', 3], ['pain aux raisins', 3], ['chausson aux pommes', 3], ['religieuse', 4], ['paris-brest', 4], ['financier', 4]] },
    { s: 'French', q: 'Name a household appliance or gadget in French.', a: [
      ['réfrigérateur', 1, ['frigo']], ['télévision', 1, ['télé']], ['ordinateur', 1], ['four', 1], ['machine à laver', 1], ['lave-vaisselle', 2], ['micro-ondes', 2], ['aspirateur', 2], ['grille-pain', 2], ['sèche-linge', 2], ['bouilloire', 2], ['congélateur', 2], ['fer à repasser', 2], ['sèche-cheveux', 3], ['cuisinière', 3], ['radio', 2], ['mixeur', 3], ['cafetière', 3], ['robot de cuisine', 4], ['hotte', 4]] },
    { s: 'French', q: 'Name a type of TV programme in French.', a: [
      ['dessin animé', 1], ['film', 1], ['série', 1], ['documentaire', 1], ['météo', 1], ['actualités', 2, ['les informations', 'les infos', 'infos']], ['émission de sport', 2], ['jeu télévisé', 2], ['émission de musique', 3], ['feuilleton', 3], ['émission de téléréalité', 3, ['téléréalité']], ['publicité', 2], ['émission de cuisine', 3], ['comédie', 2], ['talk-show', 4]] },
    { s: 'French', q: 'Name a festival or holiday celebrated in France, in French.', a: [
      ['Noël', 1], ['Pâques', 1], ['Nouvel An', 1, ['jour de l\'an']], ['la fête nationale', 2, ['quatorze juillet', '14 juillet']], ['la Toussaint', 2, ['Toussaint']], ['Mardi gras', 2], ['la fête des mères', 2], ['la fête des pères', 2], ['l\'Assomption', 3, ['Assomption']], ['la Saint-Valentin', 2, ['Saint-Valentin']], ['l\'Ascension', 3, ['Ascension']], ['la Pentecôte', 3, ['Pentecôte']], ['Poisson d\'avril', 3], ['la Chandeleur', 3, ['Chandeleur']], ['la fête du travail', 3], ['l\'Épiphanie', 4, ['Épiphanie']], ['le 11 novembre', 4, ['armistice']], ['la fête de la musique', 3], ['Halloween', 2], ['Saint-Sylvestre', 4]] },
    { s: 'French', q: 'Name a famous landmark or tourist attraction in France, in French.', a: [
      ['Tour Eiffel', 1], ['Louvre', 1], ['Notre-Dame', 1], ['Arc de Triomphe', 1], ['Versailles', 2, ['château de Versailles']], ['Sacré-Cœur', 2], ['Mont-Saint-Michel', 2], ['Moulin Rouge', 2], ['Disneyland Paris', 2, ['Disneyland']], ['Champs-Élysées', 2], ['Centre Pompidou', 3, ['Pompidou']], ['Panthéon', 3], ['Musée d\'Orsay', 3, ['Orsay']], ['Carcassonne', 3], ['Pont du Gard', 4], ['Chenonceau', 4], ['Futuroscope', 4], ['Palais des Papes', 4], ['Pont d\'Avignon', 4], ['Les Invalides', 3, ['Invalides']]] },
    { s: 'French', q: 'Name a country where French is an official language, in French.', a: [
      ['France', 1], ['Belgique', 1], ['Suisse', 1], ['Canada', 1], ['Luxembourg', 2], ['Sénégal', 2], ['Maroc', 2, ['Maroc']], ['Algérie', 2], ['Tunisie', 2], ['Côte d\'Ivoire', 2], ['Madagascar', 3], ['Cameroun', 3], ['Mali', 3], ['Haïti', 3], ['Monaco', 3], ['Congo', 3], ['Gabon', 4], ['Togo', 4], ['Bénin', 4], ['Niger', 4], ['Burkina Faso', 4], ['Tchad', 4], ['Djibouti', 4], ['Seychelles', 4], ['Guinée', 4], ['Burundi', 4], ['Rwanda', 4], ['Comores', 4], ['Vanuatu', 4]] },
    { s: 'French', q: 'Name a reflexive verb of daily routine in French (infinitive).', a: [
      ['se lever', 1], ['se laver', 1], ['se coucher', 1], ['s\'habiller', 1], ['se réveiller', 1], ['se brosser les dents', 2], ['se doucher', 2], ['se peigner', 2], ['se préparer', 2], ['se dépêcher', 3], ['se détendre', 3], ['s\'endormir', 3], ['se maquiller', 3], ['se raser', 3], ['se promener', 3], ['s\'amuser', 2], ['s\'ennuyer', 3], ['se reposer', 3], ['se baigner', 3], ['se brosser les cheveux', 4], ['se déshabiller', 4], ['s\'asseoir', 4]] },
    { s: 'French', q: 'Name a nationality in French (masculine form).', a: [
      ['français', 1], ['irlandais', 1], ['anglais', 1], ['espagnol', 1], ['allemand', 1], ['italien', 1], ['écossais', 2], ['gallois', 2], ['américain', 2], ['portugais', 2], ['belge', 2], ['suisse', 2], ['canadien', 2], ['australien', 2], ['chinois', 2], ['japonais', 2], ['polonais', 3], ['russe', 3], ['mexicain', 3], ['brésilien', 3], ['indien', 3], ['grec', 3], ['hollandais', 3, ['néerlandais']], ['suédois', 3], ['africain', 3], ['marocain', 4], ['turc', 4], ['argentin', 4], ['norvégien', 4], ['danois', 4]] },
    { s: 'French', q: 'Name a language in French.', a: [
      ['français', 1], ['anglais', 1], ['espagnol', 1], ['allemand', 1], ['irlandais', 1], ['italien', 2], ['chinois', 2], ['japonais', 2], ['portugais', 2], ['arabe', 2], ['russe', 2], ['latin', 2], ['gallois', 3], ['grec', 3], ['polonais', 3], ['néerlandais', 3, ['hollandais']], ['suédois', 3], ['hindi', 4], ['turc', 4], ['coréen', 4], ['breton', 4], ['hébreu', 4]] },
    { s: 'French', q: 'Name a type of holiday accommodation in French.', a: [
      ['hôtel', 1], ['camping', 1], ['maison de vacances', 2], ['auberge de jeunesse', 2], ['gîte', 2], ['chambre d\'hôte', 2], ['villa', 2], ['appartement', 2], ['chalet', 3], ['caravane', 3], ['tente', 3], ['mobil-home', 3], ['résidence', 3], ['bateau', 4], ['château', 4]] },
    { s: 'French', q: 'Name a unit of time in French.', a: [
      ['seconde', 1], ['minute', 1], ['heure', 1], ['jour', 1], ['semaine', 1], ['mois', 1], ['an', 2, ['année']], ['siècle', 2], ['décennie', 3], ['millénaire', 3], ['quinzaine', 3], ['trimestre', 3], ['week-end', 2], ['matin', 2], ['soir', 2], ['saison', 3], ['quart d\'heure', 3], ['demi-heure', 3], ['semestre', 4]] },
    { s: 'French', q: 'Name a shape in French.', a: [
      ['cercle', 1], ['carré', 1], ['triangle', 1], ['rectangle', 1], ['étoile', 1], ['cœur', 1, ['coeur']], ['ovale', 2], ['losange', 2], ['pentagone', 3], ['hexagone', 3], ['octogone', 3], ['croissant', 3], ['spirale', 3], ['cube', 2], ['sphère', 2], ['cylindre', 3], ['cône', 3], ['pyramide', 3], ['trapèze', 4], ['parallélogramme', 4]] },
    { s: 'French', q: 'Name a place in a school in French.', a: [
      ['salle de classe', 1, ['classe']], ['cour', 1, ['cour de récréation']], ['cantine', 1], ['bibliothèque', 1], ['gymnase', 2], ['laboratoire', 2], ['salle des professeurs', 2, ['salle des profs']], ['couloir', 2], ['terrain de sport', 2], ['salle d\'informatique', 3], ['bureau du directeur', 3], ['vestiaire', 3], ['salle de musique', 3], ['salle d\'art', 3], ['réfectoire', 3], ['amphithéâtre', 4], ['infirmerie', 3], ['hall', 3], ['toilettes', 3], ['piscine', 3], ['salle de sport', 3], ['atelier', 4], ['bureau', 3], ['internat', 4]] },
    { s: 'French', q: 'Name a type of music in French.', a: [
      ['pop', 1], ['rock', 1], ['rap', 1], ['musique classique', 1, ['classique']], ['jazz', 2], ['hip-hop', 2], ['reggae', 2], ['country', 2], ['techno', 2], ['blues', 3], ['métal', 3, ['metal']], ['folk', 3], ['opéra', 3], ['soul', 3], ['musique traditionnelle', 3], ['punk', 3], ['électro', 3], ['dance', 3], ['r\'n\'b', 4], ['salsa', 4], ['disco', 4]] },
    { s: 'French', q: 'Name a type of home in French.', a: [
      ['maison', 1], ['appartement', 1], ['villa', 2], ['château', 2], ['ferme', 2], ['chalet', 2], ['studio', 3], ['bungalow', 3], ['immeuble', 3], ['cabane', 3], ['pavillon', 3], ['HLM', 4], ['péniche', 4], ['cottage', 4], ['manoir', 4], ['mobil-home', 4], ['caravane', 3], ['maison jumelée', 4], ['maison mitoyenne', 4]] },
    { s: 'French', q: 'Name a piece of tableware or cutlery in French.', a: [
      ['assiette', 1], ['verre', 1], ['fourchette', 1], ['couteau', 1], ['cuillère', 1], ['tasse', 1], ['bol', 2], ['bouteille', 2], ['serviette', 2], ['nappe', 2], ['casserole', 3], ['poêle', 3], ['carafe', 2], ['soucoupe', 3], ['plat', 3], ['théière', 3], ['saladier', 4], ['louche', 4], ['petite cuillère', 3], ['couvert', 3]] },
    { s: 'French', q: 'Name a flower in French.', a: [
      ['rose', 1], ['tulipe', 1], ['marguerite', 2], ['tournesol', 2], ['lys', 2], ['orchidée', 2], ['violette', 2], ['pâquerette', 3], ['coquelicot', 3], ['jonquille', 3], ['muguet', 3], ['lavande', 2], ['pivoine', 3], ['œillet', 4], ['jacinthe', 4], ['pissenlit', 3], ['bleuet', 4], ['myosotis', 4], ['iris', 3], ['lilas', 3], ['perce-neige', 4]] },
    { s: 'French', q: 'Name a type of film in French.', a: [
      ['comédie', 1], ['film d\'horreur', 1], ['film d\'action', 1], ['dessin animé', 1], ['film d\'aventure', 2], ['film policier', 2], ['film de science-fiction', 2], ['film romantique', 2], ['documentaire', 2], ['western', 2], ['drame', 3], ['film historique', 3], ['film de guerre', 3], ['film fantastique', 3], ['film musical', 3], ['thriller', 2], ['comédie musicale', 3], ['film d\'animation', 3], ['film d\'espionnage', 4], ['film noir', 4], ['film de super-héros', 3]] },
    { s: 'French', q: 'Name an item of technology in French.', a: [
      ['ordinateur', 1], ['téléphone', 1], ['télévision', 1], ['portable', 1, ['téléphone portable']], ['tablette', 1], ['clavier', 2], ['souris', 2], ['écran', 2], ['imprimante', 2], ['appareil photo', 2], ['casque', 2], ['écouteurs', 2], ['console de jeux', 2, ['console']], ['chargeur', 3], ['clé USB', 3], ['enceinte', 3], ['caméra', 3], ['ordinateur portable', 2], ['lecteur MP3', 4], ['montre connectée', 3], ['drone', 3], ['manette', 3], ['disque dur', 4], ['webcam', 4]] },
    { s: 'Irish', q: 'Name a mammal that lives wild in Ireland, in Irish.', a: [
      ['sionnach', 1, ['madra rua']], ['broc', 1], ['giorria', 1], ['coinín', 1], ['fia', 1], ['luch', 1], ['francach', 2], ['gráinneog', 2], ['iora rua', 2], ['ialtóg', 2], ['easóg', 2], ['rón', 2], ['dobharchú', 3], ['iora glas', 3], ['minc', 3], ['cat fiáin', 3], ['gabhar fiáin', 3], ['cat crainn', 4]] },
    { s: 'Irish', q: 'Name a bird in Irish.', a: [
      ['cearc', 1], ['lacha', 1], ['gé', 1], ['ulchabhán', 1], ['spideog', 1], ['colm', 2], ['fiach dubh', 2], ['préachán', 2], ['seabhac', 2], ['iolar', 2], ['eala', 2], ['cuach', 2], ['smólach', 2], ['turcaí', 2], ['dreoilín', 3], ['gealbhan', 3], ['lon dubh', 3], ['faoileán', 3], ['cág', 3], ['coileach', 3], ['peacóg', 3], ['fáinleog', 3]] },
    { s: 'Irish', q: 'Name a member of the family in Irish.', a: [
      ['máthair', 1, ['mamaí']], ['athair', 1, ['daidí']], ['deartháir', 1], ['deirfiúr', 1], ['mac', 1], ['iníon', 1], ['seanmháthair', 2, ['mamó']], ['seanathair', 2, ['daideo']], ['uncail', 2], ['aintín', 2], ['col ceathrair', 3], ['nia', 3], ['neacht', 3], ['leasmháthair', 3], ['leasathair', 3], ['fear céile', 3], ['bean chéile', 3], ['tuismitheoir', 3], ['garmhac', 4], ['gariníon', 4], ['leasdeartháir', 4], ['leasdeirfiúr', 4]] },
    { s: 'Irish', q: 'Name a unit of time or a part of the day in Irish.', a: [
      ['soicind', 1], ['nóiméad', 1], ['uair', 1], ['lá', 1], ['seachtain', 1], ['mí', 1], ['bliain', 1], ['maidin', 2], ['tráthnóna', 2], ['oíche', 2], ['coicís', 2], ['meán lae', 3], ['meán oíche', 3], ['ráithe', 3]] },
    { s: 'Irish', q: 'Name a piece of furniture in Irish.', a: [
      ['cathaoir', 1], ['bord', 1], ['leaba', 1], ['tolg', 1], ['vardrús', 2], ['cófra', 2], ['seilf', 2], ['deasc', 2], ['stól', 2], ['cathaoir uilleach', 3], ['drisiúr', 3], ['leabhragán', 3], ['tarraiceán', 3], ['cabinéad', 3], ['cliabhán', 4]] },
    { s: 'Irish', q: 'Name a job in Irish.', a: [
      ['múinteoir', 1], ['dochtúir', 1], ['banaltra', 1, ['altra']], ['garda', 1], ['siopadóir', 1], ['feirmeoir', 1], ['fiaclóir', 2], ['cócaire', 2], ['bainisteoir', 2], ['fear dóiteáin', 2], ['píolóta', 2], ['ceoltóir', 2], ['innealtóir', 2], ['dlíodóir', 2], ['cuntasóir', 2], ['báicéir', 2], ['leictreoir', 2], ['pluiméir', 2], ['siúinéir', 2], ['gruagaire', 2], ['tréidlia', 2], ['tiománaí', 2], ['ailtire', 3], ['búistéir', 3], ['bleachtaire', 3], ['iriseoir', 3], ['file', 3], ['ealaíontóir', 3], ['mairnéalach', 3], ['saighdiúir', 3], ['rúnaí', 3]] },
    { s: 'Irish', q: 'Name a shop or building you would find in a town, in Irish.', a: [
      ['siopa', 1], ['scoil', 1], ['banc', 1], ['ospidéal', 1], ['séipéal', 1, ['eaglais']], ['leabharlann', 1], ['bialann', 1], ['oifig an phoist', 2], ['stáisiún traenach', 2], ['pictiúrlann', 2], ['ollmhargadh', 2], ['linn snámha', 2], ['páirc', 2], ['caifé', 2], ['garáiste', 2], ['teach tábhairne', 3], ['amharclann', 3], ['cógaslann', 3], ['bácús', 3], ['halla baile', 3], ['stáisiún bus', 3], ['ionad siopadóireachta', 3], ['ionad spóirt', 3], ['monarcha', 3], ['iarsmalann', 4], ['stáisiún dóiteáin', 4], ['dánlann', 4]] },
    { s: 'Irish', q: 'Name a European country in Irish.', a: [
      ['Éire', 1], ['Sasana', 1], ['Albain', 1], ['an Fhrainc', 1, ['Fhrainc', 'Frainc']], ['an Spáinn', 1, ['Spáinn']], ['an Ghearmáin', 1, ['Ghearmáin', 'Gearmáin']], ['an Iodáil', 1, ['Iodáil']], ['an Ghréig', 2, ['Ghréig', 'Gréig']], ['an Phortaingéil', 2, ['Phortaingéil', 'Portaingéil']], ['an Ísiltír', 2, ['Ísiltír']], ['an Bheilg', 2, ['Bheilg', 'Beilg']], ['an Eilvéis', 2, ['Eilvéis']], ['an Ostair', 2, ['Ostair']], ['an Danmhairg', 2, ['Danmhairg']], ['an tSualainn', 2, ['Sualainn']], ['an Iorua', 2, ['Iorua']], ['an Fhionlainn', 2, ['Fhionlainn', 'Fionlainn']], ['an Pholainn', 2, ['Pholainn', 'Polainn']], ['an Rúis', 2, ['Rúis']], ['an Bhreatain Bheag', 2, ['Breatain Bheag']], ['an Ungáir', 3, ['Ungáir']], ['an tSeic', 3, ['Seic']], ['an Chróit', 3, ['Chróit', 'Cróit']], ['an Rómáin', 3, ['Rómáin']], ['an Bhulgáir', 3, ['Bhulgáir', 'Bulgáir']], ['an Úcráin', 3, ['Úcráin']], ['an Íoslainn', 3, ['Íoslainn']], ['an Tuirc', 3, ['Tuirc']], ['an tSeirbia', 4, ['Seirbia']], ['an tSlóvaic', 4, ['Slóvaic']], ['an tSlóivéin', 4, ['Slóivéin']], ['an Eastóin', 4, ['Eastóin']], ['an Laitvia', 4, ['Laitvia']], ['an Liotuáin', 4, ['Liotuáin']], ['an Bhealarúis', 4, ['Bhealarúis', 'Bealarúis']], ['Lucsamburg', 4], ['Málta', 4]] },
    { s: 'Irish', q: 'Name a musical instrument in Irish.', a: [
      ['fidil', 1], ['feadóg stáin', 1, ['feadóg']], ['bodhrán', 1], ['pianó', 1], ['giotár', 1], ['druma', 1], ['consairtín', 2], ['bosca ceoil', 2], ['cláirseach', 2], ['trumpa', 2], ['fliúit', 2], ['veidhlín', 2], ['píb uilleann', 2], ['sacsafón', 3], ['cláirnéad', 3], ['bagphíob', 3], ['bainseó', 3], ['maindilin', 3], ['corn', 3], ['orgán', 3], ['trombón', 4], ['xileafón', 4], ['dordveidhil', 4]] },
    { s: 'Irish', q: 'Name a sea creature in Irish.', a: [
      ['iasc', 1], ['míol mór', 1], ['siorc', 1], ['deilf', 1], ['rón', 1], ['portán', 1], ['gliomach', 2], ['ochtapas', 2], ['bradán', 2], ['smugairle róin', 3], ['diúilicín', 3], ['oisre', 3], ['eascann', 3], ['trosc', 3], ['ronnach', 3], ['scadán', 3], ['capall mara', 3]] },
    { s: 'Irish', q: 'Name a minibeast (small creature such as an insect) in Irish.', a: [
      ['cuileog', 1], ['ciaróg', 1], ['seilide', 1], ['péist', 1], ['damhán alla', 1], ['beach', 1], ['féileacán', 1], ['bóín Dé', 2], ['cluasóg', 2], ['seangán', 2], ['míoltóg', 2], ['foiche', 3], ['leamhan', 3], ['míol', 3], ['dreancaid', 3]] },
    { s: 'Irish', q: 'Name a type of tree in Irish.', a: [
      ['dair', 1], ['beith', 2], ['giúis', 2], ['fuinseog', 2], ['cuileann', 2], ['feá', 3], ['iúr', 3], ['sailleach', 3, ['saileach']], ['teile', 3], ['caorthann', 3], ['draighean', 3], ['sceach gheal', 3], ['pailm', 3], ['leamhán', 4], ['poibleog', 4], ['fearnóg', 4], ['learóg', 4]] },
    { s: 'Irish', q: 'Name a flower in Irish.', a: [
      ['rós', 1], ['nóinín', 1], ['lile', 2], ['tiúilip', 2], ['poipín', 2], ['bláth na gréine', 2], ['lus an chromchinn', 2], ['cloigín gorm', 3], ['sneachtáin', 3], ['caisearbhán', 3], ['sabhaircín', 3], ['sailchuach', 3], ['deora Dé', 3]] },
    { s: 'Irish', q: 'Name something you would carry in your schoolbag or pencil case, in Irish.', a: [
      ['leabhar', 1], ['peann', 1], ['peann luaidhe', 1], ['rialóir', 1], ['scriosán', 1], ['cóipleabhar', 1], ['bioróir', 2], ['téacsleabhar', 2], ['bosca lóin', 2], ['buidéal uisce', 2], ['calcalóir', 2], ['crián', 2], ['compás', 3], ['siosúr', 3], ['gliú', 3], ['stáplóir', 3], ['peann dúigh', 3], ['peann luaidhe daite', 3]] },
    { s: 'Irish', q: 'Name a metal in Irish.', a: [
      ['ór', 1], ['airgead', 1], ['copar', 2], ['iarann', 2], ['stáin', 2], ['luaidhe', 2], ['alúmanam', 2], ['cruach', 2], ['práis', 3], ['umha', 3], ['sinc', 3], ['nicil', 3], ['mearcair', 3], ['tungstain', 4], ['platanam', 4], ['litiam', 4], ['sóidiam', 4], ['maignéisiam', 4], ['cailciam', 4], ['cróm', 4], ['cóbalt', 4]] },
    { s: 'Irish', q: 'Name an appliance you would find in a kitchen, in Irish.', a: [
      ['cuisneoir', 1], ['citeal', 1], ['oigheann', 1], ['micreathonn', 1], ['tóstálaí', 2], ['miasniteoir', 2], ['meaisín níocháin', 2], ['triomadóir', 2], ['sorn', 2], ['meascthóir', 3], ['sioc-chiste', 3], ['clog aláraim', 4]] },
    { s: 'Irish', q: 'Name an item of tableware or kitchenware in Irish.', a: [
      ['scian', 1], ['forc', 1], ['spúnóg', 1], ['pláta', 1], ['babhla', 1], ['cupán', 1], ['gloine', 1], ['muga', 2], ['sásar', 2], ['taephota', 2], ['friochtán', 2], ['próca', 3], ['tráidire', 3], ['sáspan', 3], ['crúiscín', 3], ['tuáille', 3]] },
    { s: 'Irish', q: 'Name a language in Irish.', a: [
      ['Gaeilge', 1], ['Béarla', 1], ['Fraincis', 1], ['Spáinnis', 1], ['Gearmáinis', 1], ['Iodáilis', 2], ['Laidin', 2], ['Rúisis', 2], ['Seapáinis', 2], ['Sínis', 2], ['Gréigis', 3], ['Araibis', 3], ['Portaingéilis', 3], ['Polainnis', 3], ['Ollainnis', 3], ['Breatnais', 3], ['Tuircis', 3], ['Sualainnis', 4], ['Danmhairgis', 4], ['Fionlainnis', 4], ['Hiondúis', 4], ['Heabhrais', 4], ['Ungáiris', 4], ['Rómáinis', 4]] },
    { s: 'Irish', q: 'Name a pet in Irish.', a: [
      ['madra', 1], ['cat', 1], ['coinín', 1], ['hamstar', 1], ['iasc órga', 1], ['pónaí', 2], ['coileán', 2], ['piscín', 2], ['nathair', 3], ['laghairt', 3], ['toirtís', 3], ['canáraí', 3], ['pearóid', 3]] },
    { s: 'Irish', q: 'Name a three-dimensional shape in Irish.', a: [
      ['ciúb', 1], ['sféar', 1], ['cón', 1], ['sorcóir', 2], ['pirimid', 2], ['priosma', 3], ['ciúbóid', 4], ['leathsféar', 4], ['teitrihéadrán', 4]] },
    { s: 'Irish', q: 'Name a festival or special day in Irish.', a: [
      ['Nollaig', 1], ['Cáisc', 1], ['Oíche Shamhna', 1], ['Lá Fhéile Pádraig', 1], ['Lá Fhéile Vailintín', 1], ['Lá Breithe', 1], ['Lá Nollag', 2], ['Oíche Nollag', 2], ['Lá na Máithreacha', 2], ['Lá an Athar', 2], ['Lá Bealtaine', 3], ['Oíche Chinn Bliana', 3], ['Lá Fhéile Bríde', 3], ['Aoine an Chéasta', 3], ['Lá Stiofáin', 3]] },
    { s: 'Irish', q: 'Name a natural feature of the landscape in Irish.', a: [
      ['sliabh', 1], ['cnoc', 1], ['abhainn', 1], ['loch', 1], ['farraige', 1], ['trá', 1], ['oileán', 1], ['gleann', 2], ['aigéan', 2], ['sruthán', 2], ['bá', 2], ['portach', 2], ['foraois', 2], ['cuan', 3], ['rinn', 3], ['fásach', 3], ['machaire', 3], ['dumhach', 3], ['pluais', 3], ['bruach', 3]] },
    { s: 'Irish', q: 'Name a meal or mealtime in Irish.', a: [
      ['bricfeasta', 1], ['lón', 1], ['dinnéar', 1], ['béile', 1], ['suipéar', 2], ['tae', 2], ['milseog', 2], ['sneaic', 3], ['cúrsa', 4]] },
    { s: 'Irish', q: 'Name a type of meat in Irish.', a: [
      ['sicín', 1], ['mairteoil', 1], ['muiceoil', 1], ['bagún', 1], ['liamhás', 1], ['ispíní', 1], ['uaineoil', 2], ['turcaí', 2], ['laofheoil', 3], ['fianfheoil', 4]] },
    { s: 'Irish', q: 'Name a dairy product in Irish.', a: [
      ['bainne', 1], ['im', 1], ['cáis', 1], ['uachtar', 2], ['iógart', 2], ['uachtar reoite', 3], ['bainne géar', 3], ['cáis chotáiste', 4], ['bláthach', 4]] },
    { s: 'Irish', q: 'Name a country in Asia in Irish.', a: [
      ['an tSín', 1, ['Sín']], ['an tSeapáin', 1, ['Seapáin']], ['an India', 1, ['India']], ['an Téalainn', 2, ['Téalainn']], ['an Phacastáin', 2, ['Phacastáin', 'Pacastáin']], ['an Vítneam', 2, ['Vítneam']], ['an Chóiré Theas', 2, ['Chóiré Theas']], ['an Indinéis', 2, ['Indinéis']], ['an Iaráin', 3, ['Iaráin']], ['an Iaráic', 3, ['Iaráic']], ['an tSiria', 3, ['Siria']], ['an Afganastáin', 3, ['Afganastáin']], ['an Mhalaeisia', 3, ['Mhalaeisia', 'Malaeisia']], ['Iosrael', 3], ['an Chóiré Thuaidh', 3, ['Chóiré Thuaidh']], ['an Tuirc', 3, ['Tuirc']], ['an Chasacstáin', 4, ['Chasacstáin']], ['Neipeal', 4], ['an Bhanglaidéis', 4, ['Bhanglaidéis', 'Banglaidéis']]] },
    { s: 'Irish', q: 'Name a country in North or South America in Irish.', a: [
      ['Stáit Aontaithe Mheiriceá', 1, ['Meiriceá']], ['Ceanada', 1], ['Meicsiceo', 1], ['an Bhrasaíl', 1, ['Bhrasaíl', 'Brasaíl']], ['an Airgintín', 2, ['Airgintín']], ['Cúba', 2], ['an tSile', 3, ['Sile']], ['an Cholóim', 3, ['Cholóim', 'Colóim']], ['Peiriú', 3], ['Veiniséala', 3], ['Iamáice', 3], ['an Úraigeoi', 4, ['Úraigeoi']], ['Eacuadór', 4], ['an Bholaiv', 4, ['Bholaiv', 'Bolaiv']], ['Pánama', 4], ['Cósta Ríce', 4]] },
    { s: 'Irish', q: 'Name a baby animal in Irish.', a: [
      ['coileán', 1], ['piscín', 1], ['uan', 1], ['searrach', 2], ['lao', 2, ['gamhain']], ['banbh', 2], ['sicín', 2], ['meannán', 3], ['gearrcach', 4], ['bromach', 4]] },
    { s: 'Irish', q: 'Name a unit of length, weight or volume in Irish.', a: [
      ['meadar', 1], ['ciliméadar', 1], ['ceintiméadar', 1], ['míle', 1], ['gram', 1], ['ciliagram', 1], ['lítear', 1], ['milliméadar', 2], ['tonna', 2], ['millilítear', 2], ['troigh', 3], ['orlach', 3], ['slat', 3], ['unsa', 3], ['punt', 3], ['galún', 3], ['pionta', 3]] },
    { s: 'Irish', q: 'Name an electronic device in Irish.', a: [
      ['ríomhaire', 1], ['teilifíseán', 1], ['fón póca', 1, ['fón']], ['raidió', 2], ['ceamara', 2], ['tabhlaid', 2], ['ríomhaire glúine', 2], ['cluasáin', 2], ['printéir', 3], ['scáileán', 3], ['méarchlár', 3], ['consól cluichí', 3], ['taifeadán', 4]] },
    { s: 'Irish', q: 'Name a part of a plant or tree in Irish.', a: [
      ['bláth', 1], ['duilleog', 1], ['craobh', 1], ['fréamh', 1], ['gas', 1], ['síol', 2], ['géag', 2], ['coirt', 2], ['bachlóg', 2], ['toradh', 2], ['peiteal', 3], ['stoc', 4]] },
    { s: 'Irish', q: 'Name an organ of the body in Irish.', a: [
      ['croí', 1], ['inchinn', 1], ['scamhóg', 1], ['ae', 1], ['goile', 2], ['putóg', 2], ['craiceann', 2], ['duán', 2]] },
    { s: 'Irish', q: 'Name something you would find in a bathroom, in Irish.', a: [
      ['folcadán', 1], ['doirteal', 1], ['scáthán', 1], ['tuáille', 1], ['gallúnach', 1], ['scuab fiacla', 2], ['seampú', 2], ['cithfholcadh', 2], ['leithreas', 2], ['taos fiacla', 3], ['scuab ghruaige', 3]] },
    { s: 'Irish', q: 'Name a fraction in Irish.', a: [
      ['leath', 1], ['ceathrú', 1], ['trian', 1], ['cúigiú', 2], ['séú', 2], ['seachtú', 2], ['ochtú', 2], ['naoú', 2], ['deichiú', 2], ['tríú', 3], ['fichiú', 4]] },
    { s: 'Spanish', q: 'Name a pet in Spanish.', a: [
      ['perro', 1, ['perros']], ['gato', 1, ['gatos']], ['pez', 1, ['peces']], ['conejo', 1, ['conejos']], ['pájaro', 2, ['pájaros']], ['hámster', 2], ['tortuga', 2, ['tortugas']], ['caballo', 2, ['caballos']], ['cobaya', 2, ['conejillo de Indias', 'cobayas']], ['canario', 3, ['canarios']], ['periquito', 3, ['periquitos']], ['loro', 3, ['loros']], ['ratón', 3, ['ratónes']], ['serpiente', 3, ['serpientes']], ['rata', 3, ['ratas']], ['lagarto', 3, ['lagartos']], ['pez de colores', 3, ['pez dorado']], ['hurón', 4, ['hurónes']], ['iguana', 4, ['iguanas']], ['rana', 4, ['ranas']], ['tarántula', 4, ['tarántulas']], ['araña', 4, ['arañas']], ['pollito', 4, ['pollitos']], ['pato', 4, ['patos']]] },
    { s: 'Spanish', q: 'Name a wild animal in Spanish.', a: [
      ['león', 1, ['leónes']], ['elefante', 1, ['elefantes']], ['tigre', 1, ['tigres']], ['jirafa', 1, ['jirafas']], ['mono', 1, ['monos']], ['cebra', 2, ['cebras']], ['oso', 2, ['osos']], ['lobo', 2, ['lobos']], ['zorro', 2, ['zorros']], ['canguro', 2, ['canguros']], ['gorila', 2, ['gorilas']], ['hipopótamo', 2, ['hipopótamos']], ['rinoceronte', 2, ['rinocerontes']], ['cocodrilo', 2, ['cocodrilos']], ['serpiente', 2, ['serpientes']], ['ciervo', 3, ['ciervos']], ['jabalí', 3, ['jabalís']], ['camello', 3, ['camellos']], ['leopardo', 3, ['leopardos']], ['panda', 3, ['pandas']], ['koala', 3, ['koalas']], ['pantera', 3, ['panteras']], ['hiena', 3, ['hienas']], ['lince', 3, ['linces']], ['ardilla', 3, ['ardillas']], ['tejón', 4, ['tejónes']], ['nutria', 4, ['nutrias']], ['búfalo', 4, ['búfalos']], ['puma', 4, ['pumas']], ['guepardo', 4, ['guepardos']], ['chimpancé', 4, ['chimpancés']], ['orangután', 4, ['orangutánes']], ['lémur', 4, ['lémures']], ['mapache', 4, ['mapaches']]] },
    { s: 'Spanish', q: 'Name a bird in Spanish.', a: [
      ['pájaro', 1, ['pájaros']], ['pato', 1, ['patos']], ['gallina', 1, ['gallinas']], ['águila', 2, ['águilas']], ['loro', 2, ['loros']], ['pingüino', 2, ['pingüinos']], ['búho', 2, ['búhos']], ['paloma', 2, ['palomas']], ['cisne', 2, ['cisnes']], ['gallo', 2, ['gallos']], ['cuervo', 3, ['cuervos']], ['gorrión', 3, ['gorriónes']], ['golondrina', 3, ['golondrinas']], ['pavo', 3, ['pavos']], ['flamenco', 3, ['flamencos']], ['avestruz', 3, ['avestruces']], ['halcón', 3, ['halcónes']], ['gaviota', 3, ['gaviotas']], ['ganso', 3, ['gansos']], ['cigüeña', 3, ['cigüeñas']], ['canario', 3, ['canarios']], ['petirro', 4, ['petirros']], ['mirlo', 4, ['mirlos']], ['colibrí', 4, ['colibrís']], ['pavo real', 4], ['lechuza', 4, ['lechuzas']], ['buitre', 4, ['buitres']], ['tucán', 4, ['tucánes']], ['cuco', 4, ['cucos']], ['urraca', 4, ['urracas']]] },
    { s: 'Spanish', q: 'Name a sea creature in Spanish.', a: [
      ['pez', 1, ['peces']], ['tiburón', 1, ['tiburónes']], ['ballena', 1, ['ballenas']], ['delfín', 1, ['delfínes']], ['pulpo', 2, ['pulpos']], ['medusa', 2, ['medusas']], ['cangrejo', 2, ['cangrejos']], ['tortuga', 2, ['tortugas']], ['foca', 2, ['focas']], ['estrella de mar', 2], ['calamar', 3, ['calamares']], ['langosta', 3, ['langostas']], ['caballito de mar', 3], ['morsa', 3, ['morsas']], ['gamba', 3, ['gambas']], ['atún', 3, ['atúnes']], ['salmón', 3, ['salmónes']], ['anguila', 3, ['anguilas']], ['raya', 3, ['rayas']], ['almeja', 4, ['almejas']], ['mejillón', 4, ['mejillónes']], ['ostra', 4, ['ostras']], ['pingüino', 4, ['pingüinos']], ['orca', 4, ['orcas']], ['erizo de mar', 4], ['sardina', 4, ['sardinas']], ['bacalao', 4, ['bacalaos']], ['camarón', 4, ['camarónes']]] },
    { s: 'Spanish', q: 'Name an insect or minibeast in Spanish.', a: [
      ['mosca', 1, ['moscas']], ['mariposa', 1, ['mariposas']], ['abeja', 1, ['abejas']], ['araña', 1, ['arañas']], ['hormiga', 1, ['hormigas']], ['mosquito', 2, ['mosquitos']], ['avispa', 2, ['avispas']], ['mariquita', 2, ['mariquitas']], ['escarabajo', 2, ['escarabajos']], ['saltamontes', 2], ['libélula', 2, ['libélulas']], ['gusano', 2, ['gusanos']], ['caracol', 2, ['caracoles']], ['cucaracha', 3, ['cucarachas']], ['polilla', 3, ['polillas']], ['grillo', 3, ['grillos']], ['luciérnaga', 3, ['luciérnagas']], ['ciempiés', 3], ['escorpión', 3, ['escorpiónes']], ['babosa', 3, ['babosas']], ['oruga', 3, ['orugas']], ['pulga', 3, ['pulgas']], ['piojo', 3, ['piojos']], ['termita', 4, ['termitas']], ['cigarra', 4, ['cigarras']], ['lombriz', 4, ['lombrices']], ['tijereta', 4, ['tijeretas']], ['abejorro', 4, ['abejorros']], ['garrapata', 4, ['garrapatas']]] },
    { s: 'Spanish', q: 'Name something you carry in your school bag, in Spanish.', a: [
      ['libro', 1, ['libros']], ['bolígrafo', 1, ['bolígrafos']], ['lápiz', 1, ['lápices']], ['cuaderno', 1, ['cuadernos']], ['regla', 1, ['reglas']], ['goma', 2, ['gomas']], ['sacapuntas', 2], ['estuche', 2, ['estuches']], ['calculadora', 2, ['calculadoras']], ['tijeras', 2], ['pegamento', 2, ['pegamentos']], ['carpeta', 2, ['carpetas']], ['mochila', 2, ['mochilas']], ['diccionario', 3, ['diccionarios']], ['agenda', 3, ['agendas']], ['rotulador', 3, ['rotuladores']], ['compás', 3], ['transportador', 3, ['transportadores']], ['tableta', 3, ['tabletas']], ['almuerzo', 4, ['almuerzos']], ['merienda', 4, ['meriendas']], ['botella de agua', 4], ['llaves', 4], ['móvil', 4, ['móviles']], ['papel', 4, ['papeles']], ['pluma', 4, ['plumas']], ['cartulina', 4, ['cartulinas']]] },
    { s: 'Spanish', q: 'Name a place in a town or city in Spanish.', a: [
      ['cine', 1, ['cines']], ['banco', 1, ['bancos']], ['iglesia', 1, ['iglesias']], ['parque', 1, ['parques']], ['hospital', 1, ['hospitales']], ['biblioteca', 1, ['bibliotecas']], ['museo', 1, ['museos']], ['teatro', 2, ['teatros']], ['ayuntamiento', 2, ['ayuntamientos']], ['piscina', 2, ['piscinas']], ['estación', 2, ['estaciónes']], ['supermercado', 2, ['supermercados']], ['plaza', 2, ['plazas']], ['mercado', 2, ['mercados']], ['colegio', 2, ['colegios']], ['comisaría', 3, ['comisarías']], ['correos', 3], ['farmacia', 3, ['farmacias']], ['estadio', 3, ['estadios']], ['aeropuerto', 3, ['aeropuertos']], ['bar', 3, ['bares']], ['restaurante', 3, ['restaurantes']], ['hotel', 3, ['hoteles']], ['polideportivo', 3, ['polideportivos']], ['gimnasio', 3, ['gimnasios']], ['catedral', 4, ['catedrales']], ['puente', 4, ['puentes']], ['fuente', 4, ['fuentes']], ['castillo', 4, ['castillos']], ['zoológico', 4, ['zoo', 'zoológicos']], ['parada de autobús', 4], ['gasolinera', 4, ['gasolineras']], ['discoteca', 4, ['discotecas']], ['bolera', 4, ['boleras']]] },
    { s: 'Spanish', q: 'Name a place in a school in Spanish.', a: [
      ['clase', 1, ['clases']], ['aula', 1, ['sala de clase', 'aulas']], ['patio', 1, ['patios']], ['biblioteca', 1, ['bibliotecas']], ['gimnasio', 1, ['gimnasios']], ['laboratorio', 2, ['laboratorios']], ['cantina', 2, ['cantinas']], ['comedor', 2, ['comedores']], ['pasillo', 2, ['pasillos']], ['sala de profesores', 2], ['despacho', 3, ['despachos']], ['secretaría', 3, ['secretarías']], ['sala de informática', 3], ['campo de deporte', 3], ['vestuario', 3, ['vestuarios']], ['taller', 3, ['talleres']], ['aula de música', 4], ['salón de actos', 4], ['entrada', 4, ['entradas']], ['aseos', 4], ['pista de baloncesto', 4], ['aula de arte', 4], ['conserjería', 4, ['conserjerías']], ['escalera', 4, ['escaleras']], ['sala de arte', 4]] },
    { s: 'Spanish', q: 'Name an electrical gadget or appliance in Spanish.', a: [
      ['televisión', 1, ['tele', 'televisiónes']], ['ordenador', 1, ['ordenadores']], ['móvil', 1, ['teléfono', 'móviles']], ['nevera', 1, ['frigorífico', 'neveras']], ['lavadora', 2, ['lavadoras']], ['radio', 2, ['radios']], ['microondas', 2], ['tableta', 2, ['tabletas']], ['lavavajillas', 2], ['horno', 2, ['hornos']], ['cámara', 2, ['cámaras']], ['secador', 2, ['secadores']], ['plancha', 2, ['planchas']], ['aspiradora', 2, ['aspiradoras']], ['tostadora', 3, ['tostadoras']], ['batidora', 3, ['batidoras']], ['cafetera', 3, ['cafeteras']], ['hervidor', 3, ['hervidores']], ['lámpara', 3, ['lámparas']], ['reloj', 3, ['relojes']], ['altavoz', 3, ['altavoces']], ['auriculares', 3], ['cargador', 3, ['cargadores']], ['portátil', 3, ['portátiles']], ['consola', 3, ['consolas']], ['ventilador', 4, ['ventiladores']], ['calefactor', 4, ['calefactores']], ['despertador', 4, ['despertadores']], ['congelador', 4, ['congeladores']], ['cocina', 4, ['cocinas']], ['impresora', 4, ['impresoras']], ['ratón', 4, ['ratónes']], ['teclado', 4, ['teclados']]] },
    { s: 'Spanish', q: 'Name an item of cutlery, crockery or tableware in Spanish.', a: [
      ['cuchillo', 1, ['cuchillos']], ['tenedor', 1, ['tenedores']], ['cuchara', 1, ['cucharas']], ['plato', 1, ['platos']], ['vaso', 1, ['vasos']], ['taza', 1, ['tazas']], ['copa', 2, ['copas']], ['tazón', 2, ['tazónes']], ['jarra', 2, ['jarras']], ['botella', 2, ['botellas']], ['servilleta', 2, ['servilletas']], ['bandeja', 2, ['bandejas']], ['fuente', 3, ['fuentes']], ['cucharilla', 3, ['cucharillas']], ['palillos', 3], ['mantel', 3, ['manteles']], ['cuenco', 3, ['cuencos']], ['platillo', 3, ['platillos']], ['salero', 4, ['saleros']], ['azucarero', 4, ['azucareros']], ['tetera', 4, ['teteras']], ['mantequillero', 4, ['mantequilleros']], ['platito', 4, ['platitos']], ['pajita', 4, ['pajitas']], ['tapa', 4, ['tapas']], ['sartén', 4, ['sarténes']], ['olla', 4, ['ollas']], ['cacerola', 4, ['cacerolas']]] },
    { s: 'Spanish', q: 'Name a feeling or emotion in Spanish.', a: [
      ['feliz', 1, ['felices']], ['triste', 1, ['tristes']], ['enfadado', 1, ['enfadada']], ['contento', 1, ['contenta']], ['cansado', 2, ['cansada']], ['nervioso', 2, ['nerviosa']], ['aburrido', 2, ['aburrida']], ['asustado', 2, ['asustada']], ['sorprendido', 2, ['sorprendida']], ['enfermo', 2, ['enferma']], ['preocupado', 3, ['preocupada']], ['emocionado', 3, ['emocionada']], ['celoso', 3, ['celosa']], ['orgulloso', 3, ['orgullosa']], ['avergonzado', 3, ['avergonzada']], ['tímido', 3, ['tímida']], ['solo', 3, ['sola']], ['confundido', 3, ['confundida']], ['furioso', 4, ['furiosa']], ['deprimido', 4, ['deprimida']], ['ilusionado', 4, ['ilusionada']], ['decepcionado', 4, ['decepcionada']], ['alegre', 4], ['harto', 4, ['harta']], ['estresado', 4, ['estresada']], ['tranquilo', 4, ['tranquila']], ['relajado', 4, ['relajada']], ['agotado', 4, ['agotada']], ['asombrado', 4, ['asombrada']]] },
    { s: 'Spanish', q: 'Name a nationality in Spanish.', a: [
      ['español', 1, ['española']], ['irlandés', 1, ['irlandesa']], ['inglés', 1, ['inglesa']], ['francés', 1, ['francesa']], ['alemán', 1, ['alemana']], ['italiano', 2, ['italiana']], ['portugués', 2, ['portuguesa']], ['escocés', 2, ['escocesa']], ['galés', 2, ['galesa']], ['americano', 2, ['americana']], ['mexicano', 2, ['mexicana']], ['argentino', 2, ['argentina']], ['chino', 3, ['china']], ['japonés', 3, ['japonesa']], ['ruso', 3, ['rusa']], ['griego', 3, ['griega']], ['polaco', 3, ['polaca']], ['holandés', 3, ['holandesa']], ['canadiense', 3], ['australiano', 3, ['australiana']], ['brasileño', 3, ['brasileña']], ['colombiano', 3, ['colombiana']], ['suizo', 4, ['suiza']], ['sueco', 4, ['sueca']], ['noruego', 4, ['noruega']], ['danés', 4, ['danesa']], ['belga', 4], ['austriaco', 4, ['austriaca']], ['indio', 4, ['india']], ['africano', 4, ['africana']], ['cubano', 4, ['cubana']], ['peruano', 4, ['peruana']], ['chileno', 4, ['chilena']], ['turco', 4, ['turca']], ['egipcio', 4, ['egipcia']], ['marroquí', 4]] },
    { s: 'Spanish', q: 'Name a unit of time in Spanish.', a: [
      ['día', 1, ['días']], ['hora', 1, ['horas']], ['minuto', 1, ['minutos']], ['segundo', 1, ['segundos']], ['semana', 1, ['semanas']], ['mes', 1], ['año', 1, ['años']], ['fin de semana', 2], ['siglo', 2, ['siglos']], ['década', 3, ['décadas']], ['quincena', 3, ['quincenas']], ['milenio', 3, ['milenios']], ['trimestre', 3, ['trimestres']], ['cuarto de hora', 3], ['media hora', 3], ['noche', 3, ['noches']], ['mañana', 3, ['mañanas']], ['tarde', 3, ['tardes']], ['momento', 4, ['momentos']], ['rato', 4, ['ratos']], ['instante', 4, ['instantes']], ['curso', 4, ['cursos']], ['estación', 4, ['estaciónes']], ['quinquenio', 4, ['quinquenios']], ['verano', 4, ['veranos']]] },
    { s: 'Spanish', q: 'Name a greeting, farewell or polite phrase in Spanish.', a: [
      ['hola', 1], ['adiós', 1], ['gracias', 1], ['por favor', 1], ['buenos días', 1], ['buenas noches', 1], ['buenas tardes', 1], ['hasta luego', 2], ['hasta mañana', 2], ['de nada', 2], ['perdón', 2], ['lo siento', 2], ['buen viaje', 3], ['bienvenido', 3, ['bienvenida']], ['hasta pronto', 3], ['hasta la vista', 3], ['que tengas un buen día', 4], ['encantado', 3, ['encantada']], ['mucho gusto', 3], ['chao', 3, ['chau']], ['buen provecho', 3], ['felicidades', 3], ['enhorabuena', 4], ['salud', 3], ['con permiso', 4], ['disculpe', 4], ['perdone', 4], ['nos vemos', 4], ['hasta el lunes', 4], ['buen fin de semana', 4], ['que tengas un buen fin de semana', 4], ['feliz cumpleaños', 4]] },
    { s: 'Spanish', q: 'Name a Spanish festival or celebration.', a: [
      ['Navidad', 1], ['cumpleaños', 1], ['Año Nuevo', 1], ['Semana Santa', 2], ['Nochebuena', 2], ['Nochevieja', 2], ['Reyes Magos', 2], ['boda', 2, ['bodas']], ['carnaval', 2, ['carnavales']], ['fiesta', 2, ['fiestas']], ['Pascua', 3], ['la Tomatina', 3], ['San Fermín', 3], ['las Fallas', 3], ['Día de los Muertos', 3], ['Día de la Madre', 3], ['Día del Padre', 3], ['Día de San Valentín', 3], ['Halloween', 3], ['aniversario', 3, ['aniversarios']], ['bautizo', 3, ['bautizos']], ['comunión', 3, ['primera comunión', 'comuniónes']], ['Día de Reyes', 3], ['Feria de Abril', 4], ['Corpus Christi', 4], ['Día de Todos los Santos', 4], ['Fiesta Nacional', 4], ['Día de la Hispanidad', 4], ['Día de la Constitución', 4], ['Inmaculada Concepción', 4], ['Día del Trabajo', 4], ['Domingo de Ramos', 4], ['Viernes Santo', 4]] },
    { s: 'Spanish', q: 'Name a feature of the landscape in Spanish.', a: [
      ['montaña', 1, ['montañas']], ['río', 1, ['ríos']], ['playa', 1, ['playas']], ['mar', 1, ['mares']], ['lago', 1, ['lagos']], ['bosque', 1, ['bosques']], ['isla', 2, ['islas']], ['valle', 2, ['valles']], ['desierto', 2, ['desiertos']], ['colina', 2, ['colinas']], ['campo', 2, ['campos']], ['cascada', 2, ['cascadas']], ['océano', 2, ['océanos']], ['volcán', 2, ['volcánes']], ['selva', 3, ['selvas']], ['costa', 3, ['costas']], ['cueva', 3, ['cuevas']], ['glaciar', 3, ['glaciares']], ['pantano', 3, ['pantanos']], ['llanura', 3, ['llanuras']], ['acantilado', 3, ['acantilados']], ['arroyo', 3, ['arroyos']], ['cumbre', 3, ['cumbres']], ['pradera', 4, ['praderas']], ['península', 4, ['penínsulas']], ['bahía', 4, ['bahías']], ['laguna', 4, ['lagunas']], ['estanque', 4, ['estanques']], ['sierra', 4, ['sierras']], ['cabo', 4, ['cabos']], ['cañón', 4, ['cañónes']], ['arrecife', 4, ['arrecifes']], ['meseta', 4, ['mesetas']], ['dunas', 4]] },
    { s: 'Spanish', q: 'Name a planet in the Solar System in Spanish.', a: [
      ['Tierra', 1], ['Marte', 1], ['Venus', 1], ['Júpiter', 1], ['Saturno', 1], ['Mercurio', 2], ['Urano', 2], ['Neptuno', 2]] },
    { s: 'Spanish', q: 'Name a continent in Spanish.', a: [
      ['África', 1], ['Asia', 1], ['Europa', 1], ['América', 1], ['Oceanía', 2], ['Antártida', 2], ['América del Norte', 2, ['Norteamérica']], ['América del Sur', 2, ['Sudamérica']], ['América Central', 3, ['Centroamérica']], ['Australia', 3], ['Antártica', 3]] },
    { s: 'Spanish', q: 'Name a shape in Spanish.', a: [
      ['círculo', 1, ['círculos']], ['cuadrado', 1, ['cuadrados']], ['triángulo', 1, ['triángulos']], ['rectángulo', 1, ['rectángulos']], ['óvalo', 2, ['óvalos']], ['estrella', 2, ['estrellas']], ['corazón', 2, ['corazónes']], ['cruz', 2, ['cruces']], ['rombo', 2, ['rombos']], ['pentágono', 3, ['pentágonos']], ['hexágono', 3, ['hexágonos']], ['octógono', 3, ['octógonos']], ['cubo', 3, ['cubos']], ['esfera', 3, ['esferas']], ['cono', 3, ['conos']], ['cilindro', 3, ['cilindros']], ['pirámide', 3, ['pirámides']], ['semicírculo', 4, ['semicírculos']], ['trapecio', 4, ['trapecios']], ['paralelogramo', 4, ['paralelogramos']], ['heptágono', 4, ['heptágonos']], ['decágono', 4, ['decágonos']], ['prisma', 4, ['prismas']], ['línea', 4, ['líneas']], ['punto', 4, ['puntos']], ['espiral', 4, ['espirales']], ['flecha', 4, ['flechas']], ['media luna', 4]] },
    { s: 'Spanish', q: 'Name an accessory or item of jewellery in Spanish.', a: [
      ['reloj', 1, ['relojes']], ['gafas', 1], ['bolso', 1, ['bolsos']], ['anillo', 1, ['anillos']], ['collar', 1, ['collares']], ['gorra', 1, ['gorras']], ['sombrero', 1, ['sombreros']], ['bufanda', 2, ['bufandas']], ['guantes', 2], ['cinturón', 2, ['cinturónes']], ['pulsera', 2, ['pulseras']], ['pendientes', 2], ['corbata', 2, ['corbatas']], ['paraguas', 2], ['gafas de sol', 2], ['mochila', 3, ['mochilas']], ['cartera', 3, ['carteras']], ['diadema', 3, ['diademas']], ['pañuelo', 3, ['pañuelos']], ['tirantes', 3], ['broche', 3, ['broches']], ['pajarita', 3, ['pajaritas']], ['monedero', 3, ['monederos']], ['horquilla', 3, ['horquillas']], ['coletero', 3, ['coleteros']], ['gemelos', 4], ['tiara', 4, ['tiaras']], ['cadena', 4, ['cadenas']], ['medallón', 4, ['medallónes']], ['llavero', 4, ['llaveros']], ['boina', 4, ['boinas']], ['visera', 4, ['viseras']], ['orejeras', 4], ['gorro', 4, ['gorros']], ['diamante', 4, ['diamantes']]] },
    { s: 'Spanish', q: 'Name a type of home or dwelling in Spanish.', a: [
      ['casa', 1, ['casas']], ['piso', 1, ['pisos']], ['apartamento', 1, ['apartamentos']], ['chalé', 2, ['chalés']], ['bungaló', 2, ['bungalós']], ['granja', 2, ['granjas']], ['adosado', 2, ['adosados']], ['castillo', 3, ['castillos']], ['palacio', 3, ['palacios']], ['cabaña', 3, ['cabañas']], ['mansión', 3, ['mansiónes']], ['caravana', 3, ['caravanas']], ['barco', 4, ['barcos']], ['casa móvil', 4], ['casa rural', 4], ['casa adosada', 3], ['casa independiente', 3], ['casa de campo', 3], ['rascacielos', 4], ['torre', 4, ['torres']], ['iglesia', 4, ['iglesias']], ['vivienda', 4, ['viviendas']], ['residencia', 4, ['residencias']], ['internado', 4, ['internados']], ['albergue', 4, ['albergues']], ['hotel', 4, ['hoteles']], ['tienda', 4, ['tiendas']], ['iglú', 4, ['iglús']], ['molino', 4, ['molinos']], ['faro', 4, ['faros']], ['duplex', 4, ['duplexes']], ['ático', 4, ['áticos']], ['estudio', 4, ['estudios']], ['bloque de pisos', 4]] },
    { s: 'Spanish', q: 'Name a dessert or sweet food in Spanish.', a: [
      ['helado', 1, ['helados']], ['tarta', 1, ['tartas']], ['pastel', 1, ['pasteles']], ['chocolate', 1, ['chocolates']], ['galleta', 1, ['galletas']], ['caramelo', 1, ['caramelos']], ['flan', 2, ['flanes']], ['natillas', 2], ['yogur', 2, ['yogures']], ['pudín', 2, ['pudínes']], ['arroz con leche', 2], ['churro', 2, ['churros']], ['magdalena', 2, ['magdalenas']], ['donut', 3, ['donutes']], ['gelatina', 3, ['gelatinas']], ['mousse', 3, ['mousses']], ['crepe', 3, ['crepes']], ['tiramisú', 3, ['tiramisús']], ['turrón', 3, ['turrónes']], ['mazapán', 3, ['mazapánes']], ['polvorón', 3, ['polvorónes']], ['bizcocho', 3, ['bizcochos']], ['gofre', 3, ['gofres']], ['bombón', 3, ['bombónes']], ['chicle', 3, ['chicles']], ['piruleta', 3, ['piruletas']], ['tarta de queso', 3], ['tarta de manzana', 3], ['sorbete', 4, ['sorbetes']], ['brownie', 4, ['brownies']], ['cheesecake', 4, ['cheesecakes']], ['tortilla de patatas dulce', 4], ['torrija', 4, ['torrijas']], ['merengue', 4, ['merengues']], ['buñuelo', 4, ['buñuelos']], ['crema catalana', 4], ['fruta confitada', 4], ['regaliz', 4, ['regalices']], ['tarta helada', 4], ['mermelada', 4, ['mermeladas']], ['miel', 4, ['mieles']], ['nata', 4, ['natas']]] },
    { s: 'Spanish', q: 'Name a type of meat or fish in Spanish.', a: [
      ['pollo', 1, ['pollos']], ['pescado', 1, ['pescados']], ['jamón', 1, ['jamónes']], ['ternera', 1, ['terneras']], ['cerdo', 1, ['cerdos']], ['salchicha', 1, ['salchichas']], ['cordero', 2, ['corderos']], ['bacalao', 2, ['bacalaos']], ['atún', 2, ['atúnes']], ['salmón', 2, ['salmónes']], ['chuleta', 2, ['chuletas']], ['hamburguesa', 2, ['hamburguesas']], ['tocino', 2, ['tocinos']], ['pavo', 2, ['pavos']], ['chorizo', 2, ['chorizos']], ['sardina', 3, ['sardinas']], ['merluza', 3, ['merluzas']], ['gamba', 3, ['gambas']], ['langosta', 3, ['langostas']], ['calamar', 3, ['calamares']], ['bistec', 3, ['bisteces']], ['pato', 3, ['patos']], ['conejo', 3, ['conejos']], ['trucha', 3, ['truchas']], ['anchoa', 3, ['anchoas']], ['mejillón', 3, ['mejillónes']], ['pulpo', 3, ['pulpos']], ['lenguado', 3, ['lenguados']], ['rape', 4, ['rapes']], ['carne picada', 4], ['salchichón', 4, ['salchichónes']], ['morcilla', 4, ['morcillas']], ['lomo', 4, ['lomos']], ['costilla', 4, ['costillas']], ['solomillo', 4, ['solomillos']], ['longaniza', 4, ['longanizas']], ['gallina', 4, ['gallinas']], ['cangrejo', 4, ['cangrejos']], ['dorada', 4, ['doradas']], ['lubina', 4, ['lubinas']]] },
    { s: 'Spanish', q: 'Name a free-time activity in Spanish.', a: [
      ['leer', 1], ['nadar', 1], ['bailar', 1], ['cantar', 1], ['ver la tele', 1], ['jugar al fútbol', 1], ['escuchar música', 1], ['montar en bicicleta', 2], ['ir de compras', 2], ['pasear', 2], ['cocinar', 2], ['dibujar', 2], ['tocar la guitarra', 2], ['pintar', 2], ['jugar a los videojuegos', 2], ['salir con amigos', 2], ['ir al cine', 2], ['esquiar', 3], ['pescar', 3], ['correr', 3], ['patinar', 3], ['escribir', 3], ['coleccionar sellos', 3], ['hacer deporte', 3], ['navegar por internet', 3], ['acampar', 3], ['sacar fotos', 3], ['jugar al ajedrez', 4], ['hacer senderismo', 4], ['montar a caballo', 4], ['hacer yoga', 4], ['jardinería', 4], ['coser', 4], ['tejer', 4], ['hacer puzzles', 4], ['ir de excursión', 4], ['surfear', 4]] },
    { s: 'Spanish', q: 'Name a bathroom item or toiletry in Spanish.', a: [
      ['jabón', 1, ['jabónes']], ['champú', 1, ['champús']], ['toalla', 1, ['toallas']], ['cepillo de dientes', 1], ['pasta de dientes', 1, ['dentífrico']], ['peine', 2, ['peines']], ['espejo', 2, ['espejos']], ['ducha', 2, ['duchas']], ['bañera', 2, ['bañeras']], ['lavabo', 2, ['lavabos']], ['inodoro', 2, ['váter', 'inodoros']], ['cepillo', 2, ['cepillos']], ['secador', 3, ['secadores']], ['gel de ducha', 3], ['desodorante', 3, ['desodorantes']], ['papel higiénico', 3], ['esponja', 3, ['esponjas']], ['perfume', 3, ['perfumes']], ['crema', 3, ['cremas']], ['maquillaje', 3, ['maquillajes']], ['tijeras', 4], ['maquinilla de afeitar', 4], ['hilo dental', 4], ['colonia', 4, ['colonias']], ['pañuelo', 4, ['pañuelos']], ['cortaúñas', 4], ['esmalte de uñas', 4], ['acondicionador', 4, ['acondicionadores']], ['albornoz', 4, ['albornoces']], ['alfombrilla', 4, ['alfombrillas']], ['báscula', 4, ['básculas']], ['grifo', 4, ['grifos']], ['lima', 4, ['limas']]] },
    { s: 'Spanish', q: 'Name a flower in Spanish.', a: [
      ['rosa', 1, ['rosas']], ['tulipán', 1, ['tulipánes']], ['margarita', 1, ['margaritas']], ['girasol', 1, ['girasoles']], ['lirio', 2, ['lirios']], ['clavel', 2, ['claveles']], ['violeta', 2, ['violetas']], ['orquídea', 2, ['orquídeas']], ['amapola', 2, ['amapolas']], ['narciso', 2, ['narcisos']], ['jazmín', 3, ['jazmínes']], ['geranio', 3, ['geranios']], ['lavanda', 3, ['lavandas']], ['azucena', 3, ['azucenas']], ['crisantemo', 3, ['crisantemos']], ['camelia', 3, ['camelias']], ['begonia', 3, ['begonias']], ['dalia', 3, ['dalias']], ['petunia', 3, ['petunias']], ['campanilla', 3, ['campanillas']], ['botón de oro', 3], ['nomeolvides', 3], ['jacinto', 3, ['jacintos']], ['peonía', 4, ['peonías']], ['hortensia', 4, ['hortensias']], ['gardenia', 4, ['gardenias']], ['pensamiento', 4, ['pensamientos']], ['fresia', 4, ['fresias']], ['gladiolo', 4, ['gladiolos']], ['loto', 4, ['lotos']], ['acacia', 4, ['acacias']], ['magnolia', 4, ['magnolias']], ['rododendro', 4, ['rododendros']], ['azalea', 4, ['azaleas']], ['alhelí', 4, ['alhelís']], ['lila', 4, ['lilas']], ['diente de león', 4]] },
    { s: 'Spanish', q: 'Name a tree in Spanish.', a: [
      ['pino', 1, ['pinos']], ['roble', 1, ['robles']], ['palmera', 1, ['palmeras']], ['olivo', 1, ['olivos']], ['abeto', 2, ['abetos']], ['haya', 2, ['hayas']], ['naranjo', 2, ['naranjos']], ['limonero', 2, ['limoneros']], ['manzano', 2, ['manzanos']], ['sauce', 2, ['sauces']], ['álamo', 2, ['álamos']], ['castaño', 2, ['castaños']], ['cerezo', 2, ['cerezos']], ['olmo', 3, ['olmos']], ['fresno', 3, ['fresnos']], ['abedul', 3, ['abedules']], ['cipreses', 3, ['ciprés']], ['eucalipto', 3, ['eucaliptos']], ['higuera', 3, ['higueras']], ['almendro', 3, ['almendros']], ['peral', 3, ['perales']], ['acacia', 3, ['acacias']], ['encina', 3, ['encinas']], ['alcornoque', 3, ['alcornoques']], ['baobab', 4, ['baobabes']], ['secuoya', 4, ['secuoyas']], ['arce', 4, ['arces']], ['tejo', 4, ['tejos']], ['avellano', 4, ['avellanos']], ['nogal', 4, ['nogales']], ['sicomoro', 4, ['sicomoros']], ['tilo', 4, ['tilos']], ['bambú', 4, ['bambús']], ['cedro', 4, ['cedros']], ['magnolio', 4, ['magnolios']], ['acebo', 4, ['acebos']]] },
    { s: 'Spanish', q: 'Name a material in Spanish.', a: [
      ['madera', 1, ['maderas']], ['plástico', 1, ['plásticos']], ['metal', 1, ['metales']], ['vidrio', 1, ['vidrios']], ['papel', 1, ['papeles']], ['algodón', 1, ['algodónes']], ['lana', 1, ['lanas']], ['cuero', 2, ['cueros']], ['oro', 2, ['oros']], ['plata', 2, ['platas']], ['hierro', 2, ['hierros']], ['acero', 2, ['aceros']], ['cartón', 2, ['cartónes']], ['piedra', 2, ['piedras']], ['cristal', 2, ['cristales']], ['tela', 2, ['telas']], ['seda', 2, ['sedas']], ['cobre', 3, ['cobres']], ['goma', 3, ['gomas']], ['ladrillo', 3, ['ladrillos']], ['cemento', 3, ['cementos']], ['hormigón', 3, ['hormigónes']], ['mármol', 3, ['mármoles']], ['barro', 3, ['barros']], ['cerámica', 3, ['cerámicas']], ['aluminio', 3, ['aluminios']], ['bronce', 3, ['bronces']], ['lino', 3, ['linos']], ['nailon', 3, ['nailones']], ['poliéster', 3, ['poliésteres']], ['terciopelo', 3, ['terciopelos']], ['piel', 3, ['pieles']], ['corcho', 4, ['corchos']], ['porcelana', 4, ['porcelanas']], ['hojalata', 4, ['hojalatas']], ['platino', 4, ['platinos']], ['arcilla', 4, ['arcillas']], ['yeso', 4, ['yesos']], ['paja', 4, ['pajas']], ['bambú', 4, ['bambús']], ['pizarra', 4, ['pizarras']], ['granito', 4, ['granitos']], ['caucho', 4, ['cauchos']], ['vaquero', 4, ['vaqueros']], ['pana', 4, ['panas']]] },
    { s: 'Spanish', q: 'Name an illness or health complaint in Spanish.', a: [
      ['gripe', 1, ['gripes']], ['resfriado', 1, ['resfriados']], ['tos', 1], ['dolor de cabeza', 1], ['dolor de estómago', 1], ['fiebre', 1], ['catarro', 2, ['catarros']], ['dolor de garganta', 2], ['dolor de muelas', 2], ['dolor de espalda', 2], ['dolor de oído', 2], ['náuseas', 2], ['alergia', 2, ['alergias']], ['varicela', 3], ['sarampión', 3], ['asma', 3], ['diabetes', 3], ['mareo', 3, ['mareos']], ['diarrea', 3], ['vómitos', 3], ['infección', 3, ['infecciónes']], ['quemadura', 3, ['quemaduras']], ['herida', 3, ['heridas']], ['hemorragia', 3], ['pulmonía', 3], ['paperas', 3], ['rubéola', 3], ['amigdalitis', 3], ['sinusitis', 4], ['bronquitis', 4], ['conjuntivitis', 4], ['gastroenteritis', 4], ['migraña', 4, ['migrañas']], ['insomnio', 4, ['insomnios']], ['fractura', 4, ['fracturas']], ['torcedura', 4, ['torceduras']], ['indigestión', 4, ['indigestiónes']], ['hipo', 4], ['estornudo', 4, ['estornudos']], ['ampolla', 4, ['ampollas']]] },
{ s: 'Physics', q: 'Name a famous physicist.', a: [
      ['Albert Einstein', 1, ['Einstein']], ['Isaac Newton', 1, ['Newton']], ['Galileo Galilei', 1, ['Galileo']], ['Stephen Hawking', 1, ['Hawking']],
      ['Marie Curie', 2, ['Curie']], ['Nikola Tesla', 2, ['Tesla']], ['Michael Faraday', 2, ['Faraday']], ['Ernest Rutherford', 2, ['Rutherford']], ['Niels Bohr', 2, ['Bohr']], ['Robert Oppenheimer', 2, ['Oppenheimer', 'J. Robert Oppenheimer']], ['Archimedes', 2],
      ['James Clerk Maxwell', 3, ['Maxwell']], ['Max Planck', 3, ['Planck']], ['Richard Feynman', 3, ['Feynman']], ['Erwin Schrödinger', 3, ['Schrodinger', 'Schrödinger']], ['Werner Heisenberg', 3, ['Heisenberg']], ['Lord Kelvin', 3, ['Kelvin', 'William Thomson']], ['James Joule', 3, ['Joule']], ['Georg Ohm', 3, ['Ohm']], ['Alessandro Volta', 3, ['Volta']], ['Robert Hooke', 3, ['Hooke']], ['Robert Boyle', 3, ['Boyle']], ['Johannes Kepler', 3, ['Kepler']], ['Nicolaus Copernicus', 3, ['Copernicus']], ['Peter Higgs', 3, ['Higgs']], ['Enrico Fermi', 3, ['Fermi']], ['Edwin Hubble', 3, ['Hubble']], ['Jocelyn Bell Burnell', 3, ['Bell Burnell', 'Jocelyn Bell']],
      ['Ernest Walton', 4, ['Walton']], ['William Rowan Hamilton', 4, ['Hamilton']], ['John Tyndall', 4, ['Tyndall']], ['George Stokes', 4, ['Stokes']], ['André-Marie Ampère', 4, ['Ampere', 'Ampère']], ['Paul Dirac', 4, ['Dirac']], ['Heinrich Hertz', 4, ['Hertz']], ['Christiaan Huygens', 4, ['Huygens']], ['Thomas Young', 4], ['Blaise Pascal', 4, ['Pascal']], ['Daniel Bernoulli', 4, ['Bernoulli']], ['John Cockcroft', 4, ['Cockcroft']], ['James Chadwick', 4, ['Chadwick']], ['J. J. Thomson', 4, ['JJ Thomson', 'Joseph John Thomson']], ['Lise Meitner', 4, ['Meitner']], ['Carl Sagan', 4, ['Sagan']], ['Brian Cox', 4], ['Neil deGrasse Tyson', 4, ['Neil Degrasse Tyson']], ['Pierre Curie', 4]] },
    { s: 'Physics', q: 'Name a unit of measurement used in physics.', a: [
      ['metre', 1, ['meter', 'm']], ['kilogram', 1, ['kg']], ['second', 1, ['s']], ['newton', 1, ['N']], ['volt', 1, ['V']], ['watt', 1, ['W']],
      ['joule', 2, ['J']], ['amp', 2, ['ampere', 'A']], ['ohm', 2], ['degree Celsius', 2, ['Celsius', 'degrees Celsius']], ['kelvin', 2, ['K']], ['gram', 2, ['g']], ['kilometre', 2, ['km', 'kilometer']], ['hertz', 2, ['Hz']], ['litre', 2, ['liter', 'l']], ['centimetre', 2, ['cm', 'centimeter']],
      ['pascal', 3, ['Pa']], ['coulomb', 3, ['C']], ['decibel', 3, ['dB']], ['kilowatt-hour', 3, ['kWh', 'kilowatt hour', 'unit of electricity']], ['metre per second', 3, ['m/s', 'metres per second']], ['light year', 3, ['light-year']], ['calorie', 3], ['millimetre', 3, ['mm', 'millimeter']], ['minute', 3], ['hour', 3],
      ['tesla', 4, ['T']], ['farad', 4, ['F']], ['becquerel', 4, ['Bq']], ['weber', 4, ['Wb']], ['henry', 4, ['H']], ['candela', 4, ['cd']], ['mole', 4, ['mol']], ['sievert', 4, ['Sv']], ['electronvolt', 4, ['eV', 'electron volt']], ['radian', 4, ['rad']], ['lumen', 4], ['lux', 4], ['astronomical unit', 4, ['AU']], ['parsec', 4]] },
    { s: 'Art', q: 'Name a famous statue in Ireland.', a: [
      ['Molly Malone', 1, ['Molly Malone statue', 'the tart with the cart']], ['Daniel O\'Connell', 1, ['O\'Connell', 'O\'Connell Monument', 'Daniel OConnell']], ['Oscar Wilde', 1, ['Oscar Wilde statue']], ['Phil Lynott', 1, ['Phil Lynott statue']],
      ['James Joyce', 2, ['James Joyce statue']], ['Patrick Kavanagh', 2, ['Patrick Kavanagh statue']], ['Children of Lir', 2, ['Children of Lir sculpture']], ['Cú Chulainn', 2, ['Cuchulainn', 'Cu Chulainn', 'Dying Cú Chulainn']], ['Charles Stewart Parnell', 2, ['Parnell', 'Parnell Monument']], ['Famine memorial', 2, ['Famine statues', 'Famine sculptures']],
      ['Jim Larkin', 3, ['Larkin', 'James Larkin']], ['Luke Kelly', 3, ['Luke Kelly statue']], ['Anna Livia', 3, ['the floozie in the jacuzzi']], ['Father Mathew', 3, ['Fr Mathew', 'Theobald Mathew']], ['Saint Patrick', 3, ['St Patrick', 'St. Patrick statue']], ['Hands Across the Divide', 3],
      ['Wellington Monument', 4, ['Wellington Testimonial']], ['Daniel O\'Connell in Ennis', 4], ['Brendan Behan', 4, ['Behan']], ['Wolfe Tone', 4, ['Wolfe Tone statue']], ['Big Fish', 4, ['the Big Fish', 'Salmon of Knowledge']], ['Chief O\'Neill', 4], ['Annie Moore', 4]] },
    { s: 'Art', q: 'Name a famous statue or sculpture in the world.', a: [
      ['Statue of Liberty', 1], ['David', 1, ['Michelangelo\'s David', 'statue of David']], ['Christ the Redeemer', 1, ['Cristo Redentor']], ['The Thinker', 1, ['Thinker']], ['Great Sphinx of Giza', 1, ['Sphinx', 'the Sphinx']],
      ['Venus de Milo', 2, ['Venus of Milo']], ['Mount Rushmore', 2], ['Angel of the North', 2], ['The Little Mermaid', 2, ['Little Mermaid']], ['Easter Island heads', 2, ['Moai', 'Easter Island statues']], ['Terracotta Army', 2, ['Terracotta Warriors']],
      ['Pietà', 3, ['Pieta']], ['The Kiss', 3], ['Manneken Pis', 3], ['Charging Bull', 3, ['Wall Street Bull']], ['Winged Victory of Samothrace', 3, ['Winged Victory', 'Nike of Samothrace']], ['Discobolus', 3, ['Discus Thrower']], ['Lincoln Memorial', 3, ['Lincoln statue']], ['Spring Temple Buddha', 3],
      ['Laocoön and His Sons', 4, ['Laocoon']], ['Ecstasy of Saint Teresa', 4, ['Ecstasy of St Teresa']], ['The Motherland Calls', 4], ['Cloud Gate', 4, ['the Bean']], ['Statue of Unity', 4], ['Bust of Nefertiti', 4, ['Nefertiti']], ['Venus of Willendorf', 4], ['Moses', 4, ['Michelangelo\'s Moses']]] },
    { s: 'Art', q: 'Name a famous building or landmark in Ireland.', a: [
      ['Newgrange', 1, ['Brú na Bóinne']], ['Cliffs of Moher', 1], ['GPO', 1, ['General Post Office']], ['Croke Park', 1], ['Spire', 1, ['the Spire of Dublin', 'Spire of Dublin']], ['Blarney Castle', 1, ['Blarney Stone']],
      ['Trinity College', 2, ['Trinity College Dublin']], ['Kilmainham Gaol', 2], ['Dublin Castle', 2], ['Giant\'s Causeway', 2, ['Giants Causeway']], ['Rock of Cashel', 2], ['Leinster House', 2], ['Guinness Storehouse', 2], ['Aviva Stadium', 2, ['Aviva', 'Lansdowne Road']], ['Bunratty Castle', 2], ['Titanic Belfast', 2],
      ['Custom House', 3], ['Glendalough', 3], ['Ha\'penny Bridge', 3, ['Halfpenny Bridge', 'Hapenny Bridge']], ['Kylemore Abbey', 3], ['Christ Church Cathedral', 3, ['Christchurch']], ['St Patrick\'s Cathedral', 3, ['Saint Patrick\'s Cathedral']], ['Kilkenny Castle', 3], ['Skellig Michael', 3, ['Skelligs']], ['Four Courts', 3], ['Áras an Uachtaráin', 3, ['Aras an Uachtarain']], ['Belfast City Hall', 3],
      ['Clonmacnoise', 4], ['Poulnabrone dolmen', 4, ['Poulnabrone']], ['Hook Lighthouse', 4], ['Casino at Marino', 4], ['Castletown House', 4], ['Powerscourt House', 4], ['Muckross House', 4], ['Dún Aonghasa', 4, ['Dun Aengus', 'Dún Aengus']], ['Trim Castle', 4], ['Jerpoint Abbey', 4], ['Mount Stewart', 4], ['Carrick-a-Rede', 4, ['Carrick-a-Rede rope bridge']]] },
    { s: 'Irish', q: 'Name a zoo animal in Irish.', a: [
      ['leon', 1], ['eilifint', 1], ['tíogar', 1], ['moncaí', 1],
      ['sioráf', 2], ['séabra', 2], ['béar', 2], ['crogall', 2], ['nathair', 2], ['piongain', 2],
      ['cangarú', 3], ['goraille', 3], ['srónbheannach', 3], ['dobhareach', 3], ['camall', 3, ['cámhall']], ['pandá', 3, ['panda']],
      ['liopard', 4], ['iolar', 4], ['flamingó', 4], ['meircít', 4], ['coala', 4], ['sionnach artach', 4]] },
    { s: 'English', q: 'Name a type of text you might read.', a: [
      ['novel', 1], ['poem', 1], ['play', 1], ['newspaper', 1], ['magazine', 1],
      ['short story', 2], ['comic', 2, ['comic book', 'graphic novel']], ['letter', 2], ['diary', 2, ['journal']], ['biography', 2], ['autobiography', 2], ['email', 2], ['blog', 2], ['textbook', 2],
      ['article', 3], ['review', 3], ['speech', 3], ['report', 3], ['recipe', 3], ['advertisement', 3, ['advert', 'ad']], ['dictionary', 3], ['leaflet', 3, ['flyer', 'pamphlet']], ['memoir', 3], ['script', 3, ['screenplay']],
      ['encyclopedia', 4, ['encyclopaedia']], ['brochure', 4], ['manifesto', 4], ['essay', 4], ['obituary', 4], ['editorial', 4], ['menu', 4], ['instruction manual', 4, ['manual', 'instructions']], ['travelogue', 4, ['travel writing']], ['anthology', 4]] },
{ s: 'Art', q: 'Name a Pixar film.', a: [
      ['Toy Story', 1], ['Finding Nemo', 1], ['Cars', 1], ['Inside Out', 1], ['Monsters, Inc.', 1, ['Monsters Inc']], ['The Incredibles', 1, ['Incredibles']],
      ['Up', 2], ['Coco', 2], ['Ratatouille', 2], ['WALL-E', 2, ['Wall E']], ['Toy Story 2', 2], ['Toy Story 3', 2], ['Toy Story 4', 2], ['Inside Out 2', 2], ['Finding Dory', 2], ['Brave', 2], ['Monsters University', 2], ['Incredibles 2', 2], ['Cars 2', 2], ['Cars 3', 2],
      ['A Bug\'s Life', 3, ['Bugs Life']], ['Soul', 3], ['Luca', 3], ['Turning Red', 3], ['Onward', 3], ['Elemental', 3], ['Lightyear', 3], ['The Good Dinosaur', 3, ['Good Dinosaur']],
      ['Elio', 4]] },
    { s: 'Art', q: 'Name a famous painting.', a: [
      ['Mona Lisa', 1], ['The Starry Night', 1, ['Starry Night']], ['The Scream', 1, ['Scream']], ['Sunflowers', 1],
      ['The Last Supper', 2, ['Last Supper']], ['Girl with a Pearl Earring', 2], ['The Persistence of Memory', 2, ['Persistence of Memory', 'the melting clocks']], ['Guernica', 2], ['Water Lilies', 2], ['The Birth of Venus', 2, ['Birth of Venus']], ['The Creation of Adam', 2, ['Creation of Adam']], ['The Kiss', 2],
      ['The Night Watch', 3, ['Night Watch']], ['The Hay Wain', 3, ['Hay Wain']], ['The Great Wave off Kanagawa', 3, ['The Great Wave', 'Great Wave']], ['American Gothic', 3], ['Nighthawks', 3], ['Las Meninas', 3], ['The Arrest of Christ', 3, ['The Taking of Christ', 'Taking of Christ']], ['Campbell\'s Soup Cans', 3, ['Campbells Soup Cans', 'soup cans']], ['Impression, Sunrise', 3, ['Impression Sunrise']],
      ['The Arnolfini Portrait', 4, ['Arnolfini Portrait']], ['The Garden of Earthly Delights', 4, ['Garden of Earthly Delights']], ['Liberty Leading the People', 4], ['The Raft of the Medusa', 4, ['Raft of the Medusa']], ['A Sunday Afternoon on the Island of La Grande Jatte', 4, ['La Grande Jatte', 'Sunday Afternoon']], ['The Fighting Temeraire', 4, ['Fighting Temeraire']], ['Wanderer above the Sea of Fog', 4], ['The School of Athens', 4, ['School of Athens']], ['Primavera', 4], ['Hunters in the Snow', 4], ['The Third of May 1808', 4, ['Third of May']], ['The Son of Man', 4, ['Son of Man']]] },
    { s: 'Art', q: 'Name a famous castle.', a: [
      ['Blarney Castle', 1, ['Blarney']], ['Windsor Castle', 1, ['Windsor']], ['Edinburgh Castle', 1], ['Dublin Castle', 1], ['Neuschwanstein Castle', 1, ['Neuschwanstein', 'Disney castle']],
      ['Bunratty Castle', 2, ['Bunratty']], ['Kilkenny Castle', 2], ['Tower of London', 2], ['Balmoral Castle', 2, ['Balmoral']], ['Dracula\'s Castle', 2, ['Bran Castle', 'Draculas castle']], ['Malahide Castle', 2, ['Malahide']], ['Cahir Castle', 2, ['Cahir']],
      ['Trim Castle', 3, ['Trim']], ['Dunluce Castle', 3, ['Dunluce']], ['Carrickfergus Castle', 3, ['Carrickfergus']], ['Ashford Castle', 3, ['Ashford']], ['Warwick Castle', 3], ['Cardiff Castle', 3], ['Stirling Castle', 3], ['Alnwick Castle', 3, ['Alnwick', 'Hogwarts castle']], ['Prague Castle', 3], ['Himeji Castle', 3, ['Himeji']], ['Cinderella Castle', 3, ['Cinderella\'s castle']],
      ['Caernarfon Castle', 4, ['Caernarfon']], ['Conwy Castle', 4, ['Conwy']], ['Eilean Donan', 4, ['Eilean Donan Castle']], ['Leeds Castle', 4], ['Hohenzollern Castle', 4, ['Hohenzollern']], ['Château de Chambord', 4, ['Chambord']], ['Lismore Castle', 4, ['Lismore']], ['Johnstown Castle', 4], ['Glenveagh Castle', 4, ['Glenveagh']]] },
    { s: 'Art', q: 'Name a famous painter.', a: [
      ['Vincent van Gogh', 1, ['Van Gogh', 'Vincent']], ['Pablo Picasso', 1, ['Picasso']], ['Leonardo da Vinci', 1, ['Da Vinci', 'Leonardo']], ['Michelangelo', 1], ['Claude Monet', 1, ['Monet']],
      ['Rembrandt', 2], ['Salvador Dalí', 2, ['Dali', 'Dalí']], ['Frida Kahlo', 2, ['Kahlo', 'Frida']], ['Andy Warhol', 2, ['Warhol']], ['Raphael', 2], ['Edvard Munch', 2, ['Munch']], ['Johannes Vermeer', 2, ['Vermeer']], ['Banksy', 2], ['Bob Ross', 2],
      ['Pierre-Auguste Renoir', 3, ['Renoir']], ['Edgar Degas', 3, ['Degas']], ['Paul Cézanne', 3, ['Cezanne', 'Cézanne']], ['Henri Matisse', 3, ['Matisse']], ['Gustav Klimt', 3, ['Klimt']], ['Sandro Botticelli', 3, ['Botticelli']], ['Caravaggio', 3], ['J. M. W. Turner', 3, ['Turner', 'JMW Turner']], ['John Constable', 3, ['Constable']], ['Jack B. Yeats', 3, ['Jack Yeats', 'Jack B Yeats']], ['Jackson Pollock', 3, ['Pollock']], ['Francisco Goya', 3, ['Goya']], ['Diego Velázquez', 3, ['Velazquez', 'Velázquez']], ['Paul Gauguin', 3, ['Gauguin']], ['Édouard Manet', 3, ['Manet', 'Edouard Manet']], ['Georges Seurat', 3, ['Seurat']], ['Wassily Kandinsky', 3, ['Kandinsky']], ['René Magritte', 3, ['Magritte']], ['Roy Lichtenstein', 3, ['Lichtenstein']], ['David Hockney', 3, ['Hockney']],
      ['Francis Bacon', 4], ['Paul Henry', 4], ['El Greco', 4], ['Titian', 4], ['Katsushika Hokusai', 4, ['Hokusai']], ['Edward Hopper', 4, ['Hopper']], ['Georgia O\'Keeffe', 4, ['O\'Keeffe', 'Georgia OKeeffe']], ['Jean-Michel Basquiat', 4, ['Basquiat']], ['Piet Mondrian', 4, ['Mondrian']], ['Joan Miró', 4, ['Miro', 'Miró']], ['Mark Rothko', 4, ['Rothko']], ['Pieter Bruegel', 4, ['Bruegel', 'Brueghel']], ['Jan van Eyck', 4, ['Van Eyck']], ['Peter Paul Rubens', 4, ['Rubens']], ['Albrecht Dürer', 4, ['Durer', 'Dürer']], ['Mainie Jellett', 4, ['Jellett']], ['Sarah Purser', 4, ['Purser']], ['William Orpen', 4, ['Orpen']]] },
    { s: 'Art', q: 'Name a Disney princess.', a: [
      ['Cinderella', 1], ['Snow White', 1], ['Ariel', 1], ['Belle', 1], ['Elsa', 1], ['Rapunzel', 1],
      ['Jasmine', 2], ['Anna', 2], ['Moana', 2], ['Aurora', 2, ['Sleeping Beauty']], ['Mulan', 2], ['Pocahontas', 2], ['Tiana', 2], ['Merida', 2],
      ['Raya', 3],
      ['Esmeralda', 4], ['Megara', 4, ['Meg']], ['Giselle', 4], ['Kida', 4], ['Asha', 4], ['Vanellope', 4, ['Vanellope von Schweetz']]] },
    { s: 'Art', q: 'Name a colour on the colour wheel.', a: [
      ['red', 1], ['blue', 1], ['yellow', 1], ['green', 1], ['orange', 1], ['purple', 1, ['violet']],
      ['red-orange', 3, ['red orange', 'vermilion']], ['yellow-orange', 3, ['yellow orange', 'amber']], ['yellow-green', 3, ['yellow green', 'lime', 'chartreuse']], ['blue-green', 3, ['blue green', 'teal', 'turquoise']], ['blue-violet', 4, ['blue violet', 'blue-purple', 'blue purple', 'indigo']], ['red-violet', 4, ['red violet', 'red-purple', 'red purple', 'magenta']]] },
    { s: 'Art', q: 'Name a famous landmark in New York City.', a: [
      ['Statue of Liberty', 1], ['Empire State Building', 1], ['Times Square', 1], ['Central Park', 1],
      ['Brooklyn Bridge', 2], ['Rockefeller Center', 2, ['Rockefeller Centre']], ['One World Trade Center', 2, ['Freedom Tower', 'World Trade Center', 'One World Trade Centre']], ['9/11 Memorial', 2, ['911 memorial', 'Ground Zero']], ['Chrysler Building', 2], ['Fifth Avenue', 2, ['5th Avenue']], ['Broadway', 2], ['Wall Street', 2], ['Grand Central Terminal', 2, ['Grand Central', 'Grand Central Station']], ['Madison Square Garden', 2],
      ['Flatiron Building', 3, ['Flatiron']], ['High Line', 3], ['Ellis Island', 3], ['Metropolitan Museum of Art', 3, ['the Met', 'Met Museum']], ['Museum of Modern Art', 3, ['MoMA']], ['Guggenheim Museum', 3, ['Guggenheim']], ['Yankee Stadium', 3], ['Coney Island', 3], ['St Patrick\'s Cathedral', 3, ['Saint Patrick\'s Cathedral']], ['Radio City Music Hall', 3, ['Radio City']], ['United Nations Headquarters', 3, ['UN Headquarters', 'United Nations building']], ['Charging Bull', 3, ['Wall Street Bull']],
      ['Top of the Rock', 4], ['Washington Square Park', 4, ['Washington Square Arch']], ['Manhattan Bridge', 4], ['Chelsea Market', 4], ['The Vessel', 4, ['Vessel']], ['Apollo Theater', 4, ['Apollo Theatre']], ['Carnegie Hall', 4], ['Lincoln Center', 4]] },
    { s: 'Art', q: 'Name an animation studio.', a: [
      ['Disney', 1, ['Walt Disney Animation Studios', 'Walt Disney']], ['Pixar', 1], ['DreamWorks', 1, ['DreamWorks Animation', 'Dreamworks']],
      ['Studio Ghibli', 2, ['Ghibli']], ['Illumination', 2, ['Illumination Entertainment']], ['Aardman', 2, ['Aardman Animations']], ['Nickelodeon', 2, ['Nickelodeon Animation']], ['Warner Bros. Animation', 2, ['Warner Bros', 'Warner Brothers']],
      ['Cartoon Saloon', 3], ['Sony Pictures Animation', 3, ['Sony Animation']], ['Laika', 3], ['Blue Sky Studios', 3, ['Blue Sky']], ['Cartoon Network', 3, ['Cartoon Network Studios']], ['Toei Animation', 3, ['Toei']],
      ['Brown Bag Films', 4], ['Hanna-Barbera', 4, ['Hanna Barbera']], ['Studio Trigger', 4, ['Trigger']], ['Kyoto Animation', 4], ['Fleischer Studios', 4, ['Fleischer']], ['Sunrise', 4], ['MAPPA', 4], ['Weta Workshop', 4, ['Weta']]] },
    { s: 'Art', q: 'Name a famous bridge.', a: [
      ['Golden Gate Bridge', 1, ['Golden Gate']], ['Tower Bridge', 1], ['Brooklyn Bridge', 1], ['Ha\'penny Bridge', 1, ['Halfpenny Bridge', 'Hapenny Bridge']], ['London Bridge', 1],
      ['Sydney Harbour Bridge', 2, ['Sydney Harbor Bridge']], ['Rialto Bridge', 2, ['Rialto']], ['Ponte Vecchio', 2], ['Samuel Beckett Bridge', 2, ['Beckett Bridge', 'harp bridge']], ['Bridge of Sighs', 2], ['O\'Connell Bridge', 2, ['OConnell Bridge']], ['Millennium Bridge', 2],
      ['Charles Bridge', 3], ['Forth Bridge', 3], ['Pont du Gard', 3], ['Pont Neuf', 3], ['Clifton Suspension Bridge', 3], ['Carrick-a-Rede', 3, ['Carrick-a-Rede rope bridge']], ['Peace Bridge', 3], ['Seven Mile Bridge', 3], ['Millau Viaduct', 3],
      ['Øresund Bridge', 4, ['Oresund Bridge', 'the Bridge']], ['Akashi Kaikyō Bridge', 4, ['Akashi Kaikyo Bridge', 'Akashi Bridge']], ['Pont Alexandre III', 4], ['Severn Bridge', 4], ['Humber Bridge', 4], ['Mackinac Bridge', 4], ['Stari Most', 4, ['Mostar Bridge']], ['Chain Bridge', 4, ['Széchenyi Chain Bridge']], ['Rakotzbrücke', 4, ['Devil\'s Bridge']]] },
    { s: 'Art', q: 'Name a famous palace.', a: [
      ['Buckingham Palace', 1, ['Buckingham']], ['Palace of Versailles', 1, ['Versailles']], ['Kensington Palace', 1, ['Kensington']],
      ['Forbidden City', 2], ['Hampton Court Palace', 2, ['Hampton Court']], ['Palace of Westminster', 2, ['Houses of Parliament']], ['Alhambra', 2], ['Winter Palace', 2], ['Schönbrunn Palace', 2, ['Schonbrunn', 'Schönbrunn']], ['Palace of Holyroodhouse', 2, ['Holyrood Palace', 'Holyroodhouse']],
      ['Topkapi Palace', 3, ['Topkapi']], ['Potala Palace', 3, ['Potala']], ['Royal Palace of Madrid', 3, ['Palacio Real']], ['Peterhof Palace', 3, ['Peterhof']], ['Blenheim Palace', 3, ['Blenheim']], ['Doge\'s Palace', 3, ['Doges Palace', 'Palazzo Ducale']], ['Sanssouci', 3], ['St James\'s Palace', 3, ['St James Palace']],
      ['Pitti Palace', 4, ['Palazzo Pitti']], ['Linderhof Palace', 4, ['Linderhof']], ['Catherine Palace', 4], ['Mysore Palace', 4], ['Grand Palace', 4, ['Grand Palace Bangkok']], ['Palace of Caserta', 4, ['Caserta']], ['Hofburg', 4, ['Hofburg Palace']], ['Royal Palace of Amsterdam', 4], ['Dolmabahçe Palace', 4, ['Dolmabahce']]] },
    { s: 'Art', q: 'Name a famous skyscraper or tower.', a: [
      ['Eiffel Tower', 1], ['Burj Khalifa', 1], ['Empire State Building', 1], ['Leaning Tower of Pisa', 1, ['Tower of Pisa', 'Pisa']], ['The Shard', 1, ['Shard']],
      ['CN Tower', 2], ['Big Ben', 2, ['Elizabeth Tower']], ['One World Trade Center', 2, ['Freedom Tower', 'One World Trade Centre']], ['Chrysler Building', 2], ['Petronas Towers', 2, ['Petronas Twin Towers']], ['Burj Al Arab', 2], ['The Gherkin', 2, ['Gherkin', '30 St Mary Axe']], ['Space Needle', 2], ['Spire of Dublin', 2, ['the Spire', 'Spire']],
      ['Taipei 101', 3], ['Shanghai Tower', 3], ['Tokyo Skytree', 3, ['Skytree']], ['Willis Tower', 3, ['Sears Tower']], ['Berlin TV Tower', 3, ['Fernsehturm']], ['Blackpool Tower', 3], ['Liberty Hall', 3], ['Marina Bay Sands', 3], ['Tokyo Tower', 3], ['Canton Tower', 3],
      ['Merdeka 118', 4], ['Lotte World Tower', 4], ['Ping An Finance Centre', 4, ['Ping An']], ['Flatiron Building', 4], ['Capital Gate', 4], ['Turning Torso', 4], ['Sky Tower', 4], ['Oriental Pearl Tower', 4]] },
    { s: 'Art', q: 'Name a famous cathedral or church.', a: [
      ['Notre-Dame', 1, ['Notre Dame', 'Notre-Dame de Paris']], ['St Peter\'s Basilica', 1, ['Saint Peter\'s Basilica', 'St Peters']], ['Sagrada Família', 1, ['Sagrada Familia']], ['Westminster Abbey', 1], ['Sistine Chapel', 1],
      ['St Paul\'s Cathedral', 2, ['Saint Paul\'s Cathedral', 'St Pauls']], ['St Patrick\'s Cathedral', 2, ['Saint Patrick\'s Cathedral']], ['Christ Church Cathedral', 2, ['Christchurch Cathedral']], ['Hagia Sophia', 2], ['Florence Cathedral', 2, ['the Duomo', 'Duomo']], ['St Basil\'s Cathedral', 2, ['Saint Basil\'s Cathedral']], ['Sacré-Cœur', 2, ['Sacre Coeur', 'Sacré-Coeur']], ['Knock Shrine', 2, ['Knock', 'Knock Basilica']],
      ['Cologne Cathedral', 3], ['Milan Cathedral', 3], ['Canterbury Cathedral', 3], ['St Mark\'s Basilica', 3, ['Saint Mark\'s Basilica']], ['Chartres Cathedral', 3, ['Chartres']], ['York Minster', 3], ['Sainte-Chapelle', 3, ['Sainte Chapelle']], ['Galway Cathedral', 3], ['St Fin Barre\'s Cathedral', 3, ['St Finbarr\'s Cathedral', 'St Fin Barres']], ['St Mary\'s Pro-Cathedral', 3, ['Pro-Cathedral', 'Pro Cathedral']],
      ['Salisbury Cathedral', 4], ['Seville Cathedral', 4], ['Santiago de Compostela Cathedral', 4, ['Santiago de Compostela']], ['Reims Cathedral', 4], ['St Vitus Cathedral', 4], ['Washington National Cathedral', 4], ['Westminster Cathedral', 4], ['St Stephen\'s Cathedral', 4], ['Basilica of Our Lady of Lourdes', 4, ['Lourdes']], ['Cobh Cathedral', 4, ['St Colman\'s Cathedral']]] }
  ];

  var TIER_NAMES = ['Not on the list', 'Common', 'Uncommon', 'Rare', 'Very rare'];
  // Rare answers climb much further than common ones; a wrong answer (tier 0) slides him back a little.
  var TIER_POINTS = [-20, 20, 50, 90, 120];
  var TREEHOUSE_AT = 370;      // points needed to reach the top: 3 rare + 2 uncommon answers
  var PER_DAY = 5;
  var LAUNCH = Date.UTC(2026, 11, 4);

  // 'The Cell Walls!' -> 'cellwall'. Plurals, accents, articles and spacing never cost points.
  // In the language subjects a final s means something (elle/elles, ella/ellas), so plurals aren't folded there.
  var LANGUAGES = ['French', 'Irish', 'Spanish'];
  // French and Spanish answers may come with their article: "l'Espagne", "la Suisse", "El Salvador".
  var FOREIGN_ARTICLE = /^\s*(l['’]\s*|(le|la|les|el|los|las)\s+)(?=\S)/i;
  function keyFor(question, s) {
    if (question.s === 'French' || question.s === 'Spanish') s = String(s).replace(FOREIGN_ARTICLE, '');
    return key(s, LANGUAGES.indexOf(question.s) >= 0);
  }

  function key(s, keepPlurals) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      // Blood groups: "O-" and "O+" would both strip to "o".
      .replace(/^\s*(ab|a|b|o)\s*([+-])\s*(ve)?\s*$/, function (_, g, sign) { return g + (sign === '+' ? ' positive' : ' negative'); })
      .replace(/&/g, ' and ').replace(/[^a-z0-9 ]+/g, ' ').trim()
      .replace(/^(the|a|an) /, '')
      .split(/\s+/).map(function (w) { return !keepPlurals && w.length > 3 && /[^su]s$/.test(w) ? w.slice(0, -1) : w; })
      .join('');
  }

  // Typing slips between two keys: a letter added, dropped, changed, or two neighbours swapped ("nitorgen") each count as one.
  // sub is what a changed letter costs (short words pass 2: one changed letter turns line into sine).
  function distance(a, b, sub) {
    sub = sub || 1;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : sub));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }
  // How many slips still snap to an answer, by the answer's length: "neeon" is neon, "nitorgen" nitrogen, "argn" argon.
  function slipsAllowed(f) { return f.length >= 9 ? 2 : f.length >= 4 ? 1 : 0; }
  var ORDINAL = /\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth)\b/i;
  function ordinal(s) { var m = String(s).match(ORDINAL); return m && m[1].toLowerCase(); }
  // Every answer in the bank, by key: typing one of these is naming that thing, never a slip for something else.
  var KNOWN = null;
  function known() {
    if (!KNOWN) { KNOWN = {}; BANK.forEach(function (q) { q.a.forEach(function (a) { [a[0]].concat(a[2] || []).forEach(function (f) { KNOWN[key(f)] = 1; }); }); }); }
    return KNOWN;
  }

  // Words the question already says are implied in the answer, so "renal" is enough for "renal system" when the
  // question asks for an organ system. Only lowercase question words count: in "a character in Macbeth" the name
  // is part of the answer (Lady Macbeth is not "lady"). A short form that is already another answer is skipped.
  var FILLER = /^(a|an|the|of|in|on|or|and|to|by|for|from|with|its|their|name|one|that|which|who|has|have|been|is|are|at|as|any|like|this|some|each|up|make|found|together)$/;
  function words(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9 ]+/g, ' ').trim().split(/\s+/).filter(Boolean); }
  function stem(w) { w = w.toLowerCase(); return w.length > 3 && /[^su]s$/.test(w) ? w.slice(0, -1) : w; }
  function shortForms(question) {
    if (question._short) return question._short;
    var implied = {}, taken = {};
    words(question.q).forEach(function (w) { if (/^[a-z]+$/.test(w) && !FILLER.test(w)) implied[stem(w)] = 1; });
    question.a.forEach(function (a, i) { [a[0]].concat(a[2] || []).forEach(function (f) { taken[keyFor(question, f)] = i; }); });
    question._short = question.a.map(function (a, i) {
      var out = [];
      [a[0]].concat(a[2] || []).forEach(function (f) {
        var ws = words(f), core = ws.filter(function (w) { return !implied[stem(w)]; });
        if (!core.length || core.length === ws.length) return;
        var k = keyFor(question, core.join(' '));
        if (k in taken) return;
        taken[k] = i; out.push(core.join(' '));
      });
      return out;
    });
    return question._short;
  }

  // Returns { idx, typo } for the nearest accepted answer within slipsAllowed, or null if it's something else.
  function match(question, input) {
    var k = keyFor(question, input);
    if (!k) return null;
    var best = null, realThing = known()[key(input)], typedOrdinal = ordinal(input);
    var short = shortForms(question);
    question.a.forEach(function (ans, idx) {
      [ans[0]].concat(ans[2] || [], short[idx]).forEach(function (form) {
        var f = keyFor(question, form);
        // Numbers, regnal numerals and ordinals must be exact: 13 isn't a typo of 31, nor Henry VI of Henry VII or "the fifth".
        var exact = realThing || /\d/.test(f + k) || /\s[ivx]+$/i.test(form) || (typedOrdinal && typedOrdinal !== ordinal(form));
        var d = f === k ? 0 : exact ? Infinity : distance(f, k, f.length < 5 ? 2 : 1);
        if (d <= slipsAllowed(f) && (!best || d < best.d || (d === best.d && ans[1] > question.a[best.idx][1]))) best = { idx: idx, d: d };
      });
    });
    return best && { idx: best.idx, typo: best.d > 0 };
  }

  function score(question, input) {
    var m = match(question, input);
    if (!m) return { idx: -1, typo: false, tier: 0, pts: TIER_POINTS[0] };
    var tier = question.a[m.idx][1];
    return { idx: m.idx, typo: m.typo, tier: tier, pts: TIER_POINTS[tier] };
  }

  // Height in points after a run of answers. He can't slide below the ground, so a wrong first answer costs nothing.
  function climbTotal(pts) {
    return pts.reduce(function (s, p) { return Math.max(0, s + p); }, 0);
  }

  // Days run on Irish time, so everyone's tree changes over at midnight in Dublin and shares one leaderboard day.
  var DUBLIN = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Dublin', year: 'numeric', month: '2-digit', day: '2-digit' });
  var DUBLIN_CLOCK = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Dublin', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
  function dayKey(d) { return DUBLIN.format(d); }                     // '2026-12-07'
  function utcDay(key) { var p = key.split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2]); }
  function dayNumber(d) { return Math.round((utcDay(dayKey(d)) - LAUNCH) / 864e5) + 1; }
  // Milliseconds until the next Dublin midnight.
  function msToNextDay(d) {
    var t = DUBLIN_CLOCK.format(d).split(':');
    return ((24 - t[0]) * 3600 - t[1] * 60 - t[2]) * 1000 - d.getMilliseconds();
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
  var SUBJECTS = [];
  BANK.forEach(function (q) { if (SUBJECTS.indexOf(q.s) < 0) SUBJECTS.push(q.s); });

  // Each subject walks its own slice of the fixed shuffle, five a day from ROTATION_START, so nothing repeats
  // until that subject's questions run out. Days in SCHEDULE are frozen copies of this, so adding questions to
  // the bank can't change a game that's already published. Extend it with: node scripts/treehouse_schedule.cjs
  var ROTATION_START = '2026-12-07';
  function rotation(day, subject) {
    var order = ORDER.filter(function (i) { return BANK[i].s === subject; }), out = [];
    var n = Math.round((utcDay(day) - utcDay(ROTATION_START)) / 864e5);
    for (var i = 0; i < Math.min(PER_DAY, order.length); i++) out.push(order[((n * PER_DAY + i) % order.length + order.length) % order.length]);
    return out;
  }
  // SCHEDULE:start
  var SCHEDULE = {
    '2026-12-07': {
      'Biology': [
        'Name one of the 20 amino acids that make up human proteins.',
        'Name a hormone released by the pituitary gland.',
        'Name a blood group (ABO and Rhesus together, like A+).',
        'Name a bone in the human arm, hand, leg or foot.',
        'Name an endocrine gland in the human body.',
      ],
      'Chemistry': [
        'Name a noble gas.',
        'Name an element whose chemical symbol is a single letter.',
        'Name a Group 16 element (the oxygen group).',
        'Name an element that exists as diatomic molecules.',
        'Name one of the first ten alkanes.',
      ],
      'Physics': [
        'Name a moon of Mars, or one of Jupiter\'s four Galilean moons.',
        'Name a type of radioactive decay.',
        'Name a primary or secondary colour of light.',
        'Name an SI prefix (like kilo- or milli-).',
        'Name one of the 22 SI derived units with a special name.',
      ],
      'Geography': [
        'Name a country that borders Germany.',
        'Name a county on the island of Ireland.',
        'Name a county in Ulster.',
        'Name a country in the EU.',
        'Name one of the five Great Lakes of North America.',
      ],
      'History': [
        'Name one of the six wives of Henry VIII.',
        'Name a signatory of the 1916 Proclamation.',
        'Name a British monarch who reigned at any point since 1900.',
        'Name someone who has been First Minister of Northern Ireland.',
        'Name someone who has been President of Ireland.',
      ],
      'English': [
        'Name a novel or novella by George Orwell.',
        'Name a character in Macbeth.',
        'Name a novel or Christmas book by Charles Dickens.',
        'Name a novel by Jane Austen.',
        'Name a character in Hamlet.',
      ],
      'Maths': [
        'Name a Fibonacci number under 1000.',
        'Name a regular polygon with 12 or fewer sides.',
        'Name a factor of 360.',
        'Name a square number between 1 and 200.',
        'Name a prime number under 100.',
      ],
      'Home Economics': [
        'Name a water-soluble vitamin.',
        'Name a shelf of the Irish food pyramid.',
        'Name one of the main nutrient groups in food.',
        'Name one of the 14 allergens food businesses must declare.',
        'Name one of the 13 vitamins.',
      ],
      'PE': [
        'Name a team in the men\'s Six Nations rugby championship.',
        'Name a county that has won the All-Ireland Senior Football Championship.',
        'Name one of the 11 components of fitness.',
        'Name a type of muscle contraction.',
        'Name a county that has won the All-Ireland Senior Hurling Championship.',
      ],
      'Art': [
        'Name one of the Seven Wonders of the Ancient World.',
        'Name a founding member of the Pre-Raphaelite Brotherhood.',
        'Name a colour on the 12-part colour wheel.',
        'Name one of the seven elements of art.',
        'Name a pencil grade from 9H to 9B.',
      ],
      'French': [
        'Name a country that borders mainland France, in French.',
        'Name a number from 1 to 20, in French.',
        'Name a French subject pronoun.',
        'Name a French possessive adjective (like mon or leur).',
        'Name one of the DR & MRS P. VANDERTRAMP verbs (they take être in the passé composé).',
      ],
      'Irish': [
        'Name a number from 1 to 10 in Irish (counting).',
        'Name a county of Ireland by its Irish name.',
        'Name a form of the preposition "ag" with a pronoun (like agam).',
        'Name a day of the week in Irish.',
        'Name a personal pronoun in Irish.',
      ],
      'Spanish': [
        'Name a month in Spanish.',
        'Name the capital city of a country where Spanish is an official language.',
        'Name a Spanish possessive adjective (like mi or nuestro).',
        'Name a number from 1 to 15 in Spanish.',
        'Name a country where Spanish is an official language.',
      ],
      'Accounting': [
        'Name a book of first entry.',
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
        'Name a heading in an FRS 1 cash flow statement.',
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
      ],
    },
    '2026-12-08': {
      'Biology': [
        'Name a region of the vertebral column.',
        'Name one of the 12 cranial nerves.',
        'Name one of the five kingdoms of living things.',
        'Name a nitrogenous base found in DNA or RNA.',
        'Name one of the 11 organ systems of the human body.',
      ],
      'Chemistry': [
        'Name an alkaline earth metal (Group 2).',
        'Name a lanthanide (lanthanum to lutetium).',
        'Name an element whose symbol doesn\'t start with the first letter of its English name.',
        'Name a transition metal in the first row (scandium to zinc).',
        'Name an alkali metal (Group 1).',
      ],
      'Physics': [
        'Name a region of the electromagnetic spectrum.',
        'Name a fundamental particle in the Standard Model.',
        'Name a colour of the rainbow.',
        'Name one of the seven SI base units.',
        'Name a planet in our solar system.',
      ],
      'Geography': [
        'Name a country in South America.',
        'Name a county in Leinster.',
        'Name one of the five oceans.',
        'Name a city on the island of Ireland.',
        'Name the capital city of an EU country.',
      ],
      'History': [
        'Name a Tudor monarch of England.',
        'Name one of the ten countries that joined the EU in 2004.',
        'Name a country in the Triple Entente or the Triple Alliance before World War I.',
        'Name one of the six founding members of the EEC (1957).',
        'Name a permanent member of the UN Security Council.',
      ],
      'English': [
        'Name a character in Romeo and Juliet.',
        'Name a novel by one of the Brontë sisters.',
        'Name a play by Shakespeare.',
        'Name a member of the Bennet family in Pride and Prejudice.',
        'Name a character in Othello.',
      ],
      'Maths': [
        'Name a power of 2 from 1 to 1024.',
        'Name a multiple of 7 between 50 and 100.',
        'Name one of the five Platonic solids.',
        'Name one of the six trigonometric functions.',
        'Name a cube number under 1000.',
      ],
      'Home Economics': [
        'Name one of the nine essential amino acids.',
        'Name a water-soluble vitamin.',
        'Name a shelf of the Irish food pyramid.',
        'Name one of the main nutrient groups in food.',
        'Name one of the 14 allergens food businesses must declare.',
      ],
      'PE': [
        'Name a muscle in the quadriceps or hamstring group.',
        'Name a sport (or discipline) at the Paris 2024 Olympics.',
        'Name a country that has won the men\'s FIFA World Cup.',
        'Name a city that has hosted the Summer Olympics.',
        'Name a type of synovial joint.',
      ],
      'Art': [
        'Name an evangelist, or an evangelist\'s symbol, shown in the Book of Kells.',
        'Name one of the Seven Wonders of the Ancient World.',
        'Name a founding member of the Pre-Raphaelite Brotherhood.',
        'Name a colour on the 12-part colour wheel.',
        'Name one of the seven elements of art.',
      ],
      'French': [
        'Name a multiple of ten from 20 to 100, in French.',
        'Name one of the 13 regions of metropolitan France.',
        'Name a day of the week in French.',
        'Name a month in French.',
        'Name a country that borders mainland France, in French.',
      ],
      'Irish': [
        'Name a form of the preposition "le" with a pronoun (like liom).',
        'Name a form of the preposition "ar" with a pronoun (like orm).',
        'Name a month in Irish.',
        'Name a number from 1 to 10 in Irish (counting).',
        'Name a county of Ireland by its Irish name.',
      ],
      'Spanish': [
        'Name a Spanish definite or indefinite article.',
        'Name a day of the week in Spanish.',
        'Name a Spanish subject pronoun.',
        'Name a month in Spanish.',
        'Name the capital city of a country where Spanish is an official language.',
      ],
      'Accounting': [
        'Name one of the six types of error that leave the trial balance agreeing.',
        'Name an accounting concept or convention on the Leaving Cert course.',
        'Name a book of first entry.',
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
      ],
    },
    '2026-12-09': {
      'Biology': [
        'Name a stage of the cell cycle or of mitosis.',
        'Name a component of blood (including the types of white blood cell).',
        'Name one of the four chambers or four valves of the human heart.',
        'Name one of the 20 amino acids that make up human proteins.',
        'Name a hormone released by the pituitary gland.',
      ],
      'Chemistry': [
        'Name one of the first 20 elements of the periodic table.',
        'Name a halogen.',
        'Name a noble gas.',
        'Name an element whose chemical symbol is a single letter.',
        'Name a Group 16 element (the oxygen group).',
      ],
      'Physics': [
        'Name one of the five officially recognised dwarf planets.',
        'Name a flavour of quark.',
        'Name a moon of Mars, or one of Jupiter\'s four Galilean moons.',
        'Name a type of radioactive decay.',
        'Name a primary or secondary colour of light.',
      ],
      'Geography': [
        'Name a Canadian province or territory.',
        'Name a country in the G7.',
        'Name a continent.',
        'Name a country that borders Germany.',
        'Name a county on the island of Ireland.',
      ],
      'History': [
        'Name someone who has been President of the United States.',
        'Name someone who signed the Anglo-Irish Treaty of 1921.',
        'Name someone who has been Taoiseach.',
        'Name one of the six wives of Henry VIII.',
        'Name a signatory of the 1916 Proclamation.',
      ],
      'English': [
        'Name a novel or novella by George Orwell.',
        'Name a character in Macbeth.',
        'Name a novel or Christmas book by Charles Dickens.',
        'Name a novel by Jane Austen.',
        'Name a character in Hamlet.',
      ],
      'Maths': [
        'Name a triangular number under 100.',
        'Name a Fibonacci number under 1000.',
        'Name a regular polygon with 12 or fewer sides.',
        'Name a factor of 360.',
        'Name a square number between 1 and 200.',
      ],
      'Home Economics': [
        'Name one of the 13 vitamins.',
        'Name one of the nine essential amino acids.',
        'Name a water-soluble vitamin.',
        'Name a shelf of the Irish food pyramid.',
        'Name one of the main nutrient groups in food.',
      ],
      'PE': [
        'Name a sport played under the GAA or its sister associations.',
        'Name a movement that can happen at a joint.',
        'Name a team in the men\'s Six Nations rugby championship.',
        'Name a county that has won the All-Ireland Senior Football Championship.',
        'Name one of the 11 components of fitness.',
      ],
      'Art': [
        'Name a pencil grade from 9H to 9B.',
        'Name an evangelist, or an evangelist\'s symbol, shown in the Book of Kells.',
        'Name one of the Seven Wonders of the Ancient World.',
        'Name a founding member of the Pre-Raphaelite Brotherhood.',
        'Name a colour on the 12-part colour wheel.',
      ],
      'French': [
        'Name a number from 1 to 20, in French.',
        'Name a French subject pronoun.',
        'Name a French possessive adjective (like mon or leur).',
        'Name one of the DR & MRS P. VANDERTRAMP verbs (they take être in the passé composé).',
        'Name a multiple of ten from 20 to 100, in French.',
      ],
      'Irish': [
        'Name a form of the preposition "ag" with a pronoun (like agam).',
        'Name a day of the week in Irish.',
        'Name a personal pronoun in Irish.',
        'Name a form of the preposition "le" with a pronoun (like liom).',
        'Name a form of the preposition "ar" with a pronoun (like orm).',
      ],
      'Spanish': [
        'Name a Spanish possessive adjective (like mi or nuestro).',
        'Name a number from 1 to 15 in Spanish.',
        'Name a country where Spanish is an official language.',
        'Name a Spanish definite or indefinite article.',
        'Name a day of the week in Spanish.',
      ],
      'Accounting': [
        'Name a heading in an FRS 1 cash flow statement.',
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
        'Name one of the six types of error that leave the trial balance agreeing.',
        'Name an accounting concept or convention on the Leaving Cert course.',
        'Name a book of first entry.',
      ],
    },
    '2026-12-10': {
      'Biology': [
        'Name a part of the human brain.',
        'Name a part of a bacterial cell.',
        'Name a part of the human ear.',
        'Name an organelle or structure found inside a plant or animal cell.',
        'Name a part of the human digestive system.',
      ],
      'Chemistry': [
        'Name a homologous series (family) of organic compounds.',
        'Name an instrumental technique used in chemical analysis.',
        'Name an acid-base indicator.',
        'Name a technique for separating mixtures.',
        'Name a greenhouse gas.',
      ],
      'Physics': [
        'Name a type of seismic wave.',
        'Name a wave phenomenon.',
        'Name a type of lens or mirror.',
        'Name a vector quantity.',
        'Name a stage in the life cycle of a star.',
      ],
      'Geography': [
        'Name a country that borders France.',
        'Name a county in Connacht.',
        'Name a type of cloud.',
        'Name a landform created by glacial erosion.',
        'Name a country that borders China.',
      ],
      'History': [
        'Name a British Prime Minister who served between 1945 and 1997.',
        'Name someone who has been Secretary-General of the United Nations.',
        'Name a Nazi concentration or extermination camp.',
        'Name someone who has been President of the European Commission.',
        'Name a European country that stayed neutral during World War II.',
      ],
      'English': [
        'Name a figure of speech or poetic device.',
        'Name a play by Brian Friel.',
        'Name a play by J.M. Synge.',
        'Name a punctuation mark.',
        'Name a type of noun.',
      ],
      'Maths': [
        'Name a unit of length.',
        'Name a sampling method.',
        'Name a term used in set theory.',
        'Name a rule or method used in differentiation.',
        'Name a type of event in probability.',
      ],
      'Home Economics': [
        'Name a moist method of cooking.',
        'Name an oily fish.',
        'Name a cereal grain.',
        'Name a natural fibre used in textiles.',
        'Name a monosaccharide or disaccharide.',
      ],
      'PE': [
        'Name a chamber or major blood vessel of the heart.',
        'Name a bone of the lower limb.',
        'Name a position in soccer.',
        'Name a city that has hosted the Winter Olympics.',
        'Name a method of fitness training.',
      ],
      'Art': [
        'Name a Cubist artist.',
        'Name an Irish stained-glass artist of the early 1900s.',
        'Name a painting medium.',
        'Name one of the five classical orders of architecture.',
        'Name a place in Ireland famous for its high crosses.',
      ],
      'French': [
        'Name a French weather expression.',
        'Name a French negative (like ne ... pas).',
        'Name one of the five great rivers (fleuves) of France.',
        'Name a French question word.',
        'Name a school subject in French.',
      ],
      'Irish': [
        'Name a part of the body in Irish.',
        'Name an ordinal number from 1st to 10th, in Irish.',
        'Name a form of the preposition "i" with a pronoun (like ionam).',
        'Name an Irish city by its Irish name.',
        'Name a school subject in Irish.',
      ],
      'Spanish': [
        'Name a Spanish weather expression.',
        'Name a language spoken in Spain.',
        'Name one of the ten largest cities in Spain.',
        'Name a Spanish question word.',
        'Name a school subject in Spanish.',
      ],
      'Accounting': [
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
        'Name a heading in an FRS 1 cash flow statement.',
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
        'Name one of the six types of error that leave the trial balance agreeing.',
      ],
    },
    '2026-12-11': {
      'Biology': [
        'Name a part of the human eye.',
        'Name a part of a flower.',
        'Name a part of a leaf.',
        'Name a part of the human respiratory system.',
        'Name a part of a neuron.',
      ],
      'Chemistry': [
        'Name a precious metal.',
        'Name a Group 15 element (the nitrogen group).',
        'Name a Group 14 element (the carbon group).',
        'Name a fraction obtained from crude oil.',
        'Name an allotrope of carbon.',
      ],
      'Physics': [
        'Name a phase of the Moon.',
        'Name one of the six classic simple machines.',
        'Name a gas law.',
        'Name a unit of energy.',
        'Name a change of state.',
      ],
      'Geography': [
        'Name a landlocked country in Europe.',
        'Name a country that borders Italy.',
        'Name a country that borders Switzerland.',
        'Name a state or territory of Australia.',
        'Name one of the five main layers of the atmosphere.',
      ],
      'History': [
        'Name one of the 11 US states that formed the Confederacy.',
        'Name one of the seven Anglo-Saxon kingdoms of England.',
        'Name one of the original 13 American colonies.',
        'Name a country that was once part of Yugoslavia.',
        'Name one of the five D-Day landing beaches.',
      ],
      'English': [
        'Name one of the Famous Five in Enid Blyton\'s books.',
        'Name a James Joyce book (novel, stories, play or poems).',
        'Name a play by Oscar Wilde.',
        'Name a part of speech.',
        'Name a major English Romantic poet.',
      ],
      'Maths': [
        'Name one of the standard sets of numbers.',
        'Name a type of triangle.',
        'Name a type of quadrilateral.',
        'Name a part of a circle.',
        'Name a letter of the Greek alphabet.',
      ],
      'Home Economics': [
        'Name a white fish.',
        'Name a raising agent used in baking.',
        'Name a man-made fibre used in textiles.',
        'Name a culinary herb.',
        'Name a trace element the body needs.',
      ],
      'PE': [
        'Name a position in basketball.',
        'Name a colour of ball in snooker.',
        'Name a colour on the Olympic flag.',
        'Name a sport at the Winter Olympics.',
        'Name a position in rugby union.',
      ],
      'Art': [
        'Name an Impressionist painter.',
        'Name a printmaking technique.',
        'Name a Dutch Golden Age painter.',
        'Name a Pop artist.',
        'Name a French city with a Gothic cathedral.',
      ],
      'French': [
        'Name a colour in French.',
        'Name one of the ten largest cities in France.',
        'Name an ordinal number from 1st to 10th, in French.',
        'Name a fruit in French.',
        'Name a part of the body in French.',
      ],
      'Irish': [
        'Name a colour in Irish.',
        'Name a form of the preposition "ó" with a pronoun (like uaim).',
        'Name a type of weather in Irish (like báisteach).',
        'Name a county with an official Gaeltacht area.',
        'Name a family member in Irish.',
      ],
      'Spanish': [
        'Name a colour in Spanish.',
        'Name one of the 17 autonomous communities of Spain.',
        'Name an ordinal number from 1st to 10th, in Spanish.',
        'Name a fruit in Spanish.',
        'Name a part of the body in Spanish.',
      ],
      'Accounting': [
        'Name an accounting concept or convention on the Leaving Cert course.',
        'Name a book of first entry.',
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
        'Name a heading in an FRS 1 cash flow statement.',
      ],
    },
    '2026-12-12': {
      'Biology': [
        'Name one of the five types of blood vessel.',
        'Name a part of the kidney or of the nephron inside it.',
        'Name a plant hormone.',
        'Name one of the eight main taxonomic ranks.',
        'Name a part of the human male reproductive system.',
      ],
      'Chemistry': [
        'Name an actinide (actinium to lawrencium).',
        'Name a Group 13 element (the boron group).',
        'Name an element named after a scientist or other famous person.',
        'Name a metalloid.',
        'Name one of the seven classic strong acids.',
      ],
      'Physics': [
        'Name a temperature scale.',
        'Name a quantity in the SUVAT equations of motion.',
        'Name a renewable energy source.',
        'Name a form of energy.',
        'Name an astronaut who has walked on the Moon.',
      ],
      'Geography': [
        'Name a Nordic country.',
        'Name a country that borders Austria.',
        'Name a country that borders Poland.',
        'Name a county in Munster.',
        'Name a country with a Mediterranean coastline.',
      ],
      'History': [
        'Name a country that has tested a nuclear weapon.',
        'Name someone who has been Chancellor of West Germany or Germany since 1945.',
        'Name one of the Seven Hills of Rome.',
        'Name one of the 15 republics of the Soviet Union.',
        'Name a leader of the Soviet Union.',
      ],
      'English': [
        'Name a James Bond novel or story collection by Ian Fleming.',
        'Name someone who has been Poet Laureate of the UK since 1900.',
        'Name a novel by Virginia Woolf.',
        'Name one of the seven main Harry Potter novels.',
        'Name a novel by F. Scott Fitzgerald.',
      ],
      'Maths': [
        'Name a centre of a triangle.',
        'Name a type of angle, by its size.',
        'Name a unit for measuring angles.',
        'Name a statistic for the centre or spread of data.',
        'Name one of the seven letters used in Roman numerals.',
      ],
      'Home Economics': [
        'Name one of the seven major minerals the body needs.',
        'Name a bacterium that causes food poisoning.',
        'Name a method of preserving food.',
        'Name a dry method of cooking.',
        'Name a polysaccharide found in food or the body.',
      ],
      'PE': [
        'Name a golf term for a score on a hole.',
        'Name an athletics field event at the Olympics.',
        'Name an apparatus in artistic gymnastics.',
        'Name an event in the decathlon.',
        'Name a position on a GAA team.',
      ],
      'Art': [
        'Name a Post-Impressionist painter.',
        'Name a piece of early Christian Irish metalwork.',
        'Name a prehistoric megalithic site in Ireland.',
        'Name a Surrealist artist.',
        'Name an early medieval Irish or Insular illuminated manuscript.',
      ],
      'French': [
        'Name a family member in French.',
        'Name a present-tense form of être.',
        'Name a French overseas department (DROM).',
        'Name a room in a house, in French.',
        'Name a means of transport in French.',
      ],
      'Irish': [
        'Name a sport in Irish.',
        'Name one of the 11 irregular verbs in Irish (like bí).',
        'Name a form of the preposition "do" with a pronoun (like dom).',
        'Name a room in a house, in Irish.',
        'Name a means of transport in Irish.',
      ],
      'Spanish': [
        'Name a family member in Spanish.',
        'Name a present-tense form of ser.',
        'Name a present-tense form of tener.',
        'Name a room in a house, in Spanish.',
        'Name a means of transport in Spanish.',
      ],
      'Accounting': [
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
        'Name one of the six types of error that leave the trial balance agreeing.',
        'Name an accounting concept or convention on the Leaving Cert course.',
        'Name a book of first entry.',
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
      ],
    },
    '2026-12-13': {
      'Biology': [
        'Name a part of the lymphatic system.',
        'Name an enzyme involved in digestion in humans.',
        'Name a piece of equipment used in ecological fieldwork.',
        'Name a part of the human skin.',
        'Name a part of a seed.',
      ],
      'Chemistry': [
        'Name a polymer or plastic.',
        'Name an ore of a metal.',
        'Name a type of chemical bond or intermolecular force.',
        'Name a piece of apparatus used in a chemistry laboratory.',
        'Name a common alloy.',
      ],
      'Physics': [
        'Name a force studied in mechanics.',
        'Name an instrument used to measure a physical quantity.',
        'Name a part of an electric motor or generator.',
        'Name a component used in an electric circuit.',
        'Name a layer or feature of the Sun.',
      ],
      'Geography': [
        'Name a type of mass movement.',
        'Name a metamorphic rock.',
        'Name a country that borders Russia.',
        'Name a landform created by glacial deposition.',
        'Name a source of renewable energy.',
      ],
      'History': [
        'Name a member of the Warsaw Pact.',
        'Name an Irish winner of the Nobel Peace Prize.',
        'Name a Young Irelander.',
        'Name one of the 12 founding members of NATO (1949).',
        'Name a member of the Tripartite Pact (Axis alliance) during World War II.',
      ],
      'English': [
        'Name a character in King Lear.',
        'Name a novel by George Eliot.',
        'Name one of the Seven Dwarfs in Disney\'s Snow White.',
        'Name one of Santa\'s nine famous reindeer.',
        'Name a collection of poetry by Seamus Heaney.',
      ],
      'Maths': [
        'Name a transformation of the plane.',
        'Name a three-dimensional solid.',
        'Name a type of function or graph.',
        'Name one of the seven Millennium Prize Problems.',
        'Name a way of displaying statistical data.',
      ],
      'Home Economics': [
        'Name a type of pastry.',
        'Name a method of payment available to consumers.',
        'Name an organ or gland involved in human digestion.',
        'Name a hand sewing stitch.',
        'Name a type of food additive.',
      ],
      'PE': [
        'Name a track event in athletics.',
        'Name a classification of bone by shape.',
        'Name one of the main nutrient groups in the diet.',
        'Name a competitive swimming stroke.',
        'Name a principle of training.',
      ],
      'Art': [
        'Name a Renaissance artist.',
        'Name a drawing or shading technique.',
        'Name an Abstract Expressionist painter.',
        'Name a painting by Leonardo da Vinci.',
        'Name one of Michelangelo\'s sculptures.',
      ],
      'French': [
        'Name a French preposition of place.',
        'Name an item of clothing in French.',
        'Name a type of shop in French.',
        'Name a vegetable in French.',
        'Name a sport in French.',
      ],
      'Irish': [
        'Name a vegetable in Irish.',
        'Name an item of clothing in Irish.',
        'Name a multiple of ten from 10 to 100 in Irish.',
        'Name a farm animal in Irish.',
        'Name a drink in Irish.',
      ],
      'Spanish': [
        'Name a vegetable in Spanish.',
        'Name a sport in Spanish.',
        'Name a Spanish preposition or phrase of place.',
        'Name a type of shop in Spanish.',
        'Name a farm animal in Spanish.',
      ],
      'Accounting': [
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
        'Name a heading in an FRS 1 cash flow statement.',
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
        'Name one of the six types of error that leave the trial balance agreeing.',
        'Name an accounting concept or convention on the Leaving Cert course.',
      ],
    },
    '2026-12-14': {
      'Biology': [
        'Name a factor that affects the rate of photosynthesis.',
        'Name a scientist linked to the discovery of cells or to cell theory.',
        'Name a division of the human nervous system.',
        'Name a type of pathogen.',
        'Name a type of gene mutation.',
      ],
      'Chemistry': [
        'Name an element named after a planet, a moon, an asteroid, the Sun or the Earth.',
        'Name a gas found in dry air.',
        'Name one of the eight most abundant elements in the Earth\'s crust.',
        'Name an ozone-depleting substance.',
        'Name a substance used to dry gases or as a drying agent in the laboratory.',
      ],
      'Physics': [
        'Name a scientist after whom an SI unit of mechanics, heat or radiation is named.',
        'Name a quantity that is conserved in physical processes.',
        'Name a scientist after whom an SI unit of electricity or magnetism is named.',
        'Name a type of particle accelerator.',
        'Name a component of a nuclear fission reactor.',
      ],
      'Geography': [
        'Name a county in the Republic of Ireland that borders Northern Ireland.',
        'Name a fossil fuel.',
        'Name the capital city of a South American country.',
        'Name a local wind.',
        'Name a country that borders Turkey.',
      ],
      'History': [
        'Name a country ruled by a communist party today.',
        'Name someone who has been President of Egypt.',
        'Name a British Prime Minister who held office between 1900 and 1945.',
        'Name a founding member of ASEAN.',
        'Name a country that joined NATO after 1998.',
      ],
      'English': [
        'Name a character in A Streetcar Named Desire.',
        'Name a character in Pygmalion.',
        'Name a character in Julius Caesar.',
        'Name a character in The Importance of Being Earnest.',
        'Name a character in Twelfth Night.',
      ],
      'Maths': [
        'Name a unit of mass or weight.',
        'Name a way in which two straight lines can be related.',
        'Name a conic section, including its degenerate cases.',
        'Name one of the five numbers in a five-number summary of a data set.',
        'Name a type of polynomial named by its degree.',
      ],
      'Home Economics': [
        'Name a fuel used to heat Irish homes.',
        'Name a way of insulating a home.',
        'Name a type of insurance a household might take out.',
        'Name a type of fat or fatty acid in food.',
        'Name a citrus fruit.',
      ],
      'PE': [
        'Name an Olympic track cycling event at Paris 2024.',
        'Name a team in the Connacht Senior Football Championship.',
        'Name a position in ice hockey.',
        'Name a team in the Ulster Senior Football Championship.',
        'Name a marking on a basketball court.',
      ],
      'Art': [
        'Name a part of a loom or a term in weaving.',
        'Name a member of the Dutch De Stijl movement.',
        'Name a work by Gian Lorenzo Bernini.',
        'Name a member of the Les Nabis group of Post-Impressionist painters.',
        'Name a member of the Expressionist group Der Blaue Reiter (The Blue Rider).',
      ],
      'French': [
        'Name a present-tense form of savoir.',
        'Name the capital city of a country that borders France, in French.',
        'Name a public holiday in France.',
        'Name an imparfait form of être.',
        'Name a future-tense form of faire.',
      ],
      'Irish': [
        'Name one of the 11 negative past tense forms of the irregular verbs in Irish (like ní raibh).',
        'Name one of the five additional poems recommended for Higher Level Leaving Cert Irish.',
        'Name a form of the preposition "faoi" with a pronoun (like fúm).',
        'Name one of the 11 future tense (sé/sí) forms of the irregular verbs in Irish (like beidh).',
        'Name one of the five common prescribed poems on the Leaving Cert Irish course.',
      ],
      'Spanish': [
        'Name a meal of the day in Spanish.',
        'Name an item of clothing in Spanish.',
        'Name a present-tense form of the verb estar.',
        'Name a present-tense form of the verb poder.',
        'Name a present-tense form of the verb saber.',
      ],
      'Accounting': [
        'Name a book of first entry.',
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
        'Name a heading in an FRS 1 cash flow statement.',
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
      ],
    },
    '2026-12-15': {
      'Biology': [
        'Name an organ in the human body.',
        'Name a tree that grows fruit.',
        'Name a wild mammal found in Ireland.',
        'Name a disease caused by a virus.',
        'Name a rodent.',
      ],
      'Chemistry': [
        'Name an element whose name begins with P.',
        'Name a product of burning a fuel.',
        'Name an element whose name begins with N.',
        'Name a type of chemical reaction.',
        'Name an element whose name begins with S.',
      ],
      'Physics': [
        'Name a way of heating a home.',
        'Name a famous physicist.',
        'Name a type of aircraft or flying machine.',
        'Name a unit of measurement used in physics.',
        'Name a device that converts electrical energy into sound.',
      ],
      'Geography': [
        'Name a state of the United States of America.',
        'Name the capital city of an African country.',
        'Name a mountain in Ireland.',
        'Name a country that begins with the letter C.',
        'Name a waterfall.',
      ],
      'History': [
        'Name a people who invaded or settled in Britain before 1100.',
        'Name a European country that is a monarchy today.',
        'Name a country that was once a Spanish colony.',
        'Name a country that fought in World War I.',
        'Name a member of the G20.',
      ],
      'English': [
        'Name a character in Matilda by Roald Dahl.',
        'Name a book in the Diary of a Wimpy Kid series.',
        'Name a boy in Lord of the Flies.',
        'Name a type of text you might read.',
        'Name a character in Little Women.',
      ],
      'Maths': [
        'Name something you can measure about a shape.',
        'Name a multiple of 11 up to 132, in words.',
        'Name a button on a basic calculator.',
        'Name a type of number.',
        'Name a factor of 120, in words.',
      ],
      'Home Economics': [
        'Name a type of pizza.',
        'Name a hand tool used for DIY.',
        'Name a type of mushroom.',
        'Name an item of cookware.',
        'Name a type of coffee.',
      ],
      'PE': [
        'Name a country that has hosted the men\'s FIFA World Cup.',
        'Name a sport in which a helmet is worn.',
        'Name an item of sports clothing or kit.',
        'Name a muscle in the human body.',
        'Name a team in the Leinster Senior Football Championship.',
      ],
      'Art': [
        'Name a famous statue or sculpture in the world.',
        'Name a famous statue in Ireland.',
        'Name a material used by sculptors.',
        'Name a famous monument or artefact of ancient Egypt.',
        'Name a famous building or landmark in Ireland.',
      ],
      'French': [
        'Name a piece of tableware or cutlery in French.',
        'Name a flower in French.',
        'Name a present-tense form of avoir.',
        'Name a president of the French Fifth Republic.',
        'Name a type of French cheese.',
      ],
      'Irish': [
        'Name a job in Irish.',
        'Name a continent in Irish.',
        'Name a natural feature of the landscape in Irish.',
        'Name a zoo animal in Irish.',
        'Name a sea creature in Irish.',
      ],
      'Spanish': [
        'Name a continent in Spanish.',
        'Name something you carry in your school bag, in Spanish.',
        'Name a wild animal in Spanish.',
        'Name a dessert or sweet food in Spanish.',
        'Name a place in a town or city in Spanish.',
      ],
      'Accounting': [
        'Name one of the six types of error that leave the trial balance agreeing.',
        'Name an accounting concept or convention on the Leaving Cert course.',
        'Name a book of first entry.',
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
      ],
    },
    '2026-12-16': {
      'Biology': [
        'Name an amphibian.',
        'Name a seabird or waterbird.',
        'Name a part of the human face.',
        'Name a type of cancer.',
        'Name a part of the human arm or hand.',
      ],
      'Chemistry': [
        'Name a number prefix used in chemical names (like di- in carbon dioxide).',
        'Name an element that is radioactive.',
        'Name a colour of a chemical solid or solution seen in the laboratory.',
        'Name a colour seen in a flame test.',
        'Name a type of water.',
      ],
      'Physics': [
        'Name a part of a wind turbine.',
        'Name a type of magnet.',
        'Name a household appliance that contains an electric motor.',
        'Name a light on a car or other road vehicle.',
        'Name a radio band or type of radio broadcast.',
      ],
      'Geography': [
        'Name a bay on the coast of Ireland.',
        'Name a type of settlement.',
        'Name a country in Asia.',
        'Name a country where English is an official language.',
        'Name a country in the Middle East.',
      ],
      'History': [
        'Name a British Prime Minister who took office between 1997 and 2024.',
        'Name a country that fought in the Vietnam War.',
        'Name a ruler or leader known as "the Great".',
        'Name a political party that has been in government in the Republic of Ireland since 1922.',
        'Name a town or city in Ireland founded or developed by the Vikings.',
      ],
      'English': [
        'Name a character in the Twilight books.',
        'Name a character created by Beatrix Potter.',
        'Name a character in Charlie and the Chocolate Factory.',
        'Name a character in The Wizard of Oz.',
        'Name a character in Oliver Twist by Charles Dickens.',
      ],
      'Maths': [
        'Name a multiple of 5 up to 100, in words.',
        'Name a unit fraction in words, such as a half or a quarter.',
        'Name a number of sides that a polygon can have, from 3 to 20, in words.',
        'Name a multiple of 3 up to 60, in words.',
        'Name a word or phrase that tells you to multiply or divide in a word problem.',
      ],
      'Home Economics': [
        'Name a way of cooking or serving potatoes.',
        'Name a type of nut.',
        'Name a type of fabric.',
        'Name a type of bread.',
        'Name a cut of beef.',
      ],
      'PE': [
        'Name a country that played at the 2023 Rugby World Cup.',
        'Name a skill in basketball.',
        'Name a type of aerobic (cardio) exercise.',
        'Name a country that played at the 2024 European Championship (Euro 2024).',
        'Name a Grand Slam tennis tournament, or a city that hosts one.',
      ],
      'Art': [
        'Name a Pixar film.',
        'Name a genre of painting.',
        'Name a famous castle.',
        'Name a famous painting.',
        'Name a part of a picture\'s composition.',
      ],
      'French': [
        'Name a farm animal in French.',
        'Name a place in a school in French.',
        'Name a type of TV programme in French.',
        'Name a language in French.',
        'Name a continent in French.',
      ],
      'Irish': [
        'Name an organ of the body in Irish.',
        'Name a unit of time or a part of the day in Irish.',
        'Name a dairy product in Irish.',
        'Name something you would find in a bathroom, in Irish.',
        'Name a personal number in Irish, used for counting people, from 2 to 10 (like beirt).',
      ],
      'Spanish': [
        'Name a material in Spanish.',
        'Name a place in a school in Spanish.',
        'Name a shape in Spanish.',
        'Name an electrical gadget or appliance in Spanish.',
        'Name a feeling or emotion in Spanish.',
      ],
      'Accounting': [
        'Name a heading in an FRS 1 cash flow statement.',
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
        'Name one of the six types of error that leave the trial balance agreeing.',
        'Name an accounting concept or convention on the Leaving Cert course.',
        'Name a book of first entry.',
      ],
    },
    '2026-12-17': {
      'Biology': [
        'Name a biome or major type of habitat on Earth.',
        'Name a mollusc.',
        'Name a part of a fish.',
        'Name a farm animal.',
        'Name a disease caused by bacteria.',
      ],
      'Chemistry': [
        'Name an element whose name begins with C.',
        'Name a hazard warning symbol used on chemical containers.',
        'Name a substance in the kitchen that is acidic.',
        'Name a poisonous gas.',
        'Name a named group of elements in the periodic table.',
      ],
      'Physics': [
        'Name a type of light bulb or lamp.',
        'Name a type of cable or connector used with electronic devices.',
        'Name a household appliance that has an electric heating element.',
        'Name a wireless technology.',
        'Name a part of a car.',
      ],
      'Geography': [
        'Name an independent country in the Caribbean.',
        'Name a country that the equator passes through.',
        'Name a country that begins with the letter B.',
        'Name a type of natural hazard.',
        'Name an Irish county with a coastline.',
      ],
      'History': [
        'Name a country that fought in the Korean War.',
        'Name a god or goddess of ancient Egypt.',
        'Name an epidemic or pandemic from history.',
        'Name a country that fought in the Pacific War of World War II.',
        'Name a city-state of ancient Greece.',
      ],
      'English': [
        'Name a Hogwarts professor in the Harry Potter books.',
        'Name a type of composition you can be asked to write in Leaving Cert English Paper 1.',
        'Name a character in Animal Farm.',
        'Name a character in Alice\'s Adventures in Wonderland.',
        'Name a children\'s book by Jacqueline Wilson.',
      ],
      'Maths': [
        'Name a possible total when two ordinary dice are rolled, in words.',
        'Name a shape you might see on a road sign or a national flag.',
        'Name a multiple of 12 up to 144, in words.',
        'Name a word or phrase that tells you to subtract in a word problem.',
        'Name a card value in a standard pack of playing cards.',
      ],
      'Home Economics': [
        'Name a type of meat.',
        'Name a spice.',
        'Name a kitchen utensil.',
        'Name an electrical appliance found in a kitchen.',
        'Name a type of rice.',
      ],
      'PE': [
        'Name a sport in which the ball is kicked.',
        'Name an event at a primary school sports day.',
        'Name a water sport.',
        'Name a team in Formula 1 in 2025.',
        'Name a Formula 1 driver who raced in 2025.',
      ],
      'Art': [
        'Name a famous painter.',
        'Name a famous landmark in Rome.',
        'Name a material used to construct buildings.',
        'Name a Disney princess.',
        'Name a famous landmark in London.',
      ],
      'French': [
        'Name a European country in French.',
        'Name a type of holiday accommodation in French.',
        'Name a type of film in French.',
        'Name a bird in French.',
        'Name an item of technology in French.',
      ],
      'Irish': [
        'Name an electronic device in Irish.',
        'Name a form of the verb bí in the present tense with a pronoun (like táim).',
        'Name a part of a plant or tree in Irish.',
        'Name a fruit in Irish.',
        'Name a planet of the solar system in Irish.',
      ],
      'Spanish': [
        'Name a multiple of ten from 10 to 100 in Spanish.',
        'Name a compass point in Spanish.',
        'Name an item of cutlery, crockery or tableware in Spanish.',
        'Name a drink in Spanish.',
        'Name a pet in Spanish.',
      ],
      'Accounting': [
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
        'Name a heading in an FRS 1 cash flow statement.',
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
        'Name one of the six types of error that leave the trial balance agreeing.',
      ],
    },
    '2026-12-18': {
      'Biology': [
        'Name a snake.',
        'Name a freshwater fish found in Irish rivers or lakes.',
        'Name a method of contraception.',
        'Name a fungus.',
        'Name a bird commonly seen in an Irish garden.',
      ],
      'Chemistry': [
        'Name a metal.',
        'Name an element whose name begins with T.',
        'Name a gemstone.',
        'Name a metal used in coins or jewellery.',
        'Name a pollutant in car exhaust fumes.',
      ],
      'Physics': [
        'Name a unit of power.',
        'Name a physical quantity (something you can measure, like mass).',
        'Name a part of an aeroplane.',
        'Name a part of a rocket.',
        'Name a use of satellites.',
      ],
      'Geography': [
        'Name a country in North Africa.',
        'Name a famous lake in the world.',
        'Name a part or feature of a volcano.',
        'Name an official language of the European Union.',
        'Name one of the 30 largest cities in the United States.',
      ],
      'History': [
        'Name a battle of World War I on the Western Front.',
        'Name one of the eleven countries that adopted the euro in 1999.',
        'Name a European country that held colonies in Africa in 1914.',
        'Name a country that Germany invaded between September 1939 and December 1941.',
        'Name a royal house or dynasty that ruled England or Britain.',
      ],
      'English': [
        'Name a book by Dr. Seuss.',
        'Name a genre of fiction.',
        'Name a children\'s book by David Walliams.',
        'Name a title character in a Shakespeare play.',
        'Name one of the nine members of the Fellowship of the Ring.',
      ],
      'Maths': [
        'Name a multiple of 15 up to 300, in words.',
        'Name a multiple of 9 up to 108, in words.',
        'Name a percentage from 5 to 100 that is a multiple of 5, in words.',
        'Name a word that describes where something is, such as above or below.',
        'Name a word or phrase that describes how likely an event is.',
      ],
      'Home Economics': [
        'Name a berry.',
        'Name a pasta sauce.',
        'Name a type of pasta.',
        'Name a part of an egg.',
        'Name a type of floor covering.',
      ],
      'PE': [
        'Name a team in the United Rugby Championship.',
        'Name a shot in tennis.',
        'Name a type of exercise class offered at a gym.',
        'Name a sport that has the word "ball" in its name.',
        'Name a piece of equipment used in athletics.',
      ],
      'Art': [
        'Name an art movement.',
        'Name a colour on the colour wheel.',
        'Name a type of line used in drawing.',
        'Name a form of visual art.',
        'Name a famous landmark in Paris.',
      ],
      'French': [
        'Name a place or building in a town in French (not a shop).',
        'Name a minibeast in French (insect, spider, snail or worm).',
        'Name a reflexive verb of daily routine in French (infinitive).',
        'Name a French article (definite, indefinite or partitive).',
        'Name a sea creature in French.',
      ],
      'Irish': [
        'Name a bird in Irish.',
        'Name a shop or building you would find in a town, in Irish.',
        'Name a musical instrument in Irish.',
        'Name a mammal that lives wild in Ireland, in Irish.',
        'Name a member of the family in Irish.',
      ],
      'Spanish': [
        'Name a European country in Spanish.',
        'Name a Spanish festival or celebration.',
        'Name a bathroom item or toiletry in Spanish.',
        'Name a sea creature in Spanish.',
        'Name a feature of the landscape in Spanish.',
      ],
      'Accounting': [
        'Name an accounting concept or convention on the Leaving Cert course.',
        'Name a book of first entry.',
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
        'Name a heading in an FRS 1 cash flow statement.',
      ],
    },
    '2026-12-19': {
      'Biology': [
        'Name a dinosaur.',
        'Name a type of whale.',
        'Name a member of the dog family.',
        'Name a tree that is native to Ireland.',
        'Name a part of a bird\'s body.',
      ],
      'Chemistry': [
        'Name an element whose name begins with a vowel.',
        'Name an element that is a gas at room temperature.',
        'Name an acid found in food, drink or the human body.',
        'Name a fuel used in vehicles.',
        'Name a material used to make a kitchen pot, pan or cutlery.',
      ],
      'Physics': [
        'Name a state of matter.',
        'Name a part of a guitar.',
        'Name a gauge or warning light on a car dashboard.',
        'Name a type of engine or motor.',
        'Name a safety feature of a car that reduces injury in a crash or helps avoid one.',
      ],
      'Geography': [
        'Name a major river of the world.',
        'Name an airport in Ireland.',
        'Name a biome or type of natural vegetation region.',
        'Name a city in the United Kingdom.',
        'Name a country that begins with the letter A.',
      ],
      'History': [
        'Name someone who has been President of South Africa since 1994.',
        'Name a god or goddess of ancient Greece.',
        'Name a member of the Commonwealth of Nations.',
        'Name a United States president who died in office.',
        'Name a weapon used in medieval warfare.',
      ],
      'English': [
        'Name a character in The Hobbit.',
        'Name a magical creature in the Harry Potter books.',
        'Name a character in Winnie-the-Pooh.',
        'Name a character in The Jungle Book.',
        'Name a character in Beauty and the Beast.',
      ],
      'Maths': [
        'Name a unit of digital information.',
        'Name an imperial unit of measurement.',
        'Name a word for a set number of things, such as a pair or a dozen.',
        'Name an odd number from 1 to 39, in words.',
        'Name a unit of time.',
      ],
      'Home Economics': [
        'Name a type of fastening used on clothing.',
        'Name a type of tea.',
        'Name a type of offal.',
        'Name an item of cutlery or crockery.',
        'Name a salad leaf.',
      ],
      'PE': [
        'Name a surface that a sport can be played on.',
        'Name a country that played at the 2023 FIFA Women\'s World Cup.',
        'Name a joint in the human body.',
        'Name a country that played at the 2022 FIFA World Cup in Qatar.',
        'Name a martial art or combat sport.',
      ],
      'Art': [
        'Name a type of camera shot (in photography or film).',
        'Name a famous landmark in New York City.',
        'Name an animation studio.',
        'Name an architectural style.',
        'Name a piece of software used for drawing, design or photo editing.',
      ],
      'French': [
        'Name a job in French.',
        'Name a meal in French.',
        'Name a unit of time in French.',
        'Name a present-tense form of aller.',
        'Name a drink in French.',
      ],
      'Irish': [
        'Name one of the five ancient provinces of Ireland in Irish (including Meath).',
        'Name a flower in Irish.',
        'Name a pet in Irish.',
        'Name an appliance you would find in a kitchen, in Irish.',
        'Name a number from 11 to 20 in Irish (counting).',
      ],
      'Spanish': [
        'Name a unit of time in Spanish.',
        'Name a number from 16 to 30 in Spanish.',
        'Name a piece of furniture in Spanish.',
        'Name a present-tense form of the verb hablar.',
        'Name an illness or health complaint in Spanish.',
      ],
      'Accounting': [
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
        'Name one of the six types of error that leave the trial balance agreeing.',
        'Name an accounting concept or convention on the Leaving Cert course.',
        'Name a book of first entry.',
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
      ],
    },
    '2026-12-20': {
      'Biology': [
        'Name a mineral needed in the human diet.',
        'Name a conifer or evergreen tree.',
        'Name a primate.',
        'Name an insect.',
        'Name a type of deer.',
      ],
      'Chemistry': [
        'Name a substance in the home that is alkaline.',
        'Name an element whose name ends in -ium.',
        'Name a type of variable in an experiment.',
        'Name a compound that is a gas at room temperature.',
        'Name a gas used in everyday life.',
      ],
      'Physics': [
        'Name a device that supplies electrical energy.',
        'Name a national space agency.',
        'Name a type of screen or display technology.',
        'Name a type of power station.',
        'Name a part of a smartphone.',
      ],
      'Geography': [
        'Name a mineral or ore that is mined.',
        'Name a desert.',
        'Name a river in Ireland.',
        'Name an island off the coast of Ireland.',
        'Name a volcano.',
      ],
      'History': [
        'Name a god or goddess of ancient Rome.',
        'Name a crisis, conflict or major event of the Cold War.',
        'Name a country that large numbers of Irish people emigrated to in the 19th or 20th century.',
        'Name a leader or figure of the US Civil Rights Movement.',
        'Name a paramilitary organisation active during the Troubles in Northern Ireland.',
      ],
      'English': [
        'Name a character in The Little Mermaid.',
        'Name a book by Roald Dahl.',
        'Name a character in Peter Pan.',
        'Name one of the seven Chronicles of Narnia books.',
        'Name a character in The Chronicles of Narnia.',
      ],
      'Maths': [
        'Name a mathematical symbol, in words.',
        'Name an instrument used for measuring.',
        'Name a place value in a number, such as units or tens.',
        'Name a word or phrase that tells you to add in a word problem.',
        'Name a phrase used when telling the time.',
      ],
      'Home Economics': [
        'Name a condiment or table sauce.',
        'Name a piece of furniture.',
        'Name a root vegetable.',
        'Name a household bill.',
        'Name a type of flour.',
      ],
      'PE': [
        'Name a piece of equipment found in a gym.',
        'Name a sport in which players try to score goals.',
        'Name a team sport played on a grass pitch.',
        'Name a type of ball used in sport.',
        'Name a type of footwear worn for sport.',
      ],
      'Art': [
        'Name one of the New Seven Wonders of the World.',
        'Name a famous museum or art gallery.',
        'Name a famous bridge.',
        'Name a type of sculpture or three-dimensional artwork.',
        'Name a famous palace.',
      ],
      'French': [
        'Name a compass direction in French.',
        'Name a number from 21 to 30, in French.',
        'Name a musical instrument in French.',
        'Name a hobby or free-time activity in French.',
        'Name a pastry or bakery item in French.',
      ],
      'Irish': [
        'Name an item of tableware or kitchenware in Irish.',
        'Name a festival or special day in Irish.',
        'Name a type of meat in Irish.',
        'Name one of the five senses in Irish.',
        'Name a country in Asia in Irish.',
      ],
      'Spanish': [
        'Name a musical instrument in Spanish.',
        'Name an insect or minibeast in Spanish.',
        'Name a planet in the Solar System in Spanish.',
        'Name a nationality in Spanish.',
        'Name a country in South America where Spanish is an official language.',
      ],
      'Accounting': [
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
        'Name a heading in an FRS 1 cash flow statement.',
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
        'Name one of the six types of error that leave the trial balance agreeing.',
        'Name an accounting concept or convention on the Leaving Cert course.',
      ],
    },
    '2026-12-21': {
      'Biology': [
        'Name a bird that cannot fly.',
        'Name a type of shark.',
        'Name a bird of prey.',
        'Name a mammal native to Africa.',
        'Name a crustacean.',
      ],
      'Chemistry': [
        'Name a property of metals.',
        'Name a compound by its everyday name.',
        'Name a flammable gas.',
        'Name a sign that a chemical reaction has taken place.',
        'Name an element whose name begins with M.',
      ],
      'Physics': [
        'Name a colour used in the resistor colour code.',
        'Name a part of a torch.',
        'Name a medical imaging technique.',
        'Name a part of a bicycle.',
        'Name a particle found in an atom.',
      ],
      'Geography': [
        'Name a country in Europe.',
        'Name a lake or lough in Ireland.',
        'Name a famous mountain.',
        'Name a country in Southeast Asia.',
        'Name a country that begins with the letter S.',
      ],
      'History': [
        'Name a country in Africa that was once a British colony.',
        'Name a type of person in medieval society.',
        'Name a piece of armour worn by a medieval knight.',
        'Name a weapon or military vehicle used in World War I.',
        'Name a part of a medieval castle.',
      ],
      'English': [
        'Name a character in Pinocchio.',
        'Name a children\'s book by Julia Donaldson.',
        'Name a Disney film based on a book, story or fairy tale.',
        'Name a children\'s book by Michael Morpurgo.',
        'Name a character in the Sherlock Holmes stories.',
      ],
      'Maths': [
        'Name a main point of the compass, such as north or south-east.',
        'Name an angle size in degrees that is a multiple of 10 up to 180, in words.',
        'Name a word for how often something happens at regular intervals, such as daily.',
        'Name a word for a multiple, such as double or triple.',
        'Name a multiple of 4 up to 80, in words.',
      ],
      'Home Economics': [
        'Name a type of sugar.',
        'Name a piece of sewing equipment.',
        'Name a stone fruit (a fruit with a stone in the middle).',
        'Name a dairy product.',
        'Name a type of meal or mealtime.',
      ],
      'PE': [
        'Name a country that played at the 2025 Women\'s European Championship (Women\'s Euro 2025).',
        'Name a skill in Gaelic football.',
        'Name a club in the Premier League in 2025-26.',
        'Name a piece of swimming equipment.',
        'Name a skill in soccer.',
      ],
      'Art': [
        'Name a famous skyscraper or tower.',
        'Name one of the twelve apostles shown in Leonardo\'s The Last Supper.',
        'Name a famous cathedral or church.',
        'Name a part of a paintbrush.',
        'Name a material used for drawing.',
      ],
      'French': [
        'Name a shape in French.',
        'Name a nationality in French (masculine form).',
        'Name a household appliance or gadget in French.',
        'Name a famous landmark or tourist attraction in France, in French.',
        'Name a festival or holiday celebrated in France, in French.',
      ],
      'Irish': [
        'Name something you would carry in your schoolbag or pencil case, in Irish.',
        'Name a meal or mealtime in Irish.',
        'Name a metal in Irish.',
        'Name a piece of furniture in Irish.',
        'Name a unit of length, weight or volume in Irish.',
      ],
      'Spanish': [
        'Name a type of meat or fish in Spanish.',
        'Name a type of home or dwelling in Spanish.',
        'Name an accessory or item of jewellery in Spanish.',
        'Name a time of day in Spanish.',
        'Name a bird in Spanish.',
      ],
      'Accounting': [
        'Name a book of first entry.',
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
        'Name a heading in an FRS 1 cash flow statement.',
        'Name an investment (shareholder) ratio on the Leaving Cert course.',
      ],
    },
    '2026-12-22': {
      'Biology': [
        'Name a marsupial.',
        'Name a body fluid.',
        'Name a part of the human leg or foot.',
        'Name a part of a tree.',
        'Name a member of the cat family.',
      ],
      'Chemistry': [
        'Name a type of fire extinguisher.',
        'Name a physical property of a substance.',
        'Name a colour that universal indicator can turn.',
        'Name an element whose name begins with A.',
        'Name a chemical you would find in a household cleaning cupboard.',
      ],
      'Physics': [
        'Name an optical instrument.',
        'Name a type or size of battery.',
        'Name a device that measures time.',
        'Name a vehicle that travels on water.',
        'Name a way to reduce friction.',
      ],
      'Geography': [
        'Name an element of the weather.',
        'Name a country with only red, white and blue on its flag.',
        'Name an island in the Mediterranean Sea.',
        'Name a peninsula in the world.',
        'Name a country in Oceania.',
      ],
      'History': [
        'Name an ancient civilisation.',
        'Name an agreement or declaration of the Northern Ireland peace process between 1973 and 2007.',
        'Name a city-state of Renaissance Italy.',
        'Name a famous Roman building or structure.',
        'Name a Labour Party Prime Minister of the United Kingdom.',
      ],
      'English': [
        'Name a character in The Hunger Games books.',
        'Name a student at Hogwarts in the Harry Potter books.',
        'Name a character in Cinderella.',
        'Name a series of children\'s books by Enid Blyton.',
        'Name a verb tense in English.',
      ],
      'Maths': [
        'Name an even number from 2 to 40, in words.',
        'Name a metric prefix.',
        'Name a number on the face of an ordinary clock, in words.',
        'Name a number from one to twenty, in words.',
        'Name a multiple of 25 up to 500, in words.',
      ],
      'Home Economics': [
        'Name a traditional Irish dish or food.',
        'Name a room in a house.',
        'Name a type of cake.',
        'Name a way of cooking an egg.',
        'Name an item that belongs in a first aid kit.',
      ],
      'PE': [
        'Name a skill in hurling.',
        'Name a bodyweight exercise (one that needs no equipment).',
        'Name a sport played on a court.',
        'Name a marking on a soccer pitch.',
        'Name a piece of protective equipment worn in sport.',
      ],
      'Art': [
        'Name a work by the street artist Banksy.',
        'Name a tool or piece of equipment found in an art room.',
        'Name a type of pattern or print on fabric.',
        'Name a genre of photography.',
        'Name a painting by Vincent van Gogh.',
      ],
      'French': [
        'Name a type of music in French.',
        'Name a type of home in French.',
        'Name a country where French is an official language, in French.',
        'Name a country in North or South America, in French.',
        'Name a wild animal in French that you might see on safari.',
      ],
      'Irish': [
        'Name a minibeast (small creature such as an insect) in Irish.',
        'Name a European country in Irish.',
        'Name a fraction in Irish.',
        'Name a language in Irish.',
        'Name a country in North or South America in Irish.',
      ],
      'Spanish': [
        'Name a greeting, farewell or polite phrase in Spanish.',
        'Name a job or profession in Spanish.',
        'Name a flower in Spanish.',
        'Name a free-time activity in Spanish.',
        'Name a multiple of one hundred from 200 to 1000 in Spanish.',
      ],
      'Accounting': [
        'Name one of the six types of error that leave the trial balance agreeing.',
        'Name an accounting concept or convention on the Leaving Cert course.',
        'Name a book of first entry.',
        'Name a liquidity or working capital ratio on the Leaving Cert course.',
        'Name one of the five groups of accounting ratios on the Leaving Cert course.',
      ],
    },
  };
  // SCHEDULE:end

  // The day's five questions (bank indices) for one subject.
  function questionsFor(d, subject) {
    var day = dayKey(d), fixed = SCHEDULE[day] && SCHEDULE[day][subject];
    if (!fixed) return rotation(day, subject);
    return fixed.map(function (text) {
      for (var i = 0; i < BANK.length; i++) if (BANK[i].q === text) return i;
      throw new Error('Scheduled question not in the bank: ' + text);
    });
  }

  global.DAILY_GAME = {
    BANK: BANK, SUBJECTS: SUBJECTS, SCHEDULE: SCHEDULE, TIER_NAMES: TIER_NAMES, TIER_POINTS: TIER_POINTS, TREEHOUSE_AT: TREEHOUSE_AT, PER_DAY: PER_DAY,
    key: key, keyFor: keyFor, match: match, score: score, climbTotal: climbTotal, dayKey: dayKey, dayNumber: dayNumber, msToNextDay: msToNextDay, rotation: rotation, questionsFor: questionsFor, rng: rng
  };
})(typeof window !== 'undefined' ? window : globalThis);
