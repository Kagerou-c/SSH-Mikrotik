import trafficFlow from "./traffic-flow.js";
import trafficFlowIpfix from "./ipfix/ipfix.js";
import trafficFlowTarget from "./target/traffic-flow-target.js";

class TrafficFlowModule {
    constructor(client) {
        this.client = client;
        this.trafficFlowIpfix = new TrafficFlowIpfixModule(client);
        this.trafficFlowTarget = new TrafficFlowTargetModule(client);
    }
    async set(data) {
        const q = trafficFlow.set(data);
        if (q.error?.length) throw new Error(`[IP UPNP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async print(data) {
        const q = trafficFlow.print(data);
        if (q.error?.length) throw new Error(`[IP UPNP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async monitor(data) {
        const q = trafficFlow.monitor(data);
        if (q.error?.length) throw new Error(`[IP UPNP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

}

class TrafficFlowIpfixModule {
    constructor(client) {
        this.client = client;
    }

    async set(data) {
        const q = trafficFlowIpfix.set(data);
        if (q.error?.length) throw new Error(`[IP UPNP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async print(options = {}) {
        const q = trafficFlowIpfix.print(options);
        if (q.error?.length) throw new Error(`[IP UPNP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}

class TrafficFlowTargetModule {
    constructor(client) {
        this.client = client;
    }
    async set(data) {
        const q = trafficFlowTarget.set(data);
        if (q.error?.length) throw new Error(`[IP UPNP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async print(options = {}) {
        const q = trafficFlowTarget.print(options);
        if (q.error?.length) throw new Error(`[IP UPNP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}


export default TrafficFlowModule;