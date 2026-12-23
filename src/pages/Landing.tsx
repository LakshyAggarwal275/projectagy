import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Clock, ShieldCheck, MapPin, Heart } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg font-bold text-xl leading-none">20</div>
          <span className="font-bold text-2xl tracking-tight">20Min</span>
        </div>
        <div className="flex gap-3">
          <Link to="/login">
            <Button variant="ghost" className="font-medium">Log in</Button>
          </Link>
          <Link to="/signup">
            <Button className="font-medium shadow-sm">Sign up</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center">
        {/* Hero */}
        <section className="w-full px-6 py-20 md:py-32 text-center max-w-4xl mx-auto flex flex-col items-center">
          <Badge className="mb-6 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 px-3 py-1">
            Trusted Hyperlocal Micro-Help Network
          </Badge>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-slate-900 leading-[1.1]">
            Your <span className="text-primary">20 minutes</span> can help someone nearby.
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            20Min connects people who need small tasks done with trusted people who are already nearby. Real help in real-time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/signup" className="w-full sm:w-auto">
              <Button size="lg" className="w-full h-14 px-8 text-lg shadow-lg hover:shadow-xl transition-all">
                I Need Help
              </Button>
            </Link>
            <Link to="/signup" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full h-14 px-8 text-lg border-2">
                I Have 20 Minutes
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="w-full bg-slate-50 py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">How it works</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">Not for generic freelancing. Built for hyper-local, immediate micro-tasks within your trusted community.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Micro-Zones</h3>
                <p className="text-slate-600">Connect with people inside your specific college campus, hospital, or office complex.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Under 20 Minutes</h3>
                <p className="text-slate-600">Only tasks that take less than 20 minutes to complete. Perfect for a quick break.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Trusted Network</h3>
                <p className="text-slate-600">Everyone is verified. Earn Help Credits and build a high Trust Score in your community.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="w-full py-20 px-6 max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold">Small Tasks. Big Impact.</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 text-green-700 p-1 rounded-full"><Heart className="w-4 h-4" /></div>
                  <div>
                    <h4 className="font-bold">Collect study material</h4>
                    <p className="text-sm text-slate-600">Ask a junior to grab notes from the library.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 text-green-700 p-1 rounded-full"><Heart className="w-4 h-4" /></div>
                  <div>
                    <h4 className="font-bold">Print a document</h4>
                    <p className="text-sm text-slate-600">Someone is already at the print shop? Pay them ₹20 to print yours.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 bg-green-100 text-green-700 p-1 rounded-full"><Heart className="w-4 h-4" /></div>
                  <div>
                    <h4 className="font-bold">Deliver a forgotten item</h4>
                    <p className="text-sm text-slate-600">Forgot your ID? A colleague can bring it down.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="flex-1 bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6">Live in Campus Zone</h3>
                
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur border border-white/10 p-4 rounded-xl">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">Print assignment</span>
                      <span className="text-green-400 font-bold">₹30</span>
                    </div>
                    <div className="text-xs text-slate-400">Priya • 350m away • ~10 min</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur border border-white/10 p-4 rounded-xl">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">Pick up notebook</span>
                      <span className="text-primary font-bold flex items-center gap-1"><Heart className="w-3 h-3"/> Help</span>
                    </div>
                    <div className="text-xs text-slate-400">Arjun • 800m away • ~15 min</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 text-center text-slate-500 text-sm">
        <p>© 2026 20Min. Trusted Hyperlocal Micro-Help Network.</p>
      </footer>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
      {children}
    </div>
  )
}
