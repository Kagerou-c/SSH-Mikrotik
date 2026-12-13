import cloud from './cloud.js';
import advanced from './advanced/advanced.js';
import backToHomeUser from './back-to-home-user/back-to-home-user.js';
import showClientConfig from './back-to-home-user/show-client-config/show-client-config.js';
import backToHomeFile from './back-to-home-file/back-to-home-file.js';
import backToHomeFileSettings from './back-to-home-file/settings/settings.js';
import forceUpdate from './force-update/force-update.js';

export class CloudModule {
    constructor(client) {
        this.client = client;
        this.advanced = new CloudAdvancedModule(client);
        this.backToHomeUser = new BackToHomeUserModule(client);
        this.backToHomeFile = new BackToHomeFileModule(client);
        this.forceUpdate = new CloudForceUpdateModule(client);
    }
    async set(data) {
        const q = cloud.set(data);
        if (q.error?.length) throw new Error(`[IP Cloud] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async print(options = {}) {
        const q = cloud.print(options);
        if (q.error?.length) throw new Error(`[IP Cloud] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

class CloudForceUpdateModule {
    constructor(client) { this.client = client; }
    async run() { return await this.client.execute(forceUpdate.forceUpdate()); }
}

class CloudAdvancedModule {
    constructor(client) { this.client = client; }
    async set(data) { const q = advanced.set(data); if (q.error?.length) throw new Error(`[IP Cloud Advanced] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async print(options = {}) { const q = advanced.print(options); if (q.error?.length) throw new Error(`[IP Cloud Advanced] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class BackToHomeUserModule {
    constructor(client) { this.client = client; }
    async add(data) { const q = backToHomeUser.add(data); if (q.error?.length) throw new Error(`[Back To Home User] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(data) { const q = backToHomeUser.set(data); if (q.error?.length) throw new Error(`[Back To Home User] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(data) { return await this.client.execute(backToHomeUser.remove(data)); }
    async enable(data) { return await this.client.execute(backToHomeUser.enable(data)); }
    async disable(data) { return await this.client.execute(backToHomeUser.disable(data)); }
    async print(options = {}) { const q = backToHomeUser.print(options); if (q.error?.length) throw new Error(`[Back To Home User] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async showClientConfig(options = {}) { const q = showClientConfig.show(options); if (q.error?.length) throw new Error(`[Back To Home User] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class BackToHomeFileModule {
    constructor(client) { this.client = client; this.settings = new BackToHomeFileSettingsModule(client); }
    async add(data) { const q = backToHomeFile.add(data); if (q.error?.length) throw new Error(`[Back To Home File] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(data) { const q = backToHomeFile.set(data); if (q.error?.length) throw new Error(`[Back To Home File] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(data) { return await this.client.execute(backToHomeFile.remove(data)); }
    async enable(data) { return await this.client.execute(backToHomeFile.enable(data)); }
    async disable(data) { return await this.client.execute(backToHomeFile.disable(data)); }
    async print(options = {}) { const q = backToHomeFile.print(options); if (q.error?.length) throw new Error(`[Back To Home File] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class BackToHomeFileSettingsModule {
    constructor(client) { this.client = client; }
    async set(data) { const q = backToHomeFileSettings.set(data); if (q.error?.length) throw new Error(`[Back To Home File Settings] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async print(options = {}) { const q = backToHomeFileSettings.print(options); if (q.error?.length) throw new Error(`[Back To Home File Settings] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export default CloudModule;
