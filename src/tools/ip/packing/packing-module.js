import packing from './packing.js';

export class PackingModule {
    constructor(client) {
        this.client = client;
    }

    async add(data) {
        const q = packing.add(data);
        if (q.error?.length) throw new Error(`[IP Packing] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = packing.set(data);
        if (q.error?.length) throw new Error(`[IP Packing] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(packing.remove(data));
    }

    async enable(data) {
        return await this.client.execute(packing.enable(data));
    }

    async disable(data) {
        return await this.client.execute(packing.disable(data));
    }

    async print(options = {}) {
        const q = packing.print(options);
        if (q.error?.length) throw new Error(`[IP Packing] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

export default PackingModule;
