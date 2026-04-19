import React, { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';

function BookService() {
  const [service, setService] = useState('training');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');

  const handleBook = (e) => {
    e.preventDefault();
    alert('Booking confirmed for ' + service + ' on ' + date + ' at ' + time);
  };

  return (
    <div className="book-container flex-col gap-lg" style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
      <div className="text-center" style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h1 className="header-title" style={{ fontSize: '2rem' }}>Book a Service</h1>
        <p className="text-muted">Schedule a one-on-one session with our security experts.</p>
      </div>

      <div className="card">
        <form onSubmit={handleBook} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="input-group" style={{ marginBottom: 0 }}>
            <label className="input-label">Select Service</label>
            <select className="input-field" value={service} onChange={(e) => setService(e.target.value)}>
              <option value="training">Team Security Training</option>
              <option value="audit">Basic Security Audit</option>
              <option value="consultation">General Consultation</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label className="input-label">Choose Date</label>
              <div style={{ position: 'relative' }}>
                <Calendar size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--color-text-muted)' }} />
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-field" style={{ paddingLeft: '2.5rem', width: '100%' }} required />
              </div>
            </div>

            <div className="input-group" style={{ marginBottom: 0 }}>
              <label className="input-label">Time</label>
              <div style={{ position: 'relative' }}>
                <Clock size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--color-text-muted)' }} />
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="input-field" style={{ paddingLeft: '2.5rem', width: '100%' }} required />
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', padding: '0.8rem' }}>Book Now</button>
        </form>
      </div>
    </div>
  );
}

export default BookService;
