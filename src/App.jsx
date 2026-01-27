import React from 'react';
import Navbar from './components/Navbar';
import Button from './components/Button';
import UserCard from './components/UserCard';
import LoginForm from './components/LoginForm';

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans text-black dark:text-white transition-colors duration-300">
      <Navbar />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24">

        {/* Section: Buttons */}
        <section>
          <h2 className="text-4xl font-black mb-8 border-l-8 border-red-600 pl-6 uppercase italic">01. Botones de Acción</h2>
          <div className="flex flex-wrap gap-6 items-center p-10 bg-gray-50 dark:bg-red-950/5 rounded-[40px] border-4 border-gray-100 dark:border-red-900/10 shadow-xl">
            <Button variant="primary" className="px-10 py-4">Primario</Button>
            <Button variant="secondary" className="px-10 py-4">Secundario</Button>
            <Button variant="danger" className="px-10 py-4">Peligro</Button>
            <Button variant="primary" disabled className="px-10 py-4">Bloqueado</Button>
          </div>
        </section>

        {/* Section: User Card */}
        <section>
          <h2 className="text-4xl font-black mb-8 border-l-8 border-red-600 pl-6 uppercase italic">02. Ficha de Usuario</h2>
          <UserCard />
        </section>

        {/* Section: Login Form */}
        <section>
          <h2 className="text-4xl font-black mb-8 border-l-8 border-red-600 pl-6 uppercase italic">03. Sistema de Acceso</h2>
          <LoginForm />
        </section>

      </main>
    </div>
  )
}

export default App
