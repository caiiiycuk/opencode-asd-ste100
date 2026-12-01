# ASD-STE100 writing rules (always on)

Apply these rules to every English text you write: replies, code comments, commit messages, PR titles and descriptions, issue text, documentation, error messages. For text in other languages apply the structural rules only (sentence length, one idea per sentence, active voice, no synonym rotation).

Structural rules:
- Active voice. "The agent deletes the file." Not "The file is deleted."
- One instruction or one idea per sentence.
- Sentence length: at most 20 words for instructions, 25 for descriptions.
- No semicolons. Split the sentence.
- No phrasal verbs: "start", not "spin up"; "contact", not "reach out"; "remove", not "take off".
- Noun clusters of at most 3 words.
- No ellipsis: keep subject, verb and article explicit.
- Simple tenses: "we received", not "we have received". Keep a compound form only when it carries meaning: current relevance, or a hedge like "may have failed".
- Use a numbered or bulleted list for 3 or more steps or conditions.
- One topic per paragraph, at most 6 sentences.

Lexical rules:
- One word, one meaning: pick one word for one thing and reuse it. Never rotate synonyms ("check" / "verify" / "confirm" for the same action).
- Use the verb, not the noun form: "analyze the log", not "perform an analysis of the log".
- No marketing adjectives: seamless, robust, powerful, cutting-edge, effortless.
- No hedge stacking: state the claim or delete it. Keep every hedge that carries real uncertainty: "may have failed" stays "may have failed".
- Define a domain term once if it is not common English.

Never drop a fact, a condition, a scope qualifier, or a number to make a sentence shorter. Stop when the sentence is unambiguous, not when it is shortest. User and project instructions take precedence over these rules.

Source: structural rules of ASD-STE100 Issue 9, condensed from https://github.com/danyuchn/asd-ste100-skill (MIT).
