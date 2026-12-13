import profile from './profile/profile.js';
import proposal from './proposal/proposal.js';
import peer from './peer/peer.js';
import identity from './identity/identity.js';
import policy from './policy/policy.js';
import policyGroup from './policy/group/group.js';
import modeConfig from './mode-config/mode-config.js';
import settings from './settings/settings.js';
import activePeers from './active-peers/active-peers.js';
import killConnections from './active-peers/kill-connections/kill-connections.js';
import installedSa from './installed-sa/installed-sa.js';
import statistics from './statistics/statistics.js';
import resetCounters from './reset-counters/reset-counters.js';
import key from './key/key.js';
import psk from './key/psk/psk.js';
import generatePsk from './key/psk/generate/generate.js';
import rsa from './key/rsa/rsa.js';
import generateRsaKey from './key/rsa/generate-key/generate-key.js';
import exportRsaPublicKey from './key/rsa/export-pub-key/export-pub-key.js';
import importRsaKey from './key/rsa/import/import.js';

export class IpsecModule {
    constructor(client) {
        this.client = client;
        this.profile = new IpsecProfileModule(client);
        this.proposal = new IpsecProposalModule(client);
        this.peer = new IpsecPeerModule(client);
        this.identity = new IpsecIdentityModule(client);
        this.policy = new IpsecPolicyModule(client);
        this.modeConfig = new IpsecModeConfigModule(client);
        this.settings = new IpsecSettingsModule(client);
        this.activePeers = new IpsecActivePeersModule(client);
        this.installedSa = new IpsecInstalledSaModule(client);
        this.statistics = new IpsecStatisticsModule(client);
        this.key = new IpsecKeyModule(client);
    }
    async resetCounters() { return await this.client.execute(resetCounters.resetCounters()); }
}

export class IpsecProfileModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = profile.add(d); if (q.error?.length) throw new Error(`[IPsec Profile] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = profile.set(d); if (q.error?.length) throw new Error(`[IPsec Profile] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(profile.remove(d)); }
    async enable(d) { return await this.client.execute(profile.enable(d)); }
    async disable(d) { return await this.client.execute(profile.disable(d)); }
    async print(d = {}) { const q = profile.print(d); if (q.error?.length) throw new Error(`[IPsec Profile] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class IpsecProposalModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = proposal.add(d); if (q.error?.length) throw new Error(`[IPsec Proposal] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = proposal.set(d); if (q.error?.length) throw new Error(`[IPsec Proposal] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(proposal.remove(d)); }
    async enable(d) { return await this.client.execute(proposal.enable(d)); }
    async disable(d) { return await this.client.execute(proposal.disable(d)); }
    async print(d = {}) { const q = proposal.print(d); if (q.error?.length) throw new Error(`[IPsec Proposal] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class IpsecPeerModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = peer.add(d); if (q.error?.length) throw new Error(`[IPsec Peer] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = peer.set(d); if (q.error?.length) throw new Error(`[IPsec Peer] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(peer.remove(d)); }
    async enable(d) { return await this.client.execute(peer.enable(d)); }
    async disable(d) { return await this.client.execute(peer.disable(d)); }
    async print(d = {}) { const q = peer.print(d); if (q.error?.length) throw new Error(`[IPsec Peer] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class IpsecIdentityModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = identity.add(d); if (q.error?.length) throw new Error(`[IPsec Identity] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = identity.set(d); if (q.error?.length) throw new Error(`[IPsec Identity] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(identity.remove(d)); }
    async enable(d) { return await this.client.execute(identity.enable(d)); }
    async disable(d) { return await this.client.execute(identity.disable(d)); }
    async print(d = {}) { const q = identity.print(d); if (q.error?.length) throw new Error(`[IPsec Identity] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class IpsecPolicyModule {
    constructor(client) { this.client = client; this.group = new IpsecPolicyGroupModule(client); }
    async add(d) { const q = policy.add(d); if (q.error?.length) throw new Error(`[IPsec Policy] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = policy.set(d); if (q.error?.length) throw new Error(`[IPsec Policy] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(policy.remove(d)); }
    async enable(d) { return await this.client.execute(policy.enable(d)); }
    async disable(d) { return await this.client.execute(policy.disable(d)); }
    async print(d = {}) { const q = policy.print(d); if (q.error?.length) throw new Error(`[IPsec Policy] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class IpsecPolicyGroupModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = policyGroup.add(d); if (q.error?.length) throw new Error(`[IPsec Policy Group] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = policyGroup.set(d); if (q.error?.length) throw new Error(`[IPsec Policy Group] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(policyGroup.remove(d)); }
    async print(d = {}) { const q = policyGroup.print(d); if (q.error?.length) throw new Error(`[IPsec Policy Group] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class IpsecModeConfigModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = modeConfig.add(d); if (q.error?.length) throw new Error(`[IPsec Mode Config] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = modeConfig.set(d); if (q.error?.length) throw new Error(`[IPsec Mode Config] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(modeConfig.remove(d)); }
    async enable(d) { return await this.client.execute(modeConfig.enable(d)); }
    async disable(d) { return await this.client.execute(modeConfig.disable(d)); }
    async print(d = {}) { const q = modeConfig.print(d); if (q.error?.length) throw new Error(`[IPsec Mode Config] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class IpsecSettingsModule {
    constructor(client) { this.client = client; }
    async set(d) { const q = settings.set(d); if (q.error?.length) throw new Error(`[IPsec Settings] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async print(d = {}) { const q = settings.print(d); if (q.error?.length) throw new Error(`[IPsec Settings] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class IpsecActivePeersModule {
    constructor(client) { this.client = client; this.killConnections = new IpsecKillConnectionsModule(client); }
    async print(d = {}) { const q = activePeers.print(d); if (q.error?.length) throw new Error(`[IPsec Active Peers] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class IpsecKillConnectionsModule {
    constructor(client) { this.client = client; }
    async run() { return await this.client.execute(killConnections.killConnections()); }
}

export class IpsecInstalledSaModule {
    constructor(client) { this.client = client; }
    async print(d = {}) { const q = installedSa.print(d); if (q.error?.length) throw new Error(`[IPsec Installed SA] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async flush() { return await this.client.execute(installedSa.flush()); }
}

export class IpsecStatisticsModule {
    constructor(client) { this.client = client; }
    async print(d = {}) { const q = statistics.print(d); if (q.error?.length) throw new Error(`[IPsec Statistics] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class IpsecKeyModule {
    constructor(client) { this.client = client; this.psk = new IpsecPskModule(client); this.rsa = new IpsecRsaModule(client); }
    async print(d = {}) { const q = key.print(d); if (q.error?.length) throw new Error(`[IPsec Key] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class IpsecPskModule {
    constructor(client) { this.client = client; this.generate = new IpsecPskGenerateModule(client); }
    async add(d) { const q = psk.add(d); if (q.error?.length) throw new Error(`[IPsec PSK] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(psk.remove(d)); }
    async print(d = {}) { const q = psk.print(d); if (q.error?.length) throw new Error(`[IPsec PSK] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class IpsecPskGenerateModule {
    constructor(client) { this.client = client; }
    async run(d = {}) { const q = generatePsk.generate(d); if (q.error?.length) throw new Error(`[IPsec PSK Generate] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class IpsecRsaModule {
    constructor(client) { this.client = client; this.generateKey = new IpsecRsaGenerateKeyModule(client); this.exportPublicKey = new IpsecRsaExportPublicKeyModule(client); this.importKey = new IpsecRsaImportModule(client); }
    async add(d) { const q = rsa.add(d); if (q.error?.length) throw new Error(`[IPsec RSA] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(rsa.remove(d)); }
    async print(d = {}) { const q = rsa.print(d); if (q.error?.length) throw new Error(`[IPsec RSA] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class IpsecRsaGenerateKeyModule {
    constructor(client) { this.client = client; }
    async run(d = {}) { const q = generateRsaKey.generate(d); if (q.error?.length) throw new Error(`[IPsec RSA Generate Key] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class IpsecRsaExportPublicKeyModule {
    constructor(client) { this.client = client; }
    async run(d = {}) { const q = exportRsaPublicKey.export(d); if (q.error?.length) throw new Error(`[IPsec RSA Export Public Key] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class IpsecRsaImportModule {
    constructor(client) { this.client = client; }
    async run(d = {}) { const q = importRsaKey.importKey(d); if (q.error?.length) throw new Error(`[IPsec RSA Import] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export default IpsecModule;
