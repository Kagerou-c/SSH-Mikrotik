import reverseProxy from "./reverse-proxy";

export class ReverseProxyModule {
    constructor(client) {
        this.client = client;
    }

    async add(data) {
        const q = reverseProxy.add(data);
        if (q.error?.length) throw new Error(`[IP Reverse Proxy] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = reverseProxy.set(data);
        if (q.error?.length) throw new Error(`[IP Reverse Proxy] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(reverseProxy.remove(data));
    }

    async enable(data) {
        return await this.client.execute(reverseProxy.enable(data));
    }

    async disable(data) {
        return await this.client.execute(reverseProxy.disable(data));
    }

    async print(options = {}) {
        const q = reverseProxy.print(options);
        if (q.error?.length) throw new Error(`[IP Reverse Proxy] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

export default ReverseProxyModule;
