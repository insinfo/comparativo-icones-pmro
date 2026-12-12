"""Executa o comparador local em duas larguras sem precisar de servidor ou pacotes Python."""
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
browser = os.getenv("CHROME") or shutil.which("chromium") or shutil.which("google-chrome") or (
    r"C:\Program Files\Google\Chrome\Application\chrome.exe"
)
files = list((ROOT / "icones").rglob("*.svg"))
assert len(files) == 1368
for folder in (ROOT / "icones").glob("*-b"):
    assert len(list(folder.glob("*.svg"))) == 72
    for file in folder.glob("*.svg"):
        original = folder.with_name(folder.name[:-2]) / file.name
        assert ET.tostring(ET.parse(original).getroot()) != ET.tostring(ET.parse(file).getroot()), file
for file in files:
    svg = ET.parse(file).getroot()
    assert svg.tag == "{http://www.w3.org/2000/svg}svg" and "viewBox" in svg.attrib, file
    assert svg.get("preserveAspectRatio", "xMidYMid meet") != "none", file
    assert all(el.tag.split("}")[-1] not in ("script", "image", "foreignObject") for el in svg.iter()), file

print("SVGs validados:", len(files), flush=True)
html = (ROOT / "index.html").read_text(encoding="utf-8")
html = html.replace("<head>", f'<head><base href="{ROOT.as_uri()}/">')
html = html.replace("</head>", '<script defer src="testes/navegador.js"></script></head>')
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    page = Path(tmp) / "teste.html"
    page.write_text(html, encoding="utf-8")
    for width in (1440, 390):
        cmd = [browser, "--headless=new", "--disable-gpu", "--no-first-run",
               "--disable-background-networking", "--disable-extensions",
               f"--user-data-dir={tmp}/profile{width}", f"--window-size={width},920",
               "--virtual-time-budget=30000", "--dump-dom", page.as_uri()]
        result = subprocess.run(cmd, capture_output=True, timeout=120, check=True)
        title = re.search(r"<title>(.*?)</title>", result.stdout.decode("utf-8")).group(1)
        print(width, title, flush=True)
        assert title == "APROVADO", title
