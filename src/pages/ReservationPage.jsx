import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';

export default function ReservationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userForm, setUserForm] = useState({ fullName: '', email: '', phone: '' });

  useEffect(() => {
    supabase.from('events').select('title').eq('id', id).single().then(({ data }) => setEvent(data));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Write row to Reservations Table
      const { data: reservation, error: resError } = await supabase
        .from('reservations')
        .insert([{ event_id: id, full_name: userForm.fullName, email: userForm.email, phone: userForm.phone }])
        .select()
        .single();

      if (resError) throw resError;

      // Generate a human-readable custom ticket code format
      const uniqueCode = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;

      // Structure our QR-readable information object
      const qrPayload = JSON.stringify({
        ticketCode: uniqueCode,
        eventId: id,
        name: userForm.fullName,
        email: userForm.email
      });

      // 2. Build and Insert row to Tickets Table
      const { data: ticket, error: ticketError } = await supabase
        .from('tickets')
        .insert([{ reservation_id: reservation.id, ticket_code: uniqueCode, qr_data: qrPayload }])
        .select()
        .single();

      if (ticketError) throw ticketError;

      // 3. Complete checkout. Forward browser to ticket portal
      navigate(`/tickets/${ticket.id}`);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-md my-12 border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-900 mb-1">Confirm Attendance</h2>
      <p className="text-slate-500 mb-6 text-sm">Reserving for: <span className="font-semibold text-slate-700">{event?.title}</span></p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name</label>
          <input type="text" required value={userForm.fullName} onChange={(e) => setUserForm({ ...userForm, fullName: e.target.value })} className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-500" placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Email Address</label>
          <input type="email" required value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-500" placeholder="john@example.com" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Phone Number</label>
          <input type="tel" value={userForm.phone} onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })} className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-500" placeholder="+234..." />
        </div>

        <button type="submit" disabled={loading} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl transition disabled:bg-slate-300 shadow-md">
          {loading ? 'Securing Seat...' : '🎟️ Get My Ticket'}
        </button>
      </form>
    </div>
  );
};