import proxy from './proxy.js';
import proxyAccess from './access/access.js';
import proxyCache from './cache/cache.js';
import proxyDirect from './direct/direct.js';
import proxyCacheContents from './cache-contents/cache-contents.js';
import proxyClearCache from './clear-cache/clear-cache.js';
import proxyConnections from './connections/connections.js';
import proxyInserts from './inserts/inserts.js';
import proxyLookups from './lookups/lookups.js';
import proxyMonitor from './monitor/monitor.js';
import proxyRefreshes from './refreshes/refreshes.js';
import proxyResetHtml from './reset-html/reset-html.js';

export class ProxyModule {
    constructor(client) {
        this.client = client;
        this.access = new ProxyAccessModule(client);
        this.cache = new ProxyCacheModule(client);
        this.direct = new ProxyDirectModule(client);
        this.cacheContents = new ProxyCacheContentsModule(client);
        this.connections = new ProxyConnectionsModule(client);
        this.inserts = new ProxyInsertsModule(client);
        this.lookups = new ProxyLookupsModule(client);
        this.refreshes = new ProxyRefreshesModule(client);
    }

    async set(d) { const q = proxy.set(d); if (q.error?.length) throw new Error(`[IP Proxy] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async print(d = {}) { const q = proxy.print(d); if (q.error?.length) throw new Error(`[IP Proxy] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async clearCache() { return await this.client.execute(proxyClearCache.clearCache()); }
    async monitor(d = {}) { return await this.client.execute(proxyMonitor.monitor(d)); }
    async resetHtml() { return await this.client.execute(proxyResetHtml.resetHtml()); }
}

export class ProxyAccessModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = proxyAccess.add(d); if (q.error?.length) throw new Error(`[IP Proxy Access] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = proxyAccess.set(d); if (q.error?.length) throw new Error(`[IP Proxy Access] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(proxyAccess.remove(d)); }
    async enable(d) { return await this.client.execute(proxyAccess.enable(d)); }
    async disable(d) { return await this.client.execute(proxyAccess.disable(d)); }
    async print(d = {}) { const q = proxyAccess.print(d); if (q.error?.length) throw new Error(`[IP Proxy Access] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async resetCounters(d = {}) { const q = proxyAccess.resetCounters(d); if (q.error?.length) throw new Error(`[IP Proxy Access] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async resetCountersAll() { return await this.client.execute(proxyAccess.resetCountersAll()); }
}

export class ProxyCacheModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = proxyCache.add(d); if (q.error?.length) throw new Error(`[IP Proxy Cache] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = proxyCache.set(d); if (q.error?.length) throw new Error(`[IP Proxy Cache] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(proxyCache.remove(d)); }
    async enable(d) { return await this.client.execute(proxyCache.enable(d)); }
    async disable(d) { return await this.client.execute(proxyCache.disable(d)); }
    async print(d = {}) { const q = proxyCache.print(d); if (q.error?.length) throw new Error(`[IP Proxy Cache] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async resetCounters(d = {}) { const q = proxyCache.resetCounters(d); if (q.error?.length) throw new Error(`[IP Proxy Cache] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async resetAllCounters() { return await this.client.execute(proxyCache.resetAllCounters()); }
}

export class ProxyDirectModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = proxyDirect.add(d); if (q.error?.length) throw new Error(`[IP Proxy Direct] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = proxyDirect.set(d); if (q.error?.length) throw new Error(`[IP Proxy Direct] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(proxyDirect.remove(d)); }
    async enable(d) { return await this.client.execute(proxyDirect.enable(d)); }
    async disable(d) { return await this.client.execute(proxyDirect.disable(d)); }
    async print(d = {}) { const q = proxyDirect.print(d); if (q.error?.length) throw new Error(`[IP Proxy Direct] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async resetCounters(d = {}) { const q = proxyDirect.resetCounters(d); if (q.error?.length) throw new Error(`[IP Proxy Direct] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async resetAllCounters() { return await this.client.execute(proxyDirect.resetAllCounters()); }
}

export class ProxyCacheContentsModule {
    constructor(client) { this.client = client; }
    async print(d = {}) { const q = proxyCacheContents.print(d); if (q.error?.length) throw new Error(`[IP Proxy Cache Contents] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(proxyCacheContents.remove(d)); }
}

export class ProxyConnectionsModule {
    constructor(client) { this.client = client; }
    async print(d = {}) { const q = proxyConnections.print(d); if (q.error?.length) throw new Error(`[IP Proxy Connections] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class ProxyInsertsModule {
    constructor(client) { this.client = client; }
    async print(d = {}) { const q = proxyInserts.print(d); if (q.error?.length) throw new Error(`[IP Proxy Inserts] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class ProxyLookupsModule {
    constructor(client) { this.client = client; }
    async print(d = {}) { const q = proxyLookups.print(d); if (q.error?.length) throw new Error(`[IP Proxy Lookups] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class ProxyRefreshesModule {
    constructor(client) { this.client = client; }
    async print(d = {}) { const q = proxyRefreshes.print(d); if (q.error?.length) throw new Error(`[IP Proxy Refreshes] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export default ProxyModule;
