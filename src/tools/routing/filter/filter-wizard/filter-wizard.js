import { buildQuery } from '../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../utils/check-valid-data.js';

const filterWizardFields = {
    writable: {
        chain: 'chain',
        dst: 'dst',
        dstLen: 'dst-len',
        gateway: 'gateway',
        matchChain: 'match-chain',
        routingTable: 'routing-table',
        afi: 'afi',
        protocol: 'protocol',
        bgpAtomicAggregate: 'bgp-atomic-aggregate',
        bgpLocalOrigin: 'bgp-local-origin',
        suppressHwOffload: 'suppress-hw-offload',
        useTeNexthop: 'use-te-nexthop',
        blackhole: 'blackhole',
        ospfType: 'ospf-type',
        rpki: 'rpki',
        bgpOrigin: 'bgp-origin',
        bgpAsPath: 'bgp-as-path',
        bgpCommunitiesMatch: 'bgp-communities-match',
        bgpCommunities: 'bgp-communities',
        bgpCommunitiesListName: 'bgp-communities-list-name',
        bgpExtCommunitiesMatch: 'bgp-ext-communities-match',
        bgpExtCommunities: 'bgp-ext-communities',
        bgpExtCommunitiesListName: 'bgp-ext-communities-list-name',
        bgpLargeCommunitiesMatch: 'bgp-large-communities-match',
        bgpLargeCommunities: 'bgp-large-communities',
        bgpLargeCommunitiesListName: 'bgp-large-communities-list-name',
        distance: 'distance',
        scope: 'scope',
        scopeTarget: 'scope-target',
        bgpWeight: 'bgp-weight',
        bgpLocalPref: 'bgp-local-pref',
        bgpMed: 'bgp-med',
        bgpOutMed: 'bgp-out-med',
        bgpAsPathLength: 'bgp-as-path-length',
        ospfMetric: 'ospf-metric',
        setDistance: 'set-distance',
        setScope: 'set-scope',
        setScopeTarget: 'set-scope-target',
        setBgpWeight: 'set-bgp-weight',
        setBgpLocalPref: 'set-bgp-local-pref',
        setBgpMed: 'set-bgp-med',
        setBgpOutMed: 'set-bgp-out-med',
        setSuppressHwOffload: 'set-suppress-hw-offload',
        setUseTeNexthop: 'set-use-te-nexthop',
        setBlackhole: 'set-blackhole',
        setGwCheck: 'set-gw-check',
        setGateway: 'set-gateway',
        setComment: 'set-comment',
        setBgpCommunities: 'set-bgp-communities',
        setBgpCommunitiesList: 'set-bgp-communities-list',
        setBgpExtCommunities: 'set-bgp-ext-communities',
        setBgpLargeCommunities: 'set-bgp-large-communities',
        action: 'action',
        jumpTargetChain: 'jump-target-chain',
        rpkiVerify: 'rpki-verify',
    },
    readable: { result: 'result' },
};

class RoutingFilterWizard {
    run(data = {}) {
        const result = checkValidData(data, filterWizardFields.writable);
        return {
            command: buildQuery('/routing/filter/filter-wizard', result.validData),
            error: result.fieldsError,
        };
    }
}

// All command arguments and the read-only result follow the RouterOS 7 CLI reference.
export default new RoutingFilterWizard();
