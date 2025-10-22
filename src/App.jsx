import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="py-8" data-aos="fade-down">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            House of Praise
          </h1>
          <p className="text-lg text-gray-600">
            React + Vite + Tailwind + AOS Setup Complete
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Counter Section */}
        <div className="text-center mb-16" data-aos="fade-up" data-aos-delay="200">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Interactive Counter
            </h2>
            <button 
              onClick={() => setCount((count) => count + 1)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 mb-4"
            >
              Count is {count}
            </button>
            <p className="text-gray-600">
              Click the button to test React state management
            </p>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6" data-aos="fade-right" data-aos-delay="300">
            <div className="text-blue-600 text-3xl mb-4">⚛️</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">React 19</h3>
            <p className="text-gray-600">
              Latest React with modern hooks and features for building interactive UIs.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6" data-aos="fade-up" data-aos-delay="400">
            <div className="text-green-600 text-3xl mb-4">🎨</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Tailwind CSS</h3>
            <p className="text-gray-600">
              Utility-first CSS framework for rapid UI development with beautiful designs.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6" data-aos="fade-left" data-aos-delay="500">
            <div className="text-purple-600 text-3xl mb-4">✨</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">AOS Animations</h3>
            <p className="text-gray-600">
              Animate On Scroll library for smooth, engaging scroll-triggered animations.
            </p>
          </div>
        </div>

        {/* Additional Content for Scroll */}
        <div className="mt-16 text-center" data-aos="zoom-in" data-aos-delay="600">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-4">Ready to Build!</h2>
            <p className="text-lg mb-6">
              Your React project is now set up with all the essential tools and a proper folder structure.
            </p>
            <div className="text-sm opacity-90">
              <p>📁 Organized folder structure</p>
              <p>🎯 AOS animations configured</p>
              <p>🎨 Tailwind CSS ready to use</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
