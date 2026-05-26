import pathlib
import re
pattern = re.compile('[\U0001F300-\U0001F6FF\U0001F900-\U0001F9FF\u2600-\u26FF]')
base = pathlib.Path('.')
for path in base.rglob('*'):
    if path.is_file() and path.suffix in {'.js', '.riot', '.css', '.md'}:
        text = path.read_text(encoding='utf-8', errors='ignore')
        for i, line in enumerate(text.splitlines(), 1):
            if pattern.search(line):
                print(path, i, line)
