import registerdMethods from '../../../utils/methods.js';

const neighborReadableFields = {
    interface: 'interface',
    address: 'address',
    address4: 'address4',
    address6: 'address6',
    macAddress: 'mac-address',
    identity: 'identity',
    platform: 'platform',
    version: 'version',
    unpack: 'unpack',
    age: 'age',
    uptime: 'uptime',
    softwareId: 'software-id',
    board: 'board',
    interfaceName: 'interface-name',
    systemDescription: 'system-description',
    systemCaps: 'system-caps',
    systemCapsEnabled: 'system-caps-enabled',
    discoveredBy: 'discovered-by',
};

const registeredMethods = registerdMethods('/ip neighbor', {
    readableFields: neighborReadableFields,
});

class Neighbor {
    print(data = {}) { return registeredMethods.print(data); }
}

// Neighbor discovery entries are read-only. Available fields can vary by peer, protocol, and RouterOS version.
export default new Neighbor();
