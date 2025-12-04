// Network Protocols Quiz Package
const networkProtocolsQuiz = {
  id: 'network-protocols',
  name: 'TCP vs UDP',
  description: 'Classify protocols and applications by transport layer',
  icon: '🌍',
  difficulty: 'hard',
  dropZones: [
    { id: 'tcp', label: 'TCP', color: '#0066CC', position: [-3, 0, -3] },
    { id: 'udp', label: 'UDP', color: '#FF6600', position: [3, 0, -3] },
  ],
  items: [
    { id: 1, name: 'HTTP', correctZone: 'tcp', color: '#0066CC' },
    { id: 2, name: 'DNS', correctZone: 'udp', color: '#FF6600' },
    { id: 3, name: 'FTP', correctZone: 'tcp', color: '#336699' },
    { id: 4, name: 'VoIP', correctZone: 'udp', color: '#00CC66' },
    { id: 5, name: 'SSH', correctZone: 'tcp', color: '#2E8B57' },
    { id: 6, name: 'Streaming', correctZone: 'udp', color: '#E50914' },
    { id: 7, name: 'SMTP', correctZone: 'tcp', color: '#4A90D9' },
    { id: 8, name: 'Gaming', correctZone: 'udp', color: '#9146FF' },
  ],
}

export default networkProtocolsQuiz
