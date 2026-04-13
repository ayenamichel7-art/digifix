#!/bin/bash

# Configuration
PROJECT_DIR="/home/ayena-michel/Bureau/digifix"
BACKUP_DIR="$PROJECT_DIR/backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/db_backup_$TIMESTAMP.sql"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

echo "Starting database backup..."

# Run pg_dump inside the docker container
docker exec digifix-db pg_dump -U postgres digifix > "$BACKUP_FILE"

# Compress the backup
gzip "$BACKUP_FILE"

# Keep only the last 7 days of backups
find "$BACKUP_DIR" -type f -name "*.sql.gz" -mtime +7 -delete

echo "Backup completed successfully: ${BACKUP_FILE}.gz"
