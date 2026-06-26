import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { supabase } from '../services/supabase';

export default function TicketPage() {
  const { ticketId } = useParams();
  const [ticketDetails, setTicketDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTicketData = async () => {
      try {
        setLoading(true);
        // Using PostgreSQL join logic syntax inside Supabase clients
        const { data, error } = await supabase
          .from('tickets')
          .select(`
            ticket_code,
            qr_data,
            reservations (
              full_name,
              email,
              phone,
              events (
                title,
                location,
                date,
                time
              )
            )
          `)
          .eq('id', ticketId)
          .single();

        if (error) throw error;
        setTicketDetails(data);
      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTicketData();
  }, [ticketId]);

  if (loading) return <div className="text-center py-12 text-slate-500">Generating Digital Pass...</div>;
  if (!ticketDetails) return <div className="text-center py-12 text-rose-500">Ticket context record unavailable.</div>;

  const res = ticketDetails.reservations;
  const evt = res.events;

  return (
    <div className="max-w-md mx-auto p-6 my-10">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 text-center">
        <div className="bg-slate-950 text-white p-6">
          <span className="text-xs bg-emerald-500 text-slate-950 font-bold px-3 py-1 rounded-full uppercase tracking-wider">Verified Admission Pass</span>
          <h2 className="text-xl font-bold mt-3 line-clamp-1">{evt.title}</h2>
          <p className="text-slate-400 text-xs mt-1">📍 {evt.location} — {new Date(evt.date).toLocaleDateString()}</p>
        </div>

        <div className="p-6 flex flex-col items-center">
          {/* Dynamic QR Generator Component */}
          <div className="bg-slate-5 p-4 rounded-2xl border mb-6 shadow-inner">
            <QRCodeSVG value={ticketDetails.qr_data || ''} size={180} includeMargin={true} />
          </div>

          <div className="w-full text-left space-y-3 border-t border-dashed pt-4 border-slate-200">
            <div className="flex justify-between"><span className="text-xs text-slate-400 font-medium uppercase">Ticket Code</span><span className="font-mono text-sm font-bold text-slate-900">{ticketDetails.ticket_code}</span></div>
            <div className="flex justify-between"><span className="text-xs text-slate-400 font-medium uppercase">Attendee</span><span className="text-sm font-semibold text-slate-800">{res.full_name}</span></div>
            <div className="flex justify-between"><span className="text-xs text-slate-400 font-medium uppercase">Email</span><span className="text-sm text-slate-600 font-medium">{res.email}</span></div>
            <div className="flex justify-between"><span className="text-xs text-slate-400 font-medium uppercase">Entry Time</span><span className="text-sm text-slate-600 font-medium">{evt.time}</span></div>
          </div>
        </div>

        <div className="bg-slate-50 text-xs text-slate-400 p-4 border-t font-medium text-center">
          Present this layout structure scan code on entry gate inspection points.
        </div>
      </div>
    </div>
  );
}