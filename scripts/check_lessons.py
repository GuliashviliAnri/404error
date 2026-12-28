"""Verify examples and choice indices for the published Python curriculum.

Run: npm run check:python (generates lesson-fixtures.json first).
No third-party Python dependencies required.
"""
import contextlib
import io
import json
import multiprocessing as mp
import pathlib
import signal
import sys
import tempfile
import os

ROOT = pathlib.Path(__file__).resolve().parents[1]
FIXTURES = ROOT / "scripts" / "lesson-fixtures.json"


def _timeout(_signum, _frame):
    raise TimeoutError("Python example ran longer than 3 seconds")


def _check_example(item):
    slug, heading, source, expected = item
    output = io.StringIO()
    try:
        if hasattr(signal, "SIGALRM"):
            signal.signal(signal.SIGALRM, _timeout)
            signal.alarm(3)
        previous = os.getcwd()
        with tempfile.TemporaryDirectory() as directory:
            try:
                os.chdir(directory)
                with contextlib.redirect_stdout(output):
                    exec(compile(source, f"{slug}/{heading}", "exec"), {"__name__": "__main__"})
            finally:
                os.chdir(previous)
        result = output.getvalue().strip()
        if result != expected.strip():
            return f"{slug}: {heading}: output mismatch: {result!r} != {expected.strip()!r}"
    except Exception as exc:  # Report rather than swallow failed examples.
        return f"{slug}: {heading}: {type(exc).__name__}: {exc}"
    finally:
        if hasattr(signal, "SIGALRM"):
            signal.alarm(0)
    return None


def main():
    if not FIXTURES.exists():
        print("Missing lesson fixtures; run node scripts/extract_lessons.cjs")
        return 2
    lessons = json.loads(FIXTURES.read_text(encoding="utf-8"))
    errors = []
    seen = set()
    examples = []
    for lesson in lessons:
        slug = lesson["slug"]
        if slug in seen:
            errors.append(f"Duplicate lesson slug: {slug}")
        seen.add(slug)
        for section in lesson["sections"]:
            if section.get("code"):
                examples.append((slug, section["heading"], section["code"], section.get("output") or ""))
        practice = lesson["practice"]
        if practice.get("solution") and practice.get("expectedOutput") is not None:
            examples.append((slug, "Practice solution", practice["solution"], practice["expectedOutput"]))
        for question in lesson["questions"]:
            if not isinstance(question["answer"], int) or not 0 <= question["answer"] < len(question["options"]):
                errors.append(f"{slug}: Invalid answer index: {question['q']}")
            elif question.get("code") and any(word in question["q"] for word in ("დაიბეჭდება", "დაბეჭდავს", "ბეჭდავს", "გამოჩნდება", "ორი print")):
                examples.append((slug, "Quiz output", question["code"], question["options"][question["answer"]]))
    # One worker per CPU core (capped) avoids repeated Python startup overhead.
    with mp.Pool(processes=min(4, mp.cpu_count() or 1)) as pool:
        errors.extend(result for result in pool.imap_unordered(_check_example, examples) if result)
    print(f"{len(lessons)} lessons, {len(examples)} Python examples; {len(errors)} failures")
    for error in errors:
        print("FAIL:", error)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
