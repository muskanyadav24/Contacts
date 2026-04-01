import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { colorFor, initials } from '../constants';

const GInput = ({ label, name, val, onChange, type = 'text' }) => (
  <div className="google-input-wrap">
    <input
      className="google-input"
      type={type}
      name={name}
      value={val}
      onChange={onChange}
      placeholder=" "
      autoComplete="off"
    />
    <label className="google-label">{label}</label>
  </div>
);

const ContactForm = ({ contacts, setContacts, edit }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    first: '', last: '', email: '', phone: '', company: '', label: 'Mobile', photo: ''
  });

  useEffect(() => {
    if (edit && id) {
      const existing = contacts.find(c => c.id === parseInt(id));
      if (existing) setForm(existing);
    }
  }, [edit, id, contacts]);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handlePhotoClick = () => fileInputRef.current.click();

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(f => ({ ...f, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const save = () => {
    if (!form.first.trim()) return alert('First name is required');

    if (edit) {
      setContacts(cs => cs.map(c => c.id === parseInt(id) ? { ...form, id: parseInt(id) } : c));
      navigate(`/contact/${id}`);
    } else {
      const newC = { ...form, id: Date.now() };
      setContacts(cs => [...cs, newC]);
      navigate('/');
    }
  };

  return (
    <div className="form-page">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
        <button className="icon-btn" onClick={() => navigate(-1)}><i className="bi bi-arrow-left"></i></button>
        <h2 style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 24, fontWeight: 400, margin: 0 }}>
          {edit ? 'Edit contact' : 'Create contact'}
        </h2>
      </div>

      <div className="form-avatar-wrap">
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: (!form.photo && form.first) ? colorFor(form.first) : 'var(--outline)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32, color: 'white', fontFamily: "'Google Sans',sans-serif",
          overflow: 'hidden'
        }}>
          {form.photo ? (
            <img src={form.photo} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            form.first ? initials(form) : <i className="bi bi-person" style={{ fontSize: 36 }}></i>
          )}
        </div>
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          accept="image/*"
          onChange={handlePhotoChange}
        />
        <button className="btn-cancel" style={{ fontSize: 13 }} onClick={handlePhotoClick}>
          <i className="bi bi-camera me-1"></i>
          {form.photo ? 'Change photo' : 'Add photo'}
        </button>
      </div>

      {/* Name */}
      <div className="field-row">
        <i className="bi bi-person"></i>
        <div className="field-group">
          <GInput label="First name" name="first" val={form.first} onChange={handle} />
          <GInput label="Last name" name="last" val={form.last} onChange={handle} />
        </div>
      </div>

      <div className="field-row">
        <i className="bi bi-briefcase"></i>
        <div className="field-group">
          <GInput label="Company" name="company" val={form.company} onChange={handle} />
        </div>
      </div>

      <hr className="form-divider" />

      {/* Phone */}
      <div className="field-row">
        <i className="bi bi-telephone"></i>
        <div className="field-group">
          <GInput label="Phone" name="phone" val={form.phone} onChange={handle} type="tel" />
          <div className="google-input-wrap" style={{ maxWidth: 130 }}>
            <select className="google-input" name="label" value={form.label} onChange={handle} style={{ paddingTop: 20, appearance: 'none', border: 'none', borderBottom: '1px solid var(--outline)' }}>
              <option>Mobile</option><option>Home</option><option>Work</option><option>Other</option>
            </select>
            <label className="google-label" style={{ top: 4, fontSize: 11 }}>Label</label>
          </div>
        </div>
      </div>

      {/* Email */}
      <div className="field-row">
        <i className="bi bi-envelope"></i>
        <div className="field-group">
          <GInput label="Email" name="email" val={form.email} onChange={handle} type="email" />
        </div>
      </div>

      <button className="btn-cancel" style={{ fontSize: 13, marginLeft: 32, marginTop: 4 }}>
        <i className="bi bi-plus me-1"></i>Add field
      </button>

      <div className="form-actions">
        <button className="btn-cancel" onClick={() => navigate(-1)}>Cancel</button>
        <button className="btn-save" onClick={save}>Save</button>
      </div>
    </div>
  );
};

export default ContactForm;
