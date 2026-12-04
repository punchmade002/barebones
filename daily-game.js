/* Treehouse — the daily Leaving Cert game.
 * Five "name a ..." questions a day. Rarer correct answers score more; the bear climbs by score.
 * Each answer is [canonical, tier, aliases?]. Tier 1 common · 2 uncommon · 3 rare · 4 very rare.
 * shortcut: tiers are editorial guesses, upgrade to real answer frequencies once plays are logged server-side.
 */
(function (global) {
  var BANK = [
    // ---------------------------------------------------------------- Biology
    { s: 'Biology', q: 'Name a structure found in a plant cell.', a: [
      ['nucleus', 1], ['chloroplast', 1], ['cell wall', 1], ['mitochondrion', 1, ['mitochondria']], ['vacuole', 2, ['large vacuole', 'central vacuole']],
      ['cell membrane', 2, ['plasma membrane', 'membrane']], ['cytoplasm', 2], ['ribosome', 2], ['endoplasmic reticulum', 3, ['er', 'rough er', 'smooth er']],
      ['Golgi apparatus', 3, ['golgi body', 'golgi']], ['nucleolus', 3], ['chromosome', 3, ['dna', 'chromatin']], ['nuclear membrane', 3, ['nuclear envelope']],
      ['starch grain', 4, ['amyloplast']], ['plastid', 4, ['chromoplast', 'leucoplast']], ['tonoplast', 4], ['plasmodesmata', 4, ['plasmodesma']],
      ['peroxisome', 4], ['cytoskeleton', 4], ['nuclear pore', 4], ['thylakoid', 4, ['grana', 'granum']], ['stroma', 4]] },
    { s: 'Biology', q: 'Name a part of the human heart.', a: [
      ['ventricle', 1, ['left ventricle', 'right ventricle']], ['atrium', 1, ['atria', 'left atrium', 'right atrium', 'auricle']], ['aorta', 1],
      ['valve', 2, ['heart valve']], ['septum', 2], ['vena cava', 2, ['superior vena cava', 'inferior vena cava']], ['pulmonary artery', 2], ['pulmonary vein', 2],
      ['tricuspid valve', 3], ['bicuspid valve', 3, ['mitral valve']], ['semilunar valve', 3, ['aortic valve', 'pulmonary valve']], ['coronary artery', 3],
      ['chordae tendineae', 4, ['heart strings']], ['SA node', 4, ['sinoatrial node', 'pacemaker']], ['AV node', 4, ['atrioventricular node']],
      ['bundle of His', 4], ['Purkinje fibres', 4, ['purkinje fibers']], ['papillary muscle', 4], ['pericardium', 4], ['myocardium', 4, ['cardiac muscle']],
      ['endocardium', 4], ['coronary vein', 4, ['coronary sinus']]] },
    { s: 'Biology', q: 'Name a hormone made in the human body.', a: [
      ['insulin', 1], ['adrenaline', 1, ['epinephrine']], ['testosterone', 1], ['oestrogen', 1, ['estrogen']], ['progesterone', 2], ['glucagon', 2],
      ['thyroxine', 2, ['t4']], ['growth hormone', 2, ['somatotropin', 'hgh']], ['FSH', 3, ['follicle stimulating hormone']], ['LH', 3, ['luteinising hormone', 'luteinizing hormone']],
      ['oxytocin', 3], ['melatonin', 3], ['cortisol', 3], ['ADH', 3, ['antidiuretic hormone', 'vasopressin']], ['prolactin', 4],
      ['parathormone', 4, ['parathyroid hormone', 'pth']], ['calcitonin', 4], ['TSH', 4, ['thyroid stimulating hormone']], ['ACTH', 4, ['adrenocorticotropic hormone']],
      ['aldosterone', 4], ['gastrin', 4], ['secretin', 4], ['noradrenaline', 4, ['norepinephrine']], ['erythropoietin', 4, ['epo']], ['leptin', 4], ['ghrelin', 4],
      ['hCG', 4, ['human chorionic gonadotropin']], ['triiodothyronine', 4, ['t3']]] },
    { s: 'Biology', q: 'Name a human disease caused by a virus.', a: [
      ['COVID-19', 1, ['covid', 'coronavirus']], ['flu', 1, ['influenza']], ['common cold', 1, ['cold']], ['HIV', 1, ['aids']], ['measles', 2], ['chickenpox', 2],
      ['mumps', 2], ['polio', 3, ['poliomyelitis']], ['rabies', 3], ['Ebola', 3], ['smallpox', 3], ['rubella', 3, ['german measles']], ['hepatitis', 3, ['hepatitis b', 'hepatitis a', 'hepatitis c']],
      ['herpes', 3, ['cold sores', 'cold sore']], ['shingles', 3], ['glandular fever', 3, ['mono', 'mononucleosis']], ['warts', 3, ['verruca']], ['Zika', 4], ['dengue', 4, ['dengue fever']],
      ['yellow fever', 4], ['mpox', 4, ['monkeypox']], ['norovirus', 4, ['winter vomiting bug']], ['rotavirus', 4], ['SARS', 4], ['MERS', 4],
      ['hand, foot and mouth disease', 4, ['hand foot and mouth']], ['HPV', 4, ['human papillomavirus']], ['bronchiolitis', 4, ['rsv']]] },
    { s: 'Biology', q: 'Name a part of a flower.', a: [
      ['petal', 1], ['stamen', 1], ['stigma', 1], ['anther', 2], ['sepal', 2], ['ovary', 2], ['pollen', 2, ['pollen grain']], ['stem', 2, ['stalk']],
      ['filament', 3], ['carpel', 3, ['pistil']], ['style', 3], ['ovule', 3], ['receptacle', 3], ['nectary', 3, ['nectar']],
      ['pollen sac', 4], ['bract', 4], ['pedicel', 4], ['peduncle', 4], ['tepal', 4], ['embryo sac', 4], ['micropyle', 4], ['calyx', 4], ['corolla', 4]] },
    { s: 'Biology', q: 'Name a bone in the human body.', a: [
      ['femur', 1, ['thigh bone']], ['skull', 1, ['cranium']], ['rib', 1], ['spine', 1, ['vertebra', 'vertebrae', 'backbone']], ['tibia', 2, ['shin bone']], ['humerus', 2],
      ['radius', 2], ['ulna', 2], ['pelvis', 2, ['hip bone']], ['fibula', 3], ['patella', 3, ['kneecap']], ['clavicle', 3, ['collarbone']], ['scapula', 3, ['shoulder blade']],
      ['sternum', 3, ['breastbone']], ['mandible', 3, ['jaw', 'jawbone']], ['phalanges', 3, ['phalanx']], ['coccyx', 3, ['tailbone']], ['carpals', 3], ['tarsals', 3],
      ['metacarpals', 3], ['metatarsals', 3], ['stapes', 4, ['stirrup']], ['incus', 4, ['anvil']], ['malleus', 4, ['hammer']], ['sacrum', 4], ['ilium', 4],
      ['ischium', 4], ['pubis', 4], ['calcaneus', 4, ['heel bone']], ['talus', 4], ['hyoid', 4], ['maxilla', 4], ['zygomatic', 4, ['cheekbone']], ['scaphoid', 4],
      ['frontal bone', 4], ['parietal bone', 4], ['occipital bone', 4], ['temporal bone', 4], ['atlas', 4], ['axis', 4]] },
    { s: 'Biology', q: 'Name an enzyme.', a: [
      ['amylase', 1, ['salivary amylase', 'ptyalin']], ['lipase', 1], ['protease', 1], ['pepsin', 2], ['catalase', 2], ['trypsin', 3], ['maltase', 3], ['lactase', 3],
      ['sucrase', 3], ['DNA polymerase', 3], ['DNA ligase', 4], ['RNA polymerase', 4], ['restriction enzyme', 4, ['restriction endonuclease']], ['lysozyme', 4],
      ['rennin', 4, ['chymosin']], ['peptidase', 4], ['cellulase', 4], ['rubisco', 4], ['helicase', 4], ['reverse transcriptase', 4], ['carbonic anhydrase', 4],
      ['invertase', 4], ['chymotrypsin', 4], ['ATP synthase', 4], ['polyphenol oxidase', 4], ['zymase', 4], ['kinase', 4], ['luciferase', 4], ['pectinase', 4]] },
    { s: 'Biology', q: 'Name a blood vessel in the human body.', a: [
      ['artery', 1], ['vein', 1], ['capillary', 1], ['aorta', 1], ['vena cava', 2], ['pulmonary artery', 2], ['pulmonary vein', 2], ['coronary artery', 2],
      ['carotid artery', 3], ['jugular vein', 3], ['hepatic portal vein', 3], ['renal artery', 3], ['renal vein', 3], ['hepatic artery', 3], ['hepatic vein', 3],
      ['femoral artery', 3], ['arteriole', 3], ['venule', 3], ['subclavian artery', 4, ['subclavian vein', 'subclavian']], ['mesenteric artery', 4],
      ['iliac artery', 4], ['brachial artery', 4], ['radial artery', 4], ['saphenous vein', 4], ['coronary vein', 4]] },
    { s: 'Biology', q: 'Name a part of the human brain.', a: [
      ['cerebrum', 1], ['cerebellum', 1], ['medulla oblongata', 2, ['medulla']], ['hypothalamus', 2], ['brain stem', 2, ['brainstem']], ['pituitary gland', 2, ['pituitary']],
      ['cerebral cortex', 3, ['cortex']], ['frontal lobe', 3], ['thalamus', 3], ['corpus callosum', 3], ['hippocampus', 3], ['temporal lobe', 3], ['occipital lobe', 3],
      ['parietal lobe', 3], ['amygdala', 4], ['pons', 4], ['midbrain', 4], ['meninges', 4], ['ventricle', 4], ['pineal gland', 4], ['Broca\'s area', 4],
      ['Wernicke\'s area', 4], ['basal ganglia', 4], ['grey matter', 4, ['gray matter']], ['white matter', 4], ['motor cortex', 4], ['olfactory bulb', 4]] },
    { s: 'Biology', q: 'Name a human disease caused by bacteria.', a: [
      ['tuberculosis', 1, ['tb']], ['salmonella', 1, ['salmonellosis']], ['food poisoning', 2], ['tetanus', 2, ['lockjaw']], ['cholera', 2], ['meningitis', 2, ['bacterial meningitis']],
      ['pneumonia', 2], ['typhoid', 3, ['typhoid fever']], ['whooping cough', 3, ['pertussis']], ['chlamydia', 3], ['syphilis', 3], ['gonorrhoea', 3, ['gonorrhea']],
      ['strep throat', 3], ['MRSA', 3], ['E. coli', 3, ['e coli']], ['diphtheria', 4], ['anthrax', 4], ['leprosy', 4], ['botulism', 4], ['Lyme disease', 4],
      ['listeriosis', 4, ['listeria']], ['bubonic plague', 4, ['plague', 'black death']], ['scarlet fever', 4], ['impetigo', 4], ['legionnaires disease', 4],
      ['C. diff', 4, ['clostridium difficile', 'c difficile']], ['campylobacter', 4]] },
    { s: 'Biology', q: 'Name a part of the digestive system.', a: [
      ['stomach', 1], ['mouth', 1], ['small intestine', 1], ['large intestine', 1], ['oesophagus', 2, ['esophagus', 'gullet', 'food pipe']], ['liver', 2], ['pancreas', 2],
      ['colon', 2], ['rectum', 2], ['anus', 2], ['teeth', 2, ['tooth']], ['tongue', 2], ['duodenum', 3], ['ileum', 3], ['gall bladder', 3, ['gallbladder']],
      ['appendix', 3], ['salivary gland', 3], ['villi', 3, ['villus']], ['epiglottis', 3], ['pharynx', 4], ['caecum', 4, ['cecum']], ['jejunum', 4],
      ['sphincter', 4, ['pyloric sphincter', 'cardiac sphincter']], ['bile duct', 4], ['microvilli', 4]] },
    // ---------------------------------------------------------------- Chemistry
    { s: 'Chemistry', q: 'Name one of the first 20 elements of the periodic table.', a: [
      ['hydrogen', 1], ['oxygen', 1], ['carbon', 1], ['helium', 1], ['nitrogen', 1], ['sodium', 2], ['lithium', 2], ['neon', 2], ['calcium', 2], ['magnesium', 2],
      ['chlorine', 2], ['potassium', 2], ['fluorine', 3], ['argon', 3], ['sulfur', 3, ['sulphur']], ['aluminium', 3, ['aluminum']], ['silicon', 3], ['phosphorus', 3],
      ['beryllium', 4], ['boron', 4]] },
    { s: 'Chemistry', q: 'Name a metal.', a: [
      ['iron', 1], ['copper', 1], ['gold', 1], ['silver', 1], ['aluminium', 1, ['aluminum']], ['zinc', 2], ['lead', 2], ['sodium', 2], ['magnesium', 2], ['tin', 2],
      ['potassium', 2], ['calcium', 2], ['lithium', 2], ['nickel', 3], ['titanium', 3], ['platinum', 3], ['mercury', 3], ['chromium', 3], ['tungsten', 3],
      ['uranium', 3], ['cobalt', 3], ['manganese', 4], ['barium', 4], ['cadmium', 4], ['vanadium', 4], ['plutonium', 4], ['palladium', 4], ['osmium', 4],
      ['iridium', 4], ['bismuth', 4], ['gallium', 4], ['caesium', 4, ['cesium']], ['rubidium', 4], ['strontium', 4], ['beryllium', 4]] },
    { s: 'Chemistry', q: 'Name a gas at room temperature.', a: [
      ['oxygen', 1], ['carbon dioxide', 1, ['co2']], ['nitrogen', 1], ['hydrogen', 1], ['helium', 1], ['methane', 2], ['neon', 2], ['argon', 2], ['chlorine', 2],
      ['carbon monoxide', 2], ['ammonia', 2], ['fluorine', 3], ['ozone', 3], ['krypton', 3], ['xenon', 3], ['radon', 3], ['sulfur dioxide', 3, ['sulphur dioxide']],
      ['propane', 3], ['butane', 3], ['nitrous oxide', 3, ['laughing gas']], ['nitrogen dioxide', 4], ['hydrogen sulfide', 4, ['hydrogen sulphide']], ['ethene', 4, ['ethylene']],
      ['ethyne', 4, ['acetylene']], ['ethane', 4], ['hydrogen chloride', 4], ['nitric oxide', 4, ['nitrogen monoxide']]] },
    { s: 'Chemistry', q: 'Name a homologous series in organic chemistry.', a: [
      ['alkanes', 1], ['alkenes', 1], ['alcohols', 1], ['alkynes', 2], ['carboxylic acids', 2], ['aldehydes', 2], ['ketones', 3], ['esters', 3],
      ['haloalkanes', 4, ['halogenoalkanes']], ['amines', 4], ['amides', 4], ['ethers', 4], ['nitriles', 4], ['cycloalkanes', 4], ['arenes', 4, ['aromatics']],
      ['phenols', 4], ['acyl chlorides', 4]] },
    { s: 'Chemistry', q: 'Name an element whose symbol doesn\'t start with the first letter of its English name.', a: [
      ['sodium', 1], ['potassium', 1], ['iron', 1], ['gold', 2], ['silver', 2], ['lead', 2], ['copper', 2], ['mercury', 3], ['tin', 3], ['tungsten', 4], ['antimony', 4]] },
    { s: 'Chemistry', q: 'Name a piece of lab equipment.', a: [
      ['beaker', 1], ['test tube', 1], ['Bunsen burner', 1], ['conical flask', 2, ['erlenmeyer flask']], ['pipette', 2], ['burette', 2], ['measuring cylinder', 2, ['graduated cylinder']],
      ['funnel', 2], ['thermometer', 2], ['tripod', 2], ['gauze', 3, ['wire gauze']], ['clamp', 3], ['retort stand', 3, ['clamp stand']], ['evaporating dish', 3, ['evaporating basin']],
      ['crucible', 3], ['volumetric flask', 3], ['round-bottomed flask', 3, ['round bottom flask']], ['condenser', 3, ['liebig condenser']], ['spatula', 3], ['tongs', 3],
      ['filter paper', 3], ['watch glass', 3], ['dropper', 3], ['test tube rack', 3], ['boiling tube', 4], ['wash bottle', 4], ['separating funnel', 4],
      ['pipette filler', 4], ['mortar and pestle', 4], ['heat proof mat', 4], ['glass rod', 4, ['stirring rod']], ['desiccator', 4], ['thistle funnel', 4],
      ['Buchner funnel', 4], ['fume cupboard', 4, ['fume hood']], ['electronic balance', 4, ['balance', 'scales']], ['goggles', 4, ['safety goggles', 'safety glasses']]] },
    { s: 'Chemistry', q: 'Name an acid.', a: [
      ['hydrochloric acid', 1, ['hcl', 'hydrochloric']], ['sulfuric acid', 1, ['sulphuric acid', 'sulfuric', 'sulphuric']], ['nitric acid', 1, ['nitric']],
      ['citric acid', 2, ['citric']], ['ethanoic acid', 2, ['acetic acid', 'vinegar', 'ethanoic']], ['carbonic acid', 3], ['phosphoric acid', 3], ['lactic acid', 3],
      ['methanoic acid', 3, ['formic acid']], ['ascorbic acid', 3, ['vitamin c']], ['hydrofluoric acid', 4], ['oxalic acid', 4], ['tartaric acid', 4], ['benzoic acid', 4],
      ['propanoic acid', 4], ['butanoic acid', 4], ['malic acid', 4], ['amino acid', 4], ['DNA', 4, ['deoxyribonucleic acid']], ['stearic acid', 4],
      ['hydrobromic acid', 4], ['fatty acid', 4], ['folic acid', 4], ['salicylic acid', 4]] },
    // ---------------------------------------------------------------- Physics
    { s: 'Physics', q: 'Name a type of electromagnetic radiation.', a: [
      ['visible light', 1, ['light', 'visible']], ['X-rays', 1], ['ultraviolet', 1, ['uv', 'uv light']], ['radio waves', 2, ['radio']], ['microwaves', 2],
      ['infrared', 2, ['ir', 'infrared radiation']], ['gamma rays', 2, ['gamma', 'gamma radiation']]] },
    { s: 'Physics', q: 'Name a unit used in physics.', a: [
      ['metre', 1, ['meter']], ['kilogram', 1], ['second', 1], ['newton', 1], ['joule', 1], ['watt', 2], ['volt', 2], ['ampere', 2, ['amp']], ['ohm', 2],
      ['kelvin', 2], ['hertz', 2], ['pascal', 2], ['coulomb', 3], ['mole', 3], ['tesla', 3], ['decibel', 3], ['farad', 3], ['candela', 4], ['weber', 4], ['henry', 4],
      ['becquerel', 4], ['gray', 4], ['sievert', 4], ['lux', 4], ['electronvolt', 4, ['electron volt']], ['radian', 4], ['kilowatt-hour', 4, ['kilowatt hour', 'kwh']],
      ['light year', 4]] },
    { s: 'Physics', q: 'Name a renewable energy source.', a: [
      ['solar', 1, ['solar power', 'solar energy']], ['wind', 1, ['wind power', 'wind energy']], ['hydroelectric', 1, ['hydro', 'hydropower', 'water']], ['tidal', 2],
      ['geothermal', 2], ['wave', 2, ['wave power']], ['biomass', 3], ['biofuel', 3, ['biodiesel', 'bioethanol']], ['biogas', 4, ['anaerobic digestion']],
      ['wood', 4], ['landfill gas', 4], ['solar thermal', 4], ['ocean thermal', 4], ['green hydrogen', 4]] },
    { s: 'Physics', q: 'Name a famous scientist.', a: [
      ['Albert Einstein', 1, ['einstein']], ['Isaac Newton', 1, ['newton']], ['Charles Darwin', 1, ['darwin']], ['Marie Curie', 1, ['curie']], ['Stephen Hawking', 2, ['hawking']],
      ['Galileo Galilei', 2, ['galileo']], ['Nikola Tesla', 2, ['tesla']], ['Thomas Edison', 2, ['edison']], ['Michael Faraday', 3, ['faraday']], ['Gregor Mendel', 3, ['mendel']],
      ['Louis Pasteur', 3, ['pasteur']], ['Robert Boyle', 3, ['boyle']], ['Robert Hooke', 3, ['hooke']], ['Johannes Kepler', 3, ['kepler']], ['Copernicus', 3, ['nicolaus copernicus']],
      ['Niels Bohr', 3, ['bohr']], ['Ernest Rutherford', 3, ['rutherford']], ['Alexander Fleming', 3, ['fleming']], ['Rosalind Franklin', 3, ['franklin']],
      ['Dmitri Mendeleev', 3, ['mendeleev']], ['Archimedes', 3], ['James Watson', 3, ['watson']], ['Francis Crick', 3, ['crick']], ['John Dalton', 4, ['dalton']],
      ['James Clerk Maxwell', 4, ['maxwell']], ['Max Planck', 4, ['planck']], ['Werner Heisenberg', 4, ['heisenberg']], ['Erwin Schrödinger', 4, ['schrodinger']],
      ['Antoine Lavoisier', 4, ['lavoisier']], ['Lord Kelvin', 4, ['kelvin', 'william thomson']], ['James Joule', 4, ['joule']], ['Georg Ohm', 4, ['ohm']],
      ['Alessandro Volta', 4, ['volta']], ['Richard Feynman', 4, ['feynman']], ['Edwin Hubble', 4, ['hubble']], ['Ernest Walton', 4, ['walton']],
      ['William Rowan Hamilton', 4, ['hamilton']], ['Jocelyn Bell Burnell', 4, ['bell burnell']], ['Ada Lovelace', 4, ['lovelace']], ['Alan Turing', 4, ['turing']],
      ['George Stokes', 4, ['stokes']], ['John Tyndall', 4, ['tyndall']], ['Kathleen Lonsdale', 4, ['lonsdale']]] },
    { s: 'Physics', q: 'Name a form of energy.', a: [
      ['kinetic', 1, ['kinetic energy']], ['potential', 1, ['potential energy']], ['heat', 1, ['thermal', 'thermal energy', 'heat energy']], ['light', 1, ['light energy']],
      ['sound', 1, ['sound energy']], ['chemical', 2, ['chemical energy']], ['electrical', 2, ['electrical energy', 'electric', 'electricity']], ['nuclear', 2, ['nuclear energy']],
      ['gravitational potential', 3, ['gravitational']], ['elastic potential', 3, ['elastic', 'strain energy']], ['magnetic', 3], ['radiant', 3, ['electromagnetic']],
      ['mechanical', 3], ['internal energy', 4], ['solar', 3], ['latent heat', 4]] },
    { s: 'Physics', q: 'Name a vector quantity.', a: [
      ['velocity', 1], ['force', 1], ['acceleration', 1], ['displacement', 1], ['momentum', 2], ['weight', 2], ['friction', 3], ['impulse', 3], ['torque', 3, ['moment']],
      ['electric field strength', 3, ['electric field']], ['magnetic flux density', 3, ['magnetic field', 'magnetic field strength']], ['gravitational field strength', 3, ['gravitational field']],
      ['tension', 4], ['thrust', 4], ['drag', 4, ['air resistance']], ['lift', 4], ['upthrust', 4, ['buoyancy']], ['angular momentum', 4], ['angular velocity', 4]] },
    // ---------------------------------------------------------------- Geography
    { s: 'Geography', q: 'Name a landform made by a river.', a: [
      ['waterfall', 1], ['meander', 1], ['oxbow lake', 1], ['delta', 2], ['floodplain', 2, ['flood plain']], ['V-shaped valley', 2], ['levee', 2, ['natural levee']],
      ['gorge', 3], ['plunge pool', 3], ['estuary', 3], ['pothole', 3], ['rapids', 3], ['river cliff', 3], ['slip-off slope', 3, ['point bar']],
      ['interlocking spurs', 3], ['braided channel', 4, ['braided river']], ['alluvial fan', 4], ['river terrace', 4, ['terrace']], ['canyon', 4],
      ['mudflat', 4], ['salt marsh', 4, ['saltmarsh']], ['bluff', 4], ['incised meander', 4]] },
    { s: 'Geography', q: 'Name a type of rock.', a: [
      ['granite', 1], ['limestone', 1], ['basalt', 1], ['sandstone', 1], ['marble', 2], ['slate', 2], ['shale', 2], ['igneous', 2], ['sedimentary', 2], ['metamorphic', 2],
      ['quartzite', 3], ['chalk', 3], ['obsidian', 3], ['pumice', 3], ['gneiss', 3], ['schist', 3], ['coal', 3], ['conglomerate', 4], ['mudstone', 4], ['dolerite', 4],
      ['gabbro', 4], ['andesite', 4], ['rhyolite', 4], ['tuff', 4], ['flint', 4], ['breccia', 4], ['siltstone', 4], ['diorite', 4], ['chert', 4], ['scoria', 4]] },
    { s: 'Geography', q: 'Name a county in Ireland.', a: [
      ['Dublin', 1], ['Cork', 1], ['Galway', 1], ['Kerry', 1], ['Limerick', 2], ['Mayo', 2], ['Donegal', 2], ['Wicklow', 2], ['Clare', 2], ['Kildare', 2], ['Meath', 2],
      ['Wexford', 2], ['Waterford', 2], ['Tipperary', 2], ['Sligo', 3], ['Kilkenny', 3], ['Louth', 3], ['Westmeath', 3], ['Antrim', 3], ['Down', 3], ['Offaly', 3],
      ['Laois', 3], ['Carlow', 3], ['Roscommon', 3], ['Cavan', 3], ['Monaghan', 3], ['Longford', 4], ['Leitrim', 4], ['Armagh', 4], ['Tyrone', 4], ['Fermanagh', 4],
      ['Derry', 4, ['londonderry']]] },
    { s: 'Geography', q: 'Name a river in Ireland.', a: [
      ['Shannon', 1], ['Liffey', 1], ['Lee', 2], ['Boyne', 2], ['Corrib', 2], ['Suir', 2], ['Barrow', 3], ['Nore', 3], ['Blackwater', 3], ['Erne', 3], ['Slaney', 3],
      ['Foyle', 3], ['Bann', 3], ['Moy', 3], ['Lagan', 4], ['Dodder', 4], ['Tolka', 4], ['Fergus', 4], ['Feale', 4], ['Laune', 4], ['Bandon', 4], ['Inny', 4],
      ['Avoca', 4], ['Garavogue', 4], ['Suck', 4], ['Brosna', 4], ['Maigue', 4], ['Deel', 4], ['Finn', 4], ['Mourne', 4], ['Clare River', 4], ['Owenmore', 4],
      ['Erriff', 4], ['Dargle', 4], ['Camac', 4], ['Fane', 4]] },
    { s: 'Geography', q: 'Name a country in the EU.', a: [
      ['France', 1], ['Germany', 1], ['Spain', 1], ['Italy', 1], ['Ireland', 1], ['Portugal', 2], ['Belgium', 2], ['Netherlands', 2, ['holland', 'the netherlands']],
      ['Poland', 2], ['Greece', 2], ['Austria', 2], ['Sweden', 2], ['Denmark', 2], ['Finland', 3], ['Czechia', 3, ['czech republic']], ['Hungary', 3], ['Romania', 3],
      ['Croatia', 3], ['Luxembourg', 3], ['Bulgaria', 3], ['Slovakia', 4], ['Slovenia', 4], ['Lithuania', 4], ['Latvia', 4], ['Estonia', 4], ['Cyprus', 4], ['Malta', 4]] },
    { s: 'Geography', q: 'Name a landform made by glaciers.', a: [
      ['U-shaped valley', 1, ['glacial valley']], ['corrie', 1, ['cirque', 'cwm']], ['drumlin', 1], ['moraine', 2, ['terminal moraine', 'lateral moraine', 'medial moraine', 'ground moraine']],
      ['arête', 2, ['arete']], ['pyramidal peak', 2, ['horn']], ['hanging valley', 2], ['ribbon lake', 2], ['esker', 2], ['erratic', 3, ['glacial erratic']],
      ['tarn', 3, ['corrie lake']], ['outwash plain', 3, ['sandur']], ['kame', 4], ['kettle hole', 4, ['kettle lake', 'kettle']], ['roche moutonnée', 4, ['roche moutonnee']],
      ['truncated spur', 4], ['fjord', 4, ['fiord']], ['crag and tail', 4], ['boulder clay', 4, ['till', 'glacial till']], ['striations', 4]] },
    { s: 'Geography', q: 'Name a coastal landform.', a: [
      ['beach', 1], ['cliff', 1], ['sea stack', 1, ['stack']], ['sea arch', 1, ['arch']], ['sea cave', 2, ['cave']], ['headland', 2], ['bay', 2], ['sand dune', 2, ['dune']],
      ['spit', 2, ['sand spit']], ['stump', 3, ['sea stump']], ['tombolo', 3], ['lagoon', 3], ['wave-cut platform', 3, ['wave cut platform']], ['blowhole', 3],
      ['sandbar', 3, ['bar', 'barrier beach']], ['salt marsh', 4, ['saltmarsh']], ['cove', 4], ['storm beach', 4], ['geo', 4], ['raised beach', 4], ['berm', 4],
      ['notch', 4, ['wave-cut notch']]] },
    { s: 'Geography', q: 'Name an Irish mountain or mountain range.', a: [
      ['Carrauntoohil', 1], ['Croagh Patrick', 1], ['Errigal', 2], ['Wicklow Mountains', 2], ['MacGillycuddy\'s Reeks', 2, ['the reeks', 'macgillycuddys reeks']],
      ['Mourne Mountains', 2, ['mournes']], ['Lugnaquilla', 3], ['Slieve Donard', 3], ['Galtymore', 3], ['Galtee Mountains', 3, ['galtees']], ['Benbulbin', 3, ['ben bulben']],
      ['Mount Brandon', 3, ['brandon']], ['Twelve Bens', 3, ['twelve pins']], ['Sugarloaf', 3, ['great sugar loaf']], ['Nephin', 4], ['Mweelrea', 4], ['Comeragh Mountains', 4],
      ['Knockmealdown Mountains', 4], ['Slieve Bloom', 4], ['Sperrins', 4, ['sperrin mountains']], ['Derryveagh Mountains', 4], ['Ballyhoura Mountains', 4],
      ['Caha Mountains', 4], ['Dublin Mountains', 4], ['Maumturks', 4], ['Slieve League', 4, ['sliabh liag']], ['Mangerton', 4], ['Kippure', 4], ['Djouce', 4],
      ['Silvermines', 4]] },
    // ---------------------------------------------------------------- History
    { s: 'History', q: 'Name a signatory of the 1916 Proclamation.', a: [
      ['Patrick Pearse', 1, ['pearse', 'padraig pearse', 'p h pearse']], ['James Connolly', 1, ['connolly']],
      ['Thomas Clarke', 2, ['tom clarke', 'clarke']], ['Joseph Plunkett', 2, ['plunkett', 'joseph mary plunkett']],
      ['Seán Mac Diarmada', 3, ['mac diarmada', 'sean mcdermott', 'mcdermott']], ['Thomas MacDonagh', 3, ['macdonagh']], ['Éamonn Ceannt', 3, ['ceannt']]] },
    { s: 'History', q: 'Name someone who has been Taoiseach.', a: [
      ['Leo Varadkar', 1, ['varadkar']], ['Micheál Martin', 1, ['martin']], ['Enda Kenny', 1, ['kenny']], ['Simon Harris', 1, ['harris']],
      ['Bertie Ahern', 2, ['ahern']], ['Éamon de Valera', 2, ['de valera', 'dev']], ['Seán Lemass', 3, ['lemass']], ['Jack Lynch', 3, ['lynch']],
      ['Garret FitzGerald', 3, ['fitzgerald']], ['Charles Haughey', 3, ['haughey']], ['Albert Reynolds', 3, ['reynolds']], ['Brian Cowen', 3, ['cowen']],
      ['John Bruton', 4, ['bruton']], ['Liam Cosgrave', 4], ['John A. Costello', 4, ['costello', 'john costello']]] },
    { s: 'History', q: 'Name a President of the United States.', a: [
      ['Donald Trump', 1, ['trump']], ['Joe Biden', 1, ['biden']], ['Barack Obama', 1, ['obama']], ['Abraham Lincoln', 1, ['lincoln']], ['George Washington', 1, ['washington']],
      ['John F. Kennedy', 1, ['jfk', 'kennedy', 'john kennedy']], ['George W. Bush', 2, ['bush', 'george bush']], ['Bill Clinton', 2, ['clinton']], ['Ronald Reagan', 2, ['reagan']],
      ['Franklin D. Roosevelt', 2, ['fdr', 'franklin roosevelt']], ['Richard Nixon', 2, ['nixon']], ['Thomas Jefferson', 3, ['jefferson']], ['Theodore Roosevelt', 3, ['teddy roosevelt']],
      ['Jimmy Carter', 3, ['carter']], ['Harry Truman', 3, ['truman']], ['Dwight Eisenhower', 3, ['eisenhower']], ['Lyndon B. Johnson', 3, ['lbj', 'lyndon johnson']],
      ['George H. W. Bush', 3, ['bush senior']], ['Gerald Ford', 3, ['ford']], ['Woodrow Wilson', 4, ['wilson']], ['John Adams', 4], ['James Madison', 4, ['madison']],
      ['James Monroe', 4, ['monroe']], ['Andrew Jackson', 4, ['jackson']], ['Ulysses S. Grant', 4, ['grant']], ['Herbert Hoover', 4, ['hoover']],
      ['Calvin Coolidge', 4, ['coolidge']], ['William McKinley', 4, ['mckinley']], ['John Quincy Adams', 4], ['James Polk', 4, ['polk']], ['Andrew Johnson', 4],
      ['Chester Arthur', 4], ['Grover Cleveland', 4, ['cleveland']], ['William Taft', 4, ['taft']], ['Warren Harding', 4, ['harding']]] },
    { s: 'History', q: 'Name a country that fought in World War II.', a: [
      ['Germany', 1], ['Britain', 1, ['uk', 'united kingdom', 'england', 'great britain']], ['USA', 1, ['america', 'united states', 'us']], ['France', 1],
      ['Soviet Union', 1, ['ussr', 'russia']], ['Japan', 1], ['Italy', 1], ['Poland', 2], ['China', 2], ['Canada', 2], ['Australia', 2], ['New Zealand', 3],
      ['India', 3], ['Netherlands', 3, ['holland']], ['Belgium', 3], ['Norway', 3], ['Greece', 3], ['Hungary', 3], ['Finland', 3], ['South Africa', 3],
      ['Yugoslavia', 4], ['Romania', 4], ['Bulgaria', 4], ['Czechoslovakia', 4], ['Brazil', 4], ['Mexico', 4], ['Philippines', 4], ['Thailand', 4],
      ['Denmark', 4], ['Mongolia', 4], ['Ethiopia', 4], ['Luxembourg', 4]] },
    { s: 'History', q: 'Name a figure from Irish history before 1950.', a: [
      ['Michael Collins', 1, ['collins']], ['Éamon de Valera', 1, ['de valera', 'dev']], ['Patrick Pearse', 1, ['pearse']], ['James Connolly', 1, ['connolly']],
      ['Countess Markievicz', 2, ['markievicz', 'constance markievicz']], ['Daniel O\'Connell', 2, ['oconnell']], ['Charles Stewart Parnell', 2, ['parnell']],
      ['Wolfe Tone', 2, ['theobald wolfe tone', 'tone']], ['Arthur Griffith', 2, ['griffith']], ['Robert Emmet', 3, ['emmet']], ['Edward Carson', 3, ['carson']],
      ['John Redmond', 3, ['redmond']], ['Kevin Barry', 3], ['Cathal Brugha', 3, ['brugha']], ['Roger Casement', 3, ['casement']], ['Thomas Clarke', 3, ['tom clarke']],
      ['Michael Davitt', 3, ['davitt']], ['James Larkin', 3, ['larkin', 'big jim larkin']], ['Brian Boru', 3], ['Saint Patrick', 3, ['st patrick']],
      ['Grace O\'Malley', 3, ['granuaile']], ['Harry Boland', 4, ['boland']], ['Terence MacSwiney', 4, ['macswiney']], ['Eoin MacNeill', 4, ['macneill']],
      ['Kevin O\'Higgins', 4, ['ohiggins']], ['W. T. Cosgrave', 4, ['wt cosgrave', 'william cosgrave']], ['Richard Mulcahy', 4, ['mulcahy']], ['Erskine Childers', 4, ['childers']],
      ['Maud Gonne', 4, ['gonne']], ['Liam Lynch', 4], ['Dan Breen', 4, ['breen']], ['Hanna Sheehy-Skeffington', 4, ['sheehy skeffington']], ['Thomas Davis', 4],
      ['Isaac Butt', 4, ['butt']], ['Henry Grattan', 4, ['grattan']], ['Hugh O\'Neill', 4], ['Red Hugh O\'Donnell', 4, ['hugh odonnell']], ['Thomas MacDonagh', 4, ['macdonagh']],
      ['Joseph Plunkett', 4, ['plunkett']], ['Seán Mac Diarmada', 4, ['mac diarmada', 'sean mcdermott']], ['Éamonn Ceannt', 4, ['ceannt']], ['Kathleen Lynn', 4],
      ['Elizabeth O\'Farrell', 4], ['Rory O\'Connor', 4], ['Seán T. O\'Kelly', 4, ['sean t okelly']], ['Douglas Hyde', 4, ['hyde']]] },
    // ---------------------------------------------------------------- English
    { s: 'English', q: 'Name a play by Shakespeare.', a: [
      ['Macbeth', 1], ['Romeo and Juliet', 1], ['Hamlet', 1], ['King Lear', 2, ['lear']], ['Othello', 2], ['A Midsummer Night\'s Dream', 2, ['midsummer nights dream']],
      ['The Tempest', 2], ['Julius Caesar', 2], ['Twelfth Night', 3], ['The Merchant of Venice', 3], ['Much Ado About Nothing', 3], ['As You Like It', 3],
      ['The Taming of the Shrew', 3], ['Richard III', 3, ['richard the third']], ['Henry V', 4, ['henry the fifth']], ['Antony and Cleopatra', 4], ['Coriolanus', 4],
      ['Titus Andronicus', 4], ['The Winter\'s Tale', 4], ['Henry IV', 4, ['henry the fourth']], ['Henry VI', 4, ['henry the sixth']], ['Henry VIII', 4, ['henry the eighth']],
      ['Richard II', 4, ['richard the second']], ['King John', 4], ['Measure for Measure', 4], ['All\'s Well That Ends Well', 4], ['The Comedy of Errors', 4],
      ['The Two Gentlemen of Verona', 4], ['Love\'s Labour\'s Lost', 4], ['The Merry Wives of Windsor', 4], ['Troilus and Cressida', 4], ['Timon of Athens', 4],
      ['Pericles', 4], ['Cymbeline', 4]] },
    { s: 'English', q: 'Name a literary or poetic device.', a: [
      ['metaphor', 1], ['simile', 1], ['alliteration', 1], ['personification', 1], ['onomatopoeia', 2], ['hyperbole', 2], ['imagery', 2], ['rhyme', 2], ['repetition', 2],
      ['rhetorical question', 2], ['assonance', 3], ['enjambment', 3], ['oxymoron', 3], ['sibilance', 3], ['juxtaposition', 3], ['symbolism', 3], ['irony', 3],
      ['pathetic fallacy', 3], ['foreshadowing', 3], ['flashback', 3], ['allusion', 3], ['pun', 3], ['paradox', 3], ['dramatic irony', 3], ['soliloquy', 3],
      ['euphemism', 3], ['motif', 3], ['rule of three', 3, ['tricolon']], ['caesura', 4], ['anaphora', 4], ['consonance', 4], ['satire', 4], ['allegory', 4],
      ['metonymy', 4], ['synecdoche', 4], ['litotes', 4], ['chiasmus', 4], ['zeugma', 4], ['volta', 4], ['refrain', 4], ['iambic pentameter', 4], ['free verse', 4],
      ['blank verse', 4], ['couplet', 4, ['rhyming couplet']], ['colloquialism', 4], ['bathos', 4], ['apostrophe', 4], ['polysyndeton', 4], ['asyndeton', 4],
      ['stream of consciousness', 4], ['internal rhyme', 4], ['half rhyme', 4, ['slant rhyme']], ['cliffhanger', 4], ['epiphany', 4]] },
    { s: 'English', q: 'Name an Irish writer or poet.', a: [
      ['W. B. Yeats', 1, ['yeats', 'wb yeats', 'william butler yeats']], ['Seamus Heaney', 1, ['heaney']], ['James Joyce', 1, ['joyce']], ['Oscar Wilde', 1, ['wilde']],
      ['Samuel Beckett', 2, ['beckett']], ['Jonathan Swift', 2, ['swift']], ['Sally Rooney', 2, ['rooney']], ['Patrick Kavanagh', 2, ['kavanagh']], ['Eavan Boland', 2, ['boland']],
      ['Bram Stoker', 2, ['stoker']], ['George Bernard Shaw', 3, ['shaw', 'bernard shaw']], ['Roddy Doyle', 3, ['doyle']], ['C. S. Lewis', 3, ['cs lewis']],
      ['Brendan Behan', 3, ['behan']], ['Seán O\'Casey', 3, ['ocasey']], ['J. M. Synge', 3, ['synge']], ['Frank McCourt', 3, ['mccourt']], ['Maeve Binchy', 3, ['binchy']],
      ['Brian Friel', 3, ['friel']], ['Colm Tóibín', 3, ['toibin']], ['John McGahern', 3, ['mcgahern']], ['Edna O\'Brien', 3], ['Paula Meehan', 4, ['meehan']],
      ['Derek Mahon', 4, ['mahon']], ['Michael Longley', 4, ['longley']], ['Eiléan Ní Chuilleanáin', 4, ['ni chuilleanain']], ['Elizabeth Bowen', 4, ['bowen']],
      ['Oliver Goldsmith', 4, ['goldsmith']], ['Flann O\'Brien', 4], ['Anne Enright', 4, ['enright']], ['John Banville', 4, ['banville']], ['Louis MacNeice', 4, ['macneice']],
      ['Paul Durcan', 4, ['durcan']], ['Cecelia Ahern', 4], ['Marian Keyes', 4, ['keyes']], ['Marina Carr', 4], ['Martin McDonagh', 4, ['mcdonagh']],
      ['Claire Keegan', 4, ['keegan']], ['Paul Lynch', 4], ['Doireann Ní Ghríofa', 4, ['ni ghriofa']], ['Máirtín Ó Cadhain', 4, ['o cadhain']], ['Peig Sayers', 4, ['peig']],
      ['Eoin Colfer', 4, ['colfer']], ['John Boyne', 4, ['boyne']], ['Emma Donoghue', 4, ['donoghue']]] },
    // ---------------------------------------------------------------- Maths
    { s: 'Maths', q: 'Name a prime number under 100.', a: [
      ['2', 1], ['3', 1], ['5', 1], ['7', 1], ['11', 2], ['13', 2], ['17', 2], ['19', 2], ['23', 3], ['29', 3], ['31', 3], ['37', 3], ['41', 3], ['43', 3], ['47', 3],
      ['53', 4], ['59', 4], ['61', 4], ['67', 4], ['71', 4], ['73', 4], ['79', 4], ['83', 4], ['89', 4], ['97', 4]] },
    { s: 'Maths', q: 'Name a type of number.', a: [
      ['prime', 1], ['even', 1], ['odd', 1], ['integer', 1, ['integers']], ['natural', 2, ['natural number', 'counting number']], ['rational', 2], ['irrational', 2],
      ['real', 2], ['complex', 2], ['negative', 2], ['positive', 2], ['whole', 2, ['whole number']], ['square', 3, ['square number']], ['imaginary', 3], ['decimal', 3],
      ['fraction', 3], ['composite', 3], ['cube', 3, ['cube number']], ['triangular', 4, ['triangular number']], ['perfect', 4, ['perfect number']], ['Fibonacci', 4],
      ['surd', 4], ['transcendental', 4], ['recurring decimal', 4], ['factorial', 4], ['index', 4, ['indices', 'power', 'exponent']]] },
    { s: 'Maths', q: 'Name a 2D shape.', a: [
      ['circle', 1], ['square', 1], ['triangle', 1], ['rectangle', 1], ['pentagon', 2], ['hexagon', 2], ['octagon', 2], ['oval', 2], ['rhombus', 2], ['parallelogram', 2],
      ['trapezium', 2, ['trapezoid']], ['kite', 2], ['heptagon', 3], ['nonagon', 3], ['decagon', 3], ['ellipse', 3], ['semicircle', 3], ['sector', 3], ['star', 3],
      ['quadrilateral', 3], ['polygon', 3], ['equilateral triangle', 3], ['isosceles triangle', 3], ['scalene triangle', 3], ['right-angled triangle', 3, ['right angled triangle']],
      ['dodecagon', 4], ['crescent', 4], ['annulus', 4], ['segment', 4], ['hendecagon', 4, ['undecagon']], ['parabola', 4]] },
    { s: 'Maths', q: 'Name a 3D shape.', a: [
      ['cube', 1], ['sphere', 1], ['cylinder', 1], ['cone', 1], ['pyramid', 1], ['cuboid', 2], ['prism', 2], ['triangular prism', 2], ['hemisphere', 2],
      ['square-based pyramid', 3, ['square based pyramid']], ['tetrahedron', 3], ['octahedron', 3], ['dodecahedron', 4], ['icosahedron', 4], ['torus', 4, ['doughnut']],
      ['pentagonal prism', 4], ['hexagonal prism', 4], ['frustum', 4], ['ellipsoid', 4], ['polyhedron', 4]] },
    { s: 'Maths', q: 'Name a word from statistics or probability.', a: [
      ['mean', 1, ['average']], ['median', 1], ['mode', 1], ['range', 1], ['probability', 2], ['frequency', 2], ['standard deviation', 2], ['histogram', 2],
      ['bar chart', 2], ['pie chart', 2], ['outlier', 2], ['sample', 2], ['population', 2], ['quartile', 3, ['upper quartile', 'lower quartile']],
      ['interquartile range', 3], ['correlation', 3], ['bias', 3], ['variance', 3], ['scatter plot', 3, ['scatter graph']], ['line of best fit', 3], ['percentile', 3],
      ['stem and leaf', 3, ['stem and leaf plot']], ['outcome', 3], ['event', 3], ['sample space', 3], ['expected value', 3], ['normal distribution', 4],
      ['hypothesis test', 4, ['hypothesis testing', 'null hypothesis']], ['z-score', 4, ['z score']], ['confidence interval', 4], ['margin of error', 4], ['binomial', 4],
      ['independent', 4], ['mutually exclusive', 4], ['random variable', 4], ['tree diagram', 4], ['Venn diagram', 3], ['cumulative frequency', 4], ['p-value', 4, ['p value']]] },
    // ---------------------------------------------------------------- Business & Economics
    { s: 'Business', q: 'Name a source of finance for a business.', a: [
      ['bank loan', 1, ['loan', 'long term loan', 'medium term loan', 'term loan']], ['overdraft', 1, ['bank overdraft']], ['grant', 2, ['government grant']],
      ['credit card', 2], ['personal savings', 2, ['savings', 'owners savings']], ['share capital', 2, ['shares', 'equity', 'selling shares']], ['leasing', 3, ['lease']],
      ['hire purchase', 3], ['venture capital', 3], ['trade credit', 3], ['crowdfunding', 3], ['mortgage', 3], ['retained earnings', 3, ['retained profit', 'retained profits']],
      ['family and friends', 3, ['friends and family']], ['credit union', 3], ['business angel', 4, ['angel investor']], ['debentures', 4], ['factoring', 4, ['debt factoring']],
      ['sale and leaseback', 4], ['accrued expenses', 4], ['invoice discounting', 4], ['sale of assets', 4], ['microfinance', 4], ['Enterprise Ireland', 4]] },
    { s: 'Business', q: 'Name a tax paid in Ireland.', a: [
      ['income tax', 1, ['paye']], ['VAT', 1, ['value added tax']], ['PRSI', 2], ['USC', 2, ['universal social charge']], ['property tax', 2, ['local property tax', 'lpt']],
      ['corporation tax', 2], ['motor tax', 3, ['road tax', 'car tax']], ['capital gains tax', 3, ['cgt']], ['excise duty', 3, ['excise']], ['stamp duty', 3],
      ['carbon tax', 3], ['capital acquisitions tax', 4, ['inheritance tax', 'gift tax', 'cat']], ['DIRT', 4, ['deposit interest retention tax']], ['customs duty', 4, ['tariff']],
      ['commercial rates', 4, ['rates']], ['sugar tax', 4], ['vacant homes tax', 4], ['plastic bag levy', 4], ['betting duty', 4], ['VRT', 4, ['vehicle registration tax']]] },
    { s: 'Business', q: 'Name a type of business organisation.', a: [
      ['sole trader', 1], ['partnership', 1], ['private limited company', 1, ['ltd', 'limited company', 'private company']], ['public limited company', 2, ['plc', 'public company']],
      ['co-operative', 2, ['cooperative', 'co op']], ['franchise', 2], ['multinational', 2, ['mnc', 'transnational']], ['state-owned enterprise', 3, ['semi-state', 'state owned', 'state body']],
      ['joint venture', 3], ['strategic alliance', 3, ['alliance']], ['social enterprise', 3], ['charity', 3, ['non profit', 'not for profit']], ['designated activity company', 4, ['dac']],
      ['unlimited company', 4], ['holding company', 4], ['indigenous firm', 4], ['public-private partnership', 4, ['ppp']], ['community enterprise', 4]] },
    { s: 'Economics', q: 'Name an economist.', a: [
      ['Adam Smith', 1, ['smith']], ['John Maynard Keynes', 1, ['keynes']], ['Karl Marx', 1, ['marx']], ['Milton Friedman', 2, ['friedman']], ['David Ricardo', 2, ['ricardo']],
      ['Thomas Malthus', 2, ['malthus']], ['Alfred Marshall', 2, ['marshall']], ['Amartya Sen', 3, ['sen']], ['J. K. Galbraith', 3, ['galbraith']], ['Friedrich Hayek', 3, ['hayek']],
      ['Joseph Schumpeter', 3, ['schumpeter']], ['Joan Robinson', 3], ['John Stuart Mill', 3, ['mill', 'js mill']], ['Paul Krugman', 4, ['krugman']], ['Joseph Stiglitz', 4, ['stiglitz']],
      ['Thomas Piketty', 4, ['piketty']], ['Richard Cantillon', 4, ['cantillon']], ['Jean-Baptiste Say', 4, ['say']], ['Paul Samuelson', 4, ['samuelson']], ['Vilfredo Pareto', 4, ['pareto']],
      ['Thorstein Veblen', 4, ['veblen']], ['Elinor Ostrom', 4, ['ostrom']], ['Kate Raworth', 4, ['raworth']], ['Mariana Mazzucato', 4, ['mazzucato']], ['Daniel Kahneman', 4, ['kahneman']],
      ['Richard Thaler', 4, ['thaler']], ['Arthur Laffer', 4, ['laffer']], ['William Phillips', 4, ['phillips']], ['Ronald Coase', 4, ['coase']], ['Simon Kuznets', 4, ['kuznets']],
      ['Jeremy Bentham', 4, ['bentham']], ['Esther Duflo', 4, ['duflo']], ['Ben Bernanke', 4, ['bernanke']]] },
    { s: 'Economics', q: 'Name a type of unemployment, or a cause of inflation.', a: [
      ['structural unemployment', 1, ['structural']], ['cyclical unemployment', 1, ['cyclical']], ['frictional unemployment', 1, ['frictional']], ['seasonal unemployment', 1, ['seasonal']],
      ['demand-pull inflation', 2, ['demand pull']], ['cost-push inflation', 2, ['cost push']], ['technological unemployment', 3, ['technological']],
      ['voluntary unemployment', 3, ['voluntary']], ['long-term unemployment', 3], ['hidden unemployment', 4, ['disguised unemployment', 'underemployment']],
      ['imported inflation', 3], ['money supply', 3, ['printing money']], ['wage-price spiral', 4, ['wage price spiral']], ['rising oil prices', 4, ['oil prices']],
      ['indirect taxes', 4, ['vat increase', 'tax increase']], ['low interest rates', 4], ['expectations', 4, ['inflationary expectations']], ['residual unemployment', 4]] },
    // ---------------------------------------------------------------- Home Ec, PE, Art, Construction, languages
    { s: 'Home Economics', q: 'Name a food that is a good source of protein.', a: [
      ['meat', 1], ['eggs', 1, ['egg']], ['chicken', 1], ['fish', 1], ['beef', 2], ['milk', 2], ['cheese', 2], ['beans', 2, ['baked beans', 'kidney beans']], ['lentils', 2],
      ['nuts', 2, ['peanuts', 'almonds']], ['tofu', 2], ['yoghurt', 2, ['yogurt']], ['chickpeas', 3], ['soya', 3, ['soy', 'soya beans']], ['turkey', 3], ['pork', 3], ['lamb', 3],
      ['tuna', 3], ['salmon', 3], ['quinoa', 3], ['peas', 3], ['seeds', 3, ['chia seeds', 'pumpkin seeds']], ['peanut butter', 3], ['quorn', 4, ['mycoprotein']],
      ['tempeh', 4], ['seitan', 4], ['edamame', 4], ['cottage cheese', 4], ['whey', 4, ['protein powder']], ['prawns', 4, ['shellfish']], ['textured vegetable protein', 4, ['tvp']]] },
    { s: 'Home Economics', q: 'Name a method of cooking.', a: [
      ['boiling', 1, ['boil']], ['frying', 1, ['fry']], ['baking', 1, ['bake']], ['roasting', 1, ['roast']], ['grilling', 1, ['grill']], ['steaming', 2, ['steam']],
      ['microwaving', 2, ['microwave']], ['poaching', 2, ['poach']], ['stewing', 2, ['stew']], ['stir-frying', 2, ['stir fry']], ['deep-frying', 2, ['deep fry']],
      ['barbecuing', 3, ['bbq', 'barbecue']], ['braising', 3, ['braise']], ['sautéing', 3, ['saute', 'sauteing']], ['simmering', 3, ['simmer']], ['toasting', 3, ['toast']],
      ['air frying', 3, ['air fryer']], ['slow cooking', 3, ['slow cooker']], ['pressure cooking', 4, ['pressure cooker']], ['casseroling', 4, ['casserole']],
      ['sous vide', 4], ['smoking', 4], ['blanching', 4], ['broiling', 4], ['shallow frying', 3, ['shallow fry']], ['pot roasting', 4], ['flambé', 4, ['flambe']]] },
    { s: 'PE', q: 'Name a component of fitness.', a: [
      ['strength', 1], ['speed', 1], ['flexibility', 1], ['endurance', 1, ['stamina']], ['agility', 2], ['balance', 2], ['power', 2], ['coordination', 2, ['co-ordination']],
      ['cardiovascular endurance', 3, ['aerobic endurance', 'cardiorespiratory endurance', 'aerobic fitness']], ['muscular endurance', 3], ['reaction time', 3],
      ['body composition', 3], ['anaerobic endurance', 4, ['anaerobic fitness']], ['muscular strength', 4], ['core stability', 4]] },
    { s: 'PE', q: 'Name a muscle in the human body.', a: [
      ['biceps', 1, ['bicep']], ['triceps', 1, ['tricep']], ['quadriceps', 1, ['quads', 'quad']], ['hamstrings', 1, ['hamstring']], ['abdominals', 2, ['abs']],
      ['calf', 2, ['gastrocnemius', 'calves']], ['glutes', 2, ['gluteus maximus', 'gluteals']], ['pectorals', 2, ['pecs', 'pectoralis major']], ['deltoid', 2, ['delts']],
      ['heart', 3, ['cardiac muscle']], ['diaphragm', 3], ['trapezius', 3, ['traps']], ['latissimus dorsi', 3, ['lats']], ['obliques', 3], ['hip flexors', 3, ['iliopsoas']],
      ['soleus', 4], ['tibialis anterior', 4], ['rotator cuff', 4], ['adductors', 4], ['abductors', 4], ['sartorius', 4], ['intercostals', 4], ['masseter', 4],
      ['rhomboids', 4], ['erector spinae', 4], ['rectus abdominis', 4], ['transverse abdominis', 4], ['rectus femoris', 4], ['vastus lateralis', 4]] },
    { s: 'Art', q: 'Name a famous painter.', a: [
      ['Vincent van Gogh', 1, ['van gogh']], ['Pablo Picasso', 1, ['picasso']], ['Leonardo da Vinci', 1, ['da vinci', 'leonardo']], ['Claude Monet', 1, ['monet']],
      ['Michelangelo', 2], ['Frida Kahlo', 2, ['kahlo', 'frida']], ['Salvador Dalí', 2, ['dali']], ['Rembrandt', 2], ['Andy Warhol', 2, ['warhol']],
      ['Henri Matisse', 3, ['matisse']], ['Paul Cézanne', 3, ['cezanne']], ['Pierre-Auguste Renoir', 3, ['renoir']], ['Edgar Degas', 3, ['degas']], ['Édouard Manet', 3, ['manet']],
      ['Johannes Vermeer', 3, ['vermeer']], ['Caravaggio', 3], ['Raphael', 3], ['Sandro Botticelli', 3, ['botticelli']], ['Gustav Klimt', 3, ['klimt']], ['Edvard Munch', 3, ['munch']],
      ['J. M. W. Turner', 3, ['turner']], ['Jackson Pollock', 3, ['pollock']], ['Banksy', 3], ['John Constable', 4, ['constable']], ['Hokusai', 4], ['Mark Rothko', 4, ['rothko']],
      ['René Magritte', 4, ['magritte']], ['Wassily Kandinsky', 4, ['kandinsky']], ['Georges Seurat', 4, ['seurat']], ['Paul Gauguin', 4, ['gauguin']], ['Francisco Goya', 4, ['goya']],
      ['Diego Velázquez', 4, ['velazquez']], ['El Greco', 4], ['Titian', 4], ['Albrecht Dürer', 4, ['durer']], ['Hieronymus Bosch', 4, ['bosch']], ['Pieter Bruegel', 4, ['bruegel', 'brueghel']],
      ['Jack B. Yeats', 4, ['jack yeats']], ['Francis Bacon', 4, ['bacon']], ['Paul Henry', 4], ['Louis le Brocquy', 4, ['le brocquy']], ['Seán Keating', 4, ['keating']],
      ['Mainie Jellett', 4, ['jellett']], ['Evie Hone', 4], ['Harry Clarke', 4], ['David Hockney', 4, ['hockney']], ['Jean-Michel Basquiat', 4, ['basquiat']],
      ['Georgia O\'Keeffe', 4, ['okeeffe']], ['Edward Hopper', 4, ['hopper']], ['Roy Lichtenstein', 4, ['lichtenstein']], ['Artemisia Gentileschi', 4, ['gentileschi']]] },
    { s: 'Construction Studies', q: 'Name a tool used in woodwork.', a: [
      ['hammer', 1], ['saw', 1], ['chisel', 1], ['screwdriver', 1], ['drill', 1, ['power drill', 'hand drill']], ['plane', 2, ['smoothing plane', 'jack plane']], ['mallet', 2],
      ['sandpaper', 2, ['glasspaper']], ['tape measure', 2, ['measuring tape']], ['try square', 2, ['square']], ['clamp', 2, ['g clamp', 'sash clamp']], ['vice', 2, ['vise']],
      ['tenon saw', 3], ['coping saw', 3], ['spirit level', 3, ['level']], ['marking gauge', 3], ['bradawl', 3], ['rasp', 3], ['file', 3], ['jigsaw', 3], ['router', 3],
      ['sander', 3, ['orbital sander', 'belt sander']], ['band saw', 4, ['bandsaw']], ['lathe', 4, ['wood lathe']], ['spokeshave', 4], ['mortise gauge', 4], ['sliding bevel', 4, ['bevel']],
      ['countersink', 4], ['nail punch', 4], ['dovetail saw', 4], ['rip saw', 4], ['crosscut saw', 4], ['pillar drill', 4], ['marking knife', 4], ['circular saw', 4],
      ['mitre saw', 4, ['miter saw']], ['scraper', 4, ['cabinet scraper']]] },
    { s: 'French', q: 'Name a colour in French.', a: [
      ['rouge', 1], ['bleu', 1], ['vert', 1], ['jaune', 1], ['noir', 1], ['blanc', 1], ['orange', 2], ['rose', 2], ['violet', 2], ['gris', 2], ['marron', 2],
      ['brun', 3], ['beige', 3], ['turquoise', 3], ['doré', 3, ['dore']], ['argenté', 3, ['argente']], ['pourpre', 4], ['bordeaux', 4], ['kaki', 4], ['mauve', 4],
      ['écarlate', 4, ['ecarlate']], ['châtain', 4, ['chatain']], ['blond', 4], ['roux', 4], ['indigo', 4], ['lilas', 4], ['fuchsia', 4], ['crème', 4, ['creme']]] },
    { s: 'Irish', q: 'Name a colour in Irish.', a: [
      ['dearg', 1], ['gorm', 1], ['glas', 1], ['buí', 1, ['bui']], ['dubh', 1], ['bán', 1, ['ban']], ['oráiste', 2, ['oraiste']], ['bándearg', 2, ['bandearg']],
      ['corcra', 2], ['donn', 2], ['liath', 3], ['uaine', 3], ['órga', 3, ['orga']], ['airgeadach', 4, ['airgead']], ['flannbhuí', 4, ['flannbhui']], ['rua', 4],
      ['dúghorm', 4, ['dughorm']], ['fionn', 4], ['crón', 4, ['cron']]] },
    { s: 'Spanish', q: 'Name an animal in Spanish.', a: [
      ['perro', 1], ['gato', 1], ['caballo', 1], ['vaca', 2], ['cerdo', 2], ['pájaro', 2, ['pajaro']], ['pez', 2], ['ratón', 2, ['raton']], ['conejo', 2], ['oveja', 2],
      ['león', 2, ['leon']], ['tigre', 2], ['oso', 3], ['elefante', 3], ['mono', 3], ['serpiente', 3], ['pato', 3], ['pollo', 3], ['gallina', 3], ['lobo', 3], ['zorro', 3],
      ['tortuga', 3], ['rana', 3], ['burro', 3], ['toro', 3], ['cabra', 4], ['ballena', 4], ['delfín', 4, ['delfin']], ['jirafa', 4], ['águila', 4, ['aguila']],
      ['mariposa', 4], ['abeja', 4], ['araña', 4, ['arana']], ['tiburón', 4, ['tiburon']], ['cocodrilo', 4], ['pingüino', 4, ['pinguino']], ['búho', 4, ['buho']], ['hormiga', 4]] }
  ];

  var TIER_NAMES = ['Not on the list', 'Common', 'Uncommon', 'Rare', 'Very rare'];
  var TIER_POINTS = [0, 40, 60, 80, 100];
  var TYPO_PENALTY = 10;
  var TREEHOUSE_AT = 350;      // points needed to reach the top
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
