// src/pages/CreateEventPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';

export default function CreateEventPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    date: '',
    time: '',
    capacity: '',
    banner_url: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('events')
        .insert([
          {
            title: formData.title,
            description: formData.description,
            location: formData.location,
            date: formData.date,
            time: formData.time,
            capacity: parseInt(formData.capacity),
            banner_url: formData.banner_url || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800' // Default fallback image
          }
        ])
        .select();

      if (error) throw error;

      // Automatically send the user to the events list page after successful creation
      navigate('/events');
    } catch (error) {
      alert('Error creating event: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md my-10">
      <h2 className="text-3xl font-bold text-slate-900 mb-6">➕ Create a New Event</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Event Title *</label>
          <input type="text" name="title" required value={formData.title} onChange={handleChange} className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. React Conference 2026" />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
          <textarea name="description" rows="4" value={formData.description} onChange={handleChange} className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Tell people what your event is about..."></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Location *</label>
            <input type="text" name="location" required value={formData.location} onChange={handleChange} className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. Lagos, Nigeria" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Total Capacity *</label>
            <input type="number" name="capacity" required min="1" value={formData.capacity} onChange={handleChange} className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. 150" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Date *</label>
            <input type="date" name="date" required value={formData.date} onChange={handleChange} className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Time *</label>
            <input type="text" name="time" required value={formData.time} onChange={handleChange} className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. 10:00 AM" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Banner Image URL</label>
          <input type="url" name="banner_url" value={formData.banner_url} onChange={handleChange} className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="https://example.com/image.jpg" />
        </div>

        <button type="submit" disabled={loading} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition disabled:bg-slate-300">
          {loading ? 'Creating Event...' : '🚀 Publish Event'}
        </button>
      </form>
    </div>
  );
}