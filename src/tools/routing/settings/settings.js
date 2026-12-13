import { registerdMethods } from '../../../utils/methods.js';

const routingSettingsFields = {
    writable: {
        singleProcess: 'single-process',
        dynamicInChain: 'dynamic-in-chain',
        connectedInChain: 'connected-in-chain',
        checkGatewayPingInterval: 'check-gateway-ping-interval',
        checkGatewayPingTimeout: 'check-gateway-ping-timeout',
        checkGatewayPingCount: 'check-gateway-ping-count',
        policyRules: 'policy-rules',
    },
    readable: {},
};

const methods = registerdMethods('/routing/settings', {
    writableFields: routingSettingsFields.writable,
    readableFields: routingSettingsFields.readable,
});

class RoutingSettings {
    set(data) { return methods.set(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 settings properties: single-process, dynamic-in-chain,
// connected-in-chain, check-gateway-ping-interval, check-gateway-ping-timeout,
// check-gateway-ping-count, policy-rules.
export default new RoutingSettings();
