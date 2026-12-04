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
      ['immune system', 1, ['immune', 'lymphatic system', 'lymphatic']], ['integumentary system', 4, ['integumentary', 'skin']]] },
    { s: 'Biology', q: 'Name an endocrine gland in the human body.', a: [
      ['pituitary gland', 1, ['pituitary']], ['thyroid gland', 1, ['thyroid']], ['adrenal gland', 1, ['adrenal', 'adrenals']], ['pancreas', 2, ['islets of langerhans']],
      ['ovary', 2, ['ovaries']], ['testis', 3, ['testes', 'testicles', 'testicle']], ['hypothalamus', 3], ['pineal gland', 4, ['pineal']], ['parathyroid gland', 3, ['parathyroid']],
      ['thymus', 4, ['thymus gland']], ['placenta', 2]] },
    { s: 'Biology', q: 'Name a nitrogenous base found in DNA or RNA.', a: [
      ['adenine', 1], ['thymine', 3], ['guanine', 1], ['cytosine', 2], ['uracil', 4]] },
    { s: 'Biology', q: 'Name one of the five kingdoms of living things.', a: [
      ['Animalia', 1, ['animals', 'animal']], ['Plantae', 1, ['plants', 'plant']], ['Fungi', 2, ['fungus']], ['Protista', 3, ['protists', 'protoctista']],
      ['Monera', 4, ['prokaryotae', 'prokaryotes', 'bacteria']]] },
    { s: 'Biology', q: 'Name a bone in the human arm, hand, leg or foot.', a: [
      ['femur', 1], ['humerus', 1], ['tibia', 1], ['radius', 2], ['ulna', 1], ['fibula', 2], ['patella', 1, ['kneecap']], ['phalanges', 2, ['phalanx']],
      ['carpals', 4, ['carpal']], ['metacarpals', 4, ['metacarpal']], ['tarsals', 4, ['tarsal']], ['metatarsals', 3, ['metatarsal']],
      ['calcaneus', 2, ['heel bone']], ['talus', 2], ['navicular', 3], ['cuboid', 3], ['cuneiform', 1, ['medial cuneiform', 'intermediate cuneiform', 'lateral cuneiform']],
      ['scaphoid', 2], ['lunate', 3], ['triquetrum', 4], ['pisiform', 4], ['trapezium', 3], ['trapezoid', 2], ['capitate', 3], ['hamate', 4]] },
    // ---------------------------------------------------------------- Chemistry
    { s: 'Chemistry', q: 'Name one of the first 20 elements of the periodic table.', a: [
      ['hydrogen', 1], ['oxygen', 1], ['carbon', 1], ['helium', 3], ['nitrogen', 2], ['sodium', 1], ['lithium', 3], ['neon', 4], ['calcium', 1], ['magnesium', 2],
      ['chlorine', 3], ['potassium', 2], ['fluorine', 4], ['argon', 4], ['sulfur', 2, ['sulphur']], ['aluminium', 3, ['aluminum']], ['silicon', 2], ['phosphorus', 3],
      ['beryllium', 4], ['boron', 4]] },
    { s: 'Chemistry', q: 'Name a noble gas.', a: [
      ['helium', 1], ['neon', 1], ['argon', 2], ['krypton', 3], ['xenon', 3], ['radon', 2], ['oganesson', 4]] },
    { s: 'Chemistry', q: 'Name a halogen.', a: [
      ['chlorine', 1], ['fluorine', 2], ['bromine', 3], ['iodine', 1], ['astatine', 3], ['tennessine', 4]] },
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
      ['visible light', 2, ['light', 'visible']], ['X-rays', 4], ['ultraviolet', 1, ['uv']], ['radio waves', 3, ['radio']], ['microwaves', 2],
      ['infrared', 1, ['ir']], ['gamma rays', 3, ['gamma']]] },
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
      ['France', 1], ['Germany', 1], ['Spain', 1], ['Italy', 1], ['Ireland', 1], ['Portugal', 2], ['Belgium', 2], ['Netherlands', 1, ['holland']],
      ['Poland', 2], ['Greece', 1], ['Austria', 2], ['Sweden', 2], ['Denmark', 2], ['Finland', 3], ['Czechia', 3, ['czech republic']], ['Hungary', 2], ['Romania', 3],
      ['Croatia', 3], ['Luxembourg', 3], ['Bulgaria', 3], ['Slovakia', 4], ['Slovenia', 4], ['Lithuania', 4], ['Latvia', 4], ['Estonia', 4], ['Cyprus', 3], ['Malta', 4]] },
    { s: 'Geography', q: 'Name the capital city of an EU country.', a: [
      ['Paris', 1], ['Berlin', 1], ['Madrid', 2], ['Rome', 1, ['roma']], ['Dublin', 1], ['Lisbon', 3, ['lisboa']], ['Brussels', 1, ['bruxelles']], ['Amsterdam', 1],
      ['Vienna', 1, ['wien']], ['Athens', 1], ['Copenhagen', 2], ['Stockholm', 2], ['Warsaw', 2, ['warszawa']], ['Prague', 2, ['praha']], ['Budapest', 3],
      ['Helsinki', 3], ['Luxembourg', 2, ['luxembourg city']], ['Bucharest', 3], ['Zagreb', 3], ['Sofia', 3], ['Valletta', 4], ['Nicosia', 4], ['Bratislava', 4],
      ['Ljubljana', 4], ['Vilnius', 4], ['Riga', 3], ['Tallinn', 4]] },
    { s: 'Geography', q: 'Name a country that borders Germany.', a: [
      ['France', 1], ['Poland', 1], ['Austria', 2], ['Netherlands', 1, ['holland']], ['Belgium', 3], ['Switzerland', 2], ['Denmark', 3], ['Czechia', 4, ['czech republic']],
      ['Luxembourg', 4]] },
    { s: 'Geography', q: 'Name a country in South America.', a: [
      ['Brazil', 1], ['Argentina', 1], ['Chile', 1], ['Peru', 2], ['Colombia', 2], ['Venezuela', 2], ['Ecuador', 3], ['Bolivia', 3], ['Uruguay', 3], ['Paraguay', 4],
      ['Guyana', 4], ['Suriname', 4]] },
    { s: 'Geography', q: 'Name a continent.', a: [
      ['Europe', 1], ['Asia', 2], ['Africa', 1], ['North America', 3], ['South America', 3], ['Australia', 2, ['oceania', 'australasia']], ['Antarctica', 4]] },
    { s: 'Geography', q: 'Name one of the five oceans.', a: [
      ['Atlantic', 2, ['atlantic ocean']], ['Pacific', 1, ['pacific ocean']], ['Indian', 1, ['indian ocean']], ['Arctic', 3, ['arctic ocean']],
      ['Southern', 4, ['southern ocean', 'antarctic ocean', 'antarctic']]] },
    { s: 'Geography', q: 'Name a country in the G7.', a: [
      ['USA', 1, ['united states', 'america', 'us']], ['UK', 4, ['united kingdom', 'britain', 'great britain']], ['Germany', 2], ['France', 1], ['Japan', 3],
      ['Italy', 3], ['Canada', 2]] },
    // ---------------------------------------------------------------- History
    { s: 'History', q: 'Name a signatory of the 1916 Proclamation.', a: [
      ['Patrick Pearse', 1, ['pearse', 'padraig pearse', 'p h pearse']], ['James Connolly', 1, ['connolly']],
      ['Thomas Clarke', 2, ['tom clarke', 'clarke']], ['Joseph Plunkett', 3, ['plunkett', 'joseph mary plunkett']],
      ['Seán Mac Diarmada', 4, ['mac diarmada', 'sean mcdermott', 'mcdermott']], ['Thomas MacDonagh', 2, ['macdonagh']], ['Éamonn Ceannt', 3, ['ceannt']]] },
    { s: 'History', q: 'Name someone who has been Taoiseach.', a: [
      ['Leo Varadkar', 1, ['varadkar']], ['Micheál Martin', 1, ['martin']], ['Enda Kenny', 1, ['kenny']], ['Simon Harris', 1, ['harris']],
      ['Bertie Ahern', 1, ['ahern']], ['Éamon de Valera', 2, ['de valera', 'dev']], ['Seán Lemass', 3, ['lemass']], ['Jack Lynch', 1, ['lynch']],
      ['Garret FitzGerald', 2, ['fitzgerald']], ['Charles Haughey', 1, ['haughey']], ['Albert Reynolds', 2, ['reynolds']], ['Brian Cowen', 3, ['cowen']],
      ['John Bruton', 3, ['bruton']], ['Liam Cosgrave', 4, ['cosgrave']], ['John A. Costello', 4, ['costello', 'john costello']]] },
    { s: 'History', q: 'Name someone who has been President of Ireland.', a: [
      ['Michael D. Higgins', 1, ['michael d higgins', 'higgins']], ['Mary Robinson', 1, ['robinson']], ['Mary McAleese', 3, ['mcaleese']],
      ['Catherine Connolly', 2, ['connolly']], ['Éamon de Valera', 2, ['de valera', 'dev']], ['Douglas Hyde', 1, ['hyde']], ['Patrick Hillery', 3, ['hillery', 'paddy hillery']],
      ['Erskine Childers', 2, ['erskine h childers', 'childers']], ['Seán T. O\'Kelly', 4, ['sean t okelly', 'okelly']], ['Cearbhall Ó Dálaigh', 4, ['o dalaigh', 'cearbhall o dalaigh']]] },
    { s: 'History', q: 'Name someone who has been President of the United States.', a: [
      ['Donald Trump', 1, ['trump']], ['Joe Biden', 1, ['biden']], ['Barack Obama', 1, ['obama']], ['Abraham Lincoln', 1, ['lincoln']], ['George Washington', 1, ['washington']],
      ['John F. Kennedy', 1, ['jfk', 'kennedy', 'john kennedy']], ['George W. Bush', 1, ['bush', 'george bush']], ['Bill Clinton', 1, ['clinton']], ['Ronald Reagan', 1, ['reagan']],
      ['Franklin D. Roosevelt', 2, ['fdr', 'franklin roosevelt', 'roosevelt']], ['Richard Nixon', 2, ['nixon']], ['Thomas Jefferson', 1, ['jefferson']],
      ['Theodore Roosevelt', 1, ['teddy roosevelt']], ['Jimmy Carter', 2, ['carter']], ['Harry Truman', 2, ['truman']], ['Dwight Eisenhower', 3, ['eisenhower', 'ike']],
      ['Lyndon B. Johnson', 2, ['lbj', 'lyndon johnson', 'johnson']], ['George H. W. Bush', 2, ['bush senior', 'george hw bush']], ['Gerald Ford', 3, ['ford']],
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
      ['USA', 1, ['united states', 'america', 'us']], ['Russia', 3, ['russian federation', 'soviet union', 'ussr']], ['China', 1], ['UK', 4, ['united kingdom', 'britain', 'great britain']],
      ['France', 2]] },
    { s: 'History', q: 'Name a Tudor monarch of England.', a: [
      ['Henry VIII', 1, ['henry the eighth', 'henry 8']], ['Elizabeth I', 1, ['elizabeth the first', 'elizabeth 1', 'elizabeth']], ['Mary I', 3, ['mary the first', 'mary 1', 'bloody mary', 'mary']],
      ['Henry VII', 2, ['henry the seventh', 'henry 7']], ['Edward VI', 3, ['edward the sixth', 'edward 6']], ['Lady Jane Grey', 4, ['jane grey']]] },
    // ---------------------------------------------------------------- English
    { s: 'English', q: 'Name a play by Shakespeare.', a: [
      ['Macbeth', 1], ['Romeo and Juliet', 1], ['Hamlet', 1], ['King Lear', 1, ['lear']], ['Othello', 1], ['A Midsummer Night\'s Dream', 3, ['midsummer nights dream']],
      ['The Tempest', 1], ['Julius Caesar', 1], ['Twelfth Night', 2], ['The Merchant of Venice', 2], ['Much Ado About Nothing', 3], ['As You Like It', 3],
      ['The Taming of the Shrew', 3], ['Richard III', 2, ['richard the third']], ['Henry V', 2, ['henry the fifth']], ['Antony and Cleopatra', 3], ['Coriolanus', 2],
      ['Titus Andronicus', 4], ['The Winter\'s Tale', 3], ['Henry IV', 1, ['henry the fourth', 'henry iv part 1', 'henry iv part 2']],
      ['Henry VI', 2, ['henry the sixth', 'henry vi part 1', 'henry vi part 2', 'henry vi part 3']], ['Henry VIII', 1, ['henry the eighth']],
      ['Richard II', 2, ['richard the second']], ['King John', 2], ['Measure for Measure', 3], ['All\'s Well That Ends Well', 4], ['The Comedy of Errors', 4],
      ['The Two Gentlemen of Verona', 4], ['Love\'s Labour\'s Lost', 4], ['The Merry Wives of Windsor', 4], ['Troilus and Cressida', 3], ['Timon of Athens', 4],
      ['Pericles', 4], ['Cymbeline', 3], ['The Two Noble Kinsmen', 4], ['Edward III', 2]] },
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
      ['square', 1], ['equilateral triangle', 2, ['triangle']], ['hexagon', 1, ['regular hexagon']], ['pentagon', 1, ['regular pentagon']], ['octagon', 2, ['regular octagon']],
      ['decagon', 3], ['heptagon', 3, ['septagon']], ['nonagon', 4, ['enneagon']], ['dodecagon', 3], ['hendecagon', 4, ['undecagon']]] },
    { s: 'Maths', q: 'Name one of the five Platonic solids.', a: [
      ['cube', 1, ['hexahedron']], ['tetrahedron', 1], ['octahedron', 2], ['dodecahedron', 4], ['icosahedron', 3]] },
    { s: 'Maths', q: 'Name one of the six trigonometric functions.', a: [
      ['sine', 1, ['sin']], ['cosine', 2, ['cos']], ['tangent', 1, ['tan']], ['secant', 3, ['sec']], ['cosecant', 4, ['cosec', 'csc']], ['cotangent', 3, ['cot']]] },
    // ---------------------------------------------------------------- Home Ec, PE, Art
    { s: 'Home Economics', q: 'Name one of the 14 allergens food businesses must declare.', a: [
      ['peanuts', 1, ['peanut']], ['milk', 1, ['dairy', 'lactose']], ['eggs', 1, ['egg']], ['gluten', 2, ['cereals containing gluten', 'wheat']], ['tree nuts', 1, ['nuts']],
      ['fish', 3], ['shellfish', 2, ['crustaceans', 'crustacean']], ['soya', 3, ['soy', 'soybeans']], ['sesame', 3, ['sesame seeds']], ['molluscs', 2, ['mollusc']],
      ['mustard', 4], ['celery', 4], ['sulphites', 3, ['sulfites', 'sulphur dioxide', 'sulfur dioxide']], ['lupin', 4]] },
    { s: 'Home Economics', q: 'Name one of the 13 vitamins.', a: [
      ['vitamin C', 1, ['c', 'ascorbic acid']], ['vitamin D', 1, ['d']], ['vitamin A', 1, ['a', 'retinol']], ['vitamin B12', 3, ['b12', 'cobalamin']],
      ['vitamin E', 2, ['e']], ['vitamin K', 2, ['k']], ['folate', 1, ['folic acid', 'vitamin b9', 'b9']], ['thiamine', 3, ['vitamin b1', 'b1', 'thiamin']],
      ['riboflavin', 4, ['vitamin b2', 'b2']], ['niacin', 3, ['vitamin b3', 'b3']], ['vitamin B6', 4, ['b6', 'pyridoxine']], ['biotin', 2, ['vitamin b7', 'b7']],
      ['pantothenic acid', 4, ['vitamin b5', 'b5']]] },
    { s: 'PE', q: 'Name one of the 11 components of fitness.', a: [
      ['speed', 1], ['strength', 1, ['muscular strength']], ['flexibility', 1], ['agility', 2], ['balance', 2], ['power', 2], ['coordination', 2, ['co-ordination']],
      ['cardiovascular endurance', 2, ['aerobic endurance', 'cardiorespiratory endurance', 'stamina', 'endurance']], ['muscular endurance', 3], ['reaction time', 3],
      ['body composition', 4]] },
    { s: 'Art', q: 'Name a colour on the 12-part colour wheel.', a: [
      ['red', 1], ['blue', 1], ['yellow', 2], ['green', 1], ['orange', 2], ['purple', 2, ['violet']], ['red-orange', 3, ['vermilion']], ['yellow-orange', 4, ['amber']],
      ['yellow-green', 3, ['chartreuse', 'lime']], ['blue-green', 3, ['teal', 'turquoise']], ['blue-violet', 4, ['blue-purple', 'indigo']], ['red-violet', 4, ['red-purple', 'magenta']]] },
    // ---------------------------------------------------------------- PE (more)
    { s: 'PE', q: 'Name a sport (or discipline) at the Paris 2024 Olympics.', a: [
      ['athletics', 2, ['track and field', 'running', 'sprinting']], ['swimming', 1], ['football', 1, ['soccer']], ['boxing', 1], ['basketball', 1], ['tennis', 1],
      ['gymnastics', 2, ['artistic gymnastics']], ['rugby sevens', 4, ['rugby', 'rugby 7s']], ['hockey', 1, ['field hockey']], ['rowing', 2], ['cycling', 1, ['road cycling', 'track cycling']],
      ['diving', 1], ['volleyball', 2], ['beach volleyball', 3], ['golf', 1], ['sailing', 1], ['judo', 2], ['badminton', 2], ['table tennis', 3, ['ping pong']],
      ['fencing', 3], ['archery', 2], ['equestrian', 2, ['horse riding', 'showjumping', 'dressage', 'eventing']], ['canoeing', 2, ['canoe sprint', 'kayaking', 'kayak']],
      ['canoe slalom', 4], ['handball', 4], ['shooting', 3], ['weightlifting', 3], ['wrestling', 1], ['taekwondo', 3], ['triathlon', 3], ['water polo', 3],
      ['skateboarding', 3], ['surfing', 2], ['sport climbing', 4, ['climbing']], ['BMX', 3, ['bmx racing', 'bmx freestyle']], ['mountain biking', 3, ['mountain bike']],
      ['trampoline', 3, ['trampolining']], ['rhythmic gymnastics', 4], ['breaking', 4, ['breakdancing', 'breakdance']], ['modern pentathlon', 4, ['pentathlon']],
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
      ['rectus femoris', 1], ['biceps femoris', 2], ['vastus lateralis', 1], ['vastus medialis', 3], ['semitendinosus', 2], ['semimembranosus', 3], ['vastus intermedius', 4]] },
    { s: 'PE', q: 'Name a type of synovial joint.', a: [
      ['ball and socket', 1, ['ball and socket joint']], ['hinge', 1, ['hinge joint']], ['pivot', 2, ['pivot joint']], ['gliding', 3, ['plane', 'gliding joint', 'plane joint']],
      ['saddle', 3, ['saddle joint']], ['condyloid', 4, ['ellipsoid', 'condyloid joint', 'ellipsoidal']]] },
    { s: 'PE', q: 'Name a movement that can happen at a joint.', a: [
      ['flexion', 1], ['extension', 1], ['abduction', 2], ['adduction', 2], ['rotation', 2, ['medial rotation', 'lateral rotation', 'internal rotation', 'external rotation']],
      ['circumduction', 3], ['hyperextension', 3], ['pronation', 3], ['supination', 3], ['dorsiflexion', 3, ['dorsi flexion']], ['plantar flexion', 3, ['plantarflexion']],
      ['inversion', 4], ['eversion', 4], ['lateral flexion', 4], ['elevation', 4], ['depression', 4], ['protraction', 4], ['retraction', 4], ['opposition', 4],
      ['horizontal abduction', 4], ['horizontal adduction', 4]] },
    { s: 'PE', q: 'Name a type of muscle contraction.', a: [
      ['isotonic', 3], ['isometric', 1], ['concentric', 2], ['eccentric', 1], ['isokinetic', 4]] },
    { s: 'PE', q: 'Name a city that has hosted the Summer Olympics.', a: [
      ['London', 1], ['Paris', 1], ['Tokyo', 2], ['Beijing', 1], ['Los Angeles', 2, ['la']], ['Athens', 2], ['Sydney', 1], ['Rio de Janeiro', 4, ['rio']],
      ['Barcelona', 3], ['Atlanta', 2], ['Moscow', 2], ['Seoul', 1], ['Berlin', 1], ['Rome', 3], ['Mexico City', 3], ['Munich', 1], ['Montreal', 3],
      ['Amsterdam', 4], ['Stockholm', 4], ['Helsinki', 3], ['Melbourne', 3], ['Antwerp', 4], ['St Louis', 4, ['saint louis']]] },
    { s: 'PE', q: 'Name a country that has won the men\'s FIFA World Cup.', a: [
      ['Brazil', 1], ['Argentina', 1], ['Germany', 1, ['west germany']], ['France', 1], ['Italy', 2], ['Spain', 2], ['England', 3], ['Uruguay', 4]] },
    { s: 'PE', q: 'Name a team in the men\'s Six Nations rugby championship.', a: [
      ['Ireland', 1], ['England', 1], ['France', 1], ['Wales', 2], ['Scotland', 2], ['Italy', 3]] },
    // ---------------------------------------------------------------- Biology (more)
    { s: 'Biology', q: 'Name one of the four chambers or four valves of the human heart.', a: [
      ['left ventricle', 1], ['right ventricle', 2], ['left atrium', 3, ['left auricle']], ['right atrium', 2, ['right auricle']],
      ['tricuspid valve', 3, ['tricuspid']], ['bicuspid valve', 4, ['mitral valve', 'bicuspid', 'mitral']], ['aortic valve', 1, ['aortic semilunar valve']],
      ['pulmonary valve', 4, ['pulmonary semilunar valve', 'pulmonic valve']]] },
    { s: 'Biology', q: 'Name a stage of the cell cycle or of mitosis.', a: [
      ['prophase', 2], ['metaphase', 1], ['anaphase', 2], ['telophase', 3], ['interphase', 1], ['cytokinesis', 2], ['prometaphase', 3],
      ['G1 phase', 3, ['g1', 'gap 1']], ['S phase', 1, ['synthesis phase']], ['G2 phase', 4, ['g2', 'gap 2']], ['G0 phase', 4, ['g0']]] },
    { s: 'Biology', q: 'Name a component of blood (including the types of white blood cell).', a: [
      ['plasma', 1], ['red blood cells', 2, ['erythrocytes', 'red cells', 'rbc']], ['white blood cells', 3, ['leucocytes', 'leukocytes', 'white cells', 'wbc']],
      ['platelets', 1, ['thrombocytes']], ['lymphocytes', 1], ['phagocytes', 4], ['neutrophils', 2], ['monocytes', 3], ['eosinophils', 3], ['basophils', 4]] },
    { s: 'Biology', q: 'Name a hormone released by the pituitary gland.', a: [
      ['growth hormone', 1, ['gh', 'somatotropin']], ['FSH', 3, ['follicle stimulating hormone']], ['LH', 1, ['luteinising hormone', 'luteinizing hormone']],
      ['ADH', 3, ['antidiuretic hormone', 'vasopressin']], ['TSH', 2, ['thyroid stimulating hormone', 'thyrotropin']], ['prolactin', 3], ['oxytocin', 1],
      ['ACTH', 2, ['adrenocorticotropic hormone', 'corticotropin']], ['MSH', 4, ['melanocyte stimulating hormone']], ['beta-endorphin', 4, ['endorphin', 'endorphins', 'beta endorphin']]] },
    // ---------------------------------------------------------------- Physics (more)
    { s: 'Physics', q: 'Name a type of radioactive decay.', a: [
      ['alpha decay', 1, ['alpha', 'alpha emission']], ['beta decay', 1, ['beta', 'beta minus', 'beta emission']], ['gamma decay', 1, ['gamma', 'gamma emission']],
      ['positron emission', 3, ['beta plus', 'beta plus decay']], ['electron capture', 3, ['k capture']], ['neutron emission', 3], ['proton emission', 4],
      ['spontaneous fission', 4], ['cluster decay', 4], ['internal conversion', 4]] },
    { s: 'Physics', q: 'Name one of the 22 SI derived units with a special name.', a: [
      ['newton', 1], ['joule', 1], ['watt', 1], ['volt', 1], ['hertz', 2], ['pascal', 2], ['ohm', 2], ['coulomb', 2], ['tesla', 3], ['farad', 3], ['weber', 3], ['henry', 3],
      ['becquerel', 3], ['degree Celsius', 3, ['celsius', 'degrees celsius']], ['radian', 3], ['siemens', 4], ['lumen', 4], ['lux', 4], ['gray', 4], ['sievert', 4],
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
      ['Elizabeth II', 1, ['elizabeth the second', 'queen elizabeth ii', 'queen elizabeth']], ['Charles III', 1, ['charles the third', 'king charles iii', 'king charles']],
      ['George VI', 2, ['george the sixth']], ['Victoria', 2, ['queen victoria']], ['George V', 3, ['george the fifth']], ['Edward VIII', 3, ['edward the eighth']],
      ['Edward VII', 4, ['edward the seventh']]] },
    { s: 'History', q: 'Name a country in the Triple Entente or the Triple Alliance before World War I.', a: [
      ['Germany', 1], ['Britain', 2, ['uk', 'united kingdom', 'great britain', 'england']], ['France', 1], ['Russia', 3], ['Austria-Hungary', 4, ['austria hungary', 'austria']],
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
      ['Macbeth', 1], ['Lady Macbeth', 1], ['Banquo', 1], ['Duncan', 1, ['king duncan']], ['Macduff', 2], ['the witches', 2, ['witches', 'weird sisters', 'three witches']],
      ['Malcolm', 2], ['Fleance', 2], ['Donalbain', 3], ['Lady Macduff', 3], ['Ross', 3], ['Lennox', 3], ['Hecate', 3], ['the Porter', 3, ['porter']], ['Siward', 4],
      ['Young Siward', 4], ['Seyton', 4], ['Angus', 4], ['Menteith', 4], ['Caithness', 4], ['Macduff\'s son', 4, ['young macduff']], ['the Doctor', 4, ['doctor']],
      ['the Gentlewoman', 4, ['gentlewoman']], ['the murderers', 4, ['murderers', 'murderer']], ['the Old Man', 4, ['old man']], ['the Captain', 4, ['captain', 'sergeant', 'bloody sergeant']], ['the Apparitions', 4, ['apparitions', 'apparition']]] },
    { s: 'English', q: 'Name a character in Hamlet.', a: [
      ['Hamlet', 1, ['prince hamlet']], ['Ophelia', 1], ['Claudius', 1], ['Gertrude', 1], ['Polonius', 2], ['Laertes', 2], ['Horatio', 2], ['the Ghost', 2, ['ghost', 'king hamlet', 'old hamlet']],
      ['Rosencrantz', 3], ['Guildenstern', 3], ['Fortinbras', 3], ['Yorick', 3], ['Osric', 4], ['Marcellus', 4], ['Bernardo', 4, ['barnardo']], ['Francisco', 4],
      ['Reynaldo', 4], ['Voltemand', 4, ['voltimand']], ['Cornelius', 4], ['the Gravediggers', 4, ['gravedigger', 'gravediggers']], ['the Player King', 4, ['player king', 'players']], ['the Player Queen', 4, ['player queen']], ['Lucianus', 4]] },
    { s: 'English', q: 'Name a novel by Jane Austen.', a: [
      ['Pride and Prejudice', 1], ['Emma', 1], ['Sense and Sensibility', 1], ['Persuasion', 2], ['Mansfield Park', 3], ['Northanger Abbey', 3],
      ['Lady Susan', 4], ['Sanditon', 4], ['The Watsons', 4]] },
    { s: 'English', q: 'Name a novel or Christmas book by Charles Dickens.', a: [
      ['Oliver Twist', 1], ['A Christmas Carol', 1], ['Great Expectations', 1], ['A Tale of Two Cities', 2], ['David Copperfield', 1], ['Bleak House', 1],
      ['Hard Times', 2], ['Little Dorrit', 2], ['Nicholas Nickleby', 2], ['The Pickwick Papers', 2, ['pickwick papers']], ['The Old Curiosity Shop', 3],
      ['Our Mutual Friend', 2], ['Dombey and Son', 3], ['Martin Chuzzlewit', 3], ['Barnaby Rudge', 3], ['The Mystery of Edwin Drood', 4, ['edwin drood']],
      ['The Chimes', 4], ['The Cricket on the Hearth', 4], ['The Battle of Life', 3], ['The Haunted Man', 4, ['the haunted man and the ghosts bargain']], ['No Thoroughfare', 4]] },
    // ---------------------------------------------------------------- Home Economics (more)
    { s: 'Home Economics', q: 'Name one of the main nutrient groups in food.', a: [
      ['protein', 1], ['carbohydrate', 1, ['carbs', 'carbohydrates']], ['fat', 1, ['lipids', 'fats']], ['vitamins', 2, ['vitamin']], ['minerals', 2, ['mineral']],
      ['water', 3], ['fibre', 3, ['fiber', 'dietary fibre', 'nsp']]] },
    { s: 'Home Economics', q: 'Name a shelf of the Irish food pyramid.', a: [
      ['fruit and vegetables', 1, ['vegetables salad and fruit', 'fruit', 'vegetables', 'fruit and veg']],
      ['wholemeal cereals, breads, potatoes, pasta and rice', 1, ['cereals', 'bread', 'breads', 'potatoes', 'carbohydrates', 'wholemeal cereals']],
      ['milk, yogurt and cheese', 2, ['dairy', 'milk', 'cheese', 'yoghurt', 'yogurt']],
      ['meat, poultry, fish, eggs, beans and nuts', 2, ['meat', 'protein', 'fish', 'eggs', 'meat fish and eggs']],
      ['fats, spreads and oils', 3, ['fats', 'oils', 'spreads']], ['foods high in fat, sugar and salt', 3, ['treats', 'top shelf', 'sweets', 'high fat sugar and salt']]] },
    { s: 'Home Economics', q: 'Name one of the nine essential amino acids.', a: [
      ['lysine', 1], ['leucine', 2], ['tryptophan', 1], ['valine', 4], ['methionine', 1], ['phenylalanine', 2], ['isoleucine', 4], ['threonine', 3], ['histidine', 3]] },
    // ---------------------------------------------------------------- Art (more)
    { s: 'Art', q: 'Name one of the seven elements of art.', a: [
      ['colour', 1, ['color']], ['line', 1], ['shape', 1], ['texture', 2], ['form', 2], ['space', 3], ['value', 4, ['tone']]] },
    { s: 'Art', q: 'Name one of the Seven Wonders of the Ancient World.', a: [
      ['Great Pyramid of Giza', 2, ['pyramids', 'pyramid of giza', 'great pyramid', 'pyramids of giza']], ['Hanging Gardens of Babylon', 1, ['hanging gardens']],
      ['Colossus of Rhodes', 1, ['colossus']], ['Lighthouse of Alexandria', 4, ['pharos of alexandria', 'pharos']], ['Statue of Zeus at Olympia', 3, ['statue of zeus']],
      ['Temple of Artemis at Ephesus', 2, ['temple of artemis']], ['Mausoleum at Halicarnassus', 3, ['mausoleum of halicarnassus', 'mausoleum']]] },
    // ---------------------------------------------------------------- French (more)
    { s: 'French', q: 'Name a multiple of ten from 20 to 100, in French.', a: [
      ['vingt', 1], ['trente', 1], ['cent', 1], ['quarante', 3], ['cinquante', 2], ['soixante', 2], ['soixante-dix', 3], ['quatre-vingts', 4, ['quatre-vingt']],
      ['quatre-vingt-dix', 4]] },
    { s: 'French', q: 'Name a country that borders mainland France, in French.', a: [
      ['Espagne', 2, ['spain']], ['Allemagne', 1, ['germany']], ['Italie', 1, ['italy']], ['Belgique', 3, ['belgium']], ['Suisse', 2, ['switzerland']],
      ['Luxembourg', 3], ['Andorre', 4, ['andorra']], ['Monaco', 4]] },
    { s: 'French', q: 'Name one of the 13 regions of metropolitan France.', a: [
      ['Île-de-France', 1, ['ile de france']], ['Bretagne', 1, ['brittany']], ['Normandie', 1, ['normandy']], ['Provence-Alpes-Côte d\'Azur', 1, ['provence', 'paca', 'cote dazur']],
      ['Corse', 2, ['corsica']], ['Occitanie', 2], ['Nouvelle-Aquitaine', 2, ['aquitaine']], ['Auvergne-Rhône-Alpes', 2, ['auvergne rhone alpes', 'rhone alpes', 'auvergne']],
      ['Grand Est', 3], ['Hauts-de-France', 3], ['Pays de la Loire', 3], ['Centre-Val de Loire', 3, ['centre val de loire']], ['Bourgogne-Franche-Comté', 4, ['bourgogne franche comte', 'burgundy']]] },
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
      ['uno', 1], ['dos', 1], ['tres', 1], ['cuatro', 1], ['cinco', 2], ['seis', 2], ['siete', 2], ['ocho', 3], ['nueve', 3], ['diez', 2], ['once', 4], ['doce', 3],
      ['trece', 4], ['catorce', 4], ['quince', 3]] },
    { s: 'Spanish', q: 'Name a country where Spanish is an official language.', a: [
      ['Spain', 1, ['espana']], ['Mexico', 1, ['mejico']], ['Argentina', 1], ['Colombia', 2], ['Peru', 2], ['Chile', 1], ['Cuba', 1], ['Venezuela', 2],
      ['Ecuador', 3], ['Bolivia', 3], ['Uruguay', 3], ['Paraguay', 4], ['Costa Rica', 3], ['Panama', 2], ['Dominican Republic', 4, ['republica dominicana']],
      ['Guatemala', 2], ['Honduras', 4], ['El Salvador', 4], ['Nicaragua', 3], ['Equatorial Guinea', 4, ['guinea ecuatorial']]] },
    { s: 'Spanish', q: 'Name a Spanish subject pronoun.', a: [
      ['yo', 1], ['tú', 2, ['tu']], ['él', 1, ['el']], ['ella', 1], ['usted', 3], ['nosotros', 2], ['vosotros', 4], ['ellos', 2], ['ellas', 3], ['ustedes', 3],
      ['nosotras', 4], ['vosotras', 4]] },
    // ---------------------------------------------------------------- Languages
    { s: 'French', q: 'Name a month in French.', a: [
      ['janvier', 2], ['décembre', 2, ['decembre']], ['juillet', 2], ['mai', 1], ['juin', 1], ['mars', 1], ['avril', 3], ['août', 4, ['aout']], ['février', 4, ['fevrier']],
      ['septembre', 3], ['octobre', 3], ['novembre', 4]] },
    { s: 'French', q: 'Name a day of the week in French.', a: [
      ['lundi', 2], ['samedi', 1], ['dimanche', 1], ['vendredi', 2], ['mardi', 3], ['mercredi', 4], ['jeudi', 3]] },
    { s: 'French', q: 'Name a number from 1 to 20, in French.', a: [
      ['un', 1], ['deux', 1], ['trois', 1], ['dix', 2], ['cinq', 1], ['quatre', 1], ['six', 2], ['vingt', 2], ['sept', 2], ['huit', 2], ['neuf', 3], ['onze', 3],
      ['douze', 3], ['treize', 4], ['quinze', 3], ['seize', 3], ['quatorze', 4], ['dix-sept', 4], ['dix-huit', 4], ['dix-neuf', 4]] },
    { s: 'Irish', q: 'Name a month in Irish.', a: [
      ['Eanáir', 1, ['eanair']], ['Márta', 1, ['marta']], ['Nollaig', 1, ['mi na nollag']], ['Bealtaine', 2], ['Samhain', 2, ['mi na samhna']], ['Lúnasa', 2, ['lunasa']],
      ['Feabhra', 3], ['Aibreán', 3, ['aibrean']], ['Meitheamh', 3], ['Iúil', 3, ['iuil']], ['Meán Fómhair', 4, ['mean fomhair']], ['Deireadh Fómhair', 4, ['deireadh fomhair']]] },
    { s: 'Irish', q: 'Name a day of the week in Irish.', a: [
      ['Dé Luain', 1, ['de luain', 'luan']], ['Dé hAoine', 1, ['de haoine', 'aoine']], ['Dé Sathairn', 2, ['de sathairn', 'satharn']], ['Dé Domhnaigh', 2, ['de domhnaigh', 'domhnach']],
      ['Dé Máirt', 2, ['de mairt', 'mairt']], ['Dé Céadaoin', 3, ['de ceadaoin', 'ceadaoin']], ['Déardaoin', 3, ['deardaoin']]] },
    { s: 'Spanish', q: 'Name a month in Spanish.', a: [
      ['enero', 2], ['diciembre', 1], ['mayo', 1], ['julio', 1], ['junio', 2], ['marzo', 3], ['abril', 3], ['agosto', 4], ['febrero', 4], ['septiembre', 4, ['setiembre']],
      ['octubre', 2], ['noviembre', 3]] },
    { s: 'Spanish', q: 'Name a day of the week in Spanish.', a: [
      ['lunes', 2], ['domingo', 1], ['sábado', 2, ['sabado']], ['viernes', 1], ['martes', 3], ['miércoles', 4, ['miercoles']], ['jueves', 3]] }
  ];

  var TIER_NAMES = ['Not on the list', 'Common', 'Uncommon', 'Rare', 'Very rare'];
  // Rare answers climb much further than common ones; a wrong answer (tier 0) slides him back a little.
  var TIER_POINTS = [-20, 20, 50, 90, 120];
  var TYPO_PENALTY = 10;
  var TREEHOUSE_AT = 370;      // points needed to reach the top: 3 rare + 2 uncommon answers
  var PER_DAY = 5;
  var LAUNCH = Date.UTC(2026, 11, 4);

  // 'The Cell Walls!' -> 'cellwall'. Plurals, accents, articles and spacing never cost points.
  // In the language subjects a final s means something (elle/elles, ella/ellas), so plurals aren't folded there.
  var LANGUAGES = ['French', 'Irish', 'Spanish'];
  function keyFor(question, s) { return key(s, LANGUAGES.indexOf(question.s) >= 0); }

  function key(s, keepPlurals) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/&/g, ' and ').replace(/[^a-z0-9 ]+/g, ' ').trim()
      .replace(/^(the|a|an) /, '')
      .split(/\s+/).map(function (w) { return !keepPlurals && w.length > 3 && /[^su]s$/.test(w) ? w.slice(0, -1) : w; })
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
    var k = keyFor(question, input);
    if (!k) return null;
    var best = null;
    question.a.forEach(function (ans, idx) {
      [ans[0]].concat(ans[2] || []).forEach(function (form) {
        var f = keyFor(question, form);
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
    key: key, keyFor: keyFor, match: match, score: score, climbTotal: climbTotal, dayKey: dayKey, dayNumber: dayNumber, questionsFor: questionsFor, randomRound: randomRound, rng: rng
  };
})(typeof window !== 'undefined' ? window : globalThis);
