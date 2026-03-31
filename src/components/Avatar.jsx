import React from 'react';
import { colorFor, initials } from '../constants';

const Avatar = ({ contact, size = 40 }) => (
  <div className="avatar" style={{ 
    width: size, height: size, 
    background: !contact.photo ? colorFor(contact.first) : 'transparent', 
    borderRadius: '50%', display: 'flex', alignItems: 'center', 
    justifyContent: 'center', fontFamily: "'Google Sans',sans-serif", 
    fontWeight: 500, color: 'white', fontSize: size * .4, 
    flexShrink: 0, overflow: 'hidden' 
  }}>
    {contact.photo ? (
      <img src={contact.photo} alt={contact.first} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    ) : (
      initials(contact)
    )}
  </div>
);

export default Avatar;
