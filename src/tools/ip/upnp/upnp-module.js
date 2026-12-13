import UPNP from "./upnp.js";
import UPNPInterfaces from "./interfaces/interfaces.js";

class UPNPModule {
    constructor(client) {
        this.client = client
        this.upnpInterfaces = new UPNPInterfacesModule()
    }
    
        async set(data) {
            const q = UPNP.set(data);
            if (q.error?.length) throw new Error(`[IP UPNP] Unknown fields: ${q.error}`);
            return await this.client.execute(q);
        }

        async print(options = {}) {
            const q = UPNP.print(options);
            if (q.error?.length) throw new Error(`[IP UPNP] Unknown fields: ${q.error}`);
            return await this.client.execute(q);
        }

}

class UPNPInterfacesModule {
    constructor(client){
        this.client = client
    }
    async add(data) {
        const q = UPNPInterfaces.add(data);
        if (q.error?.length) throw new Error(`[IP UPNP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async set(data) {
        const q = UPNPInterfaces.set(data);
        if (q.error?.length) throw new Error(`[IP UPNP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }

    async remove(data) {
        return await this.client.execute(UPNPInterfaces.remove(data));
    }

    async enable(data) {
        return await this.client.execute(UPNPInterfaces.enable(data));
    }

    async disable(data) {
        return await this.client.execute(UPNPInterfaces.disable(data));
    }

    async print(options = {}) {
        const q = UPNPInterfaces.print(options);
        if (q.error?.length) throw new Error(`[IP UPNP Interfaces] Unknown fields: ${q.error}`);
        return await this.client.execute(q);
    }
}


export default UPNPModule