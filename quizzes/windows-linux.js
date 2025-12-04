// Windows vs Linux Quiz Package
const windowsLinuxQuiz = {
  id: 'windows-linux',
  name: 'Windows vs Linux',
  description: 'Classify commands and tools by operating system',
  icon: '🖥️',
  difficulty: 'easy',
  dropZones: [
    { id: 'windows', label: 'Windows', color: '#0078D4', position: [-3, 0, -3] },
    { id: 'linux', label: 'Linux', color: '#4EAA25', position: [3, 0, -3] },
  ],
  items: [
    { id: 1, name: 'PowerShell', correctZone: 'windows', color: '#0078D4' },
    { id: 2, name: 'Bash', correctZone: 'linux', color: '#4EAA25' },
    { id: 3, name: 'CMD', correctZone: 'windows', color: '#C50F1F' },
    { id: 4, name: 'apt-get', correctZone: 'linux', color: '#DD4814' },
    { id: 5, name: 'Registry', correctZone: 'windows', color: '#FFB900' },
    { id: 6, name: 'sudo', correctZone: 'linux', color: '#77216F' },
  ],
}

export default windowsLinuxQuiz
