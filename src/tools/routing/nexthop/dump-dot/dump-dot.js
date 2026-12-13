class RoutingNexthopDumpDot {
    run() {
        return { command: '/routing/nexthop/dump-dot', error: [] };
    }
}

// RouterOS 7 defines dump-dot as a command without arguments.
export default new RoutingNexthopDumpDot();
