import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTaskStore, TaskStatus } from '@/stores/taskStore';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Star, ShieldCheck, CheckCircle2, MessageCircle, Search } from 'lucide-react';

export default function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks, acceptTask, updateTaskStatus, verifyPin } = useTaskStore();
  const { user } = useAuthStore();
  
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  
  const task = tasks.find(t => t.id === id);
  const isRequester = user?.id === task?.requester_id;
  const isHelper = user?.id === task?.helper_id;

  if (!task || !user) {
    return <div className="p-4">Task not found</div>;
  }

  const handleAccept = () => {
    if (window.confirm("By accepting, you agree to complete this legitimate local task safely. Continue?")) {
      acceptTask(task.id, user.id, user.name);
    }
  };

  const handleStatusChange = (newStatus: TaskStatus) => {
    updateTaskStatus(task.id, newStatus);
  };

  const handlePinSubmit = () => {
    if (verifyPin(task.id, pin)) {
      // PIN verified successfully
    } else {
      setError('Invalid PIN. Please ask the requester.');
    }
  };

  return (
    <div className="space-y-6 max-w-lg mx-auto pb-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="-ml-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold">Task Details</h1>
        </div>
        <Badge variant={task.status === 'COMPLETED' ? 'default' : 'secondary'} className="uppercase">
          {task.status.replace('_', ' ')}
        </Badge>
      </div>

      {/* Task Info */}
      <Card>
        <CardContent className="p-5">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-lg font-bold">{task.title}</h2>
            {task.reward > 0 ? (
              <Badge className="text-sm px-2 py-1">₹{task.reward}</Badge>
            ) : (
              <Badge variant="outline" className="text-primary border-primary">Just Help ❤️</Badge>
            )}
          </div>
          
          <p className="text-muted-foreground text-sm mb-6">{task.description}</p>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex flex-col items-center mt-1">
                <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                <div className="w-0.5 h-8 bg-slate-200 my-1"></div>
                <div className="w-2 h-2 rounded-full bg-primary"></div>
              </div>
              <div className="space-y-4 text-sm font-medium">
                <div>
                  <div className="text-muted-foreground text-xs font-normal mb-0.5">Pickup</div>
                  {task.pickup_location}
                </div>
                <div>
                  <div className="text-muted-foreground text-xs font-normal mb-0.5">Drop-off</div>
                  {task.drop_location}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User Info */}
      {task.status === 'OPEN' && !isRequester && (
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold">
                {task.requester_name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold">{task.requester_name}</div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center text-yellow-500"><Star className="w-3 h-3 fill-current mr-0.5"/> {task.requester_trust}</span>
                  <span className="flex items-center text-primary"><ShieldCheck className="w-3 h-3 mr-0.5"/> Verified</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Lifecycle / Actions */}
      <div className="mt-8">
        {task.status === 'OPEN' && (
          isRequester ? (
            <div className="text-center p-6 border rounded-xl border-dashed bg-muted/30">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-3">
                <Search className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-semibold mb-1">Finding nearby helpers...</h3>
              <p className="text-sm text-muted-foreground">We're looking for verified people in your zone who have 20 minutes to spare.</p>
            </div>
          ) : (
            <Button className="w-full h-12 text-base font-bold shadow-md" onClick={handleAccept}>
              Accept Task
            </Button>
          )
        )}

        {(task.status === 'ACCEPTED' || task.status === 'IN_PROGRESS' || task.status === 'ARRIVED') && (
          <div className="space-y-4">
            <Card className="border-primary bg-primary/5">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-primary">
                    {isRequester ? `${task.helper_name} is helping you` : `You are helping ${task.requester_name}`}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {task.status === 'ACCEPTED' && 'Ready to start'}
                    {task.status === 'IN_PROGRESS' && 'On the way'}
                    {task.status === 'ARRIVED' && 'Arrived at location'}
                  </div>
                </div>
                <Button size="icon" variant="outline" className="rounded-full bg-white">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </Button>
              </CardContent>
            </Card>

            {isHelper && task.status === 'ACCEPTED' && (
              <Button className="w-full" onClick={() => handleStatusChange('IN_PROGRESS')}>
                Start Task
              </Button>
            )}
            
            {isHelper && task.status === 'IN_PROGRESS' && (
              <Button className="w-full" onClick={() => handleStatusChange('ARRIVED')}>
                I have Arrived
              </Button>
            )}

            {isHelper && task.status === 'ARRIVED' && (
              <Button className="w-full" onClick={() => handleStatusChange('HANDOVER')}>
                Ready for Handover
              </Button>
            )}
            
            {isRequester && task.status === 'ARRIVED' && (
              <div className="text-center p-4 border rounded-lg bg-blue-50 border-blue-200">
                <p className="text-sm text-blue-800 font-medium mb-1">Helper has arrived!</p>
                <p className="text-xs text-blue-600">Please meet them at the location.</p>
              </div>
            )}
          </div>
        )}

        {task.status === 'HANDOVER' && (
          <div className="space-y-4 p-5 border rounded-xl bg-slate-50">
            <h3 className="font-semibold text-center mb-2">Task Handover</h3>
            
            {isRequester ? (
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-4">Share this PIN with your helper to complete the task.</p>
                <div className="text-4xl font-mono font-bold tracking-widest text-primary p-4 bg-white rounded-lg border shadow-sm inline-block">
                  {task.task_pin}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-center text-muted-foreground">Ask the requester for the 4-digit Task PIN.</p>
                <div className="flex gap-2">
                  <Input 
                    type="text" 
                    placeholder="Enter PIN" 
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="text-center text-lg tracking-widest font-mono"
                    maxLength={4}
                  />
                  <Button onClick={handlePinSubmit}>Verify</Button>
                </div>
                {error && <p className="text-xs text-destructive text-center">{error}</p>}
              </div>
            )}
          </div>
        )}

        {task.status === 'COMPLETED' && (
          <div className="text-center p-6 border rounded-xl bg-green-50 border-green-200 text-green-800">
            <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold mb-1">Task Completed!</h3>
            <p className="text-sm opacity-90 mb-4">
              {task.reward > 0 
                ? `₹${task.reward} has been securely released to the helper.` 
                : '10 Help Credits have been awarded!'}
            </p>
            {isRequester && (
              <Button variant="outline" className="bg-white" onClick={() => navigate('/home')}>
                Leave a Rating
              </Button>
            )}
            {isHelper && (
              <Button variant="outline" className="bg-white" onClick={() => navigate('/home')}>
                Back to Home
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
