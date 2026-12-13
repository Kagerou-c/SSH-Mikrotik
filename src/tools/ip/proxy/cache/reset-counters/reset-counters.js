import { buildQueryFind } from "../../../../../utils/buildQuery.js";

class ProxyCacheResetCounters {
    resetCounters(data = {}) { return buildQueryFind('/ip proxy cache reset-counters', data); }
}

export default new ProxyCacheResetCounters();
