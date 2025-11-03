// src/App.tsx
import { useState } from 'react';

// Importamos los componentes
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { ClientDashboard } from './components/ClientDashboard';
import { ProfessionalDashboard } from './components/ProfessionalDashboard';

// --- ¡TODO ESTÁ DE VUELTA AQUÍ! ---
// Definimos los tipos aquí mismo

export type PageName = 'landing' | 'auth' | 'dashboard';
export type UserType = 'client' | 'professional' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'client' | 'professional';
  serviceType?: string;
}

export interface Request {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  description: string;
  category: string;
  location: string;
  images?: string[];
  status: 'open' | 'in-progress' | 'completed';
  createdAt: string;
}

export interface Quote {
  id: string;
  requestId: string;
  professionalId: string;
  professionalName: string;
  serviceType: string;
  price: number;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface Job {
  id: string;
  requestId: string;
  quoteId: string;
  clientId: string;
  professionalId: string;
  title: string;
  status: 'pending' | 'in-progress' | 'completed';
  startDate?: string;
  completionDate?: string;
}

export interface Message {
  id: string;
  jobId: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
}
// --- FIN DE LOS TIPOS ---


function App() {
  // Usamos el tipo PageName que definimos arriba
  const [currentPage, setCurrentPage] = useState<PageName>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // --- Funciones controladoras de estado ---

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('landing');
  };

  const handleGetStarted = () => {
    setCurrentPage('auth');
  };

  // --- Lógica de renderizado ---
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onGetStarted={handleGetStarted} />;
      
      case 'auth':
        return <AuthPage onLogin={handleLogin} onBack={() => setCurrentPage('landing')} />;
      
      case 'dashboard':
        if (!currentUser) {
          setCurrentPage('landing'); 
          return <LandingPage onGetStarted={handleGetStarted} />;
        }
        
        return currentUser.type === 'client' ? (
          <ClientDashboard user={currentUser} onLogout={handleLogout} />
        ) : (
          <ProfessionalDashboard user={currentUser} onLogout={handleLogout} />
        );
      
      default:
        return <LandingPage onGetStarted={handleGetStarted} />;
    }
  };

  // --- Renderizado principal ---
  return (
    <div className="min-h-screen bg-gray-50">
      {renderCurrentPage()}
    </div>
  );
}

export default App;