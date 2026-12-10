import { concierge } from '../server/concierge-core.mjs';
export default request => concierge(request);
export const config = { path: '/api/concierge', rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
