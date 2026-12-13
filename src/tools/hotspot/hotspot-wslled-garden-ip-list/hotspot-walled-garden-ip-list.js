import { registerdMethods } from '../../../utils/methods.js';

const walledGardenIpFields = {
    writable: {
        server: 'server',
        srcAddress: 'src-address',
        protocol: 'protocol',
        dstAddress: 'dst-address',
        dstPort: 'dst-port',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        hits: 'hits',
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/ip hotspot walled-garden ip', {
    writableFields: walledGardenIpFields.writable,
    readableFields: walledGardenIpFields.readable,
});

class HotspotWalledGardenIpList {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
}

export default new HotspotWalledGardenIpList();
