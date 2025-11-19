const express = require('express');
const path = require('path');
const cors = require('cors');
const { networkInterfaces } = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.static('.'));
app.use(express.json());

// Servir archivos estáticos
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API para obtener información del servidor
app.get('/api/info', (req, res) => {
    const nets = networkInterfaces();
    const ips = [];
    
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                ips.push(net.address);
            }
        }
    }
    
    res.json({
        status: 'online',
        port: PORT,
        ips: ips,
        timestamp: new Date().toISOString()
    });
});

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).send(`
        <h1>🚀 FisiCalc Server</h1>
        <p>Página no encontrada</p>
        <a href="/">Ir al inicio</a>
    `);
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log('\n🚀 ===== FISICALC SERVER =====');
    console.log(`📱 Servidor ejecutándose en puerto ${PORT}`);
    console.log('🌐 Accede desde:');
    console.log(`   Local: http://localhost:${PORT}`);
    
    const nets = networkInterfaces();
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                console.log(`   Red:   http://${net.address}:${PORT}`);
                console.log(`   📱 Teléfono: http://${net.address}:${PORT}`);
            }
        }
    }
    
    console.log('\n✨ Servidor listo! Copia el link "Teléfono" en tu móvil');
    console.log('🔄 Presiona Ctrl+C para detener\n');
});