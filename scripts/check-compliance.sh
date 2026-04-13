#!/bin/bash

# Configuration
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== DigiFix Compliance & Quality Check ===${NC}"

# 1. PHP Linting (Laravel Pint)
echo -e "\n${BLUE}[1/4] Running Style Check (Laravel Pint)...${NC}"
docker exec digifix-backend ./vendor/bin/pint --test
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✔ Style is perfect!${NC}"
else
    exit 1 
fi

# 2. Static Analysis (Larastan)
echo -e "\n${BLUE}[2/4] Running Static Analysis (Larastan)...${NC}"
docker exec digifix-backend ./vendor/bin/phpstan analyze --memory-limit=2G
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✔ Code logic is sound!${NC}"
else
    exit 1
fi

# 3. Security Audit Backend (Composer)
echo -e "\n${BLUE}[3/4] Running Backend Security Audit (Composer)...${NC}"
docker exec digifix-backend git config --global --add safe.directory /var/www
docker exec digifix-backend composer audit --abandoned=ignore
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✔ No backend vulnerabilities found!${NC}"
else
    exit 1
fi

# 4. Security Audit Frontend (NPM)
echo -e "\n${BLUE}[4/4] Running Frontend Security Audit (NPM)...${NC}"
docker exec digifix-frontend npm audit
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✔ No frontend vulnerabilities found!${NC}"
else
    exit 1
fi

echo -e "\n${BLUE}=== Compliance Check Finished ===${NC}"
