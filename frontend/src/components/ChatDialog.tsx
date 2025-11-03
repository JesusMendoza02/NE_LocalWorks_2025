import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Send } from 'lucide-react';
import type { Job, Message } from '../App';

interface ChatDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  job: Job;
  currentUserId: string;
  currentUserName: string;
}

// Mock initial messages
const mockMessages: Message[] = [
  {
    id: '1',
    jobId: '1',
    senderId: '2',
    senderName: 'Juan Martínez',
    content: '¡Hola! Confirmo que puedo iniciar el trabajo la próxima semana.',
    timestamp: '2025-10-28T09:15:00Z'
  },
  {
    id: '2',
    jobId: '1',
    senderId: '1',
    senderName: 'Usuario Demo',
    content: 'Perfecto, ¿necesitas que prepare algo antes?',
    timestamp: '2025-10-28T10:30:00Z'
  },
  {
    id: '3',
    jobId: '1',
    senderId: '2',
    senderName: 'Juan Martínez',
    content: 'Sería ideal que muevas los muebles de las habitaciones que voy a pintar.',
    timestamp: '2025-10-28T11:00:00Z'
  }
];

export function ChatDialog({ 
  open, 
  onOpenChange, 
  job,
  currentUserId,
  currentUserName
}: ChatDialogProps) {
  const [messages, setMessages] = useState<Message[]>(
    mockMessages.filter(m => m.jobId === job.id)
  );
  const [newMessage, setNewMessage] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      jobId: job.id,
      senderId: currentUserId,
      senderName: currentUserName,
      content: newMessage,
      timestamp: new Date().toISOString()
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] h-[600px] flex flex-col">
        <DialogHeader>
          <DialogTitle>Chat - {job.title}</DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 flex flex-col min-h-0">
          <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  No hay mensajes aún. ¡Envía el primero!
                </div>
              ) : (
                messages.map(message => (
                  <div
                    key={message.id}
                    className={`flex ${message.senderId === currentUserId ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.senderId === currentUserId
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <div className="text-xs opacity-75 mb-1">
                        {message.senderId === currentUserId ? 'Tú' : message.senderName}
                      </div>
                      <div>{message.content}</div>
                      <div className="text-xs opacity-75 mt-1">
                        {new Date(message.timestamp).toLocaleString('es-ES', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>

          <form onSubmit={handleSendMessage} className="flex gap-2 mt-4 pt-4 border-t">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Escribe un mensaje..."
              className="flex-1"
            />
            <Button type="submit" size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
