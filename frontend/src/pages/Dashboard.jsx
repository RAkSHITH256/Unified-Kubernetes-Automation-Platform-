import { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import NoteCard from '../components/notes/NoteCard';
import './Dashboard.css';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    try {
      const res = await api.get(`/notes?search=${searchQuery}`);
      setNotes(res.data);
    } catch (error) {
      console.error('Failed to fetch notes', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [searchQuery]);

  const handlePin = async (id) => {
    try {
      await api.patch(`/notes/${id}/pin`);
      fetchNotes();
    } catch (error) {
      console.error('Failed to pin note', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await api.delete(`/notes/${id}`);
        fetchNotes();
      } catch (error) {
        console.error('Failed to delete note', error);
      }
    }
  };

  const pinnedNotes = notes.filter(n => n.isPinned);
  const otherNotes = notes.filter(n => !n.isPinned);

  return (
    <>
      <header className="content-header">
        <div>
          <h1>My Notes</h1>
          <p style={{ color: 'var(--text-muted)' }}>You have {notes.length} notes.</p>
        </div>
        
        <div className="header-actions">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search notes..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <Link to="/note/new" className="btn-primary">
            <Plus size={20} />
            New Note
          </Link>
        </div>
      </header>

      <div className="content-body">
        {loading ? (
          <div className="loading-state">Loading notes...</div>
        ) : notes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No notes found</h3>
            <p>Get started by creating a new note.</p>
            <Link to="/note/new" className="btn-primary" style={{ marginTop: '20px' }}>
              Create First Note
            </Link>
          </div>
        ) : (
          <div className="notes-container">
            {pinnedNotes.length > 0 && (
              <section className="notes-section">
                <h2 className="section-title">Pinned Notes</h2>
                <div className="notes-grid">
                  {pinnedNotes.map(note => (
                    <NoteCard 
                      key={note.id} 
                      note={note} 
                      onPin={handlePin}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </section>
            )}

            {otherNotes.length > 0 && (
              <section className="notes-section">
                <h2 className="section-title">
                  {pinnedNotes.length > 0 ? 'Other Notes' : 'All Notes'}
                </h2>
                <div className="notes-grid">
                  {otherNotes.map(note => (
                    <NoteCard 
                      key={note.id} 
                      note={note} 
                      onPin={handlePin}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;
