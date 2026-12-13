import media from './media.js';
import mediaSettings from './settings/settings.js';

export class MediaModule {
    constructor(client) {
        this.client = client;
        this.settings = new MediaSettingsModule(client);
    }

    async add(data) {
        const q = media.add(data);
        if (q.error?.length) throw new Error(`[IP Media] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = media.set(data);
        if (q.error?.length) throw new Error(`[IP Media] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) { return await this.client.execute(media.remove(data)); }
    async enable(data) { return await this.client.execute(media.enable(data)); }
    async disable(data) { return await this.client.execute(media.disable(data)); }

    async print(options = {}) {
        const q = media.print(options);
        if (q.error?.length) throw new Error(`[IP Media] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

class MediaSettingsModule {
    constructor(client) { this.client = client; }

    async set(data) {
        const q = mediaSettings.set(data);
        if (q.error?.length) throw new Error(`[IP Media Settings] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async print(options = {}) {
        const q = mediaSettings.print(options);
        if (q.error?.length) throw new Error(`[IP Media Settings] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

export default MediaModule;
