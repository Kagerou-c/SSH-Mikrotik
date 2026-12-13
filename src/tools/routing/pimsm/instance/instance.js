import { registerdMethods } from '../../../../utils/methods.js';

const pimsmInstanceFields = {
    writable: {
        vrf: 'vrf',
        name: 'name',
        afi: 'afi',
        switchToSpt: 'switch-to-spt',
        switchToSptInterval: 'switch-to-spt-interval',
        switchToSptBytes: 'switch-to-spt-bytes',
        crpAdvertiseContained: 'crp-advertise-contained',
        bsmForwardBack: 'bsm-forward-back',
        rpHashMaskLength: 'rp-hash-mask-length',
        rpStaticOverride: 'rp-static-override',
        ssmRange: 'ssm-range',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        inactive: 'inactive',
    },
};

const methods = registerdMethods('/routing/pimsm/instance', {
    writableFields: pimsmInstanceFields.writable,
    readableFields: pimsmInstanceFields.readable,
});

class PIMSMInstance {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 /routing/pimsm/instance properties: vrf, name, afi, switch-to-spt,
// switch-to-spt-interval, switch-to-spt-bytes, crp-advertise-contained,
// bsm-forward-back, rp-hash-mask-length, rp-static-override, ssm-range,
// comment, disabled, inactive.
export default new PIMSMInstance();
