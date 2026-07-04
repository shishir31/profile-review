import urllib.request
import json

req = urllib.request.Request(
    'http://127.0.0.1:5000/api/insights/practice',
    data=json.dumps({'stats': {'topics': [{'name': 'Graphs', 'percentage': 10}, {'name': 'DP', 'percentage': 15}]}}).encode('utf-8'),
    headers={'Content-Type': 'application/json'},
    method='POST'
)

try:
    with urllib.request.urlopen(req) as response:
        print(response.read().decode('utf-8'))
except Exception as e:
    print(f"Error: {e}")
