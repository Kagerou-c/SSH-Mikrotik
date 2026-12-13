import smb from './smb.js';
import shares from './shares/shares.js';
import users from './users/users.js';

export class SmbModule {
    constructor(client) {
        this.client = client;
        this.shares = new SmbSharesModule(client);
        this.users = new SmbUsersModule(client);
    }

    async set(d) { const q = smb.set(d); if (q.error?.length) throw new Error(`[IP SMB] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async print(d = {}) { const q = smb.print(d); if (q.error?.length) throw new Error(`[IP SMB] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class SmbSharesModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = shares.add(d); if (q.error?.length) throw new Error(`[IP SMB Shares] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = shares.set(d); if (q.error?.length) throw new Error(`[IP SMB Shares] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(shares.remove(d)); }
    async enable(d) { return await this.client.execute(shares.enable(d)); }
    async disable(d) { return await this.client.execute(shares.disable(d)); }
    async print(d = {}) { const q = shares.print(d); if (q.error?.length) throw new Error(`[IP SMB Shares] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export class SmbUsersModule {
    constructor(client) { this.client = client; }
    async add(d) { const q = users.add(d); if (q.error?.length) throw new Error(`[IP SMB Users] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(d) { const q = users.set(d); if (q.error?.length) throw new Error(`[IP SMB Users] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(d) { return await this.client.execute(users.remove(d)); }
    async enable(d) { return await this.client.execute(users.enable(d)); }
    async disable(d) { return await this.client.execute(users.disable(d)); }
    async print(d = {}) { const q = users.print(d); if (q.error?.length) throw new Error(`[IP SMB Users] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export default SmbModule;
