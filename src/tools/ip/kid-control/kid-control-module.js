import kidControl from './kid-control.js';
import device from './device/device.js';
import pause from './pause/pause.js';
import resume from './resume/resume.js';
import resetCounters from './device/reset-counters/reset-counters.js';

export class KidControlModule {
    constructor(client) {
        this.client = client;
        this.device = new KidControlDeviceModule(client);
        this.pause = new KidControlPauseModule(client);
        this.resume = new KidControlResumeModule(client);
    }
    async add(data) { const q = kidControl.add(data); if (q.error?.length) throw new Error(`[Kid Control] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(data) { const q = kidControl.set(data); if (q.error?.length) throw new Error(`[Kid Control] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(data) { return await this.client.execute(kidControl.remove(data)); }
    async enable(data) { return await this.client.execute(kidControl.enable(data)); }
    async disable(data) { return await this.client.execute(kidControl.disable(data)); }
    async print(options = {}) { const q = kidControl.print(options); if (q.error?.length) throw new Error(`[Kid Control] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class KidControlDeviceModule {
    constructor(client) { this.client = client; }
    async add(data) { const q = device.add(data); if (q.error?.length) throw new Error(`[Kid Control Device] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async set(data) { const q = device.set(data); if (q.error?.length) throw new Error(`[Kid Control Device] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async remove(data) { return await this.client.execute(device.remove(data)); }
    async enable(data) { return await this.client.execute(device.enable(data)); }
    async disable(data) { return await this.client.execute(device.disable(data)); }
    async print(options = {}) { const q = device.print(options); if (q.error?.length) throw new Error(`[Kid Control Device] Unknown fields: ${q.error}`); return await this.client.execute(q); }
    async resetCounters() { return await this.client.execute(resetCounters.resetCounters()); }
}

class KidControlPauseModule {
    constructor(client) { this.client = client; }
    async pause(data = {}) { const q = pause.pause(data); if (q.error?.length) throw new Error(`[Kid Control Pause] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

class KidControlResumeModule {
    constructor(client) { this.client = client; }
    async resume(data = {}) { const q = resume.resume(data); if (q.error?.length) throw new Error(`[Kid Control Resume] Unknown fields: ${q.error}`); return await this.client.execute(q); }
}

export default KidControlModule;
