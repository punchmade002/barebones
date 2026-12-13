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
      ['creditors payment period', 3, ['creditors collection period', 'creditors period', 'period of credit received from creditors', 'creditor days']]] }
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
        'Name a type of habitat studied in Irish ecological fieldwork.',
        'Name a scientist who contributed to the discovery of the structure of DNA.',
        'Name a non-specific (first-line) defence of the human body against pathogens.',
        'Name a type of plant growth response to a stimulus.',
        'Name a structure that protects or nourishes a developing foetus.',
      ],
      'Chemistry': [
        'Name a way of removing hardness from water.',
        'Name an ion that has the same electron arrangement as an argon atom.',
        'Name a metal that is extracted from its ore by electrolysis.',
        'Name a factor that affects the rate of a chemical reaction.',
        'Name a process used in an oil refinery.',
      ],
      'Physics': [
        'Name a word used to describe the nature or size of an image formed by a mirror or lens.',
        'Name a lepton.',
        'Name a material used to shield against radiation.',
        'Name a type of thermometer.',
        'Name a term or quantity used in the photoelectric effect.',
      ],
      'Geography': [
        'Name an institution of the European Union.',
        'Name a country that was once a republic of the Soviet Union.',
        'Name a landlocked county in the Republic of Ireland.',
        'Name a country in Southeast Asia.',
        'Name a country that borders Iran.',
      ],
      'History': [
        'Name a country that Germany invaded between September 1939 and December 1941.',
        'Name a Labour Party Prime Minister of the United Kingdom.',
        'Name a treaty on which the European Communities or European Union were founded or reformed.',
        'Name someone who has been President of the French Fifth Republic.',
        'Name a territory that Nazi Germany remilitarised, annexed or occupied between 1936 and March 1939.',
      ],
      'English': [
        'Name a character in The Merchant of Venice.',
        'Name a story in Dubliners by James Joyce.',
        'Name a character in Antigone by Sophocles.',
        'Name a character in Translations by Brian Friel.',
        'Name a place Gulliver visits in Gulliver\'s Travels.',
      ],
      'Maths': [
        'Name one of the five strands of the Leaving Cert Maths syllabus.',
        'Name a unit of volume or capacity.',
        'Name a pair of angles formed when a line crosses two parallel lines, or on a straight line.',
        'Name a unit of time.',
        'Name a type of symmetry.',
      ],
      'Home Economics': [
        'Name an element of design.',
        'Name a form of saving or investment.',
        'Name an Irish Act of law that protects consumers.',
        'Name a way of thickening a sauce.',
        'Name a tax or deduction paid by consumers in Ireland.',
      ],
      'PE': [
        'Name a shot in badminton.',
        'Name a colour on a standard archery target.',
        'Name an anatomical directional term.',
        'Name a word or number called when scoring points within a game of tennis.',
        'Name a way of scoring in American football.',
      ],
      'Art': [
        'Name one of the nine central scenes from Genesis on Michelangelo\'s Sistine Chapel ceiling.',
        'Name a figure in Botticelli\'s Primavera.',
        'Name a sculpture by Auguste Rodin.',
        'Name one of the five surviving paintings of Pieter Bruegel the Elder\'s Months series.',
        'Name a part of a classical Greek temple such as the Parthenon.',
      ],
      'French': [
        'Name a number from 21 to 30, in French.',
        'Name a French stressed (disjunctive) pronoun.',
        'Name a mountain range in France.',
        'Name a meal in French.',
        'Name a drink in French.',
      ],
      'Irish': [
        'Name a form of the preposition "chuig" with a pronoun (like chugam).',
        'Name one of the 11 conditional mood (sé/sí) forms of the irregular verbs in Irish (like bheadh).',
        'Name a continent in Irish.',
        'Name one of the common prescribed prose pieces (including the film) on the Leaving Cert Irish course.',
        'Name a part of speech in Irish (like briathar).',
      ],
      'Spanish': [
        'Name a piece of furniture in Spanish.',
        'Name a number from 16 to 30 in Spanish.',
        'Name a musical instrument in Spanish.',
        'Name a present-tense form of the verb jugar.',
        'Name one of the Canary Islands.',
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
        'Name a class of vertebrate animal.',
        'Name a mineral needed in the human diet.',
        'Name an abiotic factor of an ecosystem.',
        'Name a tissue or cell layer found in a plant stem or root.',
        'Name a technique used in biotechnology or genetic engineering.',
      ],
      'Chemistry': [
        'Name a pollutant in car exhaust fumes.',
        'Name a type of radiation or particle emitted in radioactive decay.',
        'Name an oxidising agent.',
        'Name a test or reagent used to identify a gas.',
        'Name a part of a galvanic (voltaic) cell.',
      ],
      'Physics': [
        'Name a part of the electricity transmission system (national grid).',
        'Name a NASA space shuttle orbiter.',
        'Name a feature of a vacuum flask that reduces heat transfer.',
        'Name a device that works by electromagnetic induction.',
        'Name a device or system that harnesses solar energy.',
      ],
      'Geography': [
        'Name a range of fold mountains.',
        'Name a sea that borders Europe.',
        'Name a country in Oceania.',
        'Name a major tectonic plate.',
        'Name the capital city of a G7 country.',
      ],
      'History': [
        'Name a European country that is a monarchy today.',
        'Name a political club or faction of the French Revolution.',
        'Name a political party or faction active in Russia in 1917.',
        'Name someone who has been President of Germany since 1949.',
        'Name someone who has been President of South Africa since 1994.',
      ],
      'English': [
        'Name a character in Emma by Jane Austen.',
        'Name a character in Persuasion by Jane Austen.',
        'Name a character in Dancing at Lughnasa.',
        'Name a character in To Kill a Mockingbird.',
        'Name a play by Christopher Marlowe.',
      ],
      'Maths': [
        'Name a method of mathematical proof.',
        'Name a polygon with 13 to 20 sides.',
        'Name a number base that has its own name.',
        'Name a euro banknote.',
        'Name a type of mean.',
      ],
      'Home Economics': [
        'Name a piece of information that must appear on a food label.',
        'Name one of the five French mother sauces.',
        'Name a shellfish.',
        'Name a type of colour scheme.',
        'Name a principle of design.',
      ],
      'PE': [
        'Name an event in the women\'s heptathlon.',
        'Name a country that has won the men\'s Cricket World Cup.',
        'Name a part of a golf course.',
        'Name a type of extra in cricket.',
        'Name a country that has won the FIFA Women\'s World Cup.',
      ],
      'Art': [
        'Name one of John Constable\'s six great canvases ("six-footers") of the Stour valley.',
        'Name one of Johannes Itten\'s seven kinds of colour contrast.',
        'Name one of the five sibyls painted by Michelangelo on the Sistine Chapel ceiling.',
        'Name a subject of one of Claude Monet\'s famous series of paintings.',
        'Name one of Le Corbusier\'s Five Points of a New Architecture.',
      ],
      'French': [
        'Name a present-tense form of dire.',
        'Name a French reflexive pronoun.',
        'Name a French article (definite, indefinite or partitive).',
        'Name a conditional form of être.',
        'Name a present-tense form of vendre.',
      ],
      'Irish': [
        'Name one of the five ancient provinces of Ireland in Irish (including Meath).',
        'Name a sé/sí form of the verb abair (past, present, future, habitual past or conditional), like dúirt.',
        'Name a sé/sí form of the verb téigh (past, present, future, habitual past or conditional), like chuaigh.',
        'Name one of the authors of the five short stories from Bláth na dTulach on the Higher Level Leaving Cert Irish course.',
        'Name a personal number in Irish, used for counting people, from 2 to 10 (like beirt).',
      ],
      'Spanish': [
        'Name a province of Andalusia in Spain.',
        'Name a multiple of ten from 10 to 100 in Spanish.',
        'Name a present-tense form of the verb dar.',
        'Name a present-tense form of the verb vivir.',
        'Name a country in South America where Spanish is an official language.',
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
        'Name a way in which seeds or fruits are dispersed.',
        'Name a factor that affects the rate of transpiration.',
        'Name a factor that affects the rate of an enzyme-controlled reaction.',
        'Name a part of the human female reproductive system.',
        'Name a source of genetic variation in a species.',
      ],
      'Chemistry': [
        'Name a way of preventing iron from rusting.',
        'Name an alkali.',
        'Name a stage in the treatment of drinking water.',
        'Name a hydrogen halide.',
        'Name an industrial process named after a scientist.',
      ],
      'Physics': [
        'Name a semiconductor material.',
        'Name a term used to describe a curved mirror.',
        'Name a scientist who proposed or developed a model of the atom.',
        'Name a national space agency.',
        'Name one of the five largest moons of Uranus.',
      ],
      'Geography': [
        'Name one of the five original BRICS countries.',
        'Name a layer of the Earth.',
        'Name a landform created by coastal deposition.',
        'Name a country in North Africa.',
        'Name a landform created by river erosion.',
      ],
      'History': [
        'Name a founding member of SEATO (the South-East Asia Treaty Organization).',
        'Name a party that won seats in the 2022 Northern Ireland Assembly election.',
        'Name someone who served as Prime Minister of Northern Ireland between 1921 and 1972.',
        'Name a conference held by Allied leaders during World War II.',
        'Name a European country that held colonies in Africa in 1914.',
      ],
      'English': [
        'Name a novel by Thomas Hardy.',
        'Name a character in Wuthering Heights.',
        'Name a character in Frankenstein.',
        'Name a poetry collection by W.B. Yeats.',
        'Name a character in The Playboy of the Western World.',
      ],
      'Maths': [
        'Name a special line in a triangle.',
        'Name a month of the year that has 31 days.',
        'Name an ordinal number from first to tenth.',
        'Name an item found in a standard geometry set.',
        'Name one of the steps in the order of operations (BIDMAS or BODMAS).',
      ],
      'Home Economics': [
        'Name a type of seam used in sewing.',
        'Name a reflex present in a newborn baby.',
        'Name a part of an egg.',
        'Name a part of a three-pin electrical plug.',
        'Name a nutrient deficiency disease or condition.',
      ],
      'PE': [
        'Name a way of restarting play in rugby union.',
        'Name a team in the Munster Senior Football Championship.',
        'Name a team in the Leinster Senior Football Championship.',
        'Name a way of restarting play in soccer.',
        'Name a type of golf club.',
      ],
      'Art': [
        'Name a type of Bronze Age gold ornament found in Ireland.',
        'Name a term connected with fresco painting.',
        'Name a type of colour harmony (colour scheme).',
        'Name a leading figure of the Italian Futurist movement.',
        'Name one of the named periods or phases of Picasso\'s career.',
      ],
      'French': [
        'Name a French coordinating conjunction from the mnemonic "mais ou et donc or ni car".',
        'Name a present-tense form of devoir.',
        'Name a French possessive pronoun (masculine singular).',
        'Name a piece of furniture in French.',
        'Name a French indirect object pronoun.',
      ],
      'Irish': [
        'Name one of the poets of the five common prescribed poems on the Leaving Cert Irish course.',
        'Name a sé/sí form of the verb tar (past, present, future, habitual past or conditional), like tháinig.',
        'Name a form of the preposition "de" with a pronoun (like díom).',
        'Name a form of the preposition "trí" with a pronoun (like tríom).',
        'Name one of the 11 past tense muid forms of the irregular verbs in Irish (like bhíomar).',
      ],
      'Spanish': [
        'Name a present-tense form of the verb decir.',
        'Name a present subjunctive form of the verb ser.',
        'Name a Spanish reflexive pronoun.',
        'Name a present-tense form of the verb querer.',
        'Name a present-tense form of the verb venir.',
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
        'Name a shape or arrangement of bacterial cells.',
        'Name an organ or surface used for gas exchange in animals.',
        'Name a hormone made by a gland other than the pituitary.',
        'Name a part of a human tooth.',
        'Name a nutrient or mineral element that a green plant needs from the soil.',
      ],
      'Chemistry': [
        'Name a hydride of a Period 2 element (lithium to fluorine).',
        'Name a component of natural gas.',
        'Name a scientist who has a gas law or gas principle named after them.',
        'Name a scientist who contributed to a theory of acids and bases.',
        'Name a scientist who contributed to the development of the periodic table.',
      ],
      'Physics': [
        'Name a quantity used to describe a wave.',
        'Name a detector of ionising radiation.',
        'Name a type of orbit used by artificial satellites.',
        'Name a space station that has orbited Earth.',
        'Name a class of subatomic particle in particle physics.',
      ],
      'Geography': [
        'Name a country that borders Kenya.',
        'Name an ocean current.',
        'Name a form of precipitation.',
        'Name a gas in the Earth\'s atmosphere.',
        'Name an instrument used to measure weather.',
      ],
      'History': [
        'Name one of the six principal organs of the United Nations.',
        'Name one of the seven traditional kings of Rome.',
        'Name a member of the G20.',
        'Name a founding member of OPEC.',
        'Name a British Prime Minister who took office between 1997 and 2024.',
      ],
      'English': [
        'Name a character in A Doll\'s House.',
        'Name a character in Death of a Salesman.',
        'Name a boy in Lord of the Flies.',
        'Name a character in Jane Eyre.',
        'Name a character in Nineteen Eighty-Four.',
      ],
      'Maths': [
        'Name a month of the year that has fewer than 31 days.',
        'Name a large number word bigger than a thousand.',
        'Name a euro coin.',
        'Name a word used to describe correlation between two variables.',
        'Name a Greek number prefix used in the name of a polygon with 3 to 12 sides.',
      ],
      'Home Economics': [
        'Name an area of child development.',
        'Name a method of making cakes.',
        'Name a body or agency in Ireland that protects or informs consumers.',
        'Name a part of a washing machine.',
        'Name a type of light bulb or lamp used in the home.',
      ],
      'PE': [
        'Name a part of the respiratory system.',
        'Name a bone of the upper limb or shoulder girdle.',
        'Name a trophy contested in the tiered All-Ireland senior hurling championships.',
        'Name a system of the human body.',
        'Name a position in volleyball.',
      ],
      'Art': [
        'Name a type of carved motif found on the stones of Newgrange.',
        'Name a part of a Gothic window.',
        'Name a method of forming a clay pot or object.',
        'Name one of the eight early Christian monuments of Ravenna on the UNESCO World Heritage list.',
        'Name a member of the German Expressionist group Die Brücke.',
      ],
      'French': [
        'Name a French modal verb (infinitive).',
        'Name a present-tense form of vouloir.',
        'Name a type of meat in French.',
        'Name a present-tense form of pouvoir.',
        'Name a French relative pronoun.',
      ],
      'Irish': [
        'Name a sé/sí form of the verb feic (past, present, future, habitual past or conditional), like chonaic.',
        'Name a form of the preposition "as" with a pronoun (like asam).',
        'Name a form of the preposition "roimh" with a pronoun (like romham).',
        'Name one of the five senses in Irish.',
        'Name a form of the preposition "um" with a pronoun (like umam).',
      ],
      'Spanish': [
        'Name a compass point in Spanish.',
        'Name one of the Balearic Islands.',
        'Name a time of day in Spanish.',
        'Name a job or profession in Spanish.',
        'Name a present-tense form of the verb hacer.',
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
        'Name a form of asexual reproduction.',
        'Name a method of natural vegetative propagation in plants.',
        'Name a stage in the early development of a human from fertilisation to birth.',
        'Name a type of evidence for evolution.',
        'Name a reagent or indicator used in a Leaving Cert Biology food test or experiment.',
      ],
      'Chemistry': [
        'Name a substance with a giant covalent structure.',
        'Name a part of a Bunsen burner.',
        'Name a molecular shape.',
        'Name an element that has allotropes.',
        'Name a type of isomerism.',
      ],
      'Physics': [
        'Name a thermometric property used to measure temperature.',
        'Name a law or rule of electricity and magnetism named after a scientist.',
        'Name a unit used to measure radioactivity or radiation dose.',
        'Name a defect of vision.',
        'Name a factor that increases the stopping distance of a vehicle.',
      ],
      'Geography': [
        'Name a country on the Arabian Peninsula.',
        'Name a country in Central Asia.',
        'Name a national park in Ireland.',
        'Name a country that borders Ukraine.',
        'Name a country in Central America.',
      ],
      'History': [
        'Name an agreement or declaration of the Northern Ireland peace process between 1973 and 2007.',
        'Name a major political party in Weimar Germany between 1919 and 1933.',
        'Name an alliance or agreement between European powers made between 1879 and 1907.',
        'Name a member of the First or Second Triumvirate in ancient Rome.',
        'Name someone who has led the SDLP.',
      ],
      'English': [
        'Name a novel by William Golding.',
        'Name a character in The Plough and the Stars.',
        'Name a poetry collection by Eavan Boland.',
        'Name a character in Of Mice and Men.',
        'Name a character in The Tempest.',
      ],
      'Maths': [
        'Name a condition that proves two triangles are congruent.',
        'Name a type of bracket used in maths.',
        'Name a deduction taken from gross pay on an Irish payslip.',
        'Name a three-dimensional shape with a curved surface.',
        'Name a property of addition or multiplication of numbers.',
      ],
      'Home Economics': [
        'Name a pulse.',
        'Name a category of symbol on a clothing care label.',
        'Name a type of offal.',
        'Name a type of bank account.',
        'Name a classic knife cut used in cookery.',
      ],
      'PE': [
        'Name a word that the letters of the goal-setting acronym SMART stand for.',
        'Name a bone of the cranium.',
        'Name a country that has hosted or co-hosted the men\'s Rugby World Cup.',
        'Name a way a batter can be dismissed in cricket.',
        'Name a lung volume or lung capacity.',
      ],
      'Art': [
        'Name a building or work by Filippo Brunelleschi.',
        'Name a building or monument at the monastic site of Glendalough.',
        'Name a painting by Jacques-Louis David.',
        'Name a term or material used in making stained glass.',
        'Name a stage of a clay pot between wet clay and finished ware.',
      ],
      'French': [
        'Name a future-tense form of avoir.',
        'Name a number from 80 to 89, in French.',
        'Name a present-tense form of voir.',
        'Name a BAGS adjective (beauty, age, goodness, size) that goes before the noun, in the masculine singular.',
        'Name a present-tense form of prendre.',
      ],
      'Irish': [
        'Name one of the authors of the common prescribed prose texts on the Leaving Cert Irish course.',
        'Name a planet of the solar system in Irish.',
        'Name a form of the verb bí in the present tense with a pronoun (like táim).',
        'Name one of the poets of the five additional poems recommended for Higher Level Leaving Cert Irish.',
        'Name a sé/sí form of the verb tabhair (past, present, future, habitual past or conditional), like thug.',
      ],
      'Spanish': [
        'Name a Spanish direct object pronoun.',
        'Name a multiple of one hundred from 200 to 1000 in Spanish.',
        'Name a preterite (simple past) form of the verb tener.',
        'Name a conditional-tense form of the verb poder.',
        'Name an imperfect-tense form of the verb ser.',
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
        'Name a sugar (monosaccharide or disaccharide) studied in Leaving Cert Biology.',
        'Name a major blood vessel of the human body by name.',
        'Name a type of lipid.',
        'Name a major group of plants.',
        'Name one of the six elements that make up most of the molecules of living things.',
      ],
      'Chemistry': [
        'Name an ion that has the same electron arrangement as a neon atom.',
        'Name a series of lines in the hydrogen emission spectrum.',
        'Name an oxide of nitrogen.',
        'Name an element that plants need in large amounts.',
        'Name a monomer used to make an addition polymer.',
      ],
      'Physics': [
        'Name a medical imaging technique.',
        'Name a part of a cathode ray tube or oscilloscope.',
        'Name a safety feature of a car that reduces injury in a crash or helps avoid one.',
        'Name a type of nuclear reaction.',
        'Name a rover that has landed on Mars.',
      ],
      'Geography': [
        'Name the capital city of a Southeast Asian country.',
        'Name a landform created by river deposition.',
        'Name a desert.',
        'Name an independent country in the Caribbean.',
        'Name a mountain range in Ireland.',
      ],
      'History': [
        'Name one of the ten men who died on hunger strike in the Maze Prison in 1981.',
        'Name someone who has been an Irish member of the European Commission.',
        'Name a treaty that settled World War I between 1918 and 1923.',
        'Name one of the eleven countries that adopted the euro in 1999.',
        'Name one of the eleven founding fathers of the European Union recognised by the EU.',
      ],
      'English': [
        'Name a novel by John McGahern.',
        'Name a section of T.S. Eliot\'s The Waste Land.',
        'Name one of the six Mechanicals in A Midsummer Night\'s Dream.',
        'Name a novel by Mary Shelley.',
        'Name one of the seven Chronicles of Narnia books.',
      ],
      'Maths': [
        'Name a metric prefix.',
        'Name a type of data.',
        'Name a quantity that appears in a compound interest calculation.',
        'Name a way of collecting data.',
        'Name a way of writing a probability.',
      ],
      'Home Economics': [
        'Name a source of credit available to a consumer.',
        'Name one of the Rs of sustainable waste management.',
        'Name a vegetable in the brassica family.',
        'Name a type of fastening used on clothing.',
        'Name a function of eggs in cooking.',
      ],
      'PE': [
        'Name an Olympic cycling discipline.',
        'Name a function of the skeleton.',
        'Name a position in netball.',
        'Name a continent that has hosted the Summer Olympic Games.',
        'Name a country that has won the men\'s European Championship in football.',
      ],
      'Art': [
        'Name a type of decorated page found in an illuminated Insular Gospel book.',
        'Name a building or monument on the Rock of Cashel.',
        'Name one of the twelve apostles shown in Leonardo\'s The Last Supper.',
        'Name a part of an Irish high cross.',
        'Name a category of typeface.',
      ],
      'French': [
        'Name a president of the French Fifth Republic.',
        'Name a present-tense form of finir.',
        'Name a present-tense form of faire.',
        'Name a present-tense form of avoir.',
        'Name a French demonstrative pronoun.',
      ],
      'Irish': [
        'Name an ordinal number from 11th to 20th, in Irish.',
        'Name a number from 11 to 20 in Irish (counting).',
        'Name one of the five short stories from Bláth na dTulach on the Higher Level Leaving Cert Irish course.',
        'Name one of the 11 present tense muid forms of the irregular verbs in Irish (like táimid).',
        'Name one of the 11 verbal nouns of the irregular verbs in Irish (like bheith).',
      ],
      'Spanish': [
        'Name a drink in Spanish.',
        'Name a Spanish negative word (like nada or nunca).',
        'Name a future-tense form of the verb tener.',
        'Name a preterite (simple past) form of the verb ir.',
        'Name a future-tense form of the verb ser.',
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
        'Name a type of connective tissue in the human body.',
        'Name an enzyme involved in DNA replication or protein synthesis.',
        'Name a way in which substances cross a cell membrane.',
        'Name a process in the nitrogen cycle.',
        'Name a role that an organism can play in a food web.',
      ],
      'Chemistry': [
        'Name a hazard warning symbol used on chemical containers.',
        'Name a named group of elements in the periodic table.',
        'Name a type of chemical formula.',
        'Name a type of electrochemical cell or battery.',
        'Name a metal that gives a coloured flame in a flame test.',
      ],
      'Physics': [
        'Name an optical instrument.',
        'Name a source of natural background radiation.',
        'Name one of the fundamental forces (interactions) of nature.',
        'Name a state of matter.',
        'Name a use of radioactive isotopes.',
      ],
      'Geography': [
        'Name a landform created by coastal erosion.',
        'Name one of the peninsulas of south-west Ireland.',
        'Name a type of weathering.',
        'Name a lake on the River Shannon.',
        'Name a country in South Asia.',
      ],
      'History': [
        'Name someone who has been President of Poland since 1989.',
        'Name a battle of the Persian invasions of Greece between 490 and 479 BC.',
        'Name a self-governing Dominion of the British Empire in 1926.',
        'Name someone who has led the Democratic Unionist Party.',
        'Name one of the nine countries that joined the EEC or EU between 1973 and 1995.',
      ],
      'English': [
        'Name a character in Juno and the Paycock.',
        'Name a character in Animal Farm.',
        'Name one of the odes written by John Keats.',
        'Name a novel by Kazuo Ishiguro.',
        'Name one of the nine members of the Fellowship of the Ring.',
      ],
      'Maths': [
        'Name a unit of speed.',
        'Name a form in which the equation of a line can be written.',
        'Name a way of describing the shape of a distribution.',
        'Name a word from the SOH-CAH-TOA mnemonic.',
        'Name a type of fraction.',
      ],
      'Home Economics': [
        'Name a part of a wheat grain.',
        'Name a type of family structure.',
        'Name a consumer right.',
        'Name a vaccine in the Irish childhood immunisation schedule.',
        'Name a vegetable in the onion (allium) family.',
      ],
      'PE': [
        'Name an area of activity studied in Leaving Certificate Physical Education.',
        'Name a marking on a soccer pitch.',
        'Name a discipline of Olympic aquatics.',
        'Name a part of a tennis court.',
        'Name a position on a baseball team.',
      ],
      'Art': [
        'Name a decorative motif used in early Irish (Insular) art, such as in the Book of Kells.',
        'Name an early photographic process of the 19th century.',
        'Name a part of a traditional cruciform church or cathedral plan.',
        'Name a monument or building at the monastic site of Clonmacnoise.',
        'Name a type of perspective used in drawing and painting.',
      ],
      'French': [
        'Name a future-tense form of aller.',
        'Name a farm animal in French.',
        'Name an imparfait form of avoir.',
        'Name a number from 90 to 99, in French.',
        'Name a future-tense form of être.',
      ],
      'Irish': [
        'Name a sé/sí form of the verb bí (past, present, habitual, future or conditional), like bhí.',
        'Name a form of the preposition "thar" with a pronoun (like tharam).',
        'Name a sé/sí form of the verb faigh (past, present, future, habitual past or conditional), like fuair.',
        'Name a sé/sí form of the verb déan (past, present, future, habitual past or conditional), like rinne.',
        'Name one of the five additional prose texts (Prós Breise) recommended for Higher Level Leaving Cert Irish.',
      ],
      'Spanish': [
        'Name a present-tense form of the verb ir.',
        'Name a present-tense form of the verb hablar.',
        'Name a preterite (simple past) form of the verb hacer.',
        'Name a major river of Spain.',
        'Name a Spanish indirect object pronoun.',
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
        'Name a type of relationship between organisms in an ecosystem.',
        'Name a method of contraception.',
        'Name a type of joint in the human body.',
        'Name a part of a synovial joint.',
        'Name a type of immunity.',
      ],
      'Chemistry': [
        'Name a compound of calcium.',
        'Name a polyatomic ion.',
        'Name a metal that can be extracted from its ore by reduction with carbon.',
        'Name a stage in the working of a mass spectrometer.',
        'Name a nitrogen-containing fertiliser.',
      ],
      'Physics': [
        'Name an antiparticle.',
        'Name a scientist credited with discovering a subatomic particle.',
        'Name a device or feature that protects people and wiring from electrical faults in a home.',
        'Name a part of a camera.',
        'Name a site of a famous nuclear or radiological accident.',
      ],
      'Geography': [
        'Name a sedimentary rock.',
        'Name a county that the River Shannon flows through or along.',
        'Name a type of seismic wave produced by an earthquake.',
        'Name a named line of latitude or longitude.',
        'Name an igneous rock.',
      ],
      'History': [
        'Name someone who has been Secretary General of NATO.',
        'Name a paramilitary organisation active during the Troubles in Northern Ireland.',
        'Name one of the Twelve Caesars written about by Suetonius.',
        'Name a political party that has been in government in the Republic of Ireland since 1922.',
        'Name a former Portuguese colony.',
      ],
      'English': [
        'Name a novel by E.M. Forster.',
        'Name a character in The Handmaid\'s Tale.',
        'Name a poetry collection by Philip Larkin.',
        'Name a poetry collection by Robert Frost.',
        'Name a character in Dracula.',
      ],
      'Maths': [
        'Name a term for a number or result in an arithmetic operation.',
        'Name a unit of area.',
        'Name a main point of the compass, such as north or south-east.',
        'Name a unit of digital information.',
        'Name a labelled part of the coordinate plane.',
      ],
      'Home Economics': [
        'Name a stage of children\'s play.',
        'Name a type of vegetarian diet.',
        'Name a type of processed milk.',
        'Name a part of a sewing machine.',
        'Name a social welfare payment available in Ireland.',
      ],
      'PE': [
        'Name a type of stretching.',
        'Name a match official in a soccer match.',
        'Name a shot in tennis.',
        'Name a part of a long bone.',
        'Name a place on the body where a pulse can be taken.',
      ],
      'Art': [
        'Name a building designed by Antoni Gaudí.',
        'Name a feature of Gothic cathedral architecture.',
        'Name a Fauvist artist.',
        'Name a part of a letterform in typography.',
        'Name a building designed by Charles Rennie Mackintosh.',
      ],
      'French': [
        'Name a compass direction in French.',
        'Name a present-tense form of aller.',
        'Name a number from 70 to 79, in French.',
        'Name a present-tense form of venir.',
        'Name a present-tense form of mettre.',
      ],
      'Irish': [
        'Name an emphatic pronoun in Irish (like mise).',
        'Name one of the authors (or the editor) of the five additional prose texts recommended for Higher Level Leaving Cert Irish.',
        'Name one of the six Celtic nations, in Irish.',
        'Name one of the 11 past tense (sé/sí) forms of the irregular verbs in Irish (like bhí).',
        'Name one of the 11 present tense (sé/sí) forms of the irregular verbs in Irish (like tá).',
      ],
      'Spanish': [
        'Name a present-tense form of the verb comer.',
        'Name a Spanish demonstrative adjective (like este or aquel).',
        'Name a present-tense form of the verb haber (as used in the perfect tense).',
        'Name a Central American country where Spanish is an official language.',
        'Name an imperfect-tense form of the verb ir.',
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
