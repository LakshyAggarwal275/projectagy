import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, MapPin, PlusCircle, User, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/stores/authStore';

export function Layout() {
  const location = useLocation();
  const { user } = useAuthStore();

  const navItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: MapPin, label: 'Nearby', path: '/nearby-tasks' },
    { icon: PlusCircle, label: 'Post Task', path: '/post-task' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  if (!user) {
    return <Outlet />; // Let App handle redirection or just render outlet (which might redirect)
  }

  return (
    <div className="flex h-screen bg-muted/30">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r bg-background px-4 py-6">
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="bg-primary text-primary-foreground p-1 rounded-md font-bold text-xl">20</div>
          <span className="font-bold text-xl tracking-tight">20Min</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                  isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto pt-4 border-t">
          <Link to="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:text-destructive transition-all">
            <ShieldAlert className="h-5 w-5" />
            Safety & Emergency
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-16 md:pb-0 relative">
        <div className="md:max-w-3xl md:mx-auto min-h-full bg-background border-x md:shadow-sm">
          {/* Topbar for mobile */}
          <header className="md:hidden sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4">
            <div className="bg-primary text-primary-foreground p-1 rounded-md font-bold text-lg">20</div>
            <span className="font-bold text-lg tracking-tight">20Min</span>
            <div className="ml-auto flex items-center gap-2">
              <div className="text-xs font-medium bg-muted px-2 py-1 rounded-full flex items-center gap-1">
                <MapPin className="w-3 h-3 text-primary" />
                {user.community}
              </div>
            </div>
          </header>
          
          <div className="p-4 md:p-6">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-20 flex h-16 items-center justify-around border-t bg-background px-2 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center gap-1 w-full h-full text-xs font-medium transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div className={cn("p-1.5 rounded-full transition-colors", isActive ? "bg-primary/10" : "")}>
                <item.icon className={cn("h-5 w-5", isActive ? "fill-primary/20" : "")} />
              </div>
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </div>
  );
}
