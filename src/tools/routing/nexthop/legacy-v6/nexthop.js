import { buildQuery } from '../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../utils/check-valid-data.js';

const readableFields = {
    address: 'address',
    gwState: 'gw-state',
    forwardingNexthop: 'forwarding-nexthop',
    interface: 'interface',
    scope: 'scope',
    targetScope: 'target-scope',
    checkGateway: 'check-gateway',
    immediateGw: 'immediate-gw',
    vrf: 'vrf',
    afi: 'afi',
};

const registeredMethods = {
    print: ({ where = {}, detail, version = 7 } = {}) => {
        const result = checkValidData(where, readableFields);
        const menu = Number(version) >= 7 ? '/routing nexthop' : '/ip route nexthop';
        return { command: buildQuery(`${menu} print`, result.validData, true, { detail }), error: result.fieldsError };
    },
};

class RouteNexthop {
    print(data = {}) { return registeredMethods.print(data); }
}

// Nexthops are computed/read-only. RouterOS v6 and v7 expose them under different menu paths.
export default new RouteNexthop();
