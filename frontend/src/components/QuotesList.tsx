import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Check, X } from 'lucide-react';
import type { Request, Quote } from '../App';

interface QuotesListProps {
  quotesForRequests: Array<{
    request: Request;
    quotes: Quote[];
  }>;
  onAccept: (quoteId: string) => void;
  onReject: (quoteId: string) => void;
}

export function QuotesList({ quotesForRequests, onAccept, onReject }: QuotesListProps) {
  if (quotesForRequests.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-gray-600">No tienes cotizaciones pendientes</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {quotesForRequests.map(({ request, quotes }) => (
        <div key={request.id}>
          <div className="mb-4">
            <h3 className="text-lg mb-1">{request.title}</h3>
            <p className="text-sm text-gray-600">{quotes.length} cotizacion(es) recibida(s)</p>
          </div>
          
          <div className="grid gap-4">
            {quotes.map(quote => (
              <Card key={quote.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{quote.professionalName}</CardTitle>
                      <CardDescription>{quote.serviceType}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl text-blue-600">€{quote.price}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{quote.message}</p>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      Enviada: {new Date(quote.createdAt).toLocaleDateString('es-ES')}
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        onClick={() => onReject(quote.id)}
                        className="gap-2"
                      >
                        <X className="h-4 w-4" />
                        Rechazar
                      </Button>
                      <Button 
                        onClick={() => onAccept(quote.id)}
                        className="gap-2"
                      >
                        <Check className="h-4 w-4" />
                        Aceptar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
