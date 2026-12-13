import { createBGPListMethods, bgpCommonFlags, bgpSharedProperties } from '../list-tool.js';

const properties = [
    'name', 'routing-table', 'vrf', 'templates', ...bgpSharedProperties, ...bgpCommonFlags,
];
const methods = createBGPListMethods('/routing/bgp/template', properties, properties);

class BGPTemplate {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// Template properties are inherited by BGP connections unless overridden there.
export default new BGPTemplate();
