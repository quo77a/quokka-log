#!/usr/bin/env bash
# Read-only quick triage for TCP socket states, ephemeral port range, and OOM events.
set -euo pipefail

echo "=== [1/4] Ephemeral Port Range & TIME_WAIT Reuse ==="
if [[ -r /proc/sys/net/ipv4/ip_local_port_range ]]; then
  echo -n "ip_local_port_range: " && cat /proc/sys/net/ipv4/ip_local_port_range
  echo -n "tcp_tw_reuse:        " && cat /proc/sys/net/ipv4/tcp_tw_reuse 2>/dev/null || true
else
  sysctl net.inet.ip.portrange.first net.inet.ip.portrange.last 2>/dev/null || echo "Non-Linux kernel (sysctl skipped)"
fi

echo ""
echo "=== [2/4] TCP Socket State Summary ==="
if command -v ss >/dev/null 2>&1; then
  ss -tan | awk 'NR>1 {count[$1]++} END {for (s in count) printf "  %-14s %d\n", s, count[s]}' | sort -k2 -nr
elif command -v netstat >/dev/null 2>&1; then
  netstat -an -p tcp | awk '/^tcp/ {count[$6]++} END {for (s in count) printf "  %-14s %d\n", s, count[s]}' | sort -k2 -nr
fi

echo ""
echo "=== [3/4] cgroup v2 Memory Events (if inside container) ==="
if [[ -r /sys/fs/cgroup/memory.events ]]; then
  cat /sys/fs/cgroup/memory.events
else
  echo "  /sys/fs/cgroup/memory.events not present on this host."
fi

echo ""
echo "=== [4/4] Recent Kernel OOM Events (last 5) ==="
if command -v dmesg >/dev/null 2>&1; then
  dmesg -T 2>/dev/null | grep -i -E "oom|killed process" | tail -n 5 || echo "  No OOM events accessible (or requires root)."
fi
