import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bell, Monitor } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
          Rockwood City
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 leading-relaxed mb-12">
          <span className="text-slate-200 font-medium">
            Active 911 Real-Time Dashboard
          </span>
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/active911">
            <Button size="lg" className="text-lg px-8 py-6 flex items-center gap-3">
              <Bell className="w-6 h-6" />
              Interactive Dashboard
            </Button>
          </Link>
          <Link to="/signage">
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 flex items-center gap-3">
              <Monitor className="w-6 h-6" />
              Signage Display
            </Button>
          </Link>
        </div>
        <div className="mt-8 text-slate-400 text-sm space-y-2">
          <p>Real-time emergency incident monitoring powered by Active 911</p>
          <p className="text-slate-500">
            Use <strong className="text-slate-400">/signage</strong> for OptiSign digital displays
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
