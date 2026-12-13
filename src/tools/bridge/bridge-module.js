import bridge from './bridge.js';
import bridgePorts from './ports/ports.js';
import bridgePortMstOverride from './ports/mst-override.js';
import bridgeVlans from './vlans/vlans.js';
import bridgeVlanMvrp from './vlans/mvrp.js';
import bridgeFilter from './filter/bridge-filter.js';
import bridgeCalea from './calea/bridge-calea.js';
import bridgeNat from './nat/bridge-nat.js';
import bridgeSettings from './settings/settings.js';
import bridgeHost from './host/host.js';
import bridgeMdb from './mdb/mdb.js';
import bridgeMsti from './msti/msti.js';

// ==========================================
// SUB-MODULE: BRIDGE PORTS
// ==========================================
export class BridgePortsModule {
    constructor(client) {
        this.client = client;
    }
    async add(data) {
        return await this.client.execute(bridgePorts.add(data));
    }
    async set(data) {
        return await this.client.execute(bridgePorts.set(data));
    }
    async remove(data) {
        return await this.client.execute(bridgePorts.remove(data));
    }
    async enable(data) {
        return await this.client.execute(bridgePorts.enable(data));
    }
    async disable(data) {
        return await this.client.execute(bridgePorts.disable(data));
    }
    async print(options = {}) {
        return await this.client.execute(bridgePorts.print(options));
    }
    async monitor(options = {}) {
        return await this.client.execute(bridgePorts.monitor(options));
    }
    // Sub-sub module: mst-override
    async mstOverrideAdd(data) {
        return await this.client.execute(bridgePortMstOverride.add(data));
    }
    async mstOverrideSet(data) { return await this.client.execute(bridgePortMstOverride.set(data)); }
    async mstOverrideRemove(data) { return await this.client.execute(bridgePortMstOverride.remove(data)); }
    async mstOverrideEnable(data) { return await this.client.execute(bridgePortMstOverride.enable(data)); }
    async mstOverrideDisable(data) { return await this.client.execute(bridgePortMstOverride.disable(data)); }
    async mstOverridePrint(options = {}) {
        return await this.client.execute(bridgePortMstOverride.print(options));
    }
    async mstOverrideMonitor(options = {}) { return await this.client.execute(bridgePortMstOverride.monitor(options)); }
}

// ==========================================
// SUB-MODULE: BRIDGE VLANS
// ==========================================
export class BridgeVlansModule {
    constructor(client) {
        this.client = client;
    }
    async add(data) {
        return await this.client.execute(bridgeVlans.add(data));
    }
    async set(data) {
        return await this.client.execute(bridgeVlans.set(data));
    }
    async remove(data) {
        return await this.client.execute(bridgeVlans.remove(data));
    }
    async enable(data) {
        return await this.client.execute(bridgeVlans.enable(data));
    }
    async disable(data) {
        return await this.client.execute(bridgeVlans.disable(data));
    }
    async print(options = {}) {
        return await this.client.execute(bridgeVlans.print(options));
    }
    async mvrpPrint(options = {}) {
        return await this.client.execute(bridgeVlanMvrp.print(options));
    }
}

// ==========================================
// SUB-MODULE: BRIDGE FILTER
// ==========================================
export class BridgeFilterModule {
    constructor(client) {
        this.client = client;
    }
    async add(data) {
        return await this.client.execute(bridgeFilter.add(data));
    }
    async set(data) {
        return await this.client.execute(bridgeFilter.set(data));
    }
    async remove(data) {
        return await this.client.execute(bridgeFilter.remove(data));
    }
    async enable(data) {
        return await this.client.execute(bridgeFilter.enable(data));
    }
    async disable(data) {
        return await this.client.execute(bridgeFilter.disable(data));
    }
    async print(options = {}) {
        return await this.client.execute(bridgeFilter.print(options));
    }
    async move(data) { return await this.client.execute(bridgeFilter.move(data)); }
    async resetCounters(data) { return await this.client.execute(bridgeFilter.resetCounters(data)); }
    async resetCountersAll() { return await this.client.execute(bridgeFilter.resetCountersAll()); }
}

export class BridgeCaleaModule {
    constructor(client) { this.client = client; }
    async add(data) {
        return await this.client.execute(bridgeCalea.add(data));
    }
    async set(data) {
        return await this.client.execute(bridgeCalea.set(data));
    }
    async remove(data) { return await this.client.execute(bridgeCalea.remove(data)); }
    async enable(data) { return await this.client.execute(bridgeCalea.enable(data)); }
    async disable(data) { return await this.client.execute(bridgeCalea.disable(data)); }
    async move(data) { return await this.client.execute(bridgeCalea.move(data)); }
    async resetCounters(data) { return await this.client.execute(bridgeCalea.resetCounters(data)); }
    async resetCountersAll() { return await this.client.execute(bridgeCalea.resetCountersAll()); }
    async print(options = {}) { return await this.client.execute(bridgeCalea.print(options)); }
}

// ==========================================
// SUB-MODULE: BRIDGE NAT
// ==========================================
export class BridgeNatModule {
    constructor(client) {
        this.client = client;
    }
    async add(data) {
        const q = bridgeNat.add(data);
        if (q.error?.length) throw new Error(`[Bridge NAT] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = bridgeNat.set(data);
        if (q.error?.length) throw new Error(`[Bridge NAT] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) {
        return await this.client.execute(bridgeNat.remove(data));
    }
    async enable(data) {
        return await this.client.execute(bridgeNat.enable(data));
    }
    async disable(data) {
        return await this.client.execute(bridgeNat.disable(data));
    }
    async print(options = {}) {
        return await this.client.execute(bridgeNat.print(options));
    }
    async move(data) { return await this.client.execute(bridgeNat.move(data)); }
    async resetCounters(data) { return await this.client.execute(bridgeNat.resetCounters(data)); }
    async resetCountersAll() { return await this.client.execute(bridgeNat.resetCountersAll()); }
}

// ==========================================
// SUB-MODULE: BRIDGE SETTINGS, HOST, MDB, MSTI
// ==========================================
export class BridgeSettingsModule {
    constructor(client) { this.client = client; }
    async set(data) { return await this.client.execute(bridgeSettings.set(data)); }
    async print() { return await this.client.execute(bridgeSettings.print()); }
}

export class BridgeHostModule {
    constructor(client) { this.client = client; }
    async print(options = {}) { return await this.client.execute(bridgeHost.print(options)); }
    async remove(data) { return await this.client.execute(bridgeHost.remove(data)); }
    async add(data) { return await this.client.execute(bridgeHost.add(data)); }
    async set(data) { return await this.client.execute(bridgeHost.set(data)); }
    async enable(data) { return await this.client.execute(bridgeHost.enable(data)); }
    async disable(data) { return await this.client.execute(bridgeHost.disable(data)); }
}

export class BridgeMdbModule {
    constructor(client) { this.client = client; }
    async print(options = {}) { return await this.client.execute(bridgeMdb.print(options)); }
    async add(data) { return await this.client.execute(bridgeMdb.add(data)); }
    async set(data) { return await this.client.execute(bridgeMdb.set(data)); }
    async remove(data) { return await this.client.execute(bridgeMdb.remove(data)); }
    async enable(data) { return await this.client.execute(bridgeMdb.enable(data)); }
    async disable(data) { return await this.client.execute(bridgeMdb.disable(data)); }
}

export class BridgeMstiModule {
    constructor(client) { this.client = client; }
    async print(options = {}) { return await this.client.execute(bridgeMsti.print(options)); }
    async add(data) { return await this.client.execute(bridgeMsti.add(data)); }
    async set(data) { return await this.client.execute(bridgeMsti.set(data)); }
    async remove(data) { return await this.client.execute(bridgeMsti.remove(data)); }
    async enable(data) { return await this.client.execute(bridgeMsti.enable(data)); }
    async disable(data) { return await this.client.execute(bridgeMsti.disable(data)); }
    async monitor(options = {}) { return await this.client.execute(bridgeMsti.monitor(options)); }
}

// ==========================================
// MODUL UTAMA: BRIDGE MODULE (HYBRID)
// ==========================================
export class BridgeModule {
    constructor(client) {
        this.client = client;
    }

    async add(data) {
        const q = bridge.add(data);
        if (q.error?.length) throw new Error(`[Bridge] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = bridge.set(data);
        if (q.error?.length) throw new Error(`[Bridge] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(bridge.remove(data));
    }

    async enable(data) {
        return await this.client.execute(bridge.enable(data));
    }

    async disable(data) {
        return await this.client.execute(bridge.disable(data));
    }

    async print(options = {}) {
        return await this.client.execute(bridge.print(options));
    }

    async monitor(options = {}) {
        return await this.client.execute(bridge.monitor(options));
    }
}

export default BridgeModule;

