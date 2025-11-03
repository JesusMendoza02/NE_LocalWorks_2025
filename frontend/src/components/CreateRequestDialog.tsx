import { useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import type { Request } from '../App';

interface CreateRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateRequest: (request: Request) => void;
  userId: string;
  userName: string;
}

export function CreateRequestDialog({ 
  open, 
  onOpenChange, 
  onCreateRequest,
  userId,
  userName 
}: CreateRequestDialogProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newRequest: Request = {
      id: Date.now().toString(),
      clientId: userId,
      clientName: userName,
      title,
      description,
      category,
      location,
      status: 'open',
      createdAt: new Date().toISOString()
    };

    onCreateRequest(newRequest);
    
    // Reset form
    setTitle('');
    setDescription('');
    setCategory('');
    setLocation('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Crear Nueva Solicitud</DialogTitle>
          <DialogDescription>
            Describe el trabajo que necesitas y recibe cotizaciones de profesionales
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Título</Label>
            <Input
              id="title"
              placeholder="Ej: Pintar casa completa"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="category">Categoría</Label>
            <Select value={category} onValueChange={setCategory} required>
              <SelectTrigger id="category">
                <SelectValue placeholder="Selecciona una categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pintura">Pintura</SelectItem>
                <SelectItem value="Plomería">Plomería</SelectItem>
                <SelectItem value="Electricidad">Electricidad</SelectItem>
                <SelectItem value="Carpintería">Carpintería</SelectItem>
                <SelectItem value="Limpieza">Limpieza</SelectItem>
                <SelectItem value="Jardinería">Jardinería</SelectItem>
                <SelectItem value="Construcción">Construcción</SelectItem>
                <SelectItem value="Mudanzas">Mudanzas</SelectItem>
                <SelectItem value="Reparaciones">Reparaciones</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="location">Ubicación</Label>
            <Input
              id="location"
              placeholder="Ej: Madrid Centro"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              placeholder="Describe en detalle el trabajo que necesitas..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              Publicar Solicitud
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
