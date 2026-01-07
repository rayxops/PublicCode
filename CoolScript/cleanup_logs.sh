#!/bin/bash
# cleanup_logs.sh
# This script deletes log files older than 7 days in a specified directory.

LOG_DIR="/var/log/myapp"
DAYS=7

find "$LOG_DIR" -type f -name "*.log" -mtime +$DAYS -exec rm -v {} \;

echo "Old log files deleted from $LOG_DIR"