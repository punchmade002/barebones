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
  ['panadería', 1], ['carnicería', 1], ['farmacia', 1], ['supermercado', 1], ['pescadería', 2], ['frutería', 2], ['librería', 2], ['pastelería', 2], ['estanco', 3], ['zapatería', 3], ['mercado', 3], ['peluquería', 3], ['charcutería', 4], ['papelería', 4], ['floristería', 4], ['ferretería', 4]] }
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
