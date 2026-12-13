import { NodeSSH } from "node-ssh";
import executeCommand from "../utils/executeCommand.js";

// ==========================================
// IMPORTS WRAPPER MODULES
// ==========================================
// 1. IP
import { IpModule, IpPoolModule } from "../tools/ip/ip-module.js";

// 2. ARP, Neighbor, DNS
import { ArpModule } from "../tools/ip/arp/arp-module.js";
import { NeighborModule } from "../tools/ip/neighbor/neighbor-module.js";
import { DnsModule } from "../tools/ip/dns/dns-module.js";

// 3. Bridge
import { 
    BridgeModule, 
    BridgePortsModule, 
    BridgeVlansModule, 
    BridgeFilterModule, 
    BridgeCaleaModule,
    BridgeNatModule,
    BridgeSettingsModule,
    BridgeHostModule,
    BridgeMdbModule,
    BridgeMstiModule
} from "../tools/bridge/bridge-module.js";

// 4. Firewall
import {
    FirewallFilterModule,
    FirewallNatModule,
    FirewallMangleModule,
    FirewallRawModule,
    FirewallAddressListModule,
    FirewallLayer7Module,
    FirewallConnectionModule,
    FirewallCaleaModule,
    FirewallServicePortModule
} from "../tools/firewall/firewall-module.js";

// 5. DHCP
import {
    DhcpServerModule,
    DhcpLeaseModule,
    DhcpNetworkModule,
    DhcpAlertModule,
    DhcpOptionModule,
    DhcpOptionSetModule,
    DhcpMatcherModule
} from "../tools/dhcp-server/dhcp-module.js";
import { DhcpClientModule } from "../tools/dhcp-client/dhcp-client-module.js";
import { DhcpRelayModule } from "../tools/dhcp-relay/dhcp-relay-module.js";

// 6. Routing
import {
    RouteModule,
    RouteRuleModule,
    RouteVrfModule,
    RouteNexthopModule
} from "../tools/routing/route-module.js";

// 7. Interface
import {
    InterfaceModule,
    InterfaceEthernetModule,
    InterfaceVlanModule,
    InterfaceVrrpModule,
    InterfaceBondingModule,
    InterfaceIpipModule,
    InterfaceListMemberModule,
    InterfaceLteModule
} from "../tools/interface/interface-module.js";

// 8. Hotspot
import {
    HotspotServerModule,
    HotspotUserModule,
    HotspotActiveModule,
    HotspotCookieModule,
    HotspotHostModule,
    HotspotIpBindingModule,
    HotspotWalledGardenModule,
    HotspotServicePortModule
} from "../tools/hotspot/hotspot-module.js";

// 9. Queue
import {
    QueueSimpleModule,
    QueueTreeModule,
    QueueTypeModule,
    QueueInterfaceModule
} from "../tools/queue/queue-module.js";

// 10. BGP
import { BGPModule } from "../tools/routing/bgp/bgp-module.js";

/**
 * Helper Lazy Loading:
 * Menjalankan pembuatan instance baru hanya saat pertama kali dipanggil,
 * lalu menimpa getter dengan nilai paten (caching) agar hemat memori & cepat.
 *
 * @param {object} target - instance RouterClient (this)
 * @param {string} property - nama property/getter yang akan ditimpa
 * @param {Function} createFn - fungsi pembuat instance modul
 * @returns {any}
 */
function lazy (target, property, createModule){
    const module = createModule(target)
    Object.defineProperty(target, property,{
        value : module,
        writable: false,
        configurable: false,
        enumerable: true
    })
    return module;
}


class RouterClient {
    /**
     * @param {string} host - IP Address / Host router
     * @param {string} username - Username SSH
     * @param {string} password - Password SSH
     */
    constructor(host, username, password) {
        this.host = host;
        this.username = username;
        this.password = password;

        this.ssh = new NodeSSH();
        this.connection = null;
        this.systemVersion = null;
        // Modul-modul tidak di-new di sini agar hemat memori (0 byte di awal)
    }

    // ==========================================
    // 1. IP MODULE (Hybrid with Object.assign)
    // ==========================================
    get ip() {
        return lazy(this, 'ip', () => Object.assign(new IpModule(this), {
            pool: new IpPoolModule(this),
        }));
    }

    // ==========================================
    // 2. ARP MODULE
    // ==========================================
    get arp() {
        return lazy(this, 'arp', () => new ArpModule(this));
    }

    // ==========================================
    // 3. NEIGHBOR MODULE
    // ==========================================
    get neighbor() {
        return lazy(this, 'neighbor', () => new NeighborModule(this));
    }

    // ==========================================
    // 4. DNS MODULE
    // ==========================================
    get dns() {
        return lazy(this, 'dns', () => new DnsModule(this));
    }

    // ==========================================
    // 5. BRIDGE MODULE (Hybrid with Object.assign)
    // ==========================================
    get bridge() {
        return lazy(this, 'bridge', () => Object.assign(new BridgeModule(this), {
            ports: new BridgePortsModule(this),
            vlans: new BridgeVlansModule(this),
            filter: new BridgeFilterModule(this),
            calea: new BridgeCaleaModule(this),
            nat: new BridgeNatModule(this),
            settings: new BridgeSettingsModule(this),
            host: new BridgeHostModule(this),
            mdb: new BridgeMdbModule(this),
            msti: new BridgeMstiModule(this),
        }));
    }

    // ==========================================
    // 6. FIREWALL MODULE (Container)
    // ==========================================
    get firewall() {
        return lazy(this, 'firewall', () => ({
            filter: new FirewallFilterModule(this),
            nat: new FirewallNatModule(this),
            mangle: new FirewallMangleModule(this),
            raw: new FirewallRawModule(this),
            addressList: new FirewallAddressListModule(this),
            layer7: new FirewallLayer7Module(this),
            connection: new FirewallConnectionModule(this),
            calea: new FirewallCaleaModule(this),
            servicePort: new FirewallServicePortModule(this),
        }));
    }

    // ==========================================
    // 7. DHCP MODULE (Container)
    // ==========================================
    get dhcp() {
        return lazy(this, 'dhcp', () => ({
            server: new DhcpServerModule(this),
            client: new DhcpClientModule(this),
            lease: new DhcpLeaseModule(this),
            network: new DhcpNetworkModule(this),
            relay: new DhcpRelayModule(this),
            alert: new DhcpAlertModule(this),
            option: new DhcpOptionModule(this),
            optionSet: new DhcpOptionSetModule(this),
            matcher: new DhcpMatcherModule(this),
        }));
    }

    // ==========================================
    // 8. ROUTE MODULE (Hybrid with Object.assign)
    // ==========================================
    get route() {
        return lazy(this, 'route', () => Object.assign(new RouteModule(this), {
            rule: new RouteRuleModule(this),
            vrf: new RouteVrfModule(this),
            nexthop: new RouteNexthopModule(this),
        }));
    }

    // ==========================================
    // 9. INTERFACE MODULE (Hybrid with Object.assign)
    // ==========================================
    get interface() {
        return lazy(this, 'interface', () => Object.assign(new InterfaceModule(this), {
            ethernet: new InterfaceEthernetModule(this),
            vlan: new InterfaceVlanModule(this),
            vrrp: new InterfaceVrrpModule(this),
            bonding: new InterfaceBondingModule(this),
            ipip: new InterfaceIpipModule(this),
            listMember: new InterfaceListMemberModule(this),
            lte: new InterfaceLteModule(this),
        }));
    }

    // ==========================================
    // 10. HOTSPOT MODULE (Container)
    // ==========================================
    get hotspot() {
        return lazy(this, 'hotspot', () => ({
            server: new HotspotServerModule(this),
            user: new HotspotUserModule(this),
            active: new HotspotActiveModule(this),
            cookie: new HotspotCookieModule(this),
            host: new HotspotHostModule(this),
            ipBinding: new HotspotIpBindingModule(this),
            walledGarden: new HotspotWalledGardenModule(this),
            servicePort: new HotspotServicePortModule(this),
        }));
    }

    // ==========================================
    // 11. QUEUE MODULE (Container)
    // ==========================================
    get queue() {
        return lazy(this, 'queue', () => ({
            simple: new QueueSimpleModule(this),
            tree: new QueueTreeModule(this),
            type: new QueueTypeModule(this),
            interface: new QueueInterfaceModule(this),
        }));
    }

    // ==========================================
    // 12. BGP MODULE
    // ==========================================
    get bgp() {
        return lazy(this, 'bgp', () => new BGPModule(this));
    }

    async connect() {
        if (this.connection) {
            return this.connection;
        }

        try {
            this.connection = await this.ssh.connect({
                host: this.host,
                port: 22,
                username: this.username,
                password: this.password,
                algorithms: {
                    kex: [
                        'diffie-hellman-group14-sha256',
                        'diffie-hellman-group14-sha1',
                        'diffie-hellman-group1-sha1',
                    ],
                    cipher: [
                        'aes128-ctr', 'aes192-ctr', 'aes256-ctr',
                        'aes128-cbc', 'aes256-cbc', '3des-cbc',
                    ],
                    serverHostKey: [
                        'ssh-rsa', 'ssh-dss',
                    ],
                    hmac: [
                        'hmac-sha2-256', 'hmac-sha1',
                    ],
                },
            });

            console.log(`Router ${this.host} connected successfully`);
            return this.connection;
        } catch (error) {
            console.error(`Router ${this.host} connection failed:`, error.message);
            throw error;
        }
    }

    async disconnect() {
        if (this.connection) {
            this.ssh.dispose();
            this.connection = null;
            console.log(`Router ${this.host} disconnected`);
        }
    }

    /**
     * Jalankan query command ke router ini via SSH.
     * @param {object|Function} queryOrCallback
     * @param  {...any} args
     */
    async execute(queryOrCallback) {
        if (!this.connection) {
            await this.connect();
        }

        const data = queryOrCallback();

        return await executeCommand(this.connection, data);
    }
}

export default RouterClient;
