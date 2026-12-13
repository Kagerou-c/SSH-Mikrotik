import { buildQueryFind } from "../../../../../utils/buildQuery.js";

class ProxyDirectResetCounters {
    resetCounters(data = {}) { return buildQueryFind('/ip proxy direct reset-counters', data); }
}

export default new ProxyDirectResetCounters();
