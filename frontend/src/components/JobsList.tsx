import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { MessageSquare, CheckCircle } from 'lucide-react';
import type { Job } from '../App';

interface JobsListProps {
  jobs: Job[];
  userType: 'client' | 'professional';
  onMarkCompleted?: (jobId: string) => void;
  onOpenChat: (job: Job) => void;
}

export function JobsList({ jobs, userType, onMarkCompleted, onOpenChat }: JobsListProps) {
  if (jobs.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-gray-600">No tienes trabajos activos</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {jobs.map(job => (
        <Card key={job.id}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>{job.title}</CardTitle>
                <CardDescription>ID: {job.id}</CardDescription>
              </div>
              <Badge variant={
                job.status === 'pending' ? 'secondary' :
                job.status === 'in-progress' ? 'default' :
                'outline'
              }>
                {job.status === 'pending' ? 'Pendiente' :
                 job.status === 'in-progress' ? 'En curso' :
                 'Completado'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {job.startDate && (
                <div className="text-sm">
                  <span className="text-gray-500">Inicio:</span>
                  <span className="ml-2">{new Date(job.startDate).toLocaleDateString('es-ES')}</span>
                </div>
              )}
              {job.completionDate && (
                <div className="text-sm">
                  <span className="text-gray-500">Finalización:</span>
                  <span className="ml-2">{new Date(job.completionDate).toLocaleDateString('es-ES')}</span>
                </div>
              )}
              
              <div className="flex gap-2 pt-2">
                <Button 
                  variant="outline" 
                  onClick={() => onOpenChat(job)}
                  className="gap-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  Chat
                </Button>
                
                {userType === 'professional' && job.status === 'in-progress' && onMarkCompleted && (
                  <Button 
                    onClick={() => onMarkCompleted(job.id)}
                    className="gap-2"
                  >
                    <CheckCircle className="h-4 w-4" />
                    Marcar como Completado
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
