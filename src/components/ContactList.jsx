import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import Avatar from './Avatar';
import { fullName } from '../constants';

const ContactList = ({ contacts, q, type = 'all' }) => {
  const { name: labelName } = useParams();

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    let base = contacts;

    if (type === 'trash') {
      base = contacts.filter(c => c.isDeleted);
    } else if (type === 'label') {
      const ln = labelName?.toLowerCase();
      base = contacts.filter(c => !c.isDeleted && (
        (c.labels && c.labels.includes(ln)) ||
        (c.label && c.label.toLowerCase() === ln)
      ));
    } else if (type === 'starred') {
      base = contacts.filter(c => !c.isDeleted && c.isStarred);
    } else {
      base = contacts.filter(c => !c.isDeleted);
    }

    return base.filter(c =>
      fullName(c).toLowerCase().includes(s) ||
      (c.email && c.email.toLowerCase().includes(s)) ||
      (c.phone && c.phone.includes(s))
    );
  }, [contacts, q, type, labelName]);

  const grouped = useMemo(() => {
    const g = {};
    [...filtered].sort((a, b) => fullName(a).localeCompare(fullName(b))).forEach(c => {
      const k = (c.last || c.first)[0].toUpperCase();
      (g[k] = g[k] || []).push(c);
    });
    return g;
  }, [filtered]);

  const title = type === 'trash' ? 'Trash' :
    type === 'label' ? labelName :
      type === 'starred' ? 'Starred contacts' :
        'Contacts';

  if (!filtered.length && q.trim()) return (
    <div className="empty-state">
      <i className="bi bi-search"></i>
      <h3>No results for "{q}"</h3>
      <p>Try a different name, email, or phone number.</p>
    </div>
  );

  if (!filtered.length) {
    const emptyIcon = type === 'trash' ? 'bi-trash3' : type === 'label' ? 'bi-bookmark' : type === 'starred' ? 'bi-star' : 'bi-person-plus';
    const emptyTitle = type === 'trash' ? 'Trash is empty' : type === 'label' ? `No contacts labeled "${labelName}"` : type === 'starred' ? 'No starred contacts' : 'No contacts yet';
    const emptyDesc = type === 'trash' ? 'Deleted contacts stay here for 30 days.' : type === 'label' ? 'Contacts you recently labeled will appear here.' : type === 'starred' ? 'Starred contacts will show up here.' : 'Create your first contact to get started.';

    return (
      <div className="empty-state">
        <i className={`bi ${emptyIcon}`}></i>
        <h3 className="text-capitalize">{emptyTitle}</h3>
        <p>{emptyDesc}</p>
        {type === 'all' && <Link to="/new" className="btn-save mt-3 text-decoration-none">Create contact</Link>}
      </div>
    );
  }

  return (
    <div className="page-contacts">
      <div className="contacts-toolbar">
        <h1 className="text-capitalize">{title}</h1>
        <span style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>{filtered.length} contacts</span>
        <button className="sort-btn"><i className="bi bi-sort-alpha-down"></i> Name</button>
      </div>
      {Object.keys(grouped).sort().map(letter => (
        <div className="alpha-section" key={letter}>
          <div className="alpha-header">{letter}</div>
          {grouped[letter].map(c => (
            <Link to={`/contact/${c.id}`} key={c.id} className="contact-row">
              <Avatar contact={c} />
              <div className="info">
                <div className="name">{fullName(c)}</div>
                <div className="sub">{c.email || c.phone}
                  {/* {c.phone && <span className="phone-number">{c.phone}</span>} */}
                </div>
              </div>
              <div className="row-actions">
                <button className="icon-btn" title="Email" onClick={e => e.preventDefault()}><i className="bi bi-envelope"></i></button>
                <button className="icon-btn" title="Call" onClick={e => e.preventDefault()}><i className="bi bi-telephone"></i></button>
                <button className="icon-btn" title="More" onClick={e => e.preventDefault()}><i className="bi bi-three-dots-vertical"></i></button>
              </div>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ContactList;
