import requests, json

query = """query getUserProfile($username: String!) {
  matchedUser(username: $username) {
    submitStats {
      acSubmissionNum { difficulty count }
      totalSubmissionNum { difficulty count }
    }
  }
}"""
res = requests.post('https://leetcode.com/graphql', json={'query': query, 'variables': {'username': 'striver_79'}})
print(json.dumps(res.json(), indent=2))
