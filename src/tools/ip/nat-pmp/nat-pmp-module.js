import natPmp from './nat-pmp.js';
import natPmpInterfaces from './interfaces/interfaces.js';

export class NatPmpModule {
    constructor(client) {
        this.client = client;
        this.interfaces = new NatPmpInterfacesModule(client);
    }

    async set(data) {
        const q = natPmp.set(data);
        if (q.error?.length) throw new Error(`[NAT-PMP] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async print(options = {}) {
        const q = natPmp.print(options);
        if (q.error?.length) throw new Error(`[NAT-PMP] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

class NatPmpInterfacesModule {
    constructor(client) { this.client = client; }

    async add(data) {
        const q = natPmpInterfaces.add(data);
        if (q.error?.length) throw new Error(`[NAT-PMP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = natPmpInterfaces.set(data);
        if (q.error?.length) throw new Error(`[NAT-PMP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) { return await this.client.execute(natPmpInterfaces.remove(data)); }
    async enable(data) { return await this.client.execute(natPmpInterfaces.enable(data)); }
    async disable(data) { return await this.client.execute(natPmpInterfaces.disable(data)); }

    async print(options = {}) {
        const q = natPmpInterfaces.print(options);
        if (q.error?.length) throw new Error(`[NAT-PMP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

export default NatPmpModule;
