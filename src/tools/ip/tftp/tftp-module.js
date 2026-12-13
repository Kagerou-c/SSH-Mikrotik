import tftp from "./tftp.js";
import tftpSettings from "./settings/settings.js"

class TFTPModule {
    constructor(client) {
        this.client = client
        this.tftpSettings = new TFTPSettingsModule();
    }
    async add(data) {
        const q = tftp.add(data);
        if (q.error?.length) throw new Error(`[IP Reverse Proxy] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = tftp.set(data);
        if (q.error?.length) throw new Error(`[IP Reverse Proxy] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(tftp.remove(data));
    }

    async enable(data) {
        return await this.client.execute(tftp.enable(data));
    }

    async disable(data) {
        return await this.client.execute(tftp.disable(data));
    }

    async print(options = {}) {
        const q = tftp.print(options);
        if (q.error?.length) throw new Error(`[IP Reverse Proxy] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

class TFTPSettingsModule {
    constructor(client) {
        this.client = client
    }
    async print(options = {}) {
        const q = tftp.print(options);
        if (q.error?.length) throw new Error(`[IP Reverse Proxy] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = tftpSettings.set(data);
        if (q.error?.length) throw new Error(`[IP Reverse Proxy] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}


export default TFTPModule();