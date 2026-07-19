// Dummy data untuk demo
let requestCount = 0;
let blockedCount = 0;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dengan angka dummy
    updateStats();
    
    // Simulate real-time updates setiap 5 detik
    setInterval(updateStats, 5000);
});

function updateStats() {
    // Simulate traffic growth
    requestCount += Math.floor(Math.random() * 50 + 10);
    document.getElementById('totalRequests').textContent = requestCount.toLocaleString();
    
    // 2-5% blocked requests (simulated)
    const blockRate = Math.random() * 0.05 + 0.02;
    blockedCount = Math.floor(requestCount * blockRate);
    document.getElementById('blockedRequests').textContent = blockedCount.toLocaleString();
}

function generateTraffic() {
    const output = document.getElementById('output');
    requestCount += Math.floor(Math.random() * 100 + 50);
    
    output.innerHTML = `
        <strong>✓ Traffic Generated</strong><br>
        Timestamp: ${new Date().toLocaleTimeString()}<br>
        New Requests: +${Math.floor(Math.random() * 100 + 50)}<br>
        Total Requests: ${requestCount.toLocaleString()}<br>
        Status: 200 OK (All requests passed)<br>
        <br>
        <em>Data akan tersinkronisasi ke Grafana Cloud via Prometheus remote_write</em>
    `;
    updateStats();
}

function simulateSuspicious() {
    const output = document.getElementById('output');
    const threats = [
        'SQL Injection Attempt Detected',
        'XSS Payload Blocked',
        'Rate Limit Exceeded',
        'Suspicious Bot Activity',
        'Geo-blocking Applied'
    ];
    const threat = threats[Math.floor(Math.random() * threats.length)];
    
    blockedCount += Math.floor(Math.random() * 5 + 1);
    
    output.innerHTML = `
        <strong>⚠️ Security Event Triggered</strong><br>
        Timestamp: ${new Date().toLocaleTimeString()}<br>
        Event Type: ${threat}<br>
        Action: BLOCKED<br>
        Status Code: 403<br>
        Cloudflare Rule: WAF Managed Rule<br>
        <br>
        <em>Event ini akan muncul di Grafana dashboard secara real-time</em>
    `;
    updateStats();
}

function checkStatus() {
    const output = document.getElementById('output');
    output.innerHTML = `
        <strong>✓ System Health Check</strong><br>
        Server Status: Online<br>
        Cloudflare: Connected<br>
        SSL/TLS: Active (HTTPS)<br>
        WAF: Enabled<br>
        GraphQL API: Ready<br>
        Response Time: ${Math.floor(Math.random() * 50 + 20)}ms<br>
        <br>
        <em>Siap untuk monitoring dengan Grafana Cloud</em>
    `;
}