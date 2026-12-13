import socks from "./socks.js"
import socksAccess from "./access/access.js"
import socksUsers from "./users/users.js"
import socksConnections from "./connections/connections.js"

class SocksModule {
    constructor(client) {
        this.client = client
        this.acces = new socksAccessModule(client)
        this.users = new socksUsersModule(client)
        this.connections = new socksConnectionsModule(client)
    }

    async add(data) {
        const q = socks.add(data);
        if (q.error?.length) throw new Error(`[IP Socks] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = socks.set(data);
        if (q.error?.length) throw new Error(`[IP Socks] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(socks.remove(data));
    }

    async enable(data) {
        return await this.client.execute(socks.enable(data));
    }

    async disable(data) {
        return await this.client.execute(socks.disable(data));
    }

    async print(options = {}) {
        const q = socks.print(options);
        if (q.error?.length) throw new Error(`[IP Socks] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

class socksAccessModule {
    constructor(client) {
        this.client = client
    }
    async add(data) {
        const q = socksAccess.add(data);
        if (q.error?.length) throw new Error(`[IP Socks Access] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = socksAccess.set(data);
        if (q.error?.length) throw new Error(`[IP Socks Access] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(socksAccess.remove(data));
    }

    async enable(data) {
        return await this.client.execute(socksAccess.enable(data));
    }

    async disable(data) {
        return await this.client.execute(socksAccess.disable(data));
    }

    async print(options = {}) {
        const q = socksAccess.print(options);
        if (q.error?.length) throw new Error(`[IP Socks Access] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

class socksUsersModule {
    constructor(client) {
        this.client = client
    }
    async add(data) {
        const q = socksUsers.add(data);
        if (q.error?.length) throw new Error(`[IP Socks Users] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = socksUsers.set(data);
        if (q.error?.length) throw new Error(`[IP Socks Users] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(socksUsers.remove(data));
    }

    async enable(data) {
        return await this.client.execute(socksUsers.enable(data));
    }

    async disable(data) {
        return await this.client.execute(socksUsers.disable(data));
    }

    async print(options = {}) {
        const q = socksUsers.print(options);
        if (q.error?.length) throw new Error(`[IP Socks Users] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

}

class socksConnectionsModule {
    constructor(client) {
        this.client = client
    }
    async print(options = {}) {
        const q = socksConnections.print(options);
        if (q.error?.length) throw new Error(`[IP Socks Connections] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}


export default SocksModule;