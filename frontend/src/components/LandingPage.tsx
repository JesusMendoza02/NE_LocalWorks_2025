import { Button } from './ui/button';
import { CheckCircle, Users, FileText, MessageSquare, TrendingUp } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-8 w-8 text-blue-600" />
            <span className="text-xl text-blue-600">TrabajosLocales</span>
          </div>
          <Button onClick={onGetStarted}>
            Comenzar
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl mb-6">
            Conecta con profesionales locales
          </h1>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            La plataforma que digitaliza la cotización y gestión de trabajos. 
            Publica tu necesidad o ofrece tus servicios profesionales.
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={onGetStarted} size="lg" variant="secondary">
              Soy Cliente
            </Button>
            <Button onClick={onGetStarted} size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-blue-50">
              Soy Profesional
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-gray-900">
            ¿Cómo funciona?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3">1. Publica tu solicitud</h3>
              <p className="text-gray-600">
                Describe el trabajo que necesitas con fotos y detalles. Es gratis y toma solo minutos.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl mb-3">2. Recibe cotizaciones</h3>
              <p className="text-gray-600">
                Profesionales verificados envían sus propuestas. Compara precios y perfiles.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl mb-3">3. Contrata y gestiona</h3>
              <p className="text-gray-600">
                Acepta la mejor oferta y mantén comunicación directa durante todo el proyecto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl mb-6">Para Clientes</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Recibe múltiples cotizaciones y elige la mejor opción</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Gestiona todos tus trabajos desde un solo lugar</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Comunicación directa con profesionales</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Sin sorpresas: precios claros desde el inicio</span>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl mb-6">Para Profesionales</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                  <span>Accede a nuevos clientes en tu área</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                  <span>Cotiza trabajos que se ajusten a tu especialidad</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                  <span>Gestiona tus proyectos de forma organizada</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                  <span>Construye tu reputación con cada trabajo</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">
            ¿Listo para comenzar?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Únete a nuestra comunidad y comienza a trabajar hoy mismo
          </p>
          <Button onClick={onGetStarted} size="lg" variant="secondary">
            Crear cuenta gratis
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2025 TrabajosLocales. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
