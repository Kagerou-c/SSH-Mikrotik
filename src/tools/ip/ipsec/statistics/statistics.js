import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: {},
    readable: {
        inErrors: 'in-errors',
        inBufferErrors: 'in-buffer-errors',
        inHeaderErrors: 'in-header-errors',
        inNoStates: 'in-no-states',
        inStateProtocolErrors: 'in-state-protocol-errors',
        inStateModeErrors: 'in-state-mode-errors',
        inStateSequenceErrors: 'in-state-sequence-errors',
        inStateExpired: 'in-state-expired',
        inStateMismatches: 'in-state-mismatches',
        inStateInvalid: 'in-state-invalid',
        inTemplateMismatches: 'in-template-mismatches',
        inNoPolicies: 'in-no-policies',
        inPolicyBlocked: 'in-policy-blocked',
        inPolicyErrors: 'in-policy-errors',
        outErrors: 'out-errors',
        outBundleErrors: 'out-bundle-errors',
        outBundleCheckErrors: 'out-bundle-check-errors',
        outNoStates: 'out-no-states',
        outStateProtocolErrors: 'out-state-protocol-errors',
        outStateModeErrors: 'out-state-mode-errors',
        outStateSequenceErrors: 'out-state-sequence-errors',
        outStateExpired: 'out-state-expired',
        outPolicyBlocked: 'out-policy-blocked',
        outPolicyDead: 'out-policy-dead',
        outPolicyErrors: 'out-policy-errors'
    }
};
const methods = registerdMethods('/ip ipsec statistics', { readableFields: fields.readable });
class IpsecStatistics {
    print(d = {}) {
        return methods.print(d)
    }
}
export default new IpsecStatistics();
