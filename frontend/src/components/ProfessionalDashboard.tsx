import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { TrendingUp, LogOut, Search, Briefcase, Send, CheckCircle } from 'lucide-react';
import type { User, Request, Quote, Job } from '../App';
import { QuoteDialog } from './QuoteDialog';
import { JobsList } from './JobsList';
import { ChatDialog } from './ChatDialog';

interface ProfessionalDashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock data
const mockAvailableRequests: Request[] = [
  {
    id: '1',
    clientId: '1',
    clientName: 'Usuario Demo',
    title: 'Pintar casa completa',
    description: 'Necesito pintar una casa de 120m2, 3 habitaciones, sala y cocina',
    category: 'Pintura',
    location: 'Madrid Centro',
    status: 'open',
    createdAt: '2025-11-01T10:00:00Z'
  },
  {
    id: '3',
    clientId: '5',
    clientName: 'Carlos Ruiz',
    title: 'Instalación eléctrica nueva construcción',
    description: 'Departamento de 80m2 necesita instalación eléctrica completa',
    category: 'Electricidad',
    location: 'Barcelona',
    status: 'open',
    createdAt: '2025-11-02T08:00:00Z'
  },
  {
    id: '4',
    clientId: '6',
    clientName: 'Ana López',
    title: 'Pintura exterior edificio',
    description: 'Edificio de 3 plantas, necesita pintura exterior',
    category: 'Pintura',
    location: 'Madrid Sur',
    status: 'open',
    createdAt: '2025-11-02T11:00:00Z'
  }
];

const mockMyQuotes: Quote[] = [
  {
    id: '5',
    requestId: '5',
    professionalId: '2',
    professionalName: 'Usuario Demo',
    serviceType: 'Pintura',
    price: 800,
    message: 'Puedo hacer el trabajo la próxima semana',
    status: 'pending',
    createdAt: '2025-10-30T15:00:00Z'
  }
];

const mockJobs: Job[] = [
  {
    id: '2',
    requestId: '6',
    quoteId: '6',
    clientId: '7',
    professionalId: '2',
    title: 'Pintar oficina',
    status: 'in-progress',
    startDate: '2025-10-29T09:00:00Z'
  }
];

export function ProfessionalDashboard({ user, onLogout }: ProfessionalDashboardProps) {
  const [availableRequests, setAvailableRequests] = useState<Request[]>(mockAvailableRequests);
  const [myQuotes, setMyQuotes] = useState<Quote[]>(mockMyQuotes);
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [selectedRequestForQuote, setSelectedRequestForQuote] = useState<Request | null>(null);
  const [selectedJobForChat, setSelectedJobForChat] = useState<Job | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const handleSendQuote = (quote: Quote) => {
    setMyQuotes([...myQuotes, quote]);
    setSelectedRequestForQuote(null);
  };

  const handleMarkAsCompleted = (jobId: string) => {
    setJobs(jobs.map(j => 
      j.id === jobId ? { ...j, status: 'completed' as const, completionDate: new Date().toISOString() } : j
    ));
  };

  const filteredRequests = availableRequests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || 
                           request.category === categoryFilter ||
                           (user.serviceType && request.category === user.serviceType);
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(availableRequests.map(r => r.category))];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-8 w-8 text-blue-600" />
            <span className="text-xl text-blue-600">TrabajosLocales</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div>{user.name}</div>
              <div className="text-sm text-gray-500">Profesional - {user.serviceType}</div>
            </div>
            <Button variant="ghost" size="icon" onClick={onLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl mb-6">Mi Panel Profesional</h1>

        <Tabs defaultValue="available" className="space-y-6">
          <TabsList>
            <TabsTrigger value="available" className="gap-2">
              <Search className="h-4 w-4" />
              Solicitudes Disponibles
            </TabsTrigger>
            <TabsTrigger value="quotes" className="gap-2">
              <Send className="h-4 w-4" />
              Mis Cotizaciones
              {myQuotes.filter(q => q.status === 'pending').length > 0 && (
                <Badge variant="secondary" className="ml-1">
                  {myQuotes.filter(q => q.status === 'pending').length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="jobs" className="gap-2">
              <Briefcase className="h-4 w-4" />
              Mis Trabajos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="available" className="space-y-4">
            {/* Search and Filters */}
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar solicitudes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 border rounded-md bg-white"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'Todas las categorías' : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Available Requests */}
            <div className="grid gap-4">
              {filteredRequests.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No hay solicitudes disponibles en este momento</p>
                  </CardContent>
                </Card>
              ) : (
                filteredRequests.map(request => (
                  <Card key={request.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{request.title}</CardTitle>
                          <CardDescription>
                            Cliente: {request.clientName} • {request.location}
                          </CardDescription>
                        </div>
                        <Badge>{request.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">{request.description}</p>
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-500">
                          Publicada: {new Date(request.createdAt).toLocaleDateString('es-ES')}
                        </div>
                        <Button onClick={() => setSelectedRequestForQuote(request)} className="gap-2">
                          <Send className="h-4 w-4" />
                          Enviar Cotización
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="quotes">
            <div className="grid gap-4">
              {myQuotes.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Send className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No has enviado cotizaciones aún</p>
                  </CardContent>
                </Card>
              ) : (
                myQuotes.map(quote => (
                  <Card key={quote.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>Cotización #{quote.id}</CardTitle>
                          <CardDescription>Request ID: {quote.requestId}</CardDescription>
                        </div>
                        <Badge variant={
                          quote.status === 'pending' ? 'secondary' :
                          quote.status === 'accepted' ? 'default' :
                          'outline'
                        }>
                          {quote.status === 'pending' ? 'Pendiente' :
                           quote.status === 'accepted' ? 'Aceptada' :
                           'Rechazada'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div>
                          <span className="text-sm text-gray-500">Precio:</span>
                          <span className="ml-2">€{quote.price}</span>
                        </div>
                        <div>
                          <span className="text-sm text-gray-500">Mensaje:</span>
                          <p className="mt-1 text-gray-600">{quote.message}</p>
                        </div>
                        <div className="text-sm text-gray-500">
                          Enviada: {new Date(quote.createdAt).toLocaleDateString('es-ES')}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="jobs">
            <JobsList
              jobs={jobs}
              userType="professional"
              onMarkCompleted={handleMarkAsCompleted}
              onOpenChat={(job) => setSelectedJobForChat(job)}
            />
          </TabsContent>
        </Tabs>
      </main>

      {/* Dialogs */}
      {selectedRequestForQuote && (
        <QuoteDialog
          open={!!selectedRequestForQuote}
          onOpenChange={(open) => !open && setSelectedRequestForQuote(null)}
          request={selectedRequestForQuote}
          professionalId={user.id}
          professionalName={user.name}
          serviceType={user.serviceType || ''}
          onSendQuote={handleSendQuote}
        />
      )}

      {selectedJobForChat && (
        <ChatDialog
          open={!!selectedJobForChat}
          onOpenChange={(open) => !open && setSelectedJobForChat(null)}
          job={selectedJobForChat}
          currentUserId={user.id}
          currentUserName={user.name}
        />
      )}
    </div>
  );
}
