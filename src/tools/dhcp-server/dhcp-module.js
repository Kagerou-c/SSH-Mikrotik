import dhcpServer from './dhcp-server/add-dhcp-server.js';
import dhcpLease from './lease/add-dhcp-lease.js';
import dhcpNetwork from './network/add-dhcp-network.js';
import dhcpAlert from './alert/add-dhcp-alert.js';
import dhcpOption from './option/add-dhcp-option.js';
import dhcpOptionSet from './option-sets/add-dhcp-option-set.js';
import dhcpMatcher from './matcher/add-dhcp-matcher.js';

export class DhcpServerModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = dhcpServer.add(data);
        if (q.error?.length) throw new Error(`[DHCP Server] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = dhcpServer.set(data);
        if (q.error?.length) throw new Error(`[DHCP Server] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(dhcpServer.remove(data)); }
    async print(options = {}) { return await this.client.execute(dhcpServer.print(options)); }
}

export class DhcpLeaseModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = dhcpLease.add(data);
        if (q.error?.length) throw new Error(`[DHCP Lease] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = dhcpLease.set(data);
        if (q.error?.length) throw new Error(`[DHCP Lease] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(dhcpLease.remove(data)); }
    async print(options = {}) { return await this.client.execute(dhcpLease.print(options)); }
}

export class DhcpNetworkModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = dhcpNetwork.add(data);
        if (q.error?.length) throw new Error(`[DHCP Network] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = dhcpNetwork.set(data);
        if (q.error?.length) throw new Error(`[DHCP Network] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(dhcpNetwork.remove(data)); }
    async print(options = {}) { return await this.client.execute(dhcpNetwork.print(options)); }
}

export class DhcpAlertModule {
    constructor(client) { this.client = client; }
    async add(data) { return await this.client.execute(dhcpAlert.add(data)); }
    async set(data) { return await this.client.execute(dhcpAlert.set(data)); }
    async remove(data) { return await this.client.execute(dhcpAlert.remove(data)); }
    async print(options = {}) { return await this.client.execute(dhcpAlert.print(options)); }
}

export class DhcpOptionModule {
    constructor(client) { this.client = client; }
    async add(data) { return await this.client.execute(dhcpOption.add(data)); }
    async set(data) { return await this.client.execute(dhcpOption.set(data)); }
    async remove(data) { return await this.client.execute(dhcpOption.remove(data)); }
    async print(options = {}) { return await this.client.execute(dhcpOption.print(options)); }
}

export class DhcpOptionSetModule {
    constructor(client) { this.client = client; }
    async add(data) { return await this.client.execute(dhcpOptionSet.add(data)); }
    async set(data) { return await this.client.execute(dhcpOptionSet.set(data)); }
    async remove(data) { return await this.client.execute(dhcpOptionSet.remove(data)); }
    async print(options = {}) { return await this.client.execute(dhcpOptionSet.print(options)); }
}

export class DhcpMatcherModule {
    constructor(client) { this.client = client; }
    async add(data) { return await this.client.execute(dhcpMatcher.add(data)); }
    async set(data) { return await this.client.execute(dhcpMatcher.set(data)); }
    async remove(data) { return await this.client.execute(dhcpMatcher.remove(data)); }
    async print(options = {}) { return await this.client.execute(dhcpMatcher.print(options)); }
}


export { DhcpClientModule } from '../dhcp-client/dhcp-client-module.js';
export { DhcpRelayModule } from '../dhcp-relay/dhcp-relay-module.js';
