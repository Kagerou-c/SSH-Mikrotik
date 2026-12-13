import neighbor from './neighbor.js';

export class NeighborModule {
    constructor(client) {
        this.client = client;
    }

    async print(options = {}) {
        const q = neighbor.print(options);
        if (q.error?.length) throw new Error(`[Neighbor] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

export default NeighborModule;

