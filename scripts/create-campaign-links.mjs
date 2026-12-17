import { createHash, randomBytes } from 'node:crypto';

// Emit local configuration and delivery paths only. Never send invitations.
const [channel, countText = '1', audience = 'public', ends] = process.argv.slice(2);
const count = Number(countText);
if (!channel || !/^[a-z0-9_-]{1,40}$/.test(channel) || !Number.isInteger(count) || count < 1 || count > 1000
    || !['public', 'member', 'returning'].includes(audience) || (ends && !(Date.parse(ends) > Date.now()))) {
  throw new Error('npm run campaign:links -- <channel> [1-1000] [public|member|returning] [ISO expiry]');
}
const paths = [];
const config = {};
for (let i = 0; i < count; i++) {
  const key = randomBytes(16).toString('base64url');
  const hash = createHash('sha256').update(key).digest('hex');
  config[hash] = { couponId: 'cpn-travel-20', channel, audience, ends, single: true };
  paths.push('/s/' + key);
}
process.stdout.write(JSON.stringify({ paths, TRUSTGO_CAMPAIGN_LINKS: JSON.stringify(config) }, null, 2) + '\n');
