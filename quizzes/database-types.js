// Database Types Quiz Package
const databaseTypesQuiz = {
  id: 'database-types',
  name: 'SQL vs NoSQL',
  description: 'Classify databases by their type',
  icon: '🗄️',
  difficulty: 'medium',
  dropZones: [
    { id: 'sql', label: 'SQL', color: '#336791', position: [-3, 0, -3] },
    { id: 'nosql', label: 'NoSQL', color: '#4DB33D', position: [3, 0, -3] },
  ],
  items: [
    { id: 1, name: 'MySQL', correctZone: 'sql', color: '#4479A1' },
    { id: 2, name: 'MongoDB', correctZone: 'nosql', color: '#4DB33D' },
    { id: 3, name: 'PostgreSQL', correctZone: 'sql', color: '#336791' },
    { id: 4, name: 'Redis', correctZone: 'nosql', color: '#DC382D' },
    { id: 5, name: 'Oracle', correctZone: 'sql', color: '#F80000' },
    { id: 6, name: 'Cassandra', correctZone: 'nosql', color: '#1287B1' },
    { id: 7, name: 'SQLite', correctZone: 'sql', color: '#003B57' },
    { id: 8, name: 'Firebase', correctZone: 'nosql', color: '#FFCA28' },
  ],
}

export default databaseTypesQuiz
