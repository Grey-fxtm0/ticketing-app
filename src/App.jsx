import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import EventsPage from './pages/EventsPage';
import EventDetailsPage from './pages/EventDetailsPage';
import CreateEventPage from './pages/CreateEventPage';
import ReservationPage from './pages/ReservationPage';
import TicketPage from './pages/TicketPage';

export default function App() {
  return (
    <Router>
      <nav className="bg-slate-900 text-white p-4 flex justify-between items-center shadow-md">
        <Link to="/" className="text-xl font-bold tracking-wider text-emerald-400">🎟️ EventHub</Link>
        <div className="space-x-6">
          <Link to="/events" className="hover:text-emerald-300 transition">Find Events</Link>
          <Link to="/events/create" className="bg-emerald-500 text-slate-900 px-4 py-2 rounded font-semibold hover:bg-emerald-400 transition">+ Create Event</Link>
        </div>
      </nav>

      <main className="min-h-screen bg-slate-50 text-slate-800">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailsPage />} />
          <Route path="/events/create" element={<CreateEventPage />} />
          <Route path="/events/:id/reserve" element={<ReservationPage />} />
          <Route path="/tickets/:ticketId" element={<TicketPage />} />
        </Routes>
      </main>
    </Router>
  );
}