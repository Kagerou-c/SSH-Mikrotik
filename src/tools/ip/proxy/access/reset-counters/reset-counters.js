import { buildQueryFind } from "../../../../../utils/buildQuery.js";

class ProxyAccessResetCounters {
    resetCounters(data = {}) { return buildQueryFind('/ip proxy access reset-counters', data); }
}

export default new ProxyAccessResetCounters();
