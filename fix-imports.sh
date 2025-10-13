#!/bin/bash

# Fix all @/lib/db imports to relative paths
find src/app/api -name "route.ts" -exec sed -i "s|@/lib/db|../../lib/db|g" {} \;

echo "Fixed all import paths"