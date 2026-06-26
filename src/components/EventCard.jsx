// src/components/EventCard.jsx
import { Link } from 'react-router-dom';

export default function EventCard({ event, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-100 flex flex-col justify-between">
      <div>
        <img 
          src={event.banner_url || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800'} 
          alt={event.title} 
          className="w-full h-48 object-cover"
        />
        <div className="p-5">
          <span className="inline-block text-xs font-semibold bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full mb-3">
            📍 {event.location}
          </span>
          <h3 className="text-xl font-bold text-slate-900 line-clamp-1 mb-2">{event.title}</h3>
          <p className="text-slate-500 text-sm line-clamp-2 mb-4">{event.description}</p>
          <div className="text-slate-600 text-xs font-medium space-y-1">
            <p>📅 {new Date(event.date).toLocaleDateString(undefined, { dateStyle: 'medium' })}</p>
            <p>⏰ {event.time}</p>
          </div>
        </div>
      </div>
      
      <div className="p-5 pt-0 flex gap-2">
        <Link 
          to={`/events/${event.id}`} 
          className="flex-1 text-center bg-slate-900 hover:bg-slate-800 text-white font-medium py-2 px-4 rounded-lg transition"
        >
          View Details
        </Link>
        <button 
          onClick={() => onDelete(event.id)}
          className="bg-rose-50 hover:bg-rose-100 text-rose-600 font-medium py-2 px-3 rounded-lg transition"
          title="Delete Event"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}