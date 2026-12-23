import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { useTaskStore } from '@/stores/taskStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, Plus, Navigation } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  const navigate = useNavigate();
  const { user, setAvailability } = useAuthStore();
  const { tasks, activeTask } = useTaskStore();
  
  const [timeLeft, setTimeLeft] = useState('20:00');
  
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.isAvailable && user.availabilityEndTime) {
      const interval = setInterval(() => {
        const now = new Date();
        const end = new Date(user.availabilityEndTime!);
        const diff = end.getTime() - now.getTime();
        
        if (diff <= 0) {
          setAvailability(false);
          setTimeLeft('00:00');
        } else {
          const minutes = Math.floor(diff / 60000);
          const seconds = Math.floor((diff % 60000) / 1000);
          setTimeLeft(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [user, navigate, setAvailability]);

  if (!user) return null;

  const toggleAvailability = () => {
    setAvailability(!user.isAvailable);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold">Good morning, {user.name.split(' ')[0]} 👋</h1>
        <p className="text-muted-foreground flex items-center mt-1">
          <MapPin className="w-4 h-4 mr-1 text-primary" />
          You're in: <span className="font-medium text-foreground ml-1">{user.community}</span>
        </p>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          className="h-auto py-4 flex flex-col gap-2 bg-slate-900 text-white hover:bg-slate-800"
          onClick={() => navigate('/post-task')}
        >
          <Plus className="w-6 h-6" />
          <div className="text-left">
            <div className="font-semibold text-sm">Need something done?</div>
            <div className="text-xs text-slate-300">Post a Task</div>
          </div>
        </Button>

        <Button 
          variant={user.isAvailable ? "outline" : "default"}
          className={cn("h-auto py-4 flex flex-col gap-2", user.isAvailable ? "border-primary text-primary hover:text-primary hover:bg-primary/5" : "")}
          onClick={toggleAvailability}
        >
          {user.isAvailable ? (
            <>
              <div className="relative flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-primary items-center justify-center">
                  <Navigation className="w-3 h-3 text-white" />
                </span>
              </div>
              <div className="text-center">
                <div className="font-semibold text-sm">Available</div>
                <div className="text-xs opacity-80">{timeLeft} remaining</div>
              </div>
            </>
          ) : (
            <>
              <Clock className="w-6 h-6" />
              <div className="text-center">
                <div className="font-semibold text-sm">Have 20 Minutes?</div>
                <div className="text-xs opacity-80">Become a Helper</div>
              </div>
            </>
          )}
        </Button>
      </div>

      {/* Active Task */}
      {activeTask && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold flex items-center justify-between">
            Your Active Task
            <Badge variant="secondary" className="bg-primary/20 text-primary">{activeTask.status}</Badge>
          </h2>
          <Card 
            className="border-primary/20 bg-primary/5 cursor-pointer hover:bg-primary/10 transition-colors"
            onClick={() => navigate(`/task/${activeTask.id}`)}
          >
            <CardHeader className="py-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-base">{activeTask.title}</CardTitle>
                  <CardDescription className="mt-1">{activeTask.pickup_location}</CardDescription>
                </div>
                {activeTask.reward > 0 ? (
                  <Badge variant="secondary">₹{activeTask.reward}</Badge>
                ) : (
                  <Badge variant="outline" className="text-primary border-primary">Just Help ❤️</Badge>
                )}
              </div>
            </CardHeader>
          </Card>
        </div>
      )}

      {/* Nearby Tasks preview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Nearby Tasks</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/nearby-tasks')} className="text-primary">
            View All
          </Button>
        </div>
        
        <div className="space-y-3">
          {tasks.filter(t => t.status === 'OPEN').slice(0, 3).map((task) => (
            <Card key={task.id} className="cursor-pointer hover:border-primary/50 transition-colors" onClick={() => navigate(`/task/${task.id}`)}>
              <CardContent className="p-4 flex gap-4 items-center">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0 text-xl">
                  {task.category === 'Printing' ? '🖨️' : task.category === 'Pickup' ? '📦' : '🚶'}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm truncate">{task.title}</h3>
                  <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-2">
                    <span>{task.distance} away</span>
                    <span>•</span>
                    <span>~{task.estimated_minutes} min</span>
                  </div>
                </div>
                <div className="flex-shrink-0 text-right">
                  {task.reward > 0 ? (
                    <div className="font-semibold text-sm">₹{task.reward}</div>
                  ) : (
                    <div className="font-semibold text-sm text-primary">❤️</div>
                  )}
                  <div className="text-[10px] text-muted-foreground mt-0.5">{task.urgency}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
