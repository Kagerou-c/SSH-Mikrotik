import vrf from "./vrf";

class VRFModule {
    constructor(client) {
        this.client = client
    }

    async add(data) {
        const q = vrf.add(data);
        if (q.error?.length) throw new Error(`[IP VRF] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = vrf.set(data);
        if (q.error?.length) throw new Error(`[IP VRF] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(vrf.remove(data));
    }

    async enable(data) {
        return await this.client.execute(vrf.enable(data));
    }

    async disable(data) {
        return await this.client.execute(vrf.disable(data));
    }

    async print(options = {}) {
        const q = vrf.print(options);
        if (q.error?.length) throw new Error(`[IP VRF] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

export default VRFModule