import defaultRoute from '../ip/route/add-default-route.js';
import routeRule from './rule/ip-route-rule.js';
import routeVrf from '../ip/vrf/vrf.js';
import routeNexthop from './nexthop/legacy-v6/nexthop.js';

export class RouteRuleModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = routeRule.add(data);
        if (q.error?.length) throw new Error(`[Route Rule] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = routeRule.set(data);
        if (q.error?.length) throw new Error(`[Route Rule] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(routeRule.remove(data)); }
    async enable(data) { return await this.client.execute(routeRule.enable(data)); }
    async disable(data) { return await this.client.execute(routeRule.disable(data)); }
    async print(options = {}) { return await this.client.execute(routeRule.print(options)); }
}

export class RouteVrfModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = routeVrf.add(data);
        if (q.error?.length) throw new Error(`[Route VRF] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = routeVrf.set(data);
        if (q.error?.length) throw new Error(`[Route VRF] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(routeVrf.remove(data)); }
    async enable(data) { return await this.client.execute(routeVrf.enable(data)); }
    async disable(data) { return await this.client.execute(routeVrf.disable(data)); }
    async print(options = {}) { return await this.client.execute(routeVrf.print(options)); }
}

export class RouteNexthopModule {
    constructor(client) { this.client = client; }
    async print(options = {}) { return await this.client.execute(routeNexthop.print(options)); }
}

export class RouteModule {
    constructor(client) { this.client = client; }
    async add(data) {
        const q = defaultRoute.add(data);
        if (q.error?.length) throw new Error(`[Route] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async set(data) {
        const q = defaultRoute.set(data);
        if (q.error?.length) throw new Error(`[Route] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
    async remove(data) { return await this.client.execute(defaultRoute.remove(data)); }
    async print(options = {}) { return await this.client.execute(defaultRoute.print(options)); }
}

export default RouteModule;

