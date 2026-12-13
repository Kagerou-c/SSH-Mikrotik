import interfaceTool from './interface.js';
import ethernetTool from './ethernet/ethernet.js';
import ethernetPoe from './ethernet/ethernet-poe.js';
import vlan from './vlan/vlan.js';
import vrrp from './vrrp/vrrp.js';
import bonding from './bonding/bonding.js';
import ipipTunnel from './ipip/ipip.js';
import interfaceListMember from './interface-list/interface-list-member/interface-list-member.js';
import lteClient from './lte/client/lte-client.js';
import lteSettings from './lte/settings/lte-settings.js';
import lteApn from './lte/apn/lte-apn.js';
import lteEsim from './lte/esim/lte-esim.js';

export class InterfaceEthernetModule {
    constructor(client) { this.client = client; }
    async set(data) {
        const q = ethernetTool.set(data);
        if (q.error?.length) throw new Error(`[Ethernet] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async print(options = {}) { return await this.client.execute(ethernetTool.print(options)); }
    async monitor(options = {}) { return await this.client.execute(ethernetTool.monitor(options)); }
    async enable(data) { return await this.client.execute(ethernetTool.enable(data)); }
    async disable(data) { return await this.client.execute(ethernetTool.disable(data)); }
    async poeSet(data) { return await this.client.execute(ethernetPoe.set(data)); }
    async poePrint(options = {}) { return await this.client.execute(ethernetPoe.print(options)); }
}

export class InterfaceVlanModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = vlan.add(data);
        if (q.error?.length) throw new Error(`[VLAN] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = vlan.set(data);
        if (q.error?.length) throw new Error(`[VLAN] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(vlan.remove(data)); }
    async enable(data) { return await this.client.execute(vlan.enable(data)); }
    async disable(data) { return await this.client.execute(vlan.disable(data)); }
    async print(options = {}) { return await this.client.execute(vlan.print(options)); }
}

export class InterfaceVrrpModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = vrrp.add(data);
        if (q.error?.length) throw new Error(`[VRRP] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = vrrp.set(data);
        if (q.error?.length) throw new Error(`[VRRP] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(vrrp.remove(data)); }
    async enable(data) { return await this.client.execute(vrrp.enable(data)); }
    async disable(data) { return await this.client.execute(vrrp.disable(data)); }
    async print(options = {}) { return await this.client.execute(vrrp.print(options)); }
}

export class InterfaceBondingModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = bonding.add(data);
        if (q.error?.length) throw new Error(`[Bonding] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = bonding.set(data);
        if (q.error?.length) throw new Error(`[Bonding] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(bonding.remove(data)); }
    async enable(data) { return await this.client.execute(bonding.enable(data)); }
    async disable(data) { return await this.client.execute(bonding.disable(data)); }
    async print(options = {}) { return await this.client.execute(bonding.print(options)); }
    async monitor(options = {}) { return await this.client.execute(bonding.monitor(options)); }
}

export class InterfaceIpipModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = ipipTunnel.add(data);
        if (q.error?.length) throw new Error(`[IPIP Tunnel] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = ipipTunnel.set(data);
        if (q.error?.length) throw new Error(`[IPIP Tunnel] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(ipipTunnel.remove(data)); }
    async enable(data) { return await this.client.execute(ipipTunnel.enable(data)); }
    async disable(data) { return await this.client.execute(ipipTunnel.disable(data)); }
    async print(options = {}) { return await this.client.execute(ipipTunnel.print(options)); }
}

export class InterfaceListMemberModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = interfaceListMember.add(data);
        if (q.error?.length) throw new Error(`[Interface List Member] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = interfaceListMember.set(data);
        if (q.error?.length) throw new Error(`[Interface List Member] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(interfaceListMember.remove(data)); }
    async print(options = {}) { return await this.client.execute(interfaceListMember.print(options)); }
}

export class InterfaceLteModule {
    constructor(client) { this.client = client; }
    async add(data) { return await this.client.execute(lteClient.add(data)); }
    async set(data) { return await this.client.execute(lteClient.set(data)); }
    async remove(data) { return await this.client.execute(lteClient.remove(data)); }
    async print(options = {}) { return await this.client.execute(lteClient.print(options)); }
    async monitor(options = {}) { return await this.client.execute(lteClient.monitor(options)); }
    async settingsSet(data) { return await this.client.execute(lteSettings.set(data)); }
    async settingsPrint() { return await this.client.execute(lteSettings.print()); }
    async apnAdd(data) { return await this.client.execute(lteApn.add(data)); }
    async apnSet(data) { return await this.client.execute(lteApn.set(data)); }
    async apnPrint(options = {}) { return await this.client.execute(lteApn.print(options)); }
    async esimPrint(options = {}) { return await this.client.execute(lteEsim.print(options)); }
}

export class InterfaceModule {
    constructor(client) { this.client = client; }
    async set(data) {
        const q = interfaceTool.set(data);
        if (q.error?.length) throw new Error(`[Interface] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async print(options = {}) { return await this.client.execute(interfaceTool.print(options)); }
    async monitor(options = {}) { return await this.client.execute(interfaceTool.monitor(options)); }
    async remove(data) { return await this.client.execute(interfaceTool.remove(data)); }
    async enable(data) { return await this.client.execute(interfaceTool.enable(data)); }
    async disable(data) { return await this.client.execute(interfaceTool.disable(data)); }
}

export default InterfaceModule;

