"""Check the audit's 16 reported CTA routes against the live site."""

from html.parser import HTMLParser
from urllib.request import urlopen


PATHS = [
    "/company/contact/",
    "/services/fractional-cmo-agency/",
    "/services/landing-page-optimization-agency/",
    "/resources/conversion-rate-optimization/",
    "/resources/call-tracking/",
    "/resources/customer-acquisition-cost-by-industry/",
    "/resources/in-house-vs-agency-marketing/",
    "/resources/intake-automation/",
    "/resources/landing-page-optimization/",
    "/resources/landing-page-vs-website/",
    "/resources/what-is-conversion-rate-optimization/",
    "/areas-we-serve/west-palm-beach/",
    "/problems/scale-multi-location-campaigns/",
    "/resources/addiction-treatment-content-marketing/",
    "/resources/mental-health-google-ads/",
    "/services/local-seo/",
]


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.current = None
        self.links = []

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.current = [dict(attrs).get("href", ""), ""]

    def handle_data(self, data):
        if self.current is not None:
            self.current[1] += data

    def handle_endtag(self, tag):
        if tag == "a" and self.current is not None:
            self.links.append(tuple(self.current))
            self.current = None


def main():
    failures = []
    for path in PATHS:
        with urlopen("https://marketingpowered.ai" + path, timeout=20) as response:
            if response.status != 200:
                failures.append(f"{path}: HTTP {response.status}")
                continue
            html = response.read().decode("utf-8")
        parsed = Links()
        parsed.feed(html)
        for href, label in parsed.links:
            label = " ".join(label.lower().split())
            if "strategy call" in label and "/get-started/request-an-audit" in href:
                failures.append(f"{path}: strategy call routes to {href}")
            if "audit" in label and ("/company/contact" in href or "/get-started/book-a-call" in href):
                failures.append(f"{path}: audit routes to {href}")
        if path == "/company/contact/":
            if not any("strategy call" in label.lower() and href == "#contact-form" for href, label in parsed.links):
                failures.append(f"{path}: strategy-call hero link missing")
            if "Request a strategy call" not in html:
                failures.append(f"{path}: strategy-call form missing")
    if failures:
        raise SystemExit("\n".join(failures))
    print(f"CTA wording and destinations agree on all {len(PATHS)} audit pages.")


if __name__ == "__main__":
    main()
