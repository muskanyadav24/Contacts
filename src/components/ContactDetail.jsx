import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Avatar from './Avatar';
import { colorFor, initials, fullName } from '../constants';

const ContactDetail = ({ contacts, onDelete, onRestore, onPermanentDelete, onToggleStar, onUpdateLabels }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const c = contacts.find(x => x.id === parseInt(id));

  if (!c) return (
    <div className="empty-state">
      <i className="bi bi-person-x"></i>
      <h3>Contact not found</h3>
      <button className="btn-cancel" onClick={() => navigate('/')}>Go back</button>
    </div>
  );

  const handleDelete = () => {
    if (c.isDeleted) {
      if (window.confirm(`Permanently delete ${fullName(c)}? This action cannot be undone.`)) {
        onPermanentDelete(c.id);
        navigate('/trash');
      }
    } else {
      if (window.confirm(`Move ${fullName(c)} to trash?`)) {
        onDelete(c.id);
        navigate('/');
      }
    }
  };

  const handleRestore = () => {
    onRestore(c.id);
    navigate('/');
  };

  return (
    <div className="detail-page">
      {c.isDeleted && (
        <div className="alert alert-warning d-flex align-items-center gap-3 mb-4" style={{borderRadius:8, background:'var(--secondary-container)', color:'var(--on-secondary-container)', border:'none', padding:'12px 16px'}}>
          <i className="bi bi-info-circle" style={{fontSize:20}}></i>
          <div style={{flex:1, fontSize:14}}>This contact is in Trash. It will be permanently deleted after 30 days.</div>
          <button className="btn-save btn-sm" style={{padding:'4px 12px', fontSize:13}} onClick={handleRestore}>Restore</button>
        </div>
      )}

      <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:24}}>
        <button className="icon-btn" onClick={()=>navigate(-1)} title="Back"><i className="bi bi-arrow-left"></i></button>
        <div style={{flex:1}}></div>
        {!c.isDeleted && <Link to={`/edit/${c.id}`} className="icon-btn" title="Edit"><i className="bi bi-pencil"></i></Link>}
        <button className="icon-btn" title={c.isDeleted ? "Delete permanently" : "Delete"} onClick={handleDelete}>
          <i className={`bi ${c.isDeleted ? 'bi-trash3-fill' : 'bi-trash'}`}></i>
        </button>
        {!c.isDeleted && (
          <button className="icon-btn" title="Favorite" onClick={() => onToggleStar(c.id)}>
            <i className={`bi ${c.isStarred ? 'bi-star-fill text-warning' : 'bi-star'}`}></i>
          </button>
        )}
        <div className="dropdown">
          <button className="icon-btn" data-bs-toggle="dropdown" title="Labels"><i className="bi bi-tag"></i></button>
          <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0">
            <li><h6 className="dropdown-header">Manage Labels</h6></li>
            {['Work', 'Friends', 'Family'].map(l => {
              const isActive = (c.labels || []).includes(l.toLowerCase()) || (c.label?.toLowerCase() === l.toLowerCase());
              return (
                <li key={l}>
                  <button className="dropdown-item d-flex align-items-center justify-content-between" onClick={() => onUpdateLabels(c.id, l)}>
                    {l}
                    {isActive && <i className="bi bi-check text-primary"></i>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <button className="icon-btn" title="More"><i className="bi bi-three-dots-vertical"></i></button>
      </div>

      <div className="detail-hero">
        <div className="avatar-lg" style={{ 
          width:96, height:96, background: !c.photo ? colorFor(c.first) : 'transparent', 
          borderRadius:'50%', display:'flex', alignItems:'center', 
          justifyContent:'center', fontSize:40, color:'white', 
          fontFamily:"'Google Sans',sans-serif", overflow: 'hidden' 
        }}>
          {c.photo ? (
            <img src={c.photo} alt={c.first} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            initials(c)
          )}
        </div>
        <div className="name-area">
          <div className="d-flex align-items-center gap-2">
            <h2>{fullName(c)}</h2>
            {c.isStarred && <i className="bi bi-star-fill text-warning" style={{fontSize:20}}></i>}
          </div>
          {c.company && <p>{c.company}</p>}
          <div style={{marginTop:8, display:'flex', gap:6, flexWrap:'wrap', minHeight:32}}>
            {(c.labels || (c.label ? [c.label.toLowerCase()] : [])).map(l => (
              <span key={l} className="chip text-capitalize"><i className="bi bi-tag"></i> {l}</span>
            ))}
            {!(c.labels?.length || c.label) && <span className="chip text-muted" style={{opacity:0.6}}>No labels</span>}
          </div>
        </div>
      </div>

      <div className="detail-actions">
        <button className="detail-action-btn"><i className="bi bi-telephone"></i> Call</button>
        <button className="detail-action-btn"><i className="bi bi-envelope"></i> Email</button>
        <button className="detail-action-btn"><i className="bi bi-chat"></i> Message</button>
        <button className="detail-action-btn"><i className="bi bi-video"></i> Video</button>
        <button className="detail-action-btn"><i className="bi bi-three-dots"></i> More</button>
      </div>

      <hr style={{borderColor:'var(--outline)', margin:'24px 0'}} />

      <div className="detail-section">
        <div className="detail-section-title">Contact info</div>
        {c.phone && (
          <div className="detail-field">
            <i className="bi bi-telephone"></i>
            <div className="detail-field-body">
              <div className="detail-field-value">{c.phone}</div>
              <div className="detail-field-label">{c.label || 'Mobile'}</div>
            </div>
          </div>
        )}
        {c.email && (
          <div className="detail-field">
            <i className="bi bi-envelope"></i>
            <div className="detail-field-body">
              <div className="detail-field-value">{c.email}</div>
              <div className="detail-field-label">Personal</div>
            </div>
          </div>
        )}
        {c.company && (
          <div className="detail-field">
            <i className="bi bi-building"></i>
            <div className="detail-field-body">
              <div className="detail-field-value">{c.company}</div>
              <div className="detail-field-label">Company</div>
            </div>
          </div>
        )}
      </div>

      <div className="detail-section">
        <div className="detail-section-title">Other</div>
        <div className="detail-field">
          <i className="bi bi-calendar3"></i>
          <div className="detail-field-body">
            <div className="detail-field-value" style={{color:'var(--google-blue)', cursor:'pointer'}}>Add birthday</div>
            <div className="detail-field-label">Birthday</div>
          </div>
        </div>
        <div className="detail-field">
          <i className="bi bi-geo-alt"></i>
          <div className="detail-field-body">
            <div className="detail-field-value" style={{color:'var(--google-blue)', cursor:'pointer'}}>Add address</div>
            <div className="detail-field-label">Address</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetail;
