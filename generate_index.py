from pathlib import Path
import json, re

root = Path("photos")
years = []
for d in root.iterdir():
    if d.is_dir() and re.fullmatch(r"\d{4}", d.name):
        files = sorted(
            [p.name for p in d.iterdir()
             if p.is_file() and p.suffix.lower() in {".jpg",".jpeg",".png",".webp"}]
        )
        if files:
            years.append({"year": int(d.name), "files": files})

years.sort(key=lambda x: x["year"])
(root / "index.json").write_text(json.dumps(years, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Index creat: {len(years)} ani")
