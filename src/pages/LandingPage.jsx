// src/pages/LandingPage.jsx
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-slate-900 to-slate-800 text-white min-h-[80vh]">
      <span className="bg-emerald-500/10 text-emerald-400 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide mb-4">
        Introducing EventHub
      </span>
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight mb-6">
        Find, Create, and Reserve Tickets Easily
      </h1>
      <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10">
        Skip the queue lines. Secure your passes to the best tech tech conferences, concerts, and workshops with instant QR code delivery.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/events" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-lg transition transform hover:-translate-y-0.5">
          🔍 Discover Events
        </Link>
        <Link to="/events/create" className="bg-slate-800 hover:bg-slate-700 text-white font-semibold border border-slate-700 px-8 py-3.5 rounded-xl transition transform hover:-translate-y-0.5">
          + Organize an Event
        </Link>
      </div>
    </div>
  );
}