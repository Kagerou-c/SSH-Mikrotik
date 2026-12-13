import hotspotServer from './hotspot-server/add-hotspot-server.js';
import hotspotServerProfile from './hotspot-server-profile/add-hotspot-server-profile.js';
import hotspotUser from './hotspot-user/add-hotpot-users.js';
import hotspotUserProfile from './hotspot-user-profile/ad-hotspot-user-profiles.js';
import hotspotActive from './hotspot-active/hotspot-active.js';
import hotspotCookie from './hotspot-cookie/hotspot-cookie.js';
import hotspotHost from './hotspot-host/hotspot-host.js';
import hotspotIpBinding from './hotspot-ip-bindng/hotspot-ip-binding.js';
import hotspotWalledGarden from './hotspot-walled-garden/hotspot-walled-garden.js';
import hotspotWalledGardenIp from './hotspot-wslled-garden-ip-list/hotspot-walled-garden-ip-list.js';
import hotspotServicePort from './hotspot-service-port/hotspot-service-port.js';

export class HotspotServerModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = hotspotServer.add(data);
        if (q.error?.length) throw new Error(`[Hotspot Server] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = hotspotServer.set(data);
        if (q.error?.length) throw new Error(`[Hotspot Server] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(hotspotServer.remove(data)); }
    async enable(data) { return await this.client.execute(hotspotServer.enable(data)); }
    async disable(data) { return await this.client.execute(hotspotServer.disable(data)); }
    async print(options = {}) { return await this.client.execute(hotspotServer.print(options)); }
    async setup(data = {}) { return await this.client.execute(hotspotServer.setup(data)); }
    async resetHtml() { return await this.client.execute(hotspotServer.resetHtml()); }
    async profileAdd(data) { return await this.client.execute(hotspotServerProfile.add(data)); }
    async profileSet(data) { return await this.client.execute(hotspotServerProfile.set(data)); }
    async profileRemove(data) { return await this.client.execute(hotspotServerProfile.remove(data)); }
    async profilePrint(options = {}) { return await this.client.execute(hotspotServerProfile.print(options)); }
}

export class HotspotUserModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = hotspotUser.add(data);
        if (q.error?.length) throw new Error(`[Hotspot User] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = hotspotUser.set(data);
        if (q.error?.length) throw new Error(`[Hotspot User] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(hotspotUser.remove(data)); }
    async enable(data) { return await this.client.execute(hotspotUser.enable(data)); }
    async disable(data) { return await this.client.execute(hotspotUser.disable(data)); }
    async resetCounters(data = {}) { return await this.client.execute(hotspotUser.resetCounters(data)); }
    async print(options = {}) { return await this.client.execute(hotspotUser.print(options)); }
    async profileAdd(data) { return await this.client.execute(hotspotUserProfile.add(data)); }
    async profileSet(data) { return await this.client.execute(hotspotUserProfile.set(data)); }
    async profileRemove(data) { return await this.client.execute(hotspotUserProfile.remove(data)); }
    async profileEnable(data) { return await this.client.execute(hotspotUserProfile.enable(data)); }
    async profileDisable(data) { return await this.client.execute(hotspotUserProfile.disable(data)); }
    async profilePrint(options = {}) { return await this.client.execute(hotspotUserProfile.print(options)); }
}

export class HotspotActiveModule {
    constructor(client) { this.client = client; }
    async print(options = {}) { return await this.client.execute(hotspotActive.print(options)); }
    async remove(data) { return await this.client.execute(hotspotActive.remove(data)); }
    async login(data = {}) { return await this.client.execute(hotspotActive.login(data)); }
}

export class HotspotCookieModule {
    constructor(client) { this.client = client; }
    async print(options = {}) { return await this.client.execute(hotspotCookie.print(options)); }
    async remove(data) { return await this.client.execute(hotspotCookie.remove(data)); }
}

export class HotspotHostModule {
    constructor(client) { this.client = client; }
    async print(options = {}) { return await this.client.execute(hotspotHost.print(options)); }
    async remove(data) { return await this.client.execute(hotspotHost.remove(data)); }
    async makeBinding(options = {}) { return await this.client.execute(hotspotHost.makeBinding(options)); }
}

export class HotspotIpBindingModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = hotspotIpBinding.add(data);
        if (q.error?.length) throw new Error(`[Hotspot IP-Binding] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = hotspotIpBinding.set(data);
        if (q.error?.length) throw new Error(`[Hotspot IP-Binding] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(hotspotIpBinding.remove(data)); }
    async enable(data) { return await this.client.execute(hotspotIpBinding.enable(data)); }
    async disable(data) { return await this.client.execute(hotspotIpBinding.disable(data)); }
    async print(options = {}) { return await this.client.execute(hotspotIpBinding.print(options)); }
}

export class HotspotWalledGardenModule {
    constructor(client) { this.client = client; }
    async add(data) { return await this.client.execute(hotspotWalledGarden.add(data)); }
    async set(data) { return await this.client.execute(hotspotWalledGarden.set(data)); }
    async remove(data) { return await this.client.execute(hotspotWalledGarden.remove(data)); }
    async enable(data) { return await this.client.execute(hotspotWalledGarden.enable(data)); }
    async disable(data) { return await this.client.execute(hotspotWalledGarden.disable(data)); }
    async resetCounters(data = {}) { return await this.client.execute(hotspotWalledGarden.resetCounters(data)); }
    async resetCountersAll() { return await this.client.execute(hotspotWalledGarden.resetCountersAll()); }
    async print(options = {}) { return await this.client.execute(hotspotWalledGarden.print(options)); }
    async ipAdd(data) { return await this.client.execute(hotspotWalledGardenIp.add(data)); }
    async ipSet(data) { return await this.client.execute(hotspotWalledGardenIp.set(data)); }
    async ipRemove(data) { return await this.client.execute(hotspotWalledGardenIp.remove(data)); }
    async ipEnable(data) { return await this.client.execute(hotspotWalledGardenIp.enable(data)); }
    async ipDisable(data) { return await this.client.execute(hotspotWalledGardenIp.disable(data)); }
    async ipPrint(options = {}) { return await this.client.execute(hotspotWalledGardenIp.print(options)); }
}

export class HotspotServicePortModule {
    constructor(client) { this.client = client; }
    async set(data) { return await this.client.execute(hotspotServicePort.set(data)); }
    async enable(data) { return await this.client.execute(hotspotServicePort.enable(data)); }
    async disable(data) { return await this.client.execute(hotspotServicePort.disable(data)); }
    async print(options = {}) { return await this.client.execute(hotspotServicePort.print(options)); }
}

