
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function Home() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold text-indigo-700 mb-4">
        Welcome to Our Website
      </h1>
      <p className="text-gray-600">
        Explore our website using the navigation menu.
      </p>
    </div>
  )
}

function About() {
  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold text-indigo-700 mb-4">About Us</h1>
      <p className="text-gray-600">
        We are dedicated to providing quality services and solutions.
      </p>
    </div>
  )
}

function Services() {
  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold text-indigo-700 mb-4">Our Services</h1>
      <p className="text-gray-600">
        We provide web development and digital solutions.
      </p>
    </div>
  )
}

function Contact() {
  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold text-indigo-700 mb-4">Contact Us</h1>
      <p className="text-gray-600">
        Email: contact@example.com
      </p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-indigo-700 text-white px-6 py-5 flex justify-between items-center">
          <h2 className="text-xl font-bold">My Website</h2>

          <div className="flex gap-6">
            <Link to="/" className="hover:text-indigo-200">Home</Link>
            <Link to="/about" className="hover:text-indigo-200">About</Link>
            <Link to="/services" className="hover:text-indigo-200">Services</Link>
            <Link to="/contact" className="hover:text-indigo-200">Contact</Link>
          </div>
        </nav>

        <main className="max-w-5xl mx-auto px-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="text-center py-5 text-gray-500">
          © 2026 My Website. All rights reserved.
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
