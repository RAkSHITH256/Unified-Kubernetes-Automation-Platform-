import { NavLink } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Book, PlusCircle, Search, Star, LogOut, User } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <Book className="logo-icon" size={28} />
          <h2>NotesApp</h2>
        </div>
      </div>
      
      <div className="sidebar-nav">
        <div className="nav-group">
          <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
            <Book size={20} />
            <span>All Notes</span>
          </NavLink>
          <NavLink to="/note/new" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <PlusCircle size={20} />
            <span>New Note</span>
          </NavLink>
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="avatar">
            <User size={20} />
          </div>
          <div className="user-details">
            <span className="user-name">{user?.name}</span>
            <span className="user-email">{user?.email}</span>
          </div>
        </div>
        <button className="logout-btn" onClick={logout} title="Log out">
          <LogOut size={20} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
