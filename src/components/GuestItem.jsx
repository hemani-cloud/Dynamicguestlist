// components/GuestItem.js
import React from 'react';

const GuestItem = ({ guest }) => {
  if (!guest) return null;

  const { name, hasResponded } = guest;

  return (
    <li style={{
      padding: '0.5rem',
      borderBottom: '1px solid #ddd',
      display: 'flex',
      justifyContent: 'space-between'
    }}>
      <span>{name}</span>
      <span style={{ fontStyle: 'italic', color: hasResponded ? 'green' : 'orange' }}>
        {hasResponded ? 'RSVP Confirmed' : 'Awaiting Response'}
      </span>
    </li>
  );
};

export default GuestItem;