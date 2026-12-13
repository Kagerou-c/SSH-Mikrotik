import dhcpRelay from './add-dhcp-relay.js';

export class DhcpRelayModule {
    constructor(client) { this.client = client; }
    async add(data) { return await this.client.execute(dhcpRelay.add(data)); }
    async set(data) { return await this.client.execute(dhcpRelay.set(data)); }
    async remove(data) { return await this.client.execute(dhcpRelay.remove(data)); }
    async print(options = {}) { return await this.client.execute(dhcpRelay.print(options)); }
}
