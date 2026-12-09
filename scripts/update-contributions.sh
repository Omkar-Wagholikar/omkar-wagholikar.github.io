#!/usr/bin/env bash
# Regenerates src/data/contributions.json from the GitHub GraphQL API (needs `gh auth login`).
set -euo pipefail
cd "$(dirname "$0")/.."
gh api graphql -f query='
query { viewer { login contributionsCollection {
  contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
  totalPullRequestContributions totalCommitContributions totalIssueContributions
  totalPullRequestReviewContributions restrictedContributionsCount } } }' \
| python3 -I -c '
import json,sys
c=json.load(sys.stdin)["data"]["viewer"]["contributionsCollection"]
cal=c["contributionCalendar"]
days=[d for w in cal["weeks"] for d in w["contributionDays"]]
out={"total":cal["totalContributions"],"prs":c["totalPullRequestContributions"],
"commits":c["totalCommitContributions"],"issues":c["totalIssueContributions"],
"reviews":c["totalPullRequestReviewContributions"],
"days":[[d["date"],d["contributionCount"]] for d in days]}
json.dump(out,open("src/data/contributions.json","w"),separators=(",",":"))
print(out["total"],"contributions,",len(days),"days")'
