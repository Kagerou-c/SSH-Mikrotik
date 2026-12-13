import { registerdMethods } from '../../../utils/methods.js';

const defaultRouteFields = {
    // Writable properties — used by add, set
    writable: {
        dstAddress: 'dst-address',
        gateway: 'gateway',
        distance: 'distance',
        checkGateway: 'check-gateway',
        scope: 'scope',
        targetScope: 'target-scope',
        routingTable: 'routing-table',
        type: 'type',
        disabled: 'disabled',
        comment: 'comment',
    },
    // Read-only properties — only for find/where
    readable: {
        dynamic: 'dynamic',
        active: 'active',
        connect: 'connect',
        static: 'static',
    },
};

const registeredMethods = registerdMethods('/ip route', {
    writableFields: defaultRouteFields.writable,
    readableFields: defaultRouteFields.readable,
});

class DefaultRoute {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new DefaultRoute();
