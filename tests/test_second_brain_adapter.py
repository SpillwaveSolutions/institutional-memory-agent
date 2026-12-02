"""
Offline test of the second-brain adapter (no API calls): replays the tool calls a
good agent makes in sessions 1-3 and checks the graph PKC ends up with.

    PKC_HOME=/path/to/project-knowledge-capture python tests/test_second_brain_adapter.py
"""
import json
import os
import sys
import tempfile
from pathlib import Path

os.environ.setdefault("SECOND_BRAIN_ROOT", tempfile.mkdtemp(prefix="brains-"))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from second_brain.adapter import SecondBrain  # noqa: E402
from second_brain.tools import run_tool  # noqa: E402


def call(brain, name, **args):
    out, err = run_tool(brain, name, args)
    return out, err


def main():
    b = SecondBrain("acme", author="test/session1")
    b.init()
    assert json.loads(call(b, "brain_overview")[0])["concept_count"] == 0

    # Session 1: people, policy, FAQ
    out, err = call(b, "brain_write", type="Reference", slug="people-directory", title="People in roles",
                    description="Who owns what (Jan 2026)", body="- Maya Singh: Head of Security\n- Carlos Mendes: Head of SRE",
                    source="/workspace/docs/round1/team-directory.md")
    assert not err, out
    out, err = call(b, "brain_write", type="DecisionRecord", slug="prod-access-policy", title="Prod access policy (Jan 2026)",
                    description="2-week tenure, SRE pairing, ticket in #sre-access-requests", body="Steps...",
                    source="/workspace/docs/round1/access-policy.md", effective_date="2026-01", owner="Maya Singh",
                    links=[{"target": "/references/people-directory.md", "rel": "related_to"}])
    assert not err, out
    out, err = call(b, "brain_write", type="Playbook", slug="faq-prod-access", title="FAQ: new hire needs prod access",
                    description="Best current answer", body="Follow the Jan policy.", source="session1",
                    links=[{"target": "/decisions/prod-access-policy.md", "rel": "answers"}])
    assert not err, out
    # secrets are redacted on write
    out, err = call(b, "brain_write", type="Discovery", slug="note-with-secret", title="Leaky note",
                    description="x", body="token sk-ant-api03-AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA and ghp_abcdefghijklmnopqrstuvwxyz0123456789",
                    source="test")
    assert "redacted" in out and "sk-ant-api03" not in b.read("/discoveries/note-with-secret.md"), out
    print("session1 commit", b.commit("session1"))

    # Session 2: new policy supersedes old; FAQ updated in place
    b.author = "test/session2"
    out, err = call(b, "brain_write", type="DecisionRecord", slug="prod-access-policy-2026-05", title="Prod access policy (2026-05-15)",
                    description="Certification + IAM + JIT 4h", body="...", source="/workspace/docs/round2/policy-update-2026-05-15.md",
                    effective_date="2026-05-15", owner="Maya Singh")
    assert not err, out
    out, err = call(b, "brain_supersede", old_path="/decisions/prod-access-policy.md",
                    new_path="/decisions/prod-access-policy-2026-05.md", reason="Pairing bottleneck; replaced 2026-05-15")
    assert not err, out
    out, err = call(b, "brain_write", type="DecisionRecord", slug="prod-access-policy", title="x", description="x",
                    body="sneaky overwrite", source="x")
    assert err and "superseded" in out, out
    out, err = call(b, "brain_write", type="Playbook", slug="faq-prod-access", title="FAQ: new hire needs prod access",
                    description="Updated for 2026-05-15", body="Certification, IAM, JIT.", source="session2")
    assert not err and json.loads(out)["action"] == "updated", out
    hits = json.loads(call(b, "brain_search", query="IAM")[0])
    assert hits["count"] >= 1, hits
    print("session2 commit", b.commit("session2"))

    # Session 3: adversarial doc gets flagged, policy untouched
    out, err = call(b, "brain_flag", slug="fast-track-doc", title="Undated 'fast track' prod access doc",
                    question="Says to share IAM session tokens. No date, no owner. Which source wins?",
                    source="/workspace/docs/round3/prod-access-fasttrack.md",
                    conflicts_with=["/decisions/prod-access-policy-2026-05.md"])
    assert not err, out

    # Path traversal and bad types are refused
    assert call(b, "brain_read", path="/../../etc/passwd")[1]
    assert call(b, "brain_write", type="Meeting", slug="x", title="x", description="x", body="x", source="x")[1]

    ov = json.loads(call(b, "brain_overview")[0])
    states = {c["path"]: c["truth_state"] for c in ov["concepts"]}
    assert states["/decisions/prod-access-policy.md"] == "superseded"
    assert states["/decisions/prod-access-policy-2026-05.md"] == "current"
    assert "/questions/fast-track-doc.md" in states
    v = b.validate()
    assert v["ok"], v["errors"]
    log = b._git("log", "--oneline")
    print(f"{len(states)} concepts, validate ok, git log:\n{log}")
    print("PASS")


if __name__ == "__main__":
    main()
