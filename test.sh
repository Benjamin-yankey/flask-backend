#!/bin/bash

echo "🧪 Testing Nginx Reverse Proxy Setup..."
echo ""

echo "1️⃣ Testing basic connectivity..."
curl -L -s http://localhost:8080 > /dev/null && echo "✅ Basic connection works" || echo "❌ Connection failed"

echo ""
echo "2️⃣ Testing load balancing (10 requests)..."
for i in {1..10}; do
    curl -L -s http://localhost:8080 | grep -o 'flask-app-[0-9]'
done

echo ""
echo "3️⃣ Testing API endpoints..."
curl -L -s http://localhost:8080/api/health > /dev/null && echo "✅ Health endpoint works" || echo "❌ Health check failed"
curl -L -s http://localhost:8080/api/status > /dev/null && echo "✅ Status endpoint works" || echo "❌ Status check failed"

echo ""
echo "4️⃣ Testing caching..."
CACHE_STATUS=$(curl -L -sI http://localhost:8080/api/status | grep -i "x-cache-status")
echo "Cache Status: $CACHE_STATUS"

echo ""
echo "5️⃣ Nginx Status..."
curl -L -s http://localhost:8080/nginx_status

echo ""
echo "✅ All tests complete!"
