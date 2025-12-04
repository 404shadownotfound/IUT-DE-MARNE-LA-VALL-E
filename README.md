# 3D Educational Quiz - Windows vs Linux

An interactive 3D drag-and-drop quiz built with Next.js 14, React, and Three.js.

## 🎮 Features

- **3D Interactive Environment**: Fully rendered 3D scene with perspective camera
- **Drag & Drop Mechanics**: Intuitive drag-and-drop functionality for quiz items
- **Procedural Textures**: Dynamically generated textures without external assets
- **Score Tracking**: Real-time score display with progress bar
- **Visual Feedback**: Animations for correct/incorrect answers
- **Responsive Design**: Works on different screen sizes

## 🛠️ Technologies Used

- **Next.js 14** - React framework for production
- **React 18** - UI library
- **Three.js** - 3D graphics library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three-fiber

## 📁 Project Structure

```
├── pages/
│   ├── _app.js          # App wrapper with global styles
│   └── index.js         # Main quiz page
├── components/
│   ├── QuizScene.js     # Three.js scene setup
│   ├── DragIcon.js      # Draggable 3D icons
│   └── DropZone.js      # Drop zone containers
├── styles/
│   └── globals.css      # Global styling
├── public/              # Static assets (optional)
└── package.json         # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 How to Play

1. Look at the 3D icons representing different commands/tools
2. Drag each icon to the correct drop zone (Windows or Linux)
3. If correct, the icon snaps into place and you earn a point
4. If incorrect, the icon returns to its starting position
5. Complete the quiz by correctly placing all items

## 📝 Quiz Items

| Item | Correct Zone |
|------|--------------|
| PowerShell | Windows |
| Bash | Linux |
| CMD | Windows |
| apt-get | Linux |
| Registry | Windows |
| sudo | Linux |

## 🎨 Customization

### Adding New Quiz Items

Edit the `QUIZ_ITEMS` array in `pages/index.js`:

```javascript
const QUIZ_ITEMS = [
  { id: 1, name: 'ItemName', correctZone: 'windows', color: '#hexcolor' },
  // Add more items...
]
```

### Changing Colors

- Drop zone colors are defined in `QuizScene.js`
- Item colors are defined in the `QUIZ_ITEMS` array
- UI colors can be modified in `styles/globals.css`

## 📜 Mentions Légales

- Application éducative développée pour l'apprentissage
- © 2024 IUT de Marne-la-Vallée
- Utilise des bibliothèques open-source (MIT License)

## 📄 License

This project is for educational purposes.

---

Made with ❤️ using Next.js and Three.js
