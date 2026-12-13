import { createBGPListMethods, bgpCommonFlags, bgpSharedProperties } from '../list-tool.js';

const writableProperties = [
    'name', 'instance', 'remote.address', 'remote.port', 'remote.as', 'remote.ttl', 'remote.allowed-as',
    'local.address', 'local.port', 'local.ttl', 'local.role', 'tcp-md5-key', 'connect', 'listen',
    'routing-table', 'vrf', 'templates', ...bgpSharedProperties, ...bgpCommonFlags,
];
const readableProperties = [...writableProperties, 'local.default-address'];
const methods = createBGPListMethods('/routing/bgp/connection', writableProperties, readableProperties);

class BGPConnection {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// Connection-specific and inherited template properties follow the RouterOS BGP connection reference.
export default new BGPConnection();
