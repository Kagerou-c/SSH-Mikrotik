import dhcpClient from './add-dhcp-client.js';

export class DhcpClientModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = dhcpClient.add(data);
        if (q.error?.length) throw new Error('[DHCP Client] Unknown fields: ' + q.error);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = dhcpClient.set(data);
        if (q.error?.length) throw new Error('[DHCP Client] Unknown fields: ' + q.error);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(dhcpClient.remove(data)); }
    async print(options = {}) { return await this.client.execute(dhcpClient.print(options)); }
}
