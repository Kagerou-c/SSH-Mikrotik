import ssh from "./ssh";
import sshKnownHost from "./known-host/known-host";

class SSHModule {
    constructor(client) {
        this.client = client
        this.knownHost = new SSHKnownHostModule(client)
    }

    async print(data) {
        const q = ssh.print(data);
        if (q.error?.length) throw new Error(`[IP SSH] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = ssh.set(data);
        if (q.error?.length) throw new Error(`[IP SSH] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

class SSHKnownHostModule {
    constructor(client) {
        this.client = client
    }
    
    async add(data) {
        const q = sshKnownHost.add(data);
        if (q.error?.length) throw new Error(`[IP SSH Known-host] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async print(data) {
        const q = sshKnownHost.print(data);
        if (q.error?.length) throw new Error(`[IP SSH Known-host] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) {
        return await this.client.execute(sshKnownHost.remove(data));
    }
}

export default new SSHModule()