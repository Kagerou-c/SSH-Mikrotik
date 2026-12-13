import { registerdMethods } from '../../../../../utils/methods.js';

const fields = { writable: { preferRelayCode: 'prefer-relay-code' }, readable: { enabled: 'enabled', dnsName: 'dns-name', status: 'status', relayRtts: 'relay-rtts', relayIpv4Status: 'relay-ipv4-status', relayIpv6Status: 'relay-ipv6-status', relayRegions: 'relay-regions', relayAddresses: 'relay-addresses', relayAddressesIpv6: 'relay-addresses-ipv6', certificate: 'certificate' } };
const methods = registerdMethods('/ip cloud back-to-home-file settings', { writableFields: fields.writable, readableFields: fields.readable });
class BackToHomeFileSettings { set(data) { return methods.set(data); } print(data = {}) { return methods.print(data); } }
export default new BackToHomeFileSettings();
