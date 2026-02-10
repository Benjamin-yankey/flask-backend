from flask import Flask, jsonify, render_template_string
import socket
import psutil
import time

app = Flask(__name__)

INSTANCE_ID = socket.gethostname()
START_TIME = time.time()

HTML_TEMPLATE = '''
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Advanced Nginx Reverse Proxy with Load Balancing">
    <title>Flask Backend - Production Ready</title>
    <link rel="stylesheet" href="/static/css/style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&display=swap" rel="stylesheet">
</head>
<body>
    <div class="container">
        <h1>🚀 Flask Backend</h1>
        <p>Advanced Nginx Reverse Proxy with Production Features</p>
        
        <div style="margin: 20px 0;">
            <span class="badge">✅ Load Balanced</span>
            <span class="badge">🔒 SSL/TLS</span>
            <span class="badge">⚡ Cached</span>
            <span class="badge">🛡️ Rate Limited</span>
        </div>
        
        <hr>
        
        <p><strong>Current Instance: <span id="instance">{{ instance_id }}</span></strong></p>
        <p style="font-size: 0.95em; opacity: 0.8;">Refresh to see load balancing in action!</p>
        
        <div class="metrics">
            <div class="metric-card">
                <div class="metric-label">CPU Usage</div>
                <div class="metric-value" id="cpu-value"><span class="loading"></span></div>
            </div>
            <div class="metric-card">
                <div class="metric-label">Memory</div>
                <div class="metric-value" id="mem-value"><span class="loading"></span></div>
            </div>
            <div class="metric-card">
                <div class="metric-label">Uptime</div>
                <div class="metric-value" id="uptime-value"><span class="loading"></span></div>
            </div>
            <div class="metric-card">
                <div class="metric-label">Instance</div>
                <div class="metric-value" id="instance-metric" style="font-size: 1.2em;">{{ instance_id[:12] }}</div>
            </div>
        </div>
        
        <div class="footer">
            <p>🔧 Powered by Flask + Nginx + Docker</p>
            <p style="font-size: 0.85em; margin-top: 5px;">
                Metrics update every 5 seconds
            </p>
        </div>
    </div>
    <script src="/static/js/app.js"></script>
</body>
</html>
'''

@app.route('/')
def home():
    return render_template_string(HTML_TEMPLATE, instance_id=INSTANCE_ID)

@app.route('/api/status')
def status():
    return jsonify({
        'status': 'healthy',
        'service': 'flask-backend',
        'instance_id': INSTANCE_ID,
        'hostname': socket.gethostname()
    })

@app.route('/api/health')
def health():
    return jsonify({'status': 'ok'}), 200

@app.route('/api/metrics')
def metrics():
    return jsonify({
        'instance_id': INSTANCE_ID,
        'uptime_seconds': time.time() - START_TIME,
        'cpu_percent': psutil.cpu_percent(interval=None), # Setting interval=None to not block the request
        'memory_percent': psutil.virtual_memory().percent,
        'timestamp': time.time()
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
