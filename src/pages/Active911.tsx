import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bell, MapPin, Clock, Loader2 } from 'lucide-react';
import { format } from 'date-fns';

interface Incident {
  id: string;
  active911_id: string;
  alert_time: string;
  title: string;
  description?: string;
  priority: number;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  status: string;
  units_responding: number;
}

const Active911 = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchIncidents = async () => {
    try {
      const { data, error } = await supabase
        .from('incidents')
        .select('*')
        .eq('status', 'active')
        .order('alert_time', { ascending: false });
      if (error) throw error;
      setIncidents(data || []);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <Loader2 className="w-12 h-12 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold flex items-center gap-3 mb-8">
          <Bell className="text-red-500" />
          Active 911 Dashboard
        </h1>
        <div className="space-y-4">
          {incidents.length === 0 ? (
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="py-12 text-center">
                <p className="text-slate-400">No active incidents</p>
              </CardContent>
            </Card>
          ) : (
            incidents.map((incident) => (
              <Card key={incident.id} className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">{incident.title}</CardTitle>
                  {incident.description && (
                    <CardDescription>{incident.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {incident.address && (
                      <div className="flex items-center gap-2 text-slate-300">
                        <MapPin className="w-4 h-4" />
                        <span>{incident.address}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock className="w-4 h-4" />
                      <span>{format(new Date(incident.alert_time), 'PPpp')}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Active911;
