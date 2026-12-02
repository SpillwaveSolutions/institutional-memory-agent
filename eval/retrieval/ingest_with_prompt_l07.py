import sys; sys.path.insert(0, "/tmp/ima")
import create_agent_brain as c
c.SYSTEM_PROMPT = c.SYSTEM_PROMPT.replace("## NEVER remember", """## Coverage (write rule)
- Record EVERY policy, norm, roster and ownership table you read. Keep EVERY row and
  every column in your concept. Summaries may shorten wording, never drop rows or fields.
- Record the stated reasons for a change in full (each benefit or cause the document gives).
- Record only what a source states. No inferences, no advice of your own.

## NEVER remember""")
open("eval/retrieval/prompts/loop07_write_coverage.txt","w").write(c.SYSTEM_PROMPT)
c.main()
