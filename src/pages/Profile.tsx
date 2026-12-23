import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, ShieldCheck, LogOut, Heart, CheckCircle2, History } from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  if (!user) {
    navigate('/');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>

      <div className="flex flex-col items-center text-center space-y-3">
        <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center text-4xl font-bold border-4 border-white shadow-md">
          {user.name.charAt(0)}
        </div>
        <div>
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-muted-foreground text-sm">{user.email}</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-primary/20 text-primary border-transparent hover:bg-primary/30">
            <ShieldCheck className="w-3 h-3 mr-1" /> Verified Member
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center text-yellow-500 mb-1">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div className="text-2xl font-bold">{user.trust_score.toFixed(1)}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Trust Score</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center text-primary mb-1">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div className="text-2xl font-bold">{user.help_credits}</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Help Credits</div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Stats</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span className="font-medium">Tasks Completed</span>
            </div>
            <span className="font-bold">42</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <History className="w-5 h-5 text-blue-500" />
              <span className="font-medium">Completion Rate</span>
            </div>
            <span className="font-bold">98%</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Verifications</h3>
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Phone Number</span>
              {user.verification_status.phone ? <ShieldCheck className="w-5 h-5 text-primary" /> : <div className="w-5 h-5 border rounded-full"></div>}
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Community ({user.community})</span>
              {user.verification_status.community ? <ShieldCheck className="w-5 h-5 text-primary" /> : <div className="w-5 h-5 border rounded-full"></div>}
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Identity</span>
              {user.verification_status.identity ? <ShieldCheck className="w-5 h-5 text-primary" /> : <div className="w-5 h-5 border rounded-full"></div>}
            </div>
          </CardContent>
        </Card>
      </div>

      <Button variant="outline" className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/20" onClick={handleLogout}>
        <LogOut className="w-4 h-4 mr-2" /> Log Out
      </Button>
    </div>
  );
}
