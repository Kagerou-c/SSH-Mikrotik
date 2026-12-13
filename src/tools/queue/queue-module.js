import simpleQueue from './simple/add-simple-queue.js';
import queueTree from './tree/add-queue-tree.js';
import queueType from './type/add-queue-type.js';
import queueInterface from './interface/set-queue-interface.js';

export class QueueSimpleModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = simpleQueue.add(data);
        if (q.error?.length) throw new Error(`[Queue Simple] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = simpleQueue.set(data);
        if (q.error?.length) throw new Error(`[Queue Simple] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(simpleQueue.remove(data)); }
    async enable(data) { return await this.client.execute(simpleQueue.enable(data)); }
    async disable(data) { return await this.client.execute(simpleQueue.disable(data)); }
    async print(options = {}) { return await this.client.execute(simpleQueue.print(options)); }
}

export class QueueTreeModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = queueTree.add(data);
        if (q.error?.length) throw new Error(`[Queue Tree] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = queueTree.set(data);
        if (q.error?.length) throw new Error(`[Queue Tree] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(queueTree.remove(data)); }
    async enable(data) { return await this.client.execute(queueTree.enable(data)); }
    async disable(data) { return await this.client.execute(queueTree.disable(data)); }
    async print(options = {}) { return await this.client.execute(queueTree.print(options)); }
}

export class QueueTypeModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = queueType.add(data);
        if (q.error?.length) throw new Error(`[Queue Type] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = queueType.set(data);
        if (q.error?.length) throw new Error(`[Queue Type] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(queueType.remove(data)); }
    async print(options = {}) { return await this.client.execute(queueType.print(options)); }
}

export class QueueInterfaceModule {
    constructor(client) { this.client = client; }
    async set(data) {
        const q = queueInterface.set(data);
        if (q.error?.length) throw new Error(`[Queue Interface] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async print(options = {}) { return await this.client.execute(queueInterface.print(options)); }
}

