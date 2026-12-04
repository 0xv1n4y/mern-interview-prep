"""One-off: add {p1}/{p2}/{p3} to every ### question that has no priority yet.

Rules (overridden by OVERRIDES):
  simple pages (m*.md): {star} -> p1, {adv} -> p3, otherwise p2
  deep pages (0*.md):   {adv} -> p3, otherwise p2   (P1 lives on the simple pages, no duplicates)
  09 projects / 10 HR:  walkthroughs and must-ask HR -> p1, {adv} -> p3, otherwise p2
Run: python -I scripts/tag-priority.py
"""
import re
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / 'src' / 'content'

# (file, start of heading) -> priority
OVERRIDES = {
    # demote some stars so P1 stays near 100
    ('m1-javascript.md', 'What are the data types'): 'p2',
    ('m2-react.md', 'What is JSX?'): 'p2',
    ('m2-react.md', 'What is Redux?'): 'p2',
    ('m3-node-express.md', 'What is npm?'): 'p2',
    ('m3-node-express.md', 'What are environment variables?'): 'p2',
    ('m4-mongodb.md', 'What are database, collection and document?'): 'p2',
    ('m5-sql-postgresql.md', 'What is SQL? What is PostgreSQL?'): 'p2',
    ('m6-git-docker-gcp.md', 'What is Git? What is the difference'): 'p2',
    ('m6-git-docker-gcp.md', 'What is a pull request?'): 'p2',
    ('m6-git-docker-gcp.md', 'Image vs container'): 'p2',
    ('m6-git-docker-gcp.md', 'What is Docker Compose?'): 'p2',
    ('m6-git-docker-gcp.md', 'What is cloud computing?'): 'p2',
    # promote very common unstarred ones
    ('m1-javascript.md', 'What is the difference between null and undefined?'): 'p1',
    ('m1-javascript.md', 'Promise.all, allSettled, race and any'): 'p1',
    ('m2-react.md', 'Why does state not update immediately'): 'p1',
    ('m2-react.md', 'When does a component re-render?'): 'p1',
    ('m3-node-express.md', 'What is the difference between req.params'): 'p1',
    ('m3-node-express.md', 'How do you secure an Express API?'): 'p1',
    ('m5-sql-postgresql.md', 'Find duplicate records'): 'p1',
    ('m5-sql-postgresql.md', 'Highest-paid employee in each department'): 'p1',
    ('m6-git-docker-gcp.md', 'What is CI/CD?'): 'p1',
    # deep pages: advanced material that is not worth January time
    ('03-node-express.md', 'process.nextTick'): 'p3',
    # projects
    ('09-my-projects.md', 'What is the 5-step project story?'): 'p1',
    ('09-my-projects.md', 'Walk me through VTMS.'): 'p1',
    ('09-my-projects.md', 'Draw the VTMS architecture.'): 'p1',
    ('09-my-projects.md', 'How does the 100-point matching engine work?'): 'p1',
    ('09-my-projects.md', 'Walk me through Digital Classroom Monitoring.'): 'p1',
    ('09-my-projects.md', 'How did you guarantee "every record is saved exactly once"?'): 'p1',
    ('09-my-projects.md', 'You built this with AI tools.'): 'p1',
    ('09-my-projects.md', 'What was your role? Did you work in a team?'): 'p1',
    ('09-my-projects.md', 'How do you deploy, and how do you handle environment variables?'): 'p1',
    # HR
    ('10-hr.md', 'Tell me about yourself. (60'): 'p1',
    ('10-hr.md', 'Why are you looking for a change?'): 'p1',
    ('10-hr.md', 'Why should we hire you?'): 'p1',
    ('10-hr.md', 'Why do you want to join our company?'): 'p1',
    ('10-hr.md', 'What are your strengths?'): 'p1',
    ('10-hr.md', 'What is your biggest weakness?'): 'p1',
    ('10-hr.md', 'Tell me about a challenging problem you solved.'): 'p1',
    ('10-hr.md', 'How do you use AI tools in your work?'): 'p1',
    ('10-hr.md', 'What should I ask the interviewer?'): 'p1',
    ('10-hr.md', 'Where do you see yourself in 5 years?'): 'p2',
}
HAS_P = re.compile(r'\{p[123]\}')


def default(name, head):
    adv, star = '{adv}' in head, '{star}' in head
    if name.startswith('m'):
        return 'p1' if star else 'p3' if adv else 'p2'
    return 'p3' if adv else 'p2'


def main():
    used = set()
    for path in sorted(CONTENT.glob('*.md')):
        if path.name == 'index.md':
            continue
        lines = path.read_text(encoding='utf-8').split('\n')
        fence = False
        for i, line in enumerate(lines):
            if line.startswith('```'):
                fence = not fence
            if fence or not line.startswith('### ') or HAS_P.search(line):
                continue
            head = line[4:]
            pr = next((p for (f, s), p in OVERRIDES.items() if f == path.name and head.startswith(s)), None)
            if pr:
                used.add(next((f, s) for (f, s) in OVERRIDES if f == path.name and head.startswith(s)))
            lines[i] = line.rstrip() + ' {' + (pr or default(path.name, head)) + '}'
        path.write_text('\n'.join(lines), encoding='utf-8')
    missing = set(OVERRIDES) - used
    if missing:
        print('Overrides not used:', *sorted(missing), sep='\n  ')


if __name__ == '__main__':
    main()
