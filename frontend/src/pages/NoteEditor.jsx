import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import api from '../services/api';
import './NoteEditor.css';

const NoteEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isNew) {
      const fetchNote = async () => {
        try {
          const res = await api.get(`/notes/${id}`);
          setTitle(res.data.title);
          setContent(res.data.content);
          setTags(res.data.tags || '');
        } catch (error) {
          console.error('Failed to fetch note', error);
          navigate('/');
        }
      };
      fetchNote();
    }
  }, [id, isNew, navigate]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = { title, content, tags };
      if (isNew) {
        await api.post('/notes', payload);
      } else {
        await api.put(`/notes/${id}`, payload);
      }
      navigate('/');
    } catch (error) {
      console.error('Failed to save note', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <header className="content-header">
        <div className="editor-header-left">
          <button className="back-btn" onClick={() => navigate('/')}>
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
        </div>
        
        <div className="header-actions">
          <button 
            className="btn-primary" 
            onClick={handleSave}
            disabled={saving || (!title.trim() && !content.trim())}
          >
            <Save size={18} />
            {saving ? 'Saving...' : 'Save Note'}
          </button>
        </div>
      </header>

      <div className="content-body editor-body animate-fade-in">
        <input
          type="text"
          className="editor-title"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        
        <div className="editor-tags">
          <input
            type="text"
            placeholder="Tags (comma separated)... e.g. work, ideas"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>

        <textarea
          className="editor-content"
          placeholder="Start typing your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
    </>
  );
};

export default NoteEditor;
