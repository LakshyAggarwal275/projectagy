import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskStore } from '@/stores/taskStore';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Clock, MapPin, Heart } from 'lucide-react';

const CATEGORIES = [
  { id: 'Study', icon: '📚' },
  { id: 'Printing', icon: '🖨️' },
  { id: 'Shopping', icon: '🛍️' },
  { id: 'Pickup', icon: '📦' },
  { id: 'Delivery', icon: '🚶' },
  { id: 'Essential', icon: '💊' },
];

export default function PostTask() {
  const navigate = useNavigate();
  const { addTask } = useTaskStore();
  const { user } = useAuthStore();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Pickup',
    pickup_location: '',
    drop_location: '',
    estimated_minutes: 20,
    reward: 30,
    urgency: 'Now'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const taskId = addTask({
      ...formData,
      requester_id: user?.id || 'unknown',
      zone_id: 'zone-1'
    });
    navigate(`/task/${taskId}`);
  };

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="-ml-2">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-bold">Post a Task</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">What do you need help with?</label>
            <Input 
              required
              placeholder="e.g. Pick up my printed notes" 
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map(cat => (
                <div 
                  key={cat.id}
                  onClick={() => setFormData({...formData, category: cat.id})}
                  className={`border rounded-lg p-2 text-center text-sm cursor-pointer transition-colors ${formData.category === cat.id ? 'bg-primary/10 border-primary text-primary font-medium' : 'hover:bg-muted'}`}
                >
                  <div className="text-lg mb-1">{cat.icon}</div>
                  {cat.id}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                required
                className="pl-9" 
                placeholder="Pickup location" 
                value={formData.pickup_location}
                onChange={e => setFormData({...formData, pickup_location: e.target.value})}
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-primary" />
              <Input 
                required
                className="pl-9" 
                placeholder="Drop-off location" 
                value={formData.drop_location}
                onChange={e => setFormData({...formData, drop_location: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Estimated Time</label>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {[5, 10, 15, 20, 30].map(mins => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setFormData({...formData, estimated_minutes: mins})}
                  className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm border ${formData.estimated_minutes === mins ? 'bg-slate-900 text-white border-slate-900' : 'bg-background hover:bg-muted'}`}
                >
                  {mins} min
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-1 flex items-center">
              <Clock className="w-3 h-3 mr-1" /> 20Min is designed for short tasks.
            </p>
          </div>

          <div>
            <label className="text-sm font-medium mb-1 block">Reward</label>
            <div className="grid grid-cols-4 gap-2">
              {[20, 30, 50].map(amount => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => setFormData({...formData, reward: amount})}
                  className={`py-2 rounded-md text-sm border font-medium ${formData.reward === amount ? 'bg-primary/10 border-primary text-primary' : 'bg-background hover:bg-muted'}`}
                >
                  ₹{amount}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setFormData({...formData, reward: 0})}
                className={`py-2 rounded-md text-sm border font-medium flex items-center justify-center gap-1 ${formData.reward === 0 ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-background hover:bg-muted'}`}
              >
                <Heart className="w-3 h-3" /> Help
              </button>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 p-4 rounded-lg text-sm text-primary">
          <p className="font-medium mb-1">Task Visibility</p>
          <p className="opacity-90">This task will only be visible to verified people in your <strong>Campus Zone</strong>.</p>
        </div>

        <Button type="submit" className="w-full h-12 text-base font-semibold shadow-md">
          Post Task
        </Button>
      </form>
    </div>
  );
}
