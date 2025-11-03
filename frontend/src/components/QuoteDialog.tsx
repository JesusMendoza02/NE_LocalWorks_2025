import { useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import type { Request, Quote } from '../App';

interface QuoteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  request: Request;
  professionalId: string;
  professionalName: string;
  serviceType: string;
  onSendQuote: (quote: Quote) => void;
}

export function QuoteDialog({ 
  open, 
  onOpenChange, 
  request,
  professionalId,
  professionalName,
  serviceType,
  onSendQuote 
}: QuoteDialogProps) {
  const [price, setPrice] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newQuote: Quote = {
      id: Date.now().toString(),
      requestId: request.id,
      professionalId,
      professionalName,
      serviceType,
      price: parseFloat(price),
      message,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    onSendQuote(newQuote);
    
    // Reset form
    setPrice('');
    setMessage('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Enviar Cotización</DialogTitle>
          <DialogDescription>
            Solicitud: {request.title}
          </DialogDescription>
        </DialogHeader>
        
        <div className="bg-gray-50 p-4 rounded-md mb-4">
          <h4 className="mb-2">Detalles de la solicitud:</h4>
          <p className="text-sm text-gray-600 mb-2">{request.description}</p>
          <div className="text-sm text-gray-500">
            Cliente: {request.clientName} • Ubicación: {request.location}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="price">Precio (€)</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="Ej: 1500"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="message">Mensaje para el cliente</Label>
            <Textarea
              id="message"
              placeholder="Describe tu experiencia, disponibilidad y cualquier detalle importante..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              Enviar Cotización
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
