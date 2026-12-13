import ipAddress from './address/ip-address.js';
import ipPool from './pool/pool.js';

export class IpPoolModule {
    constructor(client) {
        this.client = client;
    }

    async add(data) {
        const q = ipPool.add(data);
        if (q.error?.length) throw new Error(`[IP Pool] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = ipPool.set(data);
        if (q.error?.length) throw new Error(`[IP Pool] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(ipPool.remove(data));
    }

    async print(options = {}) {
        return await this.client.execute(ipPool.print(options));
    }
}

export class IpModule {
    constructor(client) {
        this.client = client;
    }

    async add(data) {
        const q = ipAddress.add(data);
        if (q.error?.length) throw new Error(`[IP Address] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = ipAddress.set(data);
        if (q.error?.length) throw new Error(`[IP Address] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(ipAddress.remove(data));
    }

    async enable(data) {
        return await this.client.execute(ipAddress.enable(data));
    }

    async disable(data) {
        return await this.client.execute(ipAddress.disable(data));
    }

    async print(options = {}) {
        return await this.client.execute(ipAddress.print(options));
    }
}
