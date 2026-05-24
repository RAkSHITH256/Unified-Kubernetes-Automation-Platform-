import { Pin, Calendar, Tag as TagIcon, Trash2, Edit2 } from 'lucide-react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import './NoteCard.css';

const NoteCard = ({ note, onPin, onDelete }) => {
  const tags = note.tags ? note.tags.split(',').map(t => t.trim()).filter(Boolean) : [];

  return (
    <div className="note-card animate-fade-in">
      <div className="note-header">
        <h3 className="note-title">{note.title || 'Untitled Note'}</h3>
        <div className="note-actions">
          <button 
            className={`btn-icon ${note.isPinned ? 'pinned' : ''}`}
            onClick={(e) => { e.preventDefault(); onPin(note.id); }}
            title={note.isPinned ? "Unpin note" : "Pin note"}
          >
            <Pin size={18} fill={note.isPinned ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
      
      <p className="note-preview">
        {note.content ? (
          note.content.length > 120 ? `${note.content.substring(0, 120)}...` : note.content
        ) : (
          <span className="empty-content">No content</span>
        )}
      </p>
      
      {tags.length > 0 && (
        <div className="note-tags">
          {tags.map((tag, index) => (
            <span key={index} className="tag">
              <TagIcon size={12} />
              {tag}
            </span>
          ))}
        </div>
      )}
      
      <div className="note-footer">
        <div className="note-date">
          <Calendar size={14} />
          {format(new Date(note.updatedAt), 'MMM d, yyyy')}
        </div>
        
        <div className="note-card-actions">
          <Link to={`/note/${note.id}`} className="btn-icon">
            <Edit2 size={16} />
          </Link>
          <button className="btn-icon delete-btn" onClick={() => onDelete(note.id)}>
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
