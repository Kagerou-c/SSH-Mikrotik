import settings from "./settings";

export class SettingsModule {
    constructor(client) {
        this.client = client;
    }

    async add(data) {
        const q = settings.add(data);
        if (q.error?.length) throw new Error(`[IP Settings] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = settings.set(data);
        if (q.error?.length) throw new Error(`[IP Settings] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(settings.remove(data));
    }

    async enable(data) {
        return await this.client.execute(settings.enable(data));
    }

    async disable(data) {
        return await this.client.execute(settings.disable(data));
    }

    async print(options = {}) {
        const q = settings.print(options);
        if (q.error?.length) throw new Error(`[IP Settings] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

export default SettingsModule;
