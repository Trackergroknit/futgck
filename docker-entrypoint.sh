#!/bin/sh
# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
set -euo pipefail

echo "Starting Mist Backend..."
echo "Connecting to MySQL at ${mysql_server_host:-unset}:${mysql_server_port:-unset}"
echo "Node.js environment: ${NODE_ENV:-development}"

# Start application (foreground)
exec "$@"
