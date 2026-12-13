import dns from './dns.js';

export class DnsModule {
    constructor(client) {
        this.client = client;
    }

    async set(data) {
        const q = dns.set(data);
        if (q.error?.length) throw new Error(`[DNS] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async print(options = {}) {
        return await this.client.execute(dns.print(options));
    }

    async printCache(options = {}) {
        const q = dns.printCache(options);
        if (q.error?.length) throw new Error(`[DNS Cache] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async flushCache() {
        return await this.client.execute(dns.flushCache());
    }
}

export default DnsModule;

