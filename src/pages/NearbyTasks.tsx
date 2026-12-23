import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskStore } from '@/stores/taskStore';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Star, Heart, ArrowLeft } from 'lucide-react';

export default function NearbyTasks() {
  const navigate = useNavigate();
  const { tasks } = useTaskStore();
  const { user } = useAuthStore();
  const [filter, setFilter] = useState('All');

  const openTasks = tasks.filter(t => t.status === 'OPEN' && t.requester_id !== user?.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate('/home')} className="-ml-2">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold">Nearby Tasks</h1>
      </div>

      {/* Map Placeholder */}
      <div className="bg-slate-100 rounded-xl h-48 w-full border relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
        <div className="text-center z-10">
          <MapPin className="w-8 h-8 text-primary mx-auto mb-2 opacity-80" />
          <p className="text-sm font-medium text-slate-600">Showing tasks in {user?.community}</p>
        </div>
        {/* Mock markers */}
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary rounded-full shadow-lg border-2 border-white animate-pulse"></div>
        <div className="absolute top-2/3 left-1/3 w-3 h-3 bg-primary rounded-full shadow-lg border-2 border-white"></div>
        <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-blue-500 rounded-full shadow-lg border-2 border-white"></div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['All', 'Paid', 'Just Help', 'Urgent'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm border font-medium ${filter === f ? 'bg-slate-900 text-white border-slate-900' : 'bg-background hover:bg-muted'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {openTasks.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground">
            <p>No open tasks nearby.</p>
          </div>
        ) : (
          openTasks.map(task => (
            <Card key={task.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{task.category === 'Printing' ? '🖨️' : task.category === 'Pickup' ? '📦' : '🚶'}</span>
                      <h3 className="font-semibold">{task.title}</h3>
                    </div>
                    {task.reward > 0 ? (
                      <Badge className="bg-primary text-primary-foreground font-bold">₹{task.reward}</Badge>
                    ) : (
                      <Badge variant="outline" className="text-rose-500 border-rose-200 bg-rose-50 flex items-center gap-1">
                        <Heart className="w-3 h-3" /> Help
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {task.distance}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> ~{task.estimated_minutes} min
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t pt-3 mt-1">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center text-[10px] font-bold">
                        {task.requester_name.charAt(0)}
                      </div>
                      <div className="text-xs">
                        <div className="font-medium">{task.requester_name}</div>
                        <div className="text-yellow-500 flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-current" /> {task.requester_trust}
                        </div>
                      </div>
                    </div>
                    <Button size="sm" onClick={() => navigate(`/task/${task.id}`)}>
                      View Task
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
