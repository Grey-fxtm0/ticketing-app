import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../services/supabase';

export default function EventDetailsPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [availableSpots, setAvailableSpots] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEventAndReservations = async () => {
      try {
        setLoading(true);
        // 1. Fetch Event Details
        const eventRes = await supabase.from('events').select('*').eq('id', id).single();
        if (eventRes.error) throw eventRes.error;
        setEvent(eventRes.data);

        // 2. Fetch Reservations to compute remaining capacity
        const countRes = await supabase.from('reservations').select('id', { count: 'exact' }).eq('event_id', id);
        if (countRes.error) throw countRes.error;

        const reservedCount = countRes.count || 0;
        setAvailableSpots(eventRes.data.capacity - reservedCount);
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEventAndReservations();
  }, [id]);

  if (loading) return <div className="text-center py-12 text-slate-500">Loading details...</div>;
  if (!event) return <div className="text-center py-12 text-rose-500 font-medium">Event not found.</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 my-6">
      <img src={event.banner_url || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800'} alt={event.title} className="w-full h-80 object-cover rounded-2xl shadow-sm mb-6" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          <h1 className="text-4xl font-extrabold text-slate-900">{event.title}</h1>
          <p className="text-slate-600 whitespace-pre-line text-lg">{event.description}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 h-fit space-y-4">
          <div className="text-sm font-semibold space-y-2 text-slate-700">
            <p>📍 Location: <span className="font-normal text-slate-600">{event.location}</span></p>
            <p>📅 Date: <span className="font-normal text-slate-600">{new Date(event.date).toLocaleDateString()}</span></p>
            <p>⏰ Time: <span className="font-normal text-slate-600">{event.time}</span></p>
            <hr className="my-2 border-slate-100" />
            <p>🎟️ Total Slots: <span className="font-normal text-slate-600">{event.capacity}</span></p>
            <p>🟢 Available Spots: <span className={`font-bold ${availableSpots > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>{availableSpots} left</span></p>
          </div>

          {availableSpots > 0 ? (
            <Link to={`/events/${event.id}/reserve`} className="block text-center w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition shadow-md shadow-emerald-500/10">
              Reserve a Spot
            </Link>
          ) : (
            <button disabled className="w-full bg-slate-200 text-slate-400 font-bold py-3 rounded-xl cursor-not-allowed">
              Sold Out
            </button>
          )}
        </div>
      </div>
    </div>
  );
};