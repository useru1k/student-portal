import React, { useState } from 'react';
import { AlarmClockPlus, Trash2Icon, Edit3Icon, CalendarDays, Plus, Clock, X } from 'lucide-react';

const initialEventsData = [
  {
    id: 1,
    title: 'Web Development Test-I',
    date: 'October 20, 2024',
    time: '10:00 AM - 2:00 PM',
  },
  {
    id: 2,
    title: 'Data Science Exit Test-II',
    date: 'October 25, 2024',
    time: '3:00 PM - 4:30 PM',
  },
  {
    id: 3,
    title: 'CTF',
    date: 'November 1, 2024',
    time: '11:00 AM - 1:00 PM',
  },
  
  // Add more events here as needed
];

const A_UpcomingEvents = () => {
  const [events, setEvents] = useState(initialEventsData);
  const [newEvent, setNewEvent] = useState({ title: '', date: '', time: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [editEventId, setEditEventId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent({ ...newEvent, [name]: value });
  };

  const handleAddEvent = () => {
    if (isEditing) {
      setEvents(events.map(event => 
        event.id === editEventId ? { ...event, ...newEvent } : event
      ));
      setIsEditing(false);
    } else {
      setEvents([...events, { id: Date.now(), ...newEvent }]);
    }
    setNewEvent({ title: '', date: '', time: '' });
    setIsModalOpen(false);
  };

  const handleEditEvent = (event) => {
    setNewEvent(event);
    setEditEventId(event.id);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDeleteEvent = (id) => {
    setEvents(events.filter(event => event.id !== id));
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <CalendarDays className="w-5 h-5 text-amber-400" />
            Event Scheduler
          </h2>
          <p className="text-xs text-slate-400">Manage upcoming tests, exams, and competitions</p>
        </div>

        <button
          onClick={() => {
            setNewEvent({ title: '', date: '', time: '' });
            setIsEditing(false);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 text-white text-xs font-bold shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all"
        >
          <Plus className="w-4 h-4" /> Schedule Event
        </button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-white">
                {isEditing ? 'Edit Event' : 'Schedule New Event'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-300 transition-colors">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Event Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Web Development Test-I"
                  value={newEvent.title}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-slate-950 border border-white/10 text-slate-200 text-sm rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none placeholder-slate-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Date</label>
                <input
                  type="date"
                  name="date"
                  value={newEvent.date}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-slate-950 border border-white/10 text-slate-200 text-sm rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">Time</label>
                <input
                  type="time"
                  name="time"
                  value={newEvent.time}
                  onChange={handleInputChange}
                  className="w-full p-3 bg-slate-950 border border-white/10 text-slate-200 text-sm rounded-xl focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-white/5 text-slate-300 border border-white/10 rounded-xl text-xs font-semibold hover:bg-white/10 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleAddEvent}
                className="px-5 py-2 bg-gradient-to-r from-amber-500 to-rose-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-amber-500/20 transition-all"
              >
                {isEditing ? 'Update Event' : 'Add Event'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Events List */}
      <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scroll pr-1">
        {events.length === 0 && (
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 text-center text-slate-500 text-xs">
            No events scheduled. Click "Schedule Event" to create one.
          </div>
        )}

        {events.map(event => (
          <div
            key={event.id}
            className="group bg-slate-900/60 border border-white/10 rounded-2xl p-4 hover:border-amber-500/20 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-white">{event.title}</h3>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 text-slate-400 text-[11px] font-medium">
                    <CalendarDays className="w-3 h-3 text-amber-400" />
                    {event.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 text-slate-400 text-[11px] font-medium">
                    <Clock className="w-3 h-3 text-sky-400" />
                    {event.time}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 opacity-50 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleEditEvent(event)}
                  className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 hover:bg-amber-500/15 hover:border-amber-500/30 transition-all"
                  title="Edit"
                >
                  <Edit3Icon size={13} />
                </button>
                <button
                  onClick={() => handleDeleteEvent(event.id)}
                  className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-rose-400 hover:bg-rose-500/15 hover:border-rose-500/30 transition-all"
                  title="Delete"
                >
                  <Trash2Icon size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default A_UpcomingEvents;
