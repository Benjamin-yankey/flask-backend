// Enhanced JavaScript for real-time metrics and interactivity

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Flask Backend Dashboard Initialized');
    
    // Fetch and display instance information
    updateStatus();
    
    // Update metrics every 5 seconds
    setInterval(updateMetrics, 5000);
    
    // Initial metrics load
    updateMetrics();
});

function updateStatus() {
    fetch('/api/status')
        .then(response => response.json())
        .then(data => {
            console.log('Backend Status:', data);
            const instanceElement = document.getElementById('instance');
            if (instanceElement) {
                instanceElement.textContent = data.instance_id;
                // Add a subtle animation on update
                instanceElement.style.animation = 'none';
                setTimeout(() => {
                    instanceElement.style.animation = 'pulse 2s ease-in-out infinite';
                }, 10);
            }
        })
        .catch(error => {
            console.error('Error fetching status:', error);
            const instanceElement = document.getElementById('instance');
            if (instanceElement) {
                instanceElement.textContent = 'Error loading';
                instanceElement.style.background = 'rgba(244, 67, 54, 0.3)';
            }
        });
}

function updateMetrics() {
    fetch('/api/metrics')
        .then(response => response.json())
        .then(data => {
            console.log('Metrics:', data);
            
            // Update CPU
            const cpuElement = document.getElementById('cpu-value');
            if (cpuElement) {
                cpuElement.textContent = `${data.cpu_percent.toFixed(1)}%`;
            }
            
            // Update Memory
            const memElement = document.getElementById('mem-value');
            if (memElement) {
                memElement.textContent = `${data.memory_percent.toFixed(1)}%`;
            }
            
            // Update Uptime
            const uptimeElement = document.getElementById('uptime-value');
            if (uptimeElement) {
                uptimeElement.textContent = formatUptime(data.uptime_seconds);
            }
            
            // Update Instance ID in metrics
            const instanceMetricElement = document.getElementById('instance-metric');
            if (instanceMetricElement) {
                instanceMetricElement.textContent = data.instance_id.substring(0, 12);
            }
        })
        .catch(error => {
            console.error('Error fetching metrics:', error);
        });
}

function formatUptime(seconds) {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (days > 0) {
        return `${days}d ${hours}h`;
    } else if (hours > 0) {
        return `${hours}h ${minutes}m`;
    } else if (minutes > 0) {
        return `${minutes}m ${secs}s`;
    } else {
        return `${secs}s`;
    }
}

// Add visual feedback for page interactions
document.addEventListener('click', function(e) {
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.left = e.clientX - 10 + 'px';
    ripple.style.top = e.clientY - 10 + 'px';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'ripple 0.6s ease-out';
    ripple.style.zIndex = '9999';
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
});

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Log performance metrics
window.addEventListener('load', function() {
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`📊 Page Load Time: ${pageLoadTime}ms`);
    }
});
