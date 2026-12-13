class RoutingFilterSync {
    run() {
        return { command: '/routing/filter/sync', error: [] };
    }
}

// RouterOS 7 defines sync as a command with no arguments.
export default new RoutingFilterSync();
