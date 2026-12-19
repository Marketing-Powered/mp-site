#!/usr/bin/env python3
"""Fail when the public site's TLS certificate is close to expiration."""

import datetime as dt
import socket
import ssl

HOST = "marketingpowered.ai"
WARN_DAYS = 21

context = ssl.create_default_context()
try:
    context.minimum_version = ssl.TLSVersion.TLSv1_3
except ValueError:
    # macOS system Python may use LibreSSL without TLS 1.3. CI uses OpenSSL.
    print("Local SSL library cannot enforce TLS 1.3; checking certificate only")
with socket.create_connection((HOST, 443), timeout=15) as connection:
    with context.wrap_socket(connection, server_hostname=HOST) as tls:
        cert = tls.getpeercert()
        version = tls.version()

expiry = dt.datetime.strptime(cert["notAfter"], "%b %d %H:%M:%S %Y %Z").replace(tzinfo=dt.timezone.utc)
days = (expiry - dt.datetime.now(dt.timezone.utc)).total_seconds() / 86400
print(f"{HOST}: {version}, expires {expiry.isoformat()}, {days:.1f} days remaining")
if days < WARN_DAYS:
    raise SystemExit(f"Certificate expires within {WARN_DAYS} days")
