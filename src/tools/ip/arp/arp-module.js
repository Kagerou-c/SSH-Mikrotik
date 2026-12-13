import arp from './arp.js';

export class ArpModule {
    constructor(client) {
        this.client = client;
    }

    async add(data) {
        const q = arp.add(data);
        if (q.error?.length) throw new Error(`[ARP] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = arp.set(data);
        if (q.error?.length) throw new Error(`[ARP] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(arp.remove(data));
    }

    async enable(data) {
        return await this.client.execute(arp.enable(data));
    }

    async disable(data) {
        return await this.client.execute(arp.disable(data));
    }

    async print(options = {}) {
        return await this.client.execute(arp.print(options));
    }
}

export default ArpModule;

