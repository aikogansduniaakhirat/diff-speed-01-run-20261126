# SPDX-License-Identifier: MIT
"""Read public competition requirements without credentials; never submit anything."""
import json
import urllib.request

url = 'https://make.fun/api/competitions/diff-speed-01-run-20261126/requirements'
with urllib.request.urlopen(url, timeout=45) as response:
    requirements = json.load(response)
print(json.dumps(requirements, indent=2))
