// Fetches public GitHub numbers with GraphQL, writes data/stats.json, then rebuilds the card.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const login = process.env.GH_LOGIN || 'Shasangkawimba';
const token = process.env.GITHUB_TOKEN;
const api = process.env.GQL_URL || 'https://api.github.com/graphql';

async function gql(query, variables) {
  const r = await fetch(api, {
    method: 'POST',
    headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'profile-card' },
    body: JSON.stringify({ query, variables }),
  });
  if (!r.ok) throw new Error(`GraphQL HTTP ${r.status}`);
  const j = await r.json();
  if (j.errors) throw new Error(JSON.stringify(j.errors).slice(0, 300));
  return j.data;
}

const base = await gql(`query($l:String!){user(login:$l){createdAt followers{totalCount}
  repositories(ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false,first:100){totalCount nodes{stargazerCount}}}}`, { l: login });
const u = base.user;
const created = new Date(u.createdAt);
let commits = 0;
for (let y = created.getUTCFullYear(); y <= new Date().getUTCFullYear(); y++) {
  const from = new Date(Math.max(Date.UTC(y, 0, 1), created.getTime())).toISOString();
  const to = new Date(Date.UTC(y + 1, 0, 1) - 1000).toISOString();
  const d = await gql(`query($l:String!,$f:DateTime!,$t:DateTime!){user(login:$l){contributionsCollection(from:$f,to:$t){totalCommitContributions}}}`, { l: login, f: from, t: to });
  commits += d.user.contributionsCollection.totalCommitContributions;
}
const stats = {
  repos: u.repositories.totalCount,
  stars: u.repositories.nodes.reduce((a, n) => a + n.stargazerCount, 0),
  followers: u.followers.totalCount,
  commits,
  since: created.toISOString().slice(0, 10),
};
fs.mkdirSync(path.join(root, 'data'), { recursive: true });
fs.writeFileSync(path.join(root, 'data', 'stats.json'), JSON.stringify(stats, null, 2) + '\n');
execFileSync('node', [path.join(here, 'card.mjs')], { stdio: 'inherit' });
