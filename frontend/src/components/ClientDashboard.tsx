import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { TrendingUp, Plus, LogOut, FileText, MessageSquare, CheckCircle } from 'lucide-react';
import type { User, Request, Quote, Job, Message } from '../App';
import { CreateRequestDialog } from './CreateRequestDialog';
import { QuotesList } from './QuotesList';
import { JobsList } from './JobsList';
import { ChatDialog } from './ChatDialog';

interface ClientDashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock data
const mockRequests: Request[] = [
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
  }
];

const mockQuotes: Quote[] = [
  {
    id: '1',
    requestId: '1',
    professionalId: '2',
    professionalName: 'Juan Martínez',
    serviceType: 'Pintura',
    price: 1500,
    message: 'Hola, tengo 10 años de experiencia en pintura. Puedo comenzar la próxima semana.',
    status: 'pending',
    createdAt: '2025-11-01T12:00:00Z'
  },
  {
    id: '2',
    requestId: '1',
    professionalId: '3',
    professionalName: 'María García',
    serviceType: 'Pintura',
    price: 1350,
    message: 'Especialista en pintura residencial. Incluye materiales de primera calidad.',
    status: 'pending',
    createdAt: '2025-11-01T14:00:00Z'
  }
];

const mockJobs: Job[] = [
  {
    id: '1',
    requestId: '2',
    quoteId: '3',
    clientId: '1',
    professionalId: '4',
    title: 'Reparación de plomería',
    status: 'in-progress',
    startDate: '2025-10-28T09:00:00Z'
  }
];

export function ClientDashboard({ user, onLogout }: ClientDashboardProps) {
  const [requests, setRequests] = useState<Request[]>(mockRequests);
  const [quotes, setQuotes] = useState<Quote[]>(mockQuotes);
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [showCreateRequest, setShowCreateRequest] = useState(false);
  const [selectedJobForChat, setSelectedJobForChat] = useState<Job | null>(null);

  const handleCreateRequest = (request: Request) => {
    setRequests([...requests, request]);
    setShowCreateRequest(false);
  };

  const handleAcceptQuote = (quoteId: string) => {
    const quote = quotes.find(q => q.id === quoteId);
    if (quote) {
      setQuotes(quotes.map(q => 
        q.id === quoteId ? { ...q, status: 'accepted' as const } : q
      ));
      
      const request = requests.find(r => r.id === quote.requestId);
      if (request) {
        const newJob: Job = {
          id: Date.now().toString(),
          requestId: quote.requestId,
          quoteId: quote.id,
          clientId: user.id,
          professionalId: quote.professionalId,
          title: request.title,
          status: 'in-progress',
          startDate: new Date().toISOString()
        };
        setJobs([...jobs, newJob]);
        
        setRequests(requests.map(r => 
          r.id === quote.requestId ? { ...r, status: 'in-progress' as const } : r
        ));
      }
    }
  };

  const handleRejectQuote = (quoteId: string) => {
    setQuotes(quotes.map(q => 
      q.id === quoteId ? { ...q, status: 'rejected' as const } : q
    ));
  };

  const quotesForRequests = requests.map(request => ({
    request,
    quotes: quotes.filter(q => q.requestId === request.id && q.status === 'pending')
  })).filter(item => item.quotes.length > 0);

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
              <div className="text-sm text-gray-500">Cliente</div>
            </div>
            <Button variant="ghost" size="icon" onClick={onLogout}>
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl">Mi Panel</h1>
          <Button onClick={() => setShowCreateRequest(true)} className="gap-2">
            <Plus className="h-5 w-5" />
            Nueva Solicitud
          </Button>
        </div>

        <Tabs defaultValue="requests" className="space-y-6">
          <TabsList>
            <TabsTrigger value="requests" className="gap-2">
              <FileText className="h-4 w-4" />
              Mis Solicitudes
            </TabsTrigger>
            <TabsTrigger value="quotes" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Cotizaciones Recibidas
              {quotesForRequests.length > 0 && (
                <Badge variant="destructive" className="ml-1">
                  {quotesForRequests.reduce((acc, item) => acc + item.quotes.length, 0)}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="jobs" className="gap-2">
              <CheckCircle className="h-4 w-4" />
              Trabajos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="requests">
            <div className="grid gap-4">
              {requests.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No tienes solicitudes activas</p>
                    <Button onClick={() => setShowCreateRequest(true)}>
                      Crear tu primera solicitud
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                requests.map(request => (
                  <Card key={request.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{request.title}</CardTitle>
                          <CardDescription>{request.category} • {request.location}</CardDescription>
                        </div>
                        <Badge variant={
                          request.status === 'open' ? 'default' :
                          request.status === 'in-progress' ? 'secondary' :
                          'outline'
                        }>
                          {request.status === 'open' ? 'Abierta' :
                           request.status === 'in-progress' ? 'En curso' :
                           'Completada'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">{request.description}</p>
                      <div className="text-sm text-gray-500">
                        Publicada: {new Date(request.createdAt).toLocaleDateString('es-ES')}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="quotes">
            <QuotesList
              quotesForRequests={quotesForRequests}
              onAccept={handleAcceptQuote}
              onReject={handleRejectQuote}
            />
          </TabsContent>

          <TabsContent value="jobs">
            <JobsList
              jobs={jobs}
              userType="client"
              onOpenChat={(job) => setSelectedJobForChat(job)}
            />
          </TabsContent>
        </Tabs>
      </main>

      {/* Dialogs */}
      <CreateRequestDialog
        open={showCreateRequest}
        onOpenChange={setShowCreateRequest}
        onCreateRequest={handleCreateRequest}
        userId={user.id}
        userName={user.name}
      />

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
