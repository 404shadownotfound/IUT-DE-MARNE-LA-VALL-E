// Quiz Registry - Central package manager for all quizzes
import windowsLinuxQuiz from './windows-linux'
import frontendBackendQuiz from './frontend-backend'
import programmingLanguagesQuiz from './programming-languages'
import databaseTypesQuiz from './database-types'
import networkProtocolsQuiz from './network-protocols'
import cloudProvidersQuiz from './cloud-providers'

// All available quiz packages
export const quizPackages = {
  'windows-linux': windowsLinuxQuiz,
  'frontend-backend': frontendBackendQuiz,
  'programming-languages': programmingLanguagesQuiz,
  'database-types': databaseTypesQuiz,
  'network-protocols': networkProtocolsQuiz,
  'cloud-providers': cloudProvidersQuiz,
}

// Get all quizzes as array
export const getAllQuizzes = () => Object.values(quizPackages)

// Get quiz by ID
export const getQuizById = (id) => quizPackages[id] || null

// Get quizzes by difficulty
export const getQuizzesByDifficulty = (difficulty) => 
  getAllQuizzes().filter(quiz => quiz.difficulty === difficulty)

// Quiz categories
export const quizCategories = [
  { id: 'all', name: 'All Quizzes', icon: '📚' },
  { id: 'easy', name: 'Easy', icon: '🟢' },
  { id: 'medium', name: 'Medium', icon: '🟡' },
  { id: 'hard', name: 'Hard', icon: '🔴' },
]

// Default export
export default quizPackages
