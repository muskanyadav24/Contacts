import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import ContactList from './components/ContactList';
import ContactDetail from './components/ContactDetail';
import ContactForm from './components/ContactForm';
import PlaceholderPage from './components/Placeholder';
import { SEED } from './constants';      


function App() {
  const [q, setQ] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('google_contacts_theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('google_contacts_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  // Separate states for active contacts and trash
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem('google_contacts');
    return saved ? JSON.parse(saved) : SEED;
  });

  const [trash, setTrash] = useState(() => {
    const savedTrash = localStorage.getItem('google_trash');
    return savedTrash ? JSON.parse(savedTrash) : [];
  });

  // Sync to separate localStorage keys
  useEffect(() => {
    localStorage.setItem('google_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('google_trash', JSON.stringify(trash));
  }, [trash]);

  const handleDelete = (id) => {
    const contactToDelete = contacts.find(c => c.id === id);
    if (contactToDelete) {
      setContacts(prev => prev.filter(c => c.id !== id));
      setTrash(prev => [{ ...contactToDelete, isDeleted: true }, ...prev]);
    }
  };

  const handleRestore = (id) => {
    const contactToRestore = trash.find(c => c.id === id);
    if (contactToRestore) {
      setTrash(prev => prev.filter(c => c.id !== id));
      setContacts(prev => [{ ...contactToRestore, isDeleted: false }, ...prev]);
    }
  };

  const handlePermanentDelete = (id) => {
    setTrash(prev => prev.filter(c => c.id !== id));
  };

  const handleToggleStar = (id) => {
    // Check in both (though usually star is only for active)
    setContacts(prev => prev.map(c => c.id === id ? { ...c, isStarred: !c.isStarred } : c));
    setTrash(prev => prev.map(c => c.id === id ? { ...c, isStarred: !c.isStarred } : c));
  };

  const handleUpdateLabels = (id, label) => {
    const update = (prev) => prev.map(c => {
      if (c.id === id) {
        const currentLabels = c.labels || (c.label ? [c.label.toLowerCase()] : []);
        const newLabels = currentLabels.includes(label.toLowerCase()) 
          ? currentLabels.filter(l => l !== label.toLowerCase()) 
          : [...currentLabels, label.toLowerCase()];
        return { ...c, labels: newLabels, label: label};
      }
      return c;
    });
    setContacts(update);
    setTrash(update);
  };

  return (
    <BrowserRouter>
      <TopBar q={q} setQ={setQ} theme={theme} onToggleTheme={toggleTheme} onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className="app-layout">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        {isSidebarOpen && <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>}
        <main className="main">
          <Routes>
            <Route path="/" element={<ContactList contacts={contacts} q={q} type="all" />} />
            <Route path="/contact/:id" element={
              <ContactDetail 
                contacts={[...contacts, ...trash]} 
                onDelete={handleDelete} 
                onRestore={handleRestore}
                onPermanentDelete={handlePermanentDelete}
                onToggleStar={handleToggleStar}
                onUpdateLabels={handleUpdateLabels}
              />
            } />
            <Route path="/new" element={<ContactForm contacts={contacts} setContacts={setContacts} />} />
            <Route path="/edit/:id" element={<ContactForm contacts={contacts} setContacts={setContacts} edit />} />
            
            <Route path="/frequent" element={<PlaceholderPage icon="bi-clock-history" title="Frequently contacted" desc="People you contact most will appear here." />} />
            <Route path="/directory" element={<PlaceholderPage icon="bi-building" title="Directory" desc="Your organization's contacts will appear here." />} />
            <Route path="/label/:name" element={<ContactList contacts={contacts} q={q} type="label" />} />
            <Route path="/starred" element={<ContactList contacts={contacts} q={q} type="starred" />} />
            <Route path="/trash" element={<ContactList contacts={trash} q={q} type="trash" />} />
            <Route path="/merge" element={<PlaceholderPage icon="bi-intersect" title="Merge & fix" desc="Duplicate contacts will appear here." />} />
            <Route path="/import" element={<PlaceholderPage icon="bi-upload" title="Import contacts" desc="Upload a CSV or vCard file." />} />
            <Route path="/export" element={<PlaceholderPage icon="bi-download" title="Export contacts" desc="Download your contacts as a CSV or vCard." />} />
          </Routes>
        </main>

      </div>


      <Link to="/new" className="fab d-flex d-md-none" title="New contact">
        <i className="bi bi-plus-lg"></i>
      </Link>
    </BrowserRouter>
  );
}

export default App;
