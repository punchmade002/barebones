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
      ['glycine', 1], ['alanine', 1], ['lysine', 2], ['leucine', 2], ['valine', 2], ['tryptophan', 2], ['cysteine', 2], ['glutamine', 3], ['serine', 3],
      ['tyrosine', 3], ['phenylalanine', 3], ['methionine', 3], ['arginine', 3], ['histidine', 3], ['proline', 3], ['isoleucine', 4], ['threonine', 4],
      ['asparagine', 4], ['aspartic acid', 4, ['aspartate']], ['glutamic acid', 4, ['glutamate']]] },
    { s: 'Biology', q: 'Name one of the 11 organ systems of the human body.', a: [
      ['digestive system', 1, ['digestive']], ['respiratory system', 1, ['respiratory']], ['circulatory system', 1, ['circulatory', 'cardiovascular system', 'cardiovascular']],
      ['nervous system', 1, ['nervous']], ['skeletal system', 2, ['skeletal']], ['muscular system', 2, ['muscular']], ['reproductive system', 2, ['reproductive']],
      ['excretory system', 3, ['excretory', 'urinary system', 'urinary', 'renal system']], ['endocrine system', 3, ['endocrine', 'hormonal system']],
      ['immune system', 3, ['immune', 'lymphatic system', 'lymphatic']], ['integumentary system', 4, ['integumentary', 'skin']]] },
    { s: 'Biology', q: 'Name an endocrine gland in the human body.', a: [
      ['pituitary gland', 1, ['pituitary']], ['thyroid gland', 1, ['thyroid']], ['adrenal gland', 1, ['adrenal', 'adrenals']], ['pancreas', 2, ['islets of langerhans']],
      ['ovary', 2, ['ovaries']], ['testis', 2, ['testes', 'testicles', 'testicle']], ['hypothalamus', 3], ['pineal gland', 3, ['pineal']], ['parathyroid gland', 3, ['parathyroid']],
      ['thymus', 4, ['thymus gland']], ['placenta', 4]] },
    { s: 'Biology', q: 'Name a nitrogenous base found in DNA or RNA.', a: [
      ['adenine', 1], ['thymine', 1], ['guanine', 2], ['cytosine', 2], ['uracil', 3]] },
    { s: 'Biology', q: 'Name one of the five kingdoms of living things.', a: [
      ['Animalia', 1, ['animals', 'animal']], ['Plantae', 1, ['plants', 'plant']], ['Fungi', 2, ['fungus']], ['Protista', 3, ['protists', 'protoctista']],
      ['Monera', 4, ['prokaryotae', 'prokaryotes', 'bacteria']]] },
    { s: 'Biology', q: 'Name a bone in the human arm, hand, leg or foot.', a: [
      ['femur', 1], ['humerus', 1], ['tibia', 1], ['radius', 2], ['ulna', 2], ['fibula', 2], ['patella', 2, ['kneecap']], ['phalanges', 2, ['phalanx']],
      ['carpals', 3, ['carpal']], ['metacarpals', 3, ['metacarpal']], ['tarsals', 3, ['tarsal']], ['metatarsals', 3, ['metatarsal']],
      ['calcaneus', 4, ['heel bone']], ['talus', 4], ['navicular', 4], ['cuboid', 4], ['cuneiform', 4, ['medial cuneiform', 'intermediate cuneiform', 'lateral cuneiform']],
      ['scaphoid', 4], ['lunate', 4], ['triquetrum', 4], ['pisiform', 4], ['trapezium', 4], ['trapezoid', 4], ['capitate', 4], ['hamate', 4]] },
    // ---------------------------------------------------------------- Chemistry
    { s: 'Chemistry', q: 'Name one of the first 20 elements of the periodic table.', a: [
      ['hydrogen', 1], ['oxygen', 1], ['carbon', 1], ['helium', 1], ['nitrogen', 1], ['sodium', 2], ['lithium', 2], ['neon', 2], ['calcium', 2], ['magnesium', 2],
      ['chlorine', 2], ['potassium', 2], ['fluorine', 3], ['argon', 3], ['sulfur', 3, ['sulphur']], ['aluminium', 3, ['aluminum']], ['silicon', 3], ['phosphorus', 3],
      ['beryllium', 4], ['boron', 4]] },
    { s: 'Chemistry', q: 'Name a noble gas.', a: [
      ['helium', 1], ['neon', 1], ['argon', 2], ['krypton', 2], ['xenon', 3], ['radon', 3], ['oganesson', 4]] },
    { s: 'Chemistry', q: 'Name a halogen.', a: [
      ['chlorine', 1], ['fluorine', 1], ['bromine', 2], ['iodine', 2], ['astatine', 4], ['tennessine', 4]] },
    { s: 'Chemistry', q: 'Name an alkali metal (Group 1).', a: [
      ['sodium', 1], ['potassium', 1], ['lithium', 1], ['rubidium', 3], ['caesium', 3, ['cesium']], ['francium', 4]] },
    { s: 'Chemistry', q: 'Name an alkaline earth metal (Group 2).', a: [
      ['magnesium', 1], ['calcium', 1], ['beryllium', 2], ['strontium', 3], ['barium', 3], ['radium', 4]] },
    { s: 'Chemistry', q: 'Name an element whose chemical symbol is a single letter.', a: [
      ['hydrogen', 1], ['oxygen', 1], ['carbon', 1], ['nitrogen', 1], ['potassium', 2], ['sulfur', 2, ['sulphur']], ['fluorine', 2], ['phosphorus', 2],
      ['iodine', 3], ['boron', 3], ['uranium', 3], ['tungsten', 3], ['vanadium', 4], ['yttrium', 4]] },
    { s: 'Chemistry', q: 'Name an element that exists as diatomic molecules.', a: [
      ['hydrogen', 1], ['oxygen', 1], ['nitrogen', 1], ['chlorine', 2], ['fluorine', 3], ['bromine', 3], ['iodine', 3]] },
    { s: 'Chemistry', q: 'Name an element whose symbol doesn\'t start with the first letter of its English name.', a: [
      ['sodium', 1], ['potassium', 1], ['iron', 1], ['gold', 2], ['silver', 2], ['lead', 2], ['copper', 2], ['mercury', 3], ['tin', 3], ['tungsten', 4], ['antimony', 4]] },
    { s: 'Chemistry', q: 'Name one of the first ten alkanes.', a: [
      ['methane', 1], ['ethane', 1], ['propane', 1], ['butane', 1], ['pentane', 2], ['hexane', 2], ['heptane', 3], ['octane', 3], ['nonane', 4], ['decane', 4]] },
    { s: 'Chemistry', q: 'Name a transition metal in the first row (scandium to zinc).', a: [
      ['iron', 1], ['copper', 1], ['zinc', 1], ['nickel', 2], ['cobalt', 2], ['chromium', 2], ['manganese', 2], ['titanium', 3], ['vanadium', 4], ['scandium', 4]] },
    // ---------------------------------------------------------------- Physics
    { s: 'Physics', q: 'Name one of the seven SI base units.', a: [
      ['metre', 1, ['meter']], ['kilogram', 1], ['second', 1], ['ampere', 2, ['amp']], ['kelvin', 2], ['mole', 3], ['candela', 4]] },
    { s: 'Physics', q: 'Name a region of the electromagnetic spectrum.', a: [
      ['visible light', 1, ['light', 'visible']], ['X-rays', 1], ['ultraviolet', 1, ['uv']], ['radio waves', 2, ['radio']], ['microwaves', 2],
      ['infrared', 2, ['ir']], ['gamma rays', 2, ['gamma']]] },
    { s: 'Physics', q: 'Name a planet in our solar system.', a: [
      ['Mars', 1], ['Jupiter', 1], ['Earth', 1], ['Saturn', 1], ['Venus', 2], ['Mercury', 2], ['Neptune', 3], ['Uranus', 3]] },
    { s: 'Physics', q: 'Name a fundamental particle in the Standard Model.', a: [
      ['electron', 1], ['photon', 1], ['up quark', 2, ['up']], ['down quark', 2, ['down']], ['Higgs boson', 2, ['higgs']], ['neutrino', 2, ['electron neutrino']],
      ['gluon', 3], ['muon', 3], ['strange quark', 3, ['strange']], ['charm quark', 3, ['charm']], ['top quark', 3, ['top']], ['bottom quark', 3, ['bottom', 'beauty']],
      ['tau', 4, ['tauon']], ['W boson', 4, ['w']], ['Z boson', 4, ['z']], ['muon neutrino', 4], ['tau neutrino', 4]] },
    { s: 'Physics', q: 'Name a colour of the rainbow.', a: [
      ['red', 1], ['blue', 1], ['green', 1], ['yellow', 2], ['orange', 2], ['violet', 3, ['purple']], ['indigo', 4]] },
    // ---------------------------------------------------------------- Geography
    { s: 'Geography', q: 'Name a county on the island of Ireland.', a: [
      ['Dublin', 1], ['Cork', 1], ['Galway', 1], ['Kerry', 1], ['Limerick', 2], ['Mayo', 2], ['Donegal', 2], ['Wicklow', 2], ['Clare', 2], ['Kildare', 2], ['Meath', 2],
      ['Wexford', 2], ['Waterford', 2], ['Tipperary', 2], ['Sligo', 3], ['Kilkenny', 3], ['Louth', 3], ['Westmeath', 3], ['Antrim', 3], ['Down', 3], ['Offaly', 3],
      ['Laois', 3], ['Carlow', 3], ['Roscommon', 3], ['Cavan', 3], ['Monaghan', 3], ['Longford', 4], ['Leitrim', 4], ['Armagh', 4], ['Tyrone', 4], ['Fermanagh', 4],
      ['Derry', 4, ['londonderry']]] },
    { s: 'Geography', q: 'Name a county in Leinster.', a: [
      ['Dublin', 1], ['Wicklow', 1], ['Kildare', 1], ['Meath', 2], ['Wexford', 2], ['Kilkenny', 2], ['Louth', 3], ['Carlow', 3], ['Laois', 3], ['Offaly', 3],
      ['Westmeath', 3], ['Longford', 4]] },
    { s: 'Geography', q: 'Name a county in Ulster.', a: [
      ['Donegal', 1], ['Antrim', 1], ['Down', 2], ['Derry', 2, ['londonderry']], ['Armagh', 2], ['Tyrone', 3], ['Cavan', 3], ['Monaghan', 3], ['Fermanagh', 4]] },
    { s: 'Geography', q: 'Name a city on the island of Ireland.', a: [
      ['Dublin', 1], ['Cork', 1], ['Galway', 1], ['Belfast', 1], ['Limerick', 2], ['Waterford', 2], ['Derry', 2, ['londonderry']], ['Kilkenny', 3],
      ['Armagh', 3], ['Newry', 4], ['Lisburn', 4], ['Bangor', 4]] },
    { s: 'Geography', q: 'Name a country in the EU.', a: [
      ['France', 1], ['Germany', 1], ['Spain', 1], ['Italy', 1], ['Ireland', 1], ['Portugal', 2], ['Belgium', 2], ['Netherlands', 2, ['holland']],
      ['Poland', 2], ['Greece', 2], ['Austria', 2], ['Sweden', 2], ['Denmark', 2], ['Finland', 3], ['Czechia', 3, ['czech republic']], ['Hungary', 3], ['Romania', 3],
      ['Croatia', 3], ['Luxembourg', 3], ['Bulgaria', 3], ['Slovakia', 4], ['Slovenia', 4], ['Lithuania', 4], ['Latvia', 4], ['Estonia', 4], ['Cyprus', 4], ['Malta', 4]] },
    { s: 'Geography', q: 'Name the capital city of an EU country.', a: [
      ['Paris', 1], ['Berlin', 1], ['Madrid', 1], ['Rome', 1, ['roma']], ['Dublin', 1], ['Lisbon', 2, ['lisboa']], ['Brussels', 2, ['bruxelles']], ['Amsterdam', 2],
      ['Vienna', 2, ['wien']], ['Athens', 2], ['Copenhagen', 2], ['Stockholm', 2], ['Warsaw', 2, ['warszawa']], ['Prague', 3, ['praha']], ['Budapest', 3],
      ['Helsinki', 3], ['Luxembourg', 3, ['luxembourg city']], ['Bucharest', 3], ['Zagreb', 3], ['Sofia', 3], ['Valletta', 4], ['Nicosia', 4], ['Bratislava', 4],
      ['Ljubljana', 4], ['Vilnius', 4], ['Riga', 4], ['Tallinn', 4]] },
    { s: 'Geography', q: 'Name a country that borders Germany.', a: [
      ['France', 1], ['Poland', 1], ['Austria', 1], ['Netherlands', 2, ['holland']], ['Belgium', 2], ['Switzerland', 2], ['Denmark', 3], ['Czechia', 3, ['czech republic']],
      ['Luxembourg', 3]] },
    { s: 'Geography', q: 'Name a country in South America.', a: [
      ['Brazil', 1], ['Argentina', 1], ['Chile', 1], ['Peru', 1], ['Colombia', 2], ['Venezuela', 2], ['Ecuador', 2], ['Bolivia', 2], ['Uruguay', 3], ['Paraguay', 3],
      ['Guyana', 4], ['Suriname', 4]] },
    { s: 'Geography', q: 'Name a continent.', a: [
      ['Europe', 1], ['Asia', 1], ['Africa', 1], ['North America', 2], ['South America', 2], ['Australia', 2, ['oceania', 'australasia']], ['Antarctica', 3]] },
    { s: 'Geography', q: 'Name one of the five oceans.', a: [
      ['Atlantic', 1, ['atlantic ocean']], ['Pacific', 1, ['pacific ocean']], ['Indian', 2, ['indian ocean']], ['Arctic', 3, ['arctic ocean']],
      ['Southern', 4, ['southern ocean', 'antarctic ocean', 'antarctic']]] },
    { s: 'Geography', q: 'Name a country in the G7.', a: [
      ['USA', 1, ['united states', 'america', 'us']], ['UK', 1, ['united kingdom', 'britain', 'great britain']], ['Germany', 1], ['France', 1], ['Japan', 2],
      ['Italy', 2], ['Canada', 3]] },
    // ---------------------------------------------------------------- History
    { s: 'History', q: 'Name a signatory of the 1916 Proclamation.', a: [
      ['Patrick Pearse', 1, ['pearse', 'padraig pearse', 'p h pearse']], ['James Connolly', 1, ['connolly']],
      ['Thomas Clarke', 2, ['tom clarke', 'clarke']], ['Joseph Plunkett', 2, ['plunkett', 'joseph mary plunkett']],
      ['Seán Mac Diarmada', 3, ['mac diarmada', 'sean mcdermott', 'mcdermott']], ['Thomas MacDonagh', 3, ['macdonagh']], ['Éamonn Ceannt', 3, ['ceannt']]] },
    { s: 'History', q: 'Name someone who has been Taoiseach.', a: [
      ['Leo Varadkar', 1, ['varadkar']], ['Micheál Martin', 1, ['martin']], ['Enda Kenny', 1, ['kenny']], ['Simon Harris', 1, ['harris']],
      ['Bertie Ahern', 2, ['ahern']], ['Éamon de Valera', 2, ['de valera', 'dev']], ['Seán Lemass', 3, ['lemass']], ['Jack Lynch', 3, ['lynch']],
      ['Garret FitzGerald', 3, ['fitzgerald']], ['Charles Haughey', 3, ['haughey']], ['Albert Reynolds', 3, ['reynolds']], ['Brian Cowen', 3, ['cowen']],
      ['John Bruton', 4, ['bruton']], ['Liam Cosgrave', 4, ['cosgrave']], ['John A. Costello', 4, ['costello', 'john costello']]] },
    { s: 'History', q: 'Name someone who has been President of Ireland.', a: [
      ['Michael D. Higgins', 1, ['michael d higgins', 'higgins']], ['Mary Robinson', 1, ['robinson']], ['Mary McAleese', 1, ['mcaleese']],
      ['Catherine Connolly', 2, ['connolly']], ['Éamon de Valera', 2, ['de valera', 'dev']], ['Douglas Hyde', 3, ['hyde']], ['Patrick Hillery', 3, ['hillery', 'paddy hillery']],
      ['Erskine Childers', 4, ['erskine h childers', 'childers']], ['Seán T. O\'Kelly', 4, ['sean t okelly', 'okelly']], ['Cearbhall Ó Dálaigh', 4, ['o dalaigh', 'cearbhall o dalaigh']]] },
    { s: 'History', q: 'Name someone who has been President of the United States.', a: [
      ['Donald Trump', 1, ['trump']], ['Joe Biden', 1, ['biden']], ['Barack Obama', 1, ['obama']], ['Abraham Lincoln', 1, ['lincoln']], ['George Washington', 1, ['washington']],
      ['John F. Kennedy', 1, ['jfk', 'kennedy', 'john kennedy']], ['George W. Bush', 2, ['bush', 'george bush']], ['Bill Clinton', 2, ['clinton']], ['Ronald Reagan', 2, ['reagan']],
      ['Franklin D. Roosevelt', 2, ['fdr', 'franklin roosevelt', 'roosevelt']], ['Richard Nixon', 2, ['nixon']], ['Thomas Jefferson', 3, ['jefferson']],
      ['Theodore Roosevelt', 3, ['teddy roosevelt']], ['Jimmy Carter', 3, ['carter']], ['Harry Truman', 3, ['truman']], ['Dwight Eisenhower', 3, ['eisenhower', 'ike']],
      ['Lyndon B. Johnson', 3, ['lbj', 'lyndon johnson', 'johnson']], ['George H. W. Bush', 3, ['bush senior', 'george hw bush']], ['Gerald Ford', 3, ['ford']],
      ['Woodrow Wilson', 4, ['wilson']], ['John Adams', 4, ['adams']], ['James Madison', 4, ['madison']], ['James Monroe', 4, ['monroe']], ['Andrew Jackson', 4, ['jackson']],
      ['Ulysses S. Grant', 4, ['grant', 'ulysses grant']], ['Herbert Hoover', 4, ['hoover']], ['Calvin Coolidge', 4, ['coolidge']], ['William McKinley', 4, ['mckinley']],
      ['John Quincy Adams', 4], ['James K. Polk', 4, ['polk', 'james polk']], ['Andrew Johnson', 4], ['Chester A. Arthur', 4, ['chester arthur', 'arthur']],
      ['Grover Cleveland', 4, ['cleveland']], ['William Howard Taft', 4, ['taft', 'william taft']], ['Warren G. Harding', 4, ['harding', 'warren harding']],
      ['Martin Van Buren', 4, ['van buren']], ['William Henry Harrison', 4, ['harrison']], ['John Tyler', 4, ['tyler']], ['Zachary Taylor', 4, ['taylor']],
      ['Millard Fillmore', 4, ['fillmore']], ['Franklin Pierce', 4, ['pierce']], ['James Buchanan', 4, ['buchanan']], ['Rutherford B. Hayes', 4, ['hayes']],
      ['James A. Garfield', 4, ['garfield', 'james garfield']], ['Benjamin Harrison', 4]] },
    { s: 'History', q: 'Name one of the six founding members of the EEC (1957).', a: [
      ['France', 1], ['West Germany', 1, ['germany']], ['Italy', 2], ['Belgium', 2], ['Netherlands', 3, ['holland']], ['Luxembourg', 3]] },
    { s: 'History', q: 'Name a permanent member of the UN Security Council.', a: [
      ['USA', 1, ['united states', 'america', 'us']], ['Russia', 1, ['russian federation', 'soviet union', 'ussr']], ['China', 1], ['UK', 2, ['united kingdom', 'britain', 'great britain']],
      ['France', 3]] },
    { s: 'History', q: 'Name a Tudor monarch of England.', a: [
      ['Henry VIII', 1, ['henry the eighth', 'henry 8']], ['Elizabeth I', 1, ['elizabeth the first', 'elizabeth 1', 'elizabeth']], ['Mary I', 2, ['mary the first', 'mary 1', 'bloody mary', 'mary']],
      ['Henry VII', 3, ['henry the seventh', 'henry 7']], ['Edward VI', 3, ['edward the sixth', 'edward 6']], ['Lady Jane Grey', 4, ['jane grey']]] },
    // ---------------------------------------------------------------- English
    { s: 'English', q: 'Name a play by Shakespeare.', a: [
      ['Macbeth', 1], ['Romeo and Juliet', 1], ['Hamlet', 1], ['King Lear', 2, ['lear']], ['Othello', 2], ['A Midsummer Night\'s Dream', 2, ['midsummer nights dream']],
      ['The Tempest', 2], ['Julius Caesar', 2], ['Twelfth Night', 3], ['The Merchant of Venice', 3], ['Much Ado About Nothing', 3], ['As You Like It', 3],
      ['The Taming of the Shrew', 3], ['Richard III', 3, ['richard the third']], ['Henry V', 4, ['henry the fifth']], ['Antony and Cleopatra', 4], ['Coriolanus', 4],
      ['Titus Andronicus', 4], ['The Winter\'s Tale', 4], ['Henry IV', 4, ['henry the fourth', 'henry iv part 1', 'henry iv part 2']],
      ['Henry VI', 4, ['henry the sixth', 'henry vi part 1', 'henry vi part 2', 'henry vi part 3']], ['Henry VIII', 4, ['henry the eighth']],
      ['Richard II', 4, ['richard the second']], ['King John', 4], ['Measure for Measure', 4], ['All\'s Well That Ends Well', 4], ['The Comedy of Errors', 4],
      ['The Two Gentlemen of Verona', 4], ['Love\'s Labour\'s Lost', 4], ['The Merry Wives of Windsor', 4], ['Troilus and Cressida', 4], ['Timon of Athens', 4],
      ['Pericles', 4], ['Cymbeline', 4], ['The Two Noble Kinsmen', 4], ['Edward III', 4]] },
    // ---------------------------------------------------------------- Maths
    { s: 'Maths', q: 'Name a prime number under 100.', a: [
      ['2', 1], ['3', 1], ['5', 1], ['7', 1], ['11', 2], ['13', 2], ['17', 2], ['19', 2], ['23', 3], ['29', 3], ['31', 3], ['37', 3], ['41', 3], ['43', 3], ['47', 3],
      ['53', 4], ['59', 4], ['61', 4], ['67', 4], ['71', 4], ['73', 4], ['79', 4], ['83', 4], ['89', 4], ['97', 4]] },
    { s: 'Maths', q: 'Name a factor of 360.', a: [
      ['1', 1], ['2', 1], ['10', 1], ['360', 1], ['3', 2], ['4', 2], ['5', 2], ['6', 2], ['9', 2], ['12', 2], ['180', 2], ['90', 2], ['8', 3], ['15', 3], ['18', 3],
      ['20', 3], ['30', 3], ['36', 3], ['40', 3], ['60', 3], ['120', 3], ['24', 4], ['45', 4], ['72', 4]] },
    { s: 'Maths', q: 'Name a square number between 1 and 200.', a: [
      ['4', 1], ['9', 1], ['16', 1], ['25', 1], ['100', 1], ['1', 2], ['36', 2], ['49', 2], ['64', 2], ['81', 2], ['144', 2], ['121', 3], ['169', 4], ['196', 4]] },
    { s: 'Maths', q: 'Name a cube number under 1000.', a: [
      ['8', 1], ['27', 1], ['1', 2], ['64', 2], ['125', 2], ['216', 3], ['343', 4], ['512', 3], ['729', 4]] },
    { s: 'Maths', q: 'Name a Fibonacci number under 1000.', a: [
      ['1', 1], ['2', 1], ['3', 1], ['5', 1], ['8', 1], ['13', 2], ['21', 2], ['34', 2], ['55', 3], ['89', 3], ['144', 3], ['0', 4], ['233', 4], ['377', 4], ['610', 4], ['987', 4]] },
    { s: 'Maths', q: 'Name a regular polygon with 12 or fewer sides.', a: [
      ['square', 1], ['equilateral triangle', 1, ['triangle']], ['hexagon', 1, ['regular hexagon']], ['pentagon', 1, ['regular pentagon']], ['octagon', 2, ['regular octagon']],
      ['decagon', 3], ['heptagon', 3, ['septagon']], ['nonagon', 3, ['enneagon']], ['dodecagon', 4], ['hendecagon', 4, ['undecagon']]] },
    { s: 'Maths', q: 'Name one of the five Platonic solids.', a: [
      ['cube', 1, ['hexahedron']], ['tetrahedron', 1], ['octahedron', 2], ['dodecahedron', 3], ['icosahedron', 4]] },
    { s: 'Maths', q: 'Name one of the six trigonometric functions.', a: [
      ['sine', 1, ['sin']], ['cosine', 1, ['cos']], ['tangent', 1, ['tan']], ['secant', 3, ['sec']], ['cosecant', 3, ['cosec', 'csc']], ['cotangent', 3, ['cot']]] },
    // ---------------------------------------------------------------- Home Ec, PE, Art
    { s: 'Home Economics', q: 'Name one of the 14 allergens food businesses must declare.', a: [
      ['peanuts', 1, ['peanut']], ['milk', 1, ['dairy', 'lactose']], ['eggs', 1, ['egg']], ['gluten', 1, ['cereals containing gluten', 'wheat']], ['tree nuts', 2, ['nuts']],
      ['fish', 2], ['shellfish', 2, ['crustaceans', 'crustacean']], ['soya', 2, ['soy', 'soybeans']], ['sesame', 3, ['sesame seeds']], ['molluscs', 3, ['mollusc']],
      ['mustard', 3], ['celery', 4], ['sulphites', 4, ['sulfites', 'sulphur dioxide', 'sulfur dioxide']], ['lupin', 4]] },
    { s: 'Home Economics', q: 'Name one of the 13 vitamins.', a: [
      ['vitamin C', 1, ['c', 'ascorbic acid']], ['vitamin D', 1, ['d']], ['vitamin A', 1, ['a', 'retinol']], ['vitamin B12', 2, ['b12', 'cobalamin']],
      ['vitamin E', 2, ['e']], ['vitamin K', 2, ['k']], ['folate', 3, ['folic acid', 'vitamin b9', 'b9']], ['thiamine', 3, ['vitamin b1', 'b1', 'thiamin']],
      ['riboflavin', 3, ['vitamin b2', 'b2']], ['niacin', 3, ['vitamin b3', 'b3']], ['vitamin B6', 4, ['b6', 'pyridoxine']], ['biotin', 4, ['vitamin b7', 'b7']],
      ['pantothenic acid', 4, ['vitamin b5', 'b5']]] },
    { s: 'PE', q: 'Name one of the 11 components of fitness.', a: [
      ['speed', 1], ['strength', 1, ['muscular strength']], ['flexibility', 1], ['agility', 2], ['balance', 2], ['power', 2], ['coordination', 2, ['co-ordination']],
      ['cardiovascular endurance', 2, ['aerobic endurance', 'cardiorespiratory endurance', 'stamina', 'endurance']], ['muscular endurance', 3], ['reaction time', 3],
      ['body composition', 4]] },
    { s: 'Art', q: 'Name a colour on the 12-part colour wheel.', a: [
      ['red', 1], ['blue', 1], ['yellow', 1], ['green', 1], ['orange', 2], ['purple', 2, ['violet']], ['red-orange', 3, ['vermilion']], ['yellow-orange', 3, ['amber']],
      ['yellow-green', 3, ['chartreuse', 'lime']], ['blue-green', 3, ['teal', 'turquoise']], ['blue-violet', 4, ['blue-purple', 'indigo']], ['red-violet', 4, ['red-purple', 'magenta']]] },
    // ---------------------------------------------------------------- PE (more)
    { s: 'PE', q: 'Name a sport (or discipline) at the Paris 2024 Olympics.', a: [
      ['athletics', 1, ['track and field', 'running', 'sprinting']], ['swimming', 1], ['football', 1, ['soccer']], ['boxing', 1], ['basketball', 1], ['tennis', 1],
      ['gymnastics', 1, ['artistic gymnastics']], ['rugby sevens', 2, ['rugby', 'rugby 7s']], ['hockey', 2, ['field hockey']], ['rowing', 2], ['cycling', 2, ['road cycling', 'track cycling']],
      ['diving', 2], ['volleyball', 2], ['beach volleyball', 2], ['golf', 2], ['sailing', 2], ['judo', 2], ['badminton', 2], ['table tennis', 2, ['ping pong']],
      ['fencing', 3], ['archery', 3], ['equestrian', 3, ['horse riding', 'showjumping', 'dressage', 'eventing']], ['canoeing', 3, ['canoe sprint', 'kayaking', 'kayak']],
      ['canoe slalom', 4], ['handball', 3], ['shooting', 3], ['weightlifting', 3], ['wrestling', 3], ['taekwondo', 3], ['triathlon', 3], ['water polo', 3],
      ['skateboarding', 3], ['surfing', 3], ['sport climbing', 3, ['climbing']], ['BMX', 3, ['bmx racing', 'bmx freestyle']], ['mountain biking', 3, ['mountain bike']],
      ['trampoline', 3, ['trampolining']], ['rhythmic gymnastics', 4], ['breaking', 3, ['breakdancing', 'breakdance']], ['modern pentathlon', 4, ['pentathlon']],
      ['artistic swimming', 4, ['synchronised swimming', 'synchronized swimming']], ['marathon swimming', 4, ['open water swimming']], ['3x3 basketball', 4, ['3 on 3 basketball']]] },
    { s: 'PE', q: 'Name a sport played under the GAA or its sister associations.', a: [
      ['Gaelic football', 1, ['football', 'gaa football']], ['hurling', 1], ['camogie', 2], ['ladies\' football', 2, ['ladies gaelic football']], ['handball', 3, ['gaelic handball']],
      ['rounders', 4, ['gaelic rounders']]] },
    { s: 'PE', q: 'Name a county that has won the All-Ireland Senior Football Championship.', a: [
      ['Kerry', 1], ['Dublin', 1], ['Tyrone', 2], ['Mayo', 2], ['Galway', 2], ['Donegal', 2], ['Armagh', 2], ['Cork', 2], ['Meath', 2], ['Down', 3], ['Offaly', 3],
      ['Kildare', 3], ['Derry', 3], ['Cavan', 3], ['Wexford', 4], ['Tipperary', 4], ['Louth', 4], ['Roscommon', 4], ['Limerick', 4]] },
    { s: 'PE', q: 'Name a county that has won the All-Ireland Senior Hurling Championship.', a: [
      ['Kilkenny', 1], ['Cork', 1], ['Tipperary', 1], ['Limerick', 1], ['Clare', 2], ['Galway', 2], ['Wexford', 2], ['Waterford', 3], ['Offaly', 3], ['Dublin', 4],
      ['London', 4], ['Laois', 4], ['Kerry', 4]] },
    { s: 'PE', q: 'Name a muscle in the quadriceps or hamstring group.', a: [
      ['rectus femoris', 1], ['biceps femoris', 1], ['vastus lateralis', 2], ['vastus medialis', 2], ['semitendinosus', 3], ['semimembranosus', 3], ['vastus intermedius', 4]] },
    { s: 'PE', q: 'Name a type of synovial joint.', a: [
      ['ball and socket', 1, ['ball and socket joint']], ['hinge', 1, ['hinge joint']], ['pivot', 2, ['pivot joint']], ['gliding', 3, ['plane', 'gliding joint', 'plane joint']],
      ['saddle', 3, ['saddle joint']], ['condyloid', 4, ['ellipsoid', 'condyloid joint', 'ellipsoidal']]] },
    { s: 'PE', q: 'Name a movement that can happen at a joint.', a: [
      ['flexion', 1], ['extension', 1], ['abduction', 2], ['adduction', 2], ['rotation', 2, ['medial rotation', 'lateral rotation', 'internal rotation', 'external rotation']],
      ['circumduction', 3], ['hyperextension', 3], ['pronation', 3], ['supination', 3], ['dorsiflexion', 3, ['dorsi flexion']], ['plantar flexion', 3, ['plantarflexion']],
      ['inversion', 4], ['eversion', 4], ['lateral flexion', 4], ['elevation', 4], ['depression', 4], ['protraction', 4], ['retraction', 4], ['opposition', 4],
      ['horizontal abduction', 4], ['horizontal adduction', 4]] },
    { s: 'PE', q: 'Name a type of muscle contraction.', a: [
      ['isotonic', 1], ['isometric', 1], ['concentric', 2], ['eccentric', 2], ['isokinetic', 4]] },
    { s: 'PE', q: 'Name a city that has hosted the Summer Olympics.', a: [
      ['London', 1], ['Paris', 1], ['Tokyo', 1], ['Beijing', 1], ['Los Angeles', 2, ['la']], ['Athens', 2], ['Sydney', 2], ['Rio de Janeiro', 2, ['rio']],
      ['Barcelona', 2], ['Atlanta', 3], ['Moscow', 3], ['Seoul', 3], ['Berlin', 3], ['Rome', 3], ['Mexico City', 3], ['Munich', 3], ['Montreal', 3],
      ['Amsterdam', 4], ['Stockholm', 4], ['Helsinki', 4], ['Melbourne', 4], ['Antwerp', 4], ['St Louis', 4, ['saint louis']]] },
    { s: 'PE', q: 'Name a country that has won the men\'s FIFA World Cup.', a: [
      ['Brazil', 1], ['Argentina', 1], ['Germany', 1, ['west germany']], ['France', 1], ['Italy', 2], ['Spain', 2], ['England', 3], ['Uruguay', 4]] },
    { s: 'PE', q: 'Name a team in the men\'s Six Nations rugby championship.', a: [
      ['Ireland', 1], ['England', 1], ['France', 1], ['Wales', 2], ['Scotland', 2], ['Italy', 3]] },
    // ---------------------------------------------------------------- Languages
    { s: 'French', q: 'Name a month in French.', a: [
      ['janvier', 1], ['décembre', 1, ['decembre']], ['juillet', 1], ['mai', 2], ['juin', 2], ['mars', 2], ['avril', 2], ['août', 2, ['aout']], ['février', 3, ['fevrier']],
      ['septembre', 3], ['octobre', 3], ['novembre', 3]] },
    { s: 'French', q: 'Name a day of the week in French.', a: [
      ['lundi', 1], ['samedi', 1], ['dimanche', 1], ['vendredi', 2], ['mardi', 2], ['mercredi', 3], ['jeudi', 3]] },
    { s: 'French', q: 'Name a number from 1 to 20, in French.', a: [
      ['un', 1], ['deux', 1], ['trois', 1], ['dix', 1], ['cinq', 2], ['quatre', 2], ['six', 2], ['vingt', 2], ['sept', 2], ['huit', 2], ['neuf', 3], ['onze', 3],
      ['douze', 3], ['treize', 3], ['quinze', 3], ['seize', 4], ['quatorze', 4], ['dix-sept', 4], ['dix-huit', 4], ['dix-neuf', 4]] },
    { s: 'Irish', q: 'Name a month in Irish.', a: [
      ['Eanáir', 1, ['eanair']], ['Márta', 1, ['marta']], ['Nollaig', 1, ['mi na nollag']], ['Bealtaine', 2], ['Samhain', 2, ['mi na samhna']], ['Lúnasa', 2, ['lunasa']],
      ['Feabhra', 3], ['Aibreán', 3, ['aibrean']], ['Meitheamh', 3], ['Iúil', 3, ['iuil']], ['Meán Fómhair', 4, ['mean fomhair']], ['Deireadh Fómhair', 4, ['deireadh fomhair']]] },
    { s: 'Irish', q: 'Name a day of the week in Irish.', a: [
      ['Dé Luain', 1, ['de luain', 'luan']], ['Dé hAoine', 1, ['de haoine', 'aoine']], ['Dé Sathairn', 2, ['de sathairn', 'satharn']], ['Dé Domhnaigh', 2, ['de domhnaigh', 'domhnach']],
      ['Dé Máirt', 2, ['de mairt', 'mairt']], ['Dé Céadaoin', 3, ['de ceadaoin', 'ceadaoin']], ['Déardaoin', 3, ['deardaoin']]] },
    { s: 'Spanish', q: 'Name a month in Spanish.', a: [
      ['enero', 1], ['diciembre', 1], ['mayo', 1], ['julio', 2], ['junio', 2], ['marzo', 2], ['abril', 2], ['agosto', 2], ['febrero', 3], ['septiembre', 3, ['setiembre']],
      ['octubre', 3], ['noviembre', 3]] },
    { s: 'Spanish', q: 'Name a day of the week in Spanish.', a: [
      ['lunes', 1], ['domingo', 1], ['sábado', 2, ['sabado']], ['viernes', 2], ['martes', 2], ['miércoles', 3, ['miercoles']], ['jueves', 3]] }
  ];

  var TIER_NAMES = ['Not on the list', 'Common', 'Uncommon', 'Rare', 'Very rare'];
  // Rare answers climb much further than common ones; a wrong answer (tier 0) slides him back a little.
  var TIER_POINTS = [-20, 20, 50, 90, 120];
  var TYPO_PENALTY = 10;
  var TREEHOUSE_AT = 370;      // points needed to reach the top: 3 rare + 2 uncommon answers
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
        // Numbers and regnal numerals must be exact: 13 isn't a typo of 31, nor Henry VI of Henry VII.
        var exact = /\d/.test(f) || /\s[ivx]+$/i.test(form);
        var d = f === k ? 0 : exact ? Infinity : distance(f, k);
        var allowed = f.length >= 9 ? 2 : f.length >= 5 ? 1 : 0;
        if (d <= allowed && (!best || d < best.d || (d === best.d && ans[1] > question.a[best.idx][1]))) best = { idx: idx, d: d };
      });
    });
    return best && { idx: best.idx, typo: best.d > 0 };
  }

  function score(question, input) {
    var m = match(question, input);
    if (!m) return { idx: -1, typo: false, tier: 0, pts: TIER_POINTS[0] };
    var tier = question.a[m.idx][1];
    return { idx: m.idx, typo: m.typo, tier: tier, pts: Math.max(0, TIER_POINTS[tier] - (m.typo ? TYPO_PENALTY : 0)) };
  }

  // Height in points after a run of answers. He can't slide below the ground, so a wrong first answer costs nothing.
  function climbTotal(pts) {
    return pts.reduce(function (s, p) { return Math.max(0, s + p); }, 0);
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
  // Subjects in bank order, and how many questions each has.
  var SUBJECTS = [];
  BANK.forEach(function (q) { if (SUBJECTS.indexOf(q.s) < 0) SUBJECTS.push(q.s); });
  function inSubjects(subjects) {
    return function (i) { return !subjects || subjects.indexOf(BANK[i].s) >= 0; };
  }
  function countFor(subjects) { return BANK.filter(function (_, i) { return inSubjects(subjects)(i); }).length; }

  // The day's questions: the next five from the fixed shuffle, among the chosen subjects (all if none given).
  function questionsFor(d, subjects) {
    var order = ORDER.filter(inSubjects(subjects)), n = dayNumber(d), out = [];
    for (var i = 0; i < Math.min(PER_DAY, order.length); i++) out.push(order[(((n - 1) * PER_DAY + i) % order.length + order.length) % order.length]);
    return out;
  }

  // A replay round: five random questions from the chosen subjects, avoiding the ones in `seen` until they run out.
  function randomRound(seen, random, subjects) {
    random = random || Math.random;
    var allowed = BANK.map(function (_, i) { return i; }).filter(inSubjects(subjects));
    var pool = allowed.filter(function (i) { return seen.indexOf(i) < 0; });
    if (pool.length < PER_DAY) pool = allowed.slice();
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(random() * (i + 1)); var x = pool[i]; pool[i] = pool[j]; pool[j] = x; }
    return pool.slice(0, PER_DAY);
  }

  global.DAILY_GAME = {
    BANK: BANK, SUBJECTS: SUBJECTS, countFor: countFor, TIER_NAMES: TIER_NAMES, TIER_POINTS: TIER_POINTS, TREEHOUSE_AT: TREEHOUSE_AT, PER_DAY: PER_DAY,
    key: key, match: match, score: score, climbTotal: climbTotal, dayKey: dayKey, dayNumber: dayNumber, questionsFor: questionsFor, randomRound: randomRound, rng: rng
  };
})(typeof window !== 'undefined' ? window : globalThis);
