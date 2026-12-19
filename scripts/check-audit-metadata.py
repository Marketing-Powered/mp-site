#!/usr/bin/env python3
"""Check live metadata on the audited page types and every custom tool."""

from html.parser import HTMLParser
from urllib.request import urlopen

BASE = "https://marketingpowered.ai"
ROUTES = [
    "/", "/services/", "/resources/", "/tools/",
    "/services/healthcare-ppc/", "/resources/healthcare-marketing/",
    "/get-started/request-an-audit/", "/company/contact/",
    "/tools/llm-visibility-check/", "/tools/attribution-tracking-audit/",
    "/tools/paid-media-readiness-assessment/", "/tools/ai-server-tco-calculator/",
    "/tools/intake-funnel-health-check/", "/tools/cpa-benchmark-calculator/",
    "/tools/meta-ads-readiness-score/",
]


class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = {}
        self.in_title = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "title":
            self.in_title = True
        elif tag == "meta":
            key = attrs.get("property") or attrs.get("name")
            if key:
                self.tags[key] = attrs.get("content", "")
        elif tag == "link" and attrs.get("rel") == "canonical":
            self.tags["canonical"] = attrs.get("href", "")

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.tags["title"] = self.tags.get("title", "") + data


def check(path):
    url = BASE + path
    with urlopen(url, timeout=15) as response:
        if response.status != 200:
            raise AssertionError(f"{path}: HTTP {response.status}")
        markup = response.read().decode("utf-8")
    head = Head()
    head.feed(markup.split("</head>", 1)[0])
    tags = head.tags
    if tags.get("canonical") != url or tags.get("og:url") != url:
        raise AssertionError(f"{path}: canonical or Open Graph URL does not match {url}")
    for key in ("title", "description", "og:title", "og:description", "og:image", "twitter:title", "twitter:description", "twitter:card"):
        if not tags.get(key):
            raise AssertionError(f"{path}: missing {key}")
    if tags["title"] != tags["og:title"] or tags["title"] != tags["twitter:title"]:
        raise AssertionError(f"{path}: shared or mismatched social title")
    if tags["description"] != tags["og:description"] or tags["description"] != tags["twitter:description"]:
        raise AssertionError(f"{path}: mismatched social description")
    if not tags["og:image"].startswith(BASE + "/"):
        raise AssertionError(f"{path}: Open Graph image is not on the site")


if __name__ == "__main__":
    for route in ROUTES:
        check(route)
    print(f"Metadata is complete and consistent on {len(ROUTES)} live routes.")
