// Frontend vs Backend Quiz Package
const frontendBackendQuiz = {
  id: 'frontend-backend',
  name: 'Frontend vs Backend',
  description: 'Classify technologies by their use in web development',
  icon: '🌐',
  difficulty: 'easy',
  dropZones: [
    { id: 'frontend', label: 'Frontend', color: '#61DAFB', position: [-3, 0, -3] },
    { id: 'backend', label: 'Backend', color: '#68A063', position: [3, 0, -3] },
  ],
  items: [
    { id: 1, name: 'React', correctZone: 'frontend', color: '#61DAFB' },
    { id: 2, name: 'Node.js', correctZone: 'backend', color: '#68A063' },
    { id: 3, name: 'CSS', correctZone: 'frontend', color: '#264DE4' },
    { id: 4, name: 'MongoDB', correctZone: 'backend', color: '#4DB33D' },
    { id: 5, name: 'HTML', correctZone: 'frontend', color: '#E34F26' },
    { id: 6, name: 'PostgreSQL', correctZone: 'backend', color: '#336791' },
    { id: 7, name: 'Vue.js', correctZone: 'frontend', color: '#42B883' },
    { id: 8, name: 'Express', correctZone: 'backend', color: '#000000' },
  ],
}

export default frontendBackendQuiz
