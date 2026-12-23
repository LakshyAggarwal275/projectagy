import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [email, setEmail] = useState('');
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    login({ email });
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
        <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
        <p className="text-muted-foreground">Log in to continue helping others.</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4 mb-8">
        <div>
          <label className="text-sm font-medium mb-1 block">Email</label>
          <Input 
            type="email" 
            placeholder="you@example.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Password</label>
          <Input 
            type="password" 
            placeholder="••••••••" 
            required 
          />
        </div>
        
        <Button type="submit" className="w-full h-12 text-base font-semibold">
          Log in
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
        Don't have an account? <Link to="/signup" className="text-primary font-semibold">Sign up</Link>
      </p>
    </div>
  );
}
