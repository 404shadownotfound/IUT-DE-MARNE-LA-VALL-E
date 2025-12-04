import '@/styles/globals.css'

export default function App({ Component, pageProps }) {
  // Log mentions légales on app start
  if (typeof window !== 'undefined') {
    console.log(`
╔══════════════════════════════════════════════════════════════════╗
║                    3D EDUCATIONAL QUIZ                           ║
║                                                                  ║
║  Mentions légales:                                               ║
║  - Application éducative développée pour l'apprentissage         ║
║  - Utilise Three.js et React Three Fiber                         ║
║  - © 2024 IUT de Marne-la-Vallée                                ║
║                                                                  ║
║  Technologies utilisées:                                         ║
║  - Next.js 14                                                    ║
║  - React 18                                                      ║
║  - Three.js                                                      ║
║  - @react-three/fiber                                            ║
║  - @react-three/drei                                             ║
║                                                                  ║
║  README:                                                         ║
║  Ce quiz interactif permet d'apprendre à classifier              ║
║  les logiciels/commandes entre Windows et Linux.                 ║
║  Glissez les icônes 3D vers la bonne zone de dépôt.             ║
╚══════════════════════════════════════════════════════════════════╝
    `);
  }

  return <Component {...pageProps} />
}
