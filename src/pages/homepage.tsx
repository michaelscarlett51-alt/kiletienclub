import { useState, useEffect } from 'react'

export const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between bg-blue-800 text-white px-6 py-4 shadow-md">
        <div>
          <h1 className="text-xl font-bold">
            KILETIEN FOOTBALL SNIPPER CLUB
          </h1>
          <p className="text-sm text-gray-200">
            Passion • Discipline • Victory
          </p>
        </div>
        <nav className="flex gap-6 text-sm font-small">
          <a href="#" className="hover:text-yellow-300">Home</a>
          <a href="#" className="hover:text-yellow-300">About Club</a>
          <a href="#" className="hover:text-yellow-300">Standing Table</a>
          <a href="#" className="hover:text-yellow-300">Replay</a>
          <a href="#" className="hover:text-yellow-300">Login</a>
          <a href="#" className="hover:text-yellow-300">Players</a>
        </nav>
      </header>
      <section className="flex-1 flex items-center justify-center bg-gray-100">
      </section>
      <footer className="bg-blue-900 text-white text-center py-3 text-sm">
        © {new Date().getFullYear()} Kiletien Football Snipper Club
      </footer>
    </div>
  )
}