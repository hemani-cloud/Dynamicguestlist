// components/GuestList.js
import React from 'react';
import GuestItem from './GuestItem';

const GuestList = ({ guests }) => (
  <ul style={{ listStyle: 'none', padding: 0 }}>
    {guests.map((guest) => (
      <GuestItem key={guest.id} guest={guest} />
    ))}
  </ul>
);

export default GuestList;