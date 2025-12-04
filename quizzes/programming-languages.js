// Programming Languages Quiz Package
const programmingLanguagesQuiz = {
  id: 'programming-languages',
  name: 'Compiled vs Interpreted',
  description: 'Classify programming languages by their execution type',
  icon: '💻',
  difficulty: 'medium',
  dropZones: [
    { id: 'compiled', label: 'Compiled', color: '#F7DF1E', position: [-3, 0, -3] },
    { id: 'interpreted', label: 'Interpreted', color: '#3776AB', position: [3, 0, -3] },
  ],
  items: [
    { id: 1, name: 'C++', correctZone: 'compiled', color: '#00599C' },
    { id: 2, name: 'Python', correctZone: 'interpreted', color: '#3776AB' },
    { id: 3, name: 'Java', correctZone: 'compiled', color: '#ED8B00' },
    { id: 4, name: 'JavaScript', correctZone: 'interpreted', color: '#F7DF1E' },
    { id: 5, name: 'Rust', correctZone: 'compiled', color: '#DEA584' },
    { id: 6, name: 'Ruby', correctZone: 'interpreted', color: '#CC342D' },
    { id: 7, name: 'Go', correctZone: 'compiled', color: '#00ADD8' },
    { id: 8, name: 'PHP', correctZone: 'interpreted', color: '#777BB4' },
  ],
}

export default programmingLanguagesQuiz
