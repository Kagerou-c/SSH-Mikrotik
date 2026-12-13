import service from './service.js';
import webserver from './webserver/webserver.js';

export class ServiceModule {
    constructor(client) {
        this.client = client;
        this.webserver = new ServiceWebserverModule(client);
    }

    async set(d) { const q = service.set(d); if (q.error?.length) throw new Error(`[IP Service] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async enable(d) { return await this.client.execute(service.enable(d)); }
    async disable(d) { return await this.client.execute(service.disable(d)); }
    async print(d = {}) { const q = service.print(d); if (q.error?.length) throw new Error(`[IP Service] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class ServiceWebserverModule {
    constructor(client) { this.client = client; }
    async set(d) { const q = webserver.set(d); if (q.error?.length) throw new Error(`[IP Service Webserver] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async print(d = {}) { const q = webserver.print(d); if (q.error?.length) throw new Error(`[IP Service Webserver] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export default ServiceModule;
