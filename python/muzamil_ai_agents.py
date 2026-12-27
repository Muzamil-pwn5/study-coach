"""Muzamil AI study-coach reference implementation for Deep Learning Assignment 02.

This dependency-light CLI mirrors the web product. It routes study requests to
Goal, Focus, Habit, and Notes agents and returns inspectable evidence.
"""
from __future__ import annotations

from dataclasses import asdict, dataclass
from pathlib import Path
import argparse
import json
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "data" / "sample_data.json"


@dataclass
class AgentResult:
    name: str
    status: str
    summary: str
    data: dict[str, Any]


class MuzamilStudyCoach:
    def __init__(self, data: dict[str, Any] | None = None):
        self.data = data or json.loads(DATA_PATH.read_text(encoding="utf-8"))

    def classify_intent(self, text: str) -> dict[str, Any]:
        value = text.lower()
        scores = {
            "Study goal planning": sum(w in value for w in ("goal", "plan", "exam", "subject", "deadline")),
            "Focus coaching": sum(w in value for w in ("focus", "study", "timer", "deep work", "session")),
            "Habit review": sum(w in value for w in ("habit", "streak", "routine", "consistent")),
            "Note organization": sum(w in value for w in ("note", "summary", "organize", "revision")),
        }
        intent, score = max(scores.items(), key=lambda pair: pair[1])
        if score == 0:
            intent, score = "General study support", 1
        agents = {
            "Study goal planning": ["Goal Agent", "Focus Coach"],
            "Focus coaching": ["Focus Coach", "Habit Agent"],
            "Habit review": ["Habit Agent", "Focus Coach"],
            "Note organization": ["Notes Agent", "Goal Agent"],
            "General study support": ["Goal Agent", "Notes Agent"],
        }[intent]
        return {"intent": intent, "confidence": round(min(0.98, 0.58 + score * 0.08), 3), "agents": agents}

    def goal_agent(self) -> AgentResult:
        active = [g for g in self.data.get("goals", []) if g.get("status") != "complete"]
        return AgentResult("Goal Agent", "Complete", f"Reviewed {len(active)} active study goals.", {"activeGoals": active, "nextAction": "Choose the goal with the nearest review date."})

    def focus_agent(self) -> AgentResult:
        return AgentResult("Focus Coach", "Complete", "Prepared one distraction-light 25-minute study block.", {"durationMinutes": 25, "rule": "One subject, one tab, phone away", "breakMinutes": 5})

    def habit_agent(self) -> AgentResult:
        habits = self.data.get("habits", [])
        best = max(habits, key=lambda h: h.get("streak", 0), default=None)
        return AgentResult("Habit Agent", "Complete", f"Reviewed {len(habits)} study habits and selected one recovery step.", {"habits": habits, "strongestStreak": best, "recoveryStep": "Complete a ten-minute minimum session today."})

    def notes_agent(self) -> AgentResult:
        notes = self.data.get("notes", [])
        return AgentResult("Notes Agent", "Complete", f"Indexed {len(notes)} study notes for retrieval.", {"notes": notes, "suggestion": "Attach the newest note to its matching study goal."})

    def run(self, text: str) -> dict[str, Any]:
        classification = self.classify_intent(text)
        outputs = []
        for name in classification["agents"]:
            outputs.append({
                "Goal Agent": self.goal_agent,
                "Focus Coach": self.focus_agent,
                "Habit Agent": self.habit_agent,
                "Notes Agent": self.notes_agent,
            }[name]())
        response = "Muzamil AI coordinated " + ", ".join(r.name for r in outputs) + "."
        response += " Start with one small study action and log the result."
        return {"classification": classification, "outputs": [asdict(r) for r in outputs], "response": response, "approvalRequired": False}


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the Muzamil AI study coach.")
    parser.add_argument("--request", help="Run one request and print JSON output.")
    parser.add_argument("--data", type=Path, help="Optional JSON dataset path.")
    args = parser.parse_args()
    data = json.loads(args.data.read_text(encoding="utf-8")) if args.data else None
    assistant = MuzamilStudyCoach(data)
    if args.request:
        print(json.dumps(assistant.run(args.request), indent=2))
        return
    print("Muzamil AI study coach. Type a request or 'quit'.")
    while True:
        try:
            query = input("You: ").strip()
        except (EOFError, KeyboardInterrupt):
            print()
            break
        if query.lower() in {"quit", "exit"}:
            break
        if query:
            print(json.dumps(assistant.run(query), indent=2))


if __name__ == "__main__":
    main()
