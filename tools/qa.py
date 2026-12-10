#!/usr/bin/env python3
"""Contrôle qualité automatique du site (à lancer avant toute fusion).
Usage : python3 tools/qa.py            (construit le site dans /tmp/qa-site puis vérifie)
Sortie : 0 si tout passe, 1 sinon."""
import os, re, subprocess, sys, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "/tmp/qa-site"
fails, warns = [], []

def run():
    r = subprocess.run(["jekyll", "build", "-q", "-s", ROOT, "-d", SITE], capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stderr); sys.exit("ÉCHEC : la construction Jekyll a échoué")

def pages():
    for d, _, fs in os.walk(SITE):
        for f in fs:
            if f.endswith(".html"):
                p = os.path.join(d, f)
                yield p, open(p, encoding="utf-8").read()

def exists(u):
    p = SITE + u
    return os.path.exists(p) or os.path.exists(p.rstrip("/") + "/index.html")

run()
for p, h in pages():
    rel = p[len(SITE):]
    if "http-equiv=\"refresh\"" in h:  # pages de redirection
        continue
    for u in re.findall(r'(?:href|src)="(/[^"#?]*)', h):
        if not exists(u): fails.append(f"Lien cassé {u} dans {rel}")
    for img in re.findall(r"<img\b[^>]*>", h):
        if not re.search(r'\balt="', img): fails.append(f"Image sans alt dans {rel} : {img[:80]}")
    if rel.endswith(".html") and "<html" in h:
        if 'name="description"' not in h: fails.append(f"Pas de meta description : {rel}")
        if 'property="og:image"' not in h: warns.append(f"Pas d'image de partage : {rel}")
        fr, en = h.count('class="fr"'), h.count('class="en"')
        if fr != en: warns.append(f"Parité FR/EN inégale ({fr} fr / {en} en) : {rel}")

for f in glob.glob(ROOT + "/assets/**/*.*", recursive=True):
    if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")) and os.path.getsize(f) > 300_000:
        fails.append(f"Image trop lourde (> 300 Ko) : {f[len(ROOT):]}")

secret = re.compile(r"(sk_live_|sk_test_|AKIA[0-9A-Z]{16}|ghp_[0-9A-Za-z]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY)")
for f in glob.glob(ROOT + "/**/*", recursive=True):
    if os.path.isfile(f) and "/.git/" not in f and f.endswith((".html", ".js", ".yml", ".md", ".json", ".css")):
        if secret.search(open(f, encoding="utf-8", errors="ignore").read()):
            fails.append(f"Clé secrète possible : {f[len(ROOT):]}")

for need in ["robots.txt", "sitemap.xml", "404.html", "confidentialite/index.html", "conditions/index.html"]:
    if not os.path.exists(os.path.join(SITE, need)): fails.append(f"Fichier manquant : {need}")

cfg = open(ROOT + "/_config.yml", encoding="utf-8").read()
ver = re.search(r'^version:\s*"?([\d.]+)', cfg, re.M)
log = open(ROOT + "/CHANGELOG.md", encoding="utf-8").read()
top = re.search(r"^## \[([\d.]+)\] - (\d{4}-\d\d-\d\d)", log, re.M)
readme = open(ROOT + "/README.md", encoding="utf-8").read()
if not ver or not top or ver.group(1) != top.group(1):
    fails.append("La version de _config.yml ne correspond pas à la première entrée de CHANGELOG.md")
elif f"**Version du site : {top.group(1)}**" not in readme or top.group(2) not in readme:
    fails.append("README.md n'affiche pas la version et la date de la dernière entrée du CHANGELOG")

for w in warns: print("AVERTISSEMENT :", w)
for f in fails: print("ÉCHEC :", f)
print(f"\n{len(fails)} échec(s), {len(warns)} avertissement(s)")
sys.exit(1 if fails else 0)
