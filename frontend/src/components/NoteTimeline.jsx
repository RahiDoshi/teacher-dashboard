import React, { useState } from 'react';
import { Clock, Plus, Send } from 'lucide-react';
import './NoteTimeline.css';

const NoteTimeline = ({ notes, onAddNote }) => {
  const [newNote, setNewNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    
    setIsSubmitting(true);
    const success = await onAddNote(newNote);
    setIsSubmitting(false);
    
    if (success) {
      setNewNote('');
    }
  };

  return (
    <div className="note-timeline container glass-panel">
      <h3 className="timeline-title">Teacher Notes</h3>
      
      <form className="add-note-form" onSubmit={handleSubmit}>
        <input
          className="input-control"
          placeholder="Add a new observation..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          disabled={isSubmitting}
        />
        <button type="submit" className="btn btn-primary" disabled={isSubmitting || !newNote.trim()}>
          {isSubmitting ? <Clock size={16} className="animate-spin" /> : <Send size={16} />}
          Add Note
        </button>
      </form>
      
      <div className="timeline">
        {notes.length === 0 ? (
          <p className="empty-state">No notes recorded yet.</p>
        ) : (
          notes.map(note => (
            <div key={note.id} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-panel">
                <div className="note-header">
                  <span className="note-date">
                    {new Date(note.timestamp).toLocaleDateString()} at {new Date(note.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
                <p className="note-text">{note.note_text}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NoteTimeline;
