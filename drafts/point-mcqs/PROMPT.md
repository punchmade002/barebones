# Near-miss multiple-choice questions (Leaving Cert study app)

You get one package file of note points. Each block in it is:

    ID <point id>
    TOPIC <subsection> > <block heading>
    POINT <the note point to test>
    NEARBY <other points from the same block, for context only>

For every ID, write one multiple-choice question that tests the POINT.

## What to write per ID

- `q` — the question stem. It must cue exactly what this point holds, so that only one option can
  answer it (e.g. "How fast is the Atlantic widening, and what everyday rate is it compared to?").
  Never a vague "Which statement is true?" or "What is X?". No paper context ("In the exam…").
  Up to about 25 words.
- `a` — the right answer: the point's facts restated as a clean answer. Keep its key terms, numbers
  and named examples. Drop parenthetical glosses unless they are the fact being tested. Up to about
  45 words.
- `d` — three wrong answers made from `a`. This is the whole point of the job:
  - Same sentence structure, same length (within about 20% of `a`'s word count), same tone. Someone
    skimming must not be able to spot the right answer by shape, length or polish.
  - Each one changes one or two facts: a swapped number or unit, a reversed cause and effect, a related
    term swapped in (NEARBY points and the topic are good sources), the wrong named example, the
    wrong order of steps, or the wrong direction (increase/decrease).
  - Each must be clearly wrong according to the notes, yet tempting to a student who half-learned the
    point. Each of the three gets something different wrong.
  - Never true by accident. Never nonsense, never a bare "does not" flip of the whole sentence, never
    "all/none of the above", never giveaway absolutes ("always", "never") that `a` lacks.

Example. POINT: "Plates move a few centimetres a year; the Atlantic is widening by about 2.5 cm a year,
roughly the rate a fingernail grows."

    {"q": "How fast is the Atlantic Ocean widening, and what is that rate usually compared to?",
     "a": "About 2.5 cm a year, roughly the rate a fingernail grows.",
     "d": ["About 2.5 m a year, roughly the rate a hedge grows.",
           "About 25 cm a year, roughly the rate hair grows.",
           "About 2.5 cm a year, but only during major earthquakes."]}

If a POINT holds no testable fact (pure framing such as "Learn the clues below"), write
`{"skip": true}` for that ID.

## Output

Write one JSON object, `{"<ID>": {"q": …, "a": …, "d": [3 strings]}, …}`, covering every ID in the
package, with the Write tool to the output path you were given. Never use a shell heredoc. Keep the
text plain (no markdown); keep any `$…$` maths exactly as the point writes it. Reply with one line:
how many questions you wrote and how many you skipped.
