"""Set Treehouse answer tiers from how often each answer appears in books.

Rarer answers score more. For each question we look up every canonical answer in
Google Books Ngram (2000-2019, case-insensitive), rank the answers from most to
least written-about, and split them into quarters: the most common quarter is
tier 1, the rarest quarter tier 4.

Questions where book frequency would be misleading keep their hand-set tiers:
Irish words (no corpus), everyday-word answers ("depression", "henry", "power"),
sports results (fame isn't how often a county is written about), the 2016 French
regions, and people too recent for a corpus that ends in 2019. Lookups are cached in scripts/treehouse_ngrams.json so re-runs
are offline and reproducible.

    python3 scripts/treehouse_rarity.py          # rewrite tiers in daily-game.js
    python3 scripts/treehouse_rarity.py --dry    # just print the changes
"""
import json, subprocess, sys, time, urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GAME = ROOT / 'daily-game.js'
CACHE = ROOT / 'scripts' / 'treehouse_ngrams.json'
CORPUS = {'French': 'fr-2019', 'Spanish': 'es-2019'}
ENGLISH_ANSWERS = {'Name a country where Spanish is an official language.'}

# Keep hand tiers: no corpus (Irish) or answers that are everyday words.
HAND = {
    'Name one of the seven SI base units.',
    'Name a movement that can happen at a joint.',
    'Name one of the 22 SI derived units with a special name.',
    'Name a character in Macbeth.',
    'Name a character in Hamlet.',
    'Name a novel by Jane Austen.',
    'Name one of the main nutrient groups in food.',
    'Name a shelf of the Irish food pyramid.',
    'Name one of the seven elements of art.',
    'Name one of the 13 regions of metropolitan France.',
    'Name one of the five kingdoms of living things.',
    'Name one of the 11 components of fitness.',
    'Name a sport played under the GAA or its sister associations.',
    'Name a county that has won the All-Ireland Senior Football Championship.',
    'Name a county that has won the All-Ireland Senior Hurling Championship.',
    "Name a country that has won the men's FIFA World Cup.",
    "Name a team in the men's Six Nations rugby championship.",
    'Name a type of radioactive decay.',
    'Name an SI prefix (like kilo- or milli-).',
    'Name a British monarch who reigned at any point since 1900.',
    'Name someone who has been First Minister of Northern Ireland.',
    'Name a blood group (ABO and Rhesus together, like A+).',
    'Name a pencil grade from 9H to 9B.',
    'Name a flavour of quark.',
    "Name an evangelist, or an evangelist's symbol, shown in the Book of Kells.",
    'Name a character in Romeo and Juliet.',
    'Name a character in Othello.',
    'Name a member of the Bennet family in Pride and Prejudice.',
    'Name someone who signed the Anglo-Irish Treaty of 1921.',
    'Name a white fish.',
    'Name one of the seven major minerals the body needs.',
    'Name a trace element the body needs.',
    'Name a moist method of cooking.',
    'Name a dry method of cooking.',
    'Name a monosaccharide or disaccharide.',
    'Name a polysaccharide found in food or the body.',
    'Name a bacterium that causes food poisoning.',
    'Name a method of preserving food.',
    'Name a raising agent used in baking.',
    'Name a cereal grain.',
    'Name a natural fibre used in textiles.',
    'Name a man-made fibre used in textiles.',
    'Name an oily fish.',
    'Name a culinary herb.',
    'Name a French city with a Gothic cathedral.',
    'Name a place in Ireland famous for its high crosses.',
    'Name an early medieval Irish or Insular illuminated manuscript.',
    'Name a piece of early Christian Irish metalwork.',
    'Name a prehistoric megalithic site in Ireland.',
    'Name a printmaking technique.',
    'Name a painting medium.',
    'Name one of the five classical orders of architecture.',
    'Name an Irish stained-glass artist of the early 1900s.',
    'Name a Pop artist.',
    # full names skew the lookup ("Pierre-Auguste Renoir" is rarer in print than "Jan Steen")
    'Name an Impressionist painter.',
    'Name a Post-Impressionist painter.',
    'Name a Cubist artist.',
    'Name a Surrealist artist.',
    'Name a Dutch Golden Age painter.',
    'Name a family member in French.',
    'Name a room in a house, in French.',
    'Name a school subject in French.',
    'Name a means of transport in French.',
    'Name a present-tense form of être.',
    'Name a French question word.',
    'Name an ordinal number from 1st to 10th, in French.',
    'Name a French negative (like ne ... pas).',
    'Name a family member in Spanish.',
    'Name a room in a house, in Spanish.',
    'Name a school subject in Spanish.',
    'Name a means of transport in Spanish.',
    'Name a present-tense form of ser.',
    'Name a present-tense form of tener.',
    'Name a Spanish question word.',
    'Name a French weather expression.',
    'Name a fruit in French.',
    'Name a fruit in Spanish.',
    # 2026-12-09 batch for the other subjects: tiers set by how many students think of each answer
    'Name one of the eight main taxonomic ranks.',
    'Name a plant hormone.',
    'Name a part of a flower.',
    'Name a part of a leaf.',
    'Name one of the five types of blood vessel.',
    'Name a part of the human eye.',
    'Name a part of the kidney or of the nephron inside it.',
    'Name a part of the human respiratory system.',
    'Name a part of the human male reproductive system.',
    'Name a part of the human digestive system.',
    'Name a part of a neuron.',
    'Name one of the seven classic strong acids.',
    'Name an allotrope of carbon.',
    'Name a metalloid.',
    'Name a Group 14 element (the carbon group).',
    'Name a Group 15 element (the nitrogen group).',
    'Name a Group 13 element (the boron group).',
    'Name a precious metal.',
    'Name an element named after a scientist or other famous person.',
    'Name a fraction obtained from crude oil.',
    'Name a greenhouse gas.',
    'Name a homologous series (family) of organic compounds.',
    'Name an actinide (actinium to lawrencium).',
    'Name a form of energy.',
    'Name a renewable energy source.',
    'Name one of the six classic simple machines.',
    'Name a gas law.',
    'Name a temperature scale.',
    'Name a phase of the Moon.',
    'Name a quantity in the SUVAT equations of motion.',
    'Name a unit of energy.',
    'Name an astronaut who has walked on the Moon.',
    'Name a type of seismic wave.',
    'Name a change of state.',
    'Name one of the seven letters used in Roman numerals.',
    'Name a letter of the Greek alphabet.',
    'Name a statistic for the centre or spread of data.',
    'Name a type of quadrilateral.',
    'Name a type of triangle.',
    'Name a type of angle, by its size.',
    'Name one of the standard sets of numbers.',
    'Name a unit for measuring angles.',
    'Name a part of a circle.',
    'Name one of the seven Millennium Prize Problems.',
    'Name a transformation of the plane.',
    'Name a centre of a triangle.',
    'Name a county in Munster.',
    'Name a county in Connacht.',
    'Name a country that borders France.',
    'Name a country that borders Austria.',
    'Name one of the five main layers of the atmosphere.',
    'Name a Nordic country.',
    'Name a country that borders Switzerland.',
    'Name a country with a Mediterranean coastline.',
    'Name a state or territory of Australia.',
    'Name a landlocked country in Europe.',
    'Name a country in Central America.',
    'Name a country that borders China.',
    'Name a country that borders Russia.',
    'Name a country that borders Poland.',
    'Name a country that borders Italy.',
    'Name one of the 15 republics of the Soviet Union.',
    'Name a member of the Warsaw Pact.',
    'Name one of the 12 founding members of NATO (1949).',
    'Name someone who has been Chancellor of West Germany or Germany since 1945.',
    'Name one of the five D-Day landing beaches.',
    'Name a country that has tested a nuclear weapon.',
    'Name one of the original 13 American colonies.',
    'Name a leader of the Soviet Union.',
    'Name a country that was once part of Yugoslavia.',
    'Name one of the 11 US states that formed the Confederacy.',
    'Name someone who has been President of the European Commission.',
    'Name someone who has been Secretary-General of the United Nations.',
    'Name an Irish winner of the Nobel Peace Prize.',
    'Name one of the Seven Hills of Rome.',
    'Name one of the seven Anglo-Saxon kingdoms of England.',
    'Name one of the seven main Harry Potter novels.',
    'Name one of the seven Chronicles of Narnia books.',
    'Name one of the nine members of the Fellowship of the Ring.',
    'Name someone who has been Poet Laureate of the UK since 1900.',
    'Name a major English Romantic poet.',
    'Name a James Bond novel or story collection by Ian Fleming.',
    'Name a play by Oscar Wilde.',
    'Name a novel by F. Scott Fitzgerald.',
    'Name a part of speech.',
    "Name one of the Famous Five in Enid Blyton's books.",
    "Name one of the Seven Dwarfs in Disney's Snow White.",
    "Name one of Santa's nine famous reindeer.",
    'Name a novel by George Eliot.',
    'Name a novel by Virginia Woolf.',
    'Name a James Joyce book (novel, stories, play or poems).',
    'Name a position on a GAA team.',
    'Name a position in rugby union.',
    'Name an event in the decathlon.',
    'Name a colour on the Olympic flag.',
    'Name a colour of ball in snooker.',
    'Name an athletics field event at the Olympics.',
    'Name a position in basketball.',
    'Name an apparatus in artistic gymnastics.',
    'Name a sport at the Winter Olympics.',
    'Name a city that has hosted the Winter Olympics.',
    'Name a classification of bone by shape.',
    'Name a golf term for a score on a hole.',
    'Name a Spanish weather expression.',
    'Name an ordinal number from 1st to 10th, in Spanish.',
    # place names that are also common words (Nice, Palma) or long official names nobody types
    'Name one of the ten largest cities in France.',
    'Name one of the 17 autonomous communities of Spain.',
    'Name one of the ten largest cities in Spain.',
    'Name a language spoken in Spain.',
    # 2026-12-10 batch: tiers set by how many students think of each answer
    "Name an organelle or structure found inside a plant or animal cell.",
    "Name an enzyme involved in digestion in humans.",
    "Name a part of the human ear.",
    "Name a part of the human female reproductive system.",
    "Name a part of the human brain.",
    "Name a part of the human skin.",
    "Name a piece of equipment used in ecological fieldwork.",
    "Name a part of the lymphatic system.",
    "Name a part of a seed.",
    "Name a part of a bacterial cell.",
    "Name a piece of apparatus used in a chemistry laboratory.",
    "Name a type of chemical bond or intermolecular force.",
    "Name an acid-base indicator.",
    "Name a technique for separating mixtures.",
    "Name a common alloy.",
    "Name an instrumental technique used in chemical analysis.",
    "Name a polymer or plastic.",
    "Name an ore of a metal.",
    "Name a component used in an electric circuit.",
    "Name a force studied in mechanics.",
    "Name an instrument used to measure a physical quantity.",
    "Name a wave phenomenon.",
    "Name a vector quantity.",
    "Name a part of an electric motor or generator.",
    "Name a stage in the life cycle of a star.",
    "Name a layer or feature of the Sun.",
    "Name a type of lens or mirror.",
    "Name a type of function or graph.",
    "Name a way of displaying statistical data.",
    "Name a sampling method.",
    "Name a unit of length.",
    "Name a term used in set theory.",
    "Name a pair of angles formed when a line crosses two parallel lines, or on a straight line.",
    "Name a rule or method used in differentiation.",
    "Name a three-dimensional solid.",
    "Name a type of event in probability.",
    "Name a type of cloud.",
    "Name a landform created by glacial erosion.",
    "Name a landform created by glacial deposition.",
    "Name a metamorphic rock.",
    "Name a type of mass movement.",
    "Name a source of renewable energy.",
    "Name a British Prime Minister who served between 1945 and 1997.",
    "Name a Young Irelander.",
    "Name a Nazi concentration or extermination camp.",
    "Name a European country that stayed neutral during World War II.",
    "Name a member of the Tripartite Pact (Axis alliance) during World War II.",
    "Name a figure of speech or poetic device.",
    "Name a character in King Lear.",
    "Name a collection of poetry by Seamus Heaney.",
    "Name a punctuation mark.",
    "Name a play by J.M. Synge.",
    "Name a type of noun.",
    "Name a play by Brian Friel.",
    "Name a competitive swimming stroke.",
    "Name one of the main nutrient groups in the diet.",
    "Name a bone of the lower limb.",
    "Name a chamber or major blood vessel of the heart.",
    "Name a method of fitness training.",
    "Name a track event in athletics.",
    "Name a position in soccer.",
    "Name a principle of training.",
    "Name a type of pastry.",
    "Name an organ or gland involved in human digestion.",
    "Name a hand sewing stitch.",
    "Name a method of payment available to consumers.",
    "Name a type of food additive.",
    "Name a Renaissance artist.",
    "Name a Fauvist artist.",
    "Name a painting by Leonardo da Vinci.",
    "Name an Abstract Expressionist painter.",
    "Name one of Michelangelo's sculptures.",
    "Name a drawing or shading technique.",
    "Name a vegetable in French.",
    "Name an item of clothing in French.",
    "Name a farm animal in French.",
    "Name a type of shop in French.",
    "Name a French preposition of place.",
    "Name a sport in French.",
    "Name a multiple of ten from 10 to 100 in Irish.",
    "Name an item of clothing in Irish.",
    "Name a farm animal in Irish.",
    "Name a form of the preposition \"faoi\" with a pronoun (like fúm).",
    "Name a drink in Irish.",
    "Name a vegetable in Irish.",
    "Name a vegetable in Spanish.",
    "Name an item of clothing in Spanish.",
    "Name a sport in Spanish.",
    "Name a Spanish preposition or phrase of place.",
    "Name a farm animal in Spanish.",
    "Name a type of shop in Spanish.",
}
# What to look up for each answer: a template (or several, summed) per question.
TEMPLATE = {
    'Name a county on the island of Ireland.': ['County {}'],
    'Name a county in Leinster.': ['County {}'],
    'Name a county in Ulster.': ['County {}'],
    'Name one of the five oceans.': ['{} Ocean'],
    'Name a city that has hosted the Summer Olympics.': ['{} Olympics'],
    'Name one of the five Great Lakes of North America.': ['Lake {}'],
    'Name one of the 12 cranial nerves.': ['{} nerve'],
    'Name a region of the vertebral column.': ['{} vertebrae'],
    'Name a type of synovial joint.': ['{} joint'],
    'Name a type of muscle contraction.': ['{} contraction'],
    'Name one of the 14 allergens food businesses must declare.': ['{} allergy'],
}
# Per-answer lookups where the canonical name is ambiguous or badly tokenised.
# None = keep the hand tier for that one answer.
OVERRIDE = {
    'USA': 'United States', 'UK': 'United Kingdom', 'Czechia': 'Czech Republic',
    'X-rays': 'X rays', 'breaking': 'breakdancing', 'shooting': None, 'fencing': None,
    'handball': 'Gaelic handball', 'rounders': 'Gaelic rounders', 'radius': None,
    'Hard Times': None, 'The Chimes': None, 'Austria-Hungary': 'Austria Hungary',
    'Bangor': None, 'Victoria': None, 'West Germany': None, '360': None,
    'pituitary gland': 'pituitary', 'thyroid gland': 'thyroid', 'adrenal gland': 'adrenal',
    'pineal gland': 'pineal', 'parathyroid gland': 'parathyroid',
    # too recent for a 2000-2019 corpus
    'Michael D. Higgins': None, 'Catherine Connolly': None, 'Leo Varadkar': None, 'Simon Harris': None,
    'Micheál Martin': None, 'Joe Biden': None, 'Donald Trump': None,
    'Enda Kenny': None, 'Paris': None,  # Paris: its Games were 2024
    'Pericles': None, 'Mercury': None, 'Shirley': None,  # the statesman, the element
    # allergy lookups read better singular
    'peanuts': 'peanut', 'eggs': 'egg', 'tree nuts': 'nut', 'molluscs': 'shellfish',
    'crustaceans': 'crustacean', 'sulphites': 'sulfite', 'soya': 'soy', 'cereals containing gluten': 'gluten',
}


def quartile_tiers(freqs):
    """{answer: freq} -> {answer: tier}, most written-about quarter = 1. Unseen answers are 4."""
    order = sorted(freqs, key=lambda i: -freqs[i])
    return {i: 4 if freqs[i] <= 0 else 1 + 4 * r // len(order) for r, i in enumerate(order)}


def load_bank():
    js = ("const vm=require('vm'),fs=require('fs');const c={};c.window=c;vm.createContext(c);"
          f"vm.runInContext(fs.readFileSync({json.dumps(str(GAME))},'utf8'),c);"
          "process.stdout.write(JSON.stringify(c.DAILY_GAME.BANK))")
    return json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)


def lookups(q):
    """[(answer index, [phrases])] for a question, skipping hand-tier answers."""
    out = []
    for i, (name, *_rest) in enumerate(q['a']):
        if name in OVERRIDE and OVERRIDE[name] is None:
            continue
        base = OVERRIDE.get(name, name)
        base = base[4:] if base.lower().startswith('the ') else base
        base = base.replace('-', ' ')
        if ',' in base:
            continue
        out.append((i, [t.format(base) for t in TEMPLATE.get(q['q'], ['{}'])]))
    return out


def norm(phrase):
    # Ngram splits possessives: "Night's" comes back as "Night 's".
    return phrase.lower().replace(" '", "'")


def corpus_for(q):
    return 'en-2019' if q['q'] in ENGLISH_ANSWERS else CORPUS.get(q['s'], 'en-2019')


def fetch(phrases, corpus, cache):
    want = [p for p in phrases if f'{corpus}|{p}' not in cache]
    for n in range(0, len(want), 10):
        batch = want[n:n + 10]
        url = 'https://books.google.com/ngrams/json?' + urllib.parse.urlencode({
            'content': ','.join(batch), 'year_start': 2000, 'year_end': 2019,
            'corpus': corpus, 'smoothing': 0, 'case_insensitive': 'true'})
        for attempt in range(4):
            try:
                # curl, not urllib: this Mac's python.org build has no CA certificates
                out = subprocess.run(['curl', '-sf', '-m', '30', '-A', 'Mozilla/5.0', url],
                                     capture_output=True, text=True, check=True).stdout
                rows = json.loads(out)
                break
            except Exception as e:  # rate limits: back off and retry
                print('  retry', attempt + 1, e, file=sys.stderr)
                time.sleep(5 * (attempt + 1))
        else:
            raise SystemExit(f'Ngram lookup failed for {batch}')
        got = {}
        for r in rows:
            name = r['ngram']
            if r.get('type') == 'CASE_INSENSITIVE':
                name = name[:-len(' (All)')]
            elif r.get('type') == 'EXPANSION':
                continue
            got[norm(name)] = sum(r['timeseries']) / len(r['timeseries'])
        for p in batch:
            cache[f'{corpus}|{p}'] = got.get(norm(p), 0.0)
        CACHE.write_text(json.dumps(cache, indent=0, ensure_ascii=False, sort_keys=True))
        time.sleep(1.2)


def new_tiers(bank, cache):
    """{(question idx, answer idx): tier} from cached frequencies."""
    tiers = {}
    for qi, q in enumerate(bank):
        if q['q'] in HAND or q['s'] == 'Irish':
            continue
        corpus = corpus_for(q)
        freqs = {i: sum(cache[f'{corpus}|{p}'] for p in ps) for i, ps in lookups(q)}
        tiers.update({(qi, i): t for i, t in quartile_tiers(freqs).items()})
    return tiers


def rewrite(bank, tiers, dry):
    """Change each answer's tier digit in daily-game.js, walking the file in bank order."""
    src = GAME.read_text()
    pos, changed = 0, 0
    for qi, q in enumerate(bank):
        pos = src.index("'" + q['q'].replace("'", "\\'") + "'", pos)  # the JS literal, quotes and all
        for i, (name, tier, *_r) in enumerate(q['a']):
            lit = "['" + name.replace("'", "\\'") + "', "
            pos = src.index(lit, pos) + len(lit)
            assert src[pos] == str(tier), (q['q'], name)
            t = tiers.get((qi, i), tier)
            if t != tier:
                changed += 1
                if dry:
                    print(f'{q["s"]:10} {name:34} {tier} -> {t}')
                src = src[:pos] + str(t) + src[pos + 1:]
    if not dry:
        GAME.write_text(src)
    return changed


def self_check():
    assert quartile_tiers({'a': 9, 'b': 7, 'c': 5, 'd': 3}) == {'a': 1, 'b': 2, 'c': 3, 'd': 4}
    assert quartile_tiers({'a': 9, 'b': 0, 'c': 8, 'd': 7, 'e': 6}) == {'a': 1, 'c': 1, 'd': 2, 'e': 3, 'b': 4}
    assert norm("Midsummer Night 's Dream") == norm("Midsummer Night's Dream")


if __name__ == '__main__':
    self_check()
    bank = load_bank()
    cache = json.loads(CACHE.read_text()) if CACHE.exists() else {}
    for q in bank:
        if q['q'] in HAND or q['s'] == 'Irish':
            continue
        corpus = corpus_for(q)
        fetch([p for _, ps in lookups(q) for p in ps], corpus, cache)
    n = rewrite(bank, new_tiers(bank, cache), '--dry' in sys.argv)
    print(f'{n} tiers changed')
