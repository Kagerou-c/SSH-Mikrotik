import { registerdMethods } from '../../../utils/methods.js';

const mvrpFields = {
    bridge: 'bridge',
    port: 'port',
    vlanId: 'vlan-id',
    registrarState: 'registrar-state',
    applicantState: 'applicant-state',
    lastEvent: 'last-event',
};

const registeredMethods = registerdMethods('/interface bridge vlan mvrp', {
    readableFields: mvrpFields,
});

class BridgeVlanMvrp {
    print(data = {}) { return registeredMethods.print(data); }
}

// Read-only bridge, port, VLAN, registrar, applicant, and event properties from the RouterOS v7 MVRP table.
export default new BridgeVlanMvrp();
