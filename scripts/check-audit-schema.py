#!/usr/bin/env python3
"""Check representative structured data and intentional sitemap exclusions."""

from html.parser import HTMLParser
import json
import sys
from urllib.request import urlopen

BASE = (sys.argv[1] if len(sys.argv) > 1 else "https://marketingpowered.ai").rstrip("/")
SITE = "https://marketingpowered.ai"

class Scripts(HTMLParser):
    def __init__(self):
        super().__init__()
        self.collect = False
        self.parts = []
        self.data = []

    def handle_starttag(self, tag, attrs):
        if tag == "script" and dict(attrs).get("type") == "application/ld+json":
            self.collect = True
            self.parts = []

    def handle_data(self, data):
        if self.collect:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.collect:
            self.collect = False
            self.data.append(json.loads("".join(self.parts)))

for path, required in [
    ("/services/healthcare-ppc/", {"Service", "BreadcrumbList", "FAQPage"}),
    ("/resources/ai-server-cost/", {"Article", "BreadcrumbList"}),
]:
    html = urlopen(BASE + path).read().decode()
    scripts = Scripts()
    scripts.feed(html)
    types = {entry.get("@type") for entry in scripts.data}
    assert required <= types, f"{path}: missing {required - types}"
    if path.startswith("/services/"):
        service = next(entry for entry in scripts.data if entry.get("@type") == "Service")
        assert service.get("url") == SITE + path
        assert service.get("provider", {}).get("@id") == SITE + "/#organization"

for path, expected in [
    ("/services/llm-advertising/chatgpt/", "LLM Advertising"),
    ("/services/ppc/introduction-to-ppc-campaign-management/", "PPC"),
]:
    scripts = Scripts()
    scripts.feed(urlopen(BASE + path).read().decode())
    breadcrumbs = next(entry for entry in scripts.data if entry.get("@type") == "BreadcrumbList")
    names = [entry["name"] for entry in breadcrumbs["itemListElement"]]
    assert expected in names, f"{path}: breadcrumb acronym missing from {names}"

sitemap = urlopen(BASE + "/sitemap.xml").read().decode()
for path in ["/get-started/qualification/", "/cards/order/"]:
    html = urlopen(BASE + path).read().decode()
    assert "noindex" in html, f"{path}: expected noindex"
    assert SITE + path not in sitemap, f"{path}: noindex page appears in sitemap"

print("Representative JSON-LD, breadcrumb acronyms, and sitemap exclusions passed.")
