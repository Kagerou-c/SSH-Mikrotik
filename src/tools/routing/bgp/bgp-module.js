import bgpConnection from './connection/connection.js';
import bgpTemplate from './template/template.js';
import bgpInstance from './instance/instance.js';
import bgpSession from './session/session.js';
import bgpAdvertisements from './advertisements/advertisements.js';
import bgpEvpn from './evpn/evpn.js';
import bgpVpls from './vpls/vpls.js';
import bgpVpn from './vpn/vpn.js';

class BGPMenuModule {
    constructor(client, queryBuilder, label, methods) {
        this.client = client;
        this.queryBuilder = queryBuilder;
        this.label = label;

        for (const methodName of methods) {
            this[methodName] = async (...args) => {
                const query = this.queryBuilder[methodName](...args);
                if (query.error && query.error.length > 0) {
                    throw new Error(`[BGP ${this.label}] Unknown fields: ${query.error}`);
                }
                return this.client.execute(query);
            };
        }
    }
}

export class BGPModule {
    constructor(client) {
        const configMethods = ['add', 'set', 'remove', 'enable', 'disable', 'print'];
        this.connection = new BGPMenuModule(client, bgpConnection, 'connection', configMethods);
        this.template = new BGPMenuModule(client, bgpTemplate, 'template', configMethods);
        this.instance = new BGPMenuModule(client, bgpInstance, 'instance', configMethods);
        this.evpn = new BGPMenuModule(client, bgpEvpn, 'evpn', configMethods);
        this.vpls = new BGPMenuModule(client, bgpVpls, 'vpls', configMethods);
        this.vpn = new BGPMenuModule(client, bgpVpn, 'vpn', configMethods);
        this.advertisements = new BGPMenuModule(client, bgpAdvertisements, 'advertisements', ['print']);
        this.session = new BGPMenuModule(client, bgpSession, 'session', [
            'print', 'clear', 'dumpSavedAdvertisements', 'refresh', 'resend', 'stop',
        ]);
    }
}

export default BGPModule;
