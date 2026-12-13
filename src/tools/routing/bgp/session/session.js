import { buildQueryFind, buildQueryWhere } from '../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../utils/check-valid-data.js';
import { createBGPFieldMap } from '../list-tool.js';

const fields = [
    'name', 'instance', 'remote.address', 'remote.port', 'remote.as', 'remote.id',
    'remote.refused-cap-opt', 'remote.capabilities', 'remote.afi', 'remote.hold-time',
    'remote.messages', 'remote.bytes', 'remote.gr-restart', 'remote.gr-time', 'remote.gr-afi',
    'remote.gr-afi-fwp', 'remote.eor', 'remote.role', 'local.role', 'local.address', 'local.port',
    'local.as', 'local.id', 'local.cluster-id', 'local.capabilities', 'local.afi', 'local.messages',
    'local.bytes', 'local.eor', 'output.affinity', 'output.procid', 'output.filter-select',
    'output.filter-chain', 'output.network', 'output.add-path', 'output.remove-private-as',
    'output.default-originate', 'output.default-prepend', 'output.no-client-to-client-reflection',
    'output.no-early-cut', 'output.keep-sent-attributes', 'output.last-notification',
    'input.affinity', 'input.procid', 'input.filter', 'input.allow-as', 'input.as-override',
    'input.ignore-as-path-len', 'input.limit-process-routes', 'input.add-path',
    'input.last-notification', 'vrf', 'ibgp', 'ebgp', 'limit-exceeded', 'stopped',
    'routing-table', 'nexthop-choice', 'cisco-vpls-nlri-len-fmt', 'multihop', 'hold-time',
    'keepalive-time', 'use-bfd', 'uptime', 'last-started', 'last-stopped', 'save-to',
    'prefix-count', 'keepalive-timer', 'restart-timer', 'established',
];
const readableFields = createBGPFieldMap(fields);

function buildSessionCommand(command, { where = {}, ...parameters } = {}, allowedParameters = []) {
    const whereResult = checkValidData(where, readableFields);
    const parameterFields = createBGPFieldMap(allowedParameters);
    const parameterResult = checkValidData(parameters, parameterFields);
    return {
        command: buildQueryFind(
            `/routing/bgp/session/${command}`,
            whereResult.validData,
            parameterResult.validData
        ),
        error: [whereResult.fieldsError, parameterResult.fieldsError].filter(Boolean),
    };
}

const methods = {
    print: ({ where = {}, detail } = {}) => {
        const result = checkValidData(where, readableFields);
        return { command: buildQueryWhere('/routing/bgp/session print', result.validData, detail), error: result.fieldsError };
    },
    clear: (data = {}) => buildSessionCommand('clear', data, ['flag']),
    dumpSavedAdvertisements: (data = {}) => buildSessionCommand('dump-saved-advertisements', data, ['save-to']),
    refresh: (data = {}) => buildSessionCommand('refresh', data, ['afi']),
    resend: (data = {}) => buildSessionCommand('resend', data, ['afi']),
    stop: (data = {}) => buildSessionCommand('stop', data),
};

class BGPSession {
    print(data = {}) { return methods.print(data); }
    clear(data) { return methods.clear(data); }
    dumpSavedAdvertisements(data) { return methods.dumpSavedAdvertisements(data); }
    refresh(data) { return methods.refresh(data); }
    resend(data) { return methods.resend(data); }
    stop(data) { return methods.stop(data); }
}

// Session properties are read-only; its CLI also has clear, dump, refresh, resend, and stop commands.
export default new BGPSession();
