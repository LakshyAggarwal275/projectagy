import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft } from 'lucide-react';

export default function SignUp() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    community: 'Campus Zone'
  });
  
  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    login(formData);
    navigate('/home');
  };

  const handleDemoLogin = () => {
    login({});
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex flex-col p-6 max-w-md mx-auto">
      <div className="flex items-center gap-3 mb-10 mt-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')} className="-ml-2">
          <ArrowLeft className="w-5 h-5" />
        </Button>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Join 20Min</h1>
        <p className="text-muted-foreground">Join your local trusted micro-help network.</p>
      </div>

      <form onSubmit={handleSignUp} className="space-y-4 mb-8">
        <div>
          <label className="text-sm font-medium mb-1 block">Full Name</label>
          <Input 
            placeholder="Rahul Dhaka" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required 
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Email</label>
          <Input 
            type="email" 
            placeholder="you@example.com" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required 
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Your Community / Zone</label>
          <select 
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            value={formData.community}
            onChange={(e) => setFormData({...formData, community: e.target.value})}
          >
            <option>Campus Zone</option>
            <option>Hospital Zone</option>
            <option>Tech Park</option>
            <option>Residential Society</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Password</label>
          <Input 
            type="password" 
            placeholder="••••••••" 
            required 
          />
        </div>
        
        <Button type="submit" className="w-full h-12 text-base font-semibold mt-2">
          Create Account
        </Button>
      </form>
      
      <div className="relative mb-8">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">Hackathon Demo</span>
        </div>
      </div>

      <Button variant="outline" className="w-full h-12 text-base font-semibold border-primary text-primary" onClick={handleDemoLogin}>
        Quick Demo Login
      </Button>

      <p className="text-center text-sm text-muted-foreground mt-auto pt-8">
        Already have an account? <Link to="/login" className="text-primary font-semibold">Log in</Link>
      </p>
    </div>
  );
}
