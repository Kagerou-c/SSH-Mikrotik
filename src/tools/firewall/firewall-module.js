import filter from './filter/add-filter.js';
import nat from './NAT/add-nat.js';
import mangle from './mangel/add-mangel.js';
import raw from './Raw/add-raw.js';
import addressList from './address-list/add-address-list.js';
import layer7 from './laayer-7/add-layer7.js';
import firewallConnection from './connections/connections-manager.js';
import calea from './calea/add-calea.js';
import servicePort from './service-port/service-port.js';

export class FirewallFilterModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = filter.add(data);
        if (q.error?.length) throw new Error(`[Firewall Filter] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = filter.set(data);
        if (q.error?.length) throw new Error(`[Firewall Filter] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(filter.remove(data)); }
    async enable(data) { return await this.client.execute(filter.enable(data)); }
    async disable(data) { return await this.client.execute(filter.disable(data)); }
    async move(data) { return await this.client.execute(filter.move(data)); }
    async resetCounters(data) { return await this.client.execute(filter.resetCounters(data)); }
    async resetCountersAll() { return await this.client.execute(filter.resetCountersAll()); }
    async print(options = {}) { return await this.client.execute(filter.print(options)); }
}

export class FirewallNatModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = nat.add(data);
        if (q.error?.length) throw new Error(`[Firewall NAT] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = nat.set(data);
        if (q.error?.length) throw new Error(`[Firewall NAT] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(nat.remove(data)); }
    async enable(data) { return await this.client.execute(nat.enable(data)); }
    async disable(data) { return await this.client.execute(nat.disable(data)); }
    async move(data) { return await this.client.execute(nat.move(data)); }
    async resetCounters(data) { return await this.client.execute(nat.resetCounters(data)); }
    async resetCountersAll() { return await this.client.execute(nat.resetCountersAll()); }
    async print(options = {}) { return await this.client.execute(nat.print(options)); }
}

export class FirewallMangleModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = mangle.add(data);
        if (q.error?.length) throw new Error(`[Firewall Mangle] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = mangle.set(data);
        if (q.error?.length) throw new Error(`[Firewall Mangle] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(mangle.remove(data)); }
    async enable(data) { return await this.client.execute(mangle.enable(data)); }
    async disable(data) { return await this.client.execute(mangle.disable(data)); }
    async move(data) { return await this.client.execute(mangle.move(data)); }
    async resetCounters(data) { return await this.client.execute(mangle.resetCounters(data)); }
    async resetCountersAll() { return await this.client.execute(mangle.resetCountersAll()); }
    async print(options = {}) { return await this.client.execute(mangle.print(options)); }
}

export class FirewallRawModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = raw.add(data);
        if (q.error?.length) throw new Error(`[Firewall Raw] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = raw.set(data);
        if (q.error?.length) throw new Error(`[Firewall Raw] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(raw.remove(data)); }
    async enable(data) { return await this.client.execute(raw.enable(data)); }
    async disable(data) { return await this.client.execute(raw.disable(data)); }
    async move(data) { return await this.client.execute(raw.move(data)); }
    async resetCounters(data) { return await this.client.execute(raw.resetCounters(data)); }
    async resetCountersAll() { return await this.client.execute(raw.resetCountersAll()); }
    async print(options = {}) { return await this.client.execute(raw.print(options)); }
}

export class FirewallAddressListModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = addressList.add(data);
        if (q.error?.length) throw new Error(`[Firewall Address-List] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = addressList.set(data);
        if (q.error?.length) throw new Error(`[Firewall Address-List] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(addressList.remove(data)); }
    async enable(data) { return await this.client.execute(addressList.enable(data)); }
    async disable(data) { return await this.client.execute(addressList.disable(data)); }
    async move(data) { return await this.client.execute(addressList.move(data)); }
    async print(options = {}) { return await this.client.execute(addressList.print(options)); }
}

export class FirewallLayer7Module {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = layer7.add(data);
        if (q.error?.length) throw new Error(`[Firewall Layer7] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = layer7.set(data);
        if (q.error?.length) throw new Error(`[Firewall Layer7] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(layer7.remove(data)); }
    async move(data) { return await this.client.execute(layer7.move(data)); }
    async print(options = {}) { return await this.client.execute(layer7.print(options)); }
}

export class FirewallConnectionModule {
    constructor(client) { this.client = client; }
    async print(options = {}) { return await this.client.execute(firewallConnection.print(options)); }
    async remove(data) { return await this.client.execute(firewallConnection.remove(data)); }
    async printTracking(options = {}) { return await this.client.execute(firewallConnection.printTracking(options)); }
    async setTracking(data) { return await this.client.execute(firewallConnection.setTracking(data)); }
}

export class FirewallCaleaModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = calea.add(data);
        if (q.error?.length) throw new Error(`[Firewall Calea] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = calea.set(data);
        if (q.error?.length) throw new Error(`[Firewall Calea] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(calea.remove(data)); }
    async enable(data) { return await this.client.execute(calea.enable(data)); }
    async disable(data) { return await this.client.execute(calea.disable(data)); }
    async move(data) { return await this.client.execute(calea.move(data)); }
    async resetCounters(data) { return await this.client.execute(calea.resetCounters(data)); }
    async resetCountersAll() { return await this.client.execute(calea.resetCountersAll()); }
    async print(options = {}) { return await this.client.execute(calea.print(options)); }
}

export class FirewallServicePortModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = servicePort.add(data);
        if (q.error?.length) throw new Error(`[Firewall Service-Port] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = servicePort.set(data);
        if (q.error?.length) throw new Error(`[Firewall Service-Port] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(servicePort.remove(data)); }
    async enable(data) { return await this.client.execute(servicePort.enable(data)); }
    async disable(data) { return await this.client.execute(servicePort.disable(data)); }
    async print(options = {}) { return await this.client.execute(servicePort.print(options)); }
}

