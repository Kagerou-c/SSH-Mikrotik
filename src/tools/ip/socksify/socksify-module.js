import socksify from "./socksify";

export class SocksifyModule {
    constructor(client) {
        this.client = client;
    }

    async add(data) {
        const q = socksify.add(data);
        if (q.error?.length) throw new Error(`[IP Packing] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = socksify.set(data);
        if (q.error?.length) throw new Error(`[IP Packing] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(socksify.remove(data));
    }

    async enable(data) {
        return await this.client.execute(socksify.enable(data));
    }

    async disable(data) {
        return await this.client.execute(socksify.disable(data));
    }

    async print(options = {}) {
        const q = socksify.print(options);
        if (q.error?.length) throw new Error(`[IP Packing] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

export default SocksifyModule;
