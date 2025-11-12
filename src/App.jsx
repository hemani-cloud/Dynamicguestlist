// App.js
import React from 'react';
import GuestList from './components/GuestList';

const guests = [
  { id: 1, name: 'Alice', isAttending: true, hasResponded: true },
  { id: 2, name: 'Bob', isAttending: false, hasResponded: true },
  { id: 3, name: 'Charlie', isAttending: true, hasResponded: false },
  { id: 4, name: 'Dana', isAttending: false, hasResponded: false },
  { id: 5, name: 'Eve', isAttending: true, hasResponded: true },
  { id: 6, name: 'Frank', isAttending: false, hasResponded: false },
  { id: 7, name: 'Grace', isAttending: true, hasResponded: true },
  { id: 8, name: 'Heidi', isAttending: false, hasResponded: false },
  { id: 9, name: 'Ivan', isAttending: true, hasResponded: false },
  { id: 10, name: 'Judy', isAttending: false, hasResponded: false },
];

const App = () => {
  const attendingGuests = guests.filter((g) => g.isAttending);
  const notAttendingGuests = guests.filter((g) => !g.isAttending);
  const nonResponders = guests.filter((g) => !g.hasResponded);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>🎉 Event RSVP Tracker</h1>

      {attendingGuests.length > 0 && (
        <p><strong>{attendingGuests.length} guests are coming!</strong></p>
      )}

      <h2>✅ Attending</h2>
      {attendingGuests.length === 0 ? (
        <p>No RSVPs yet!</p>
      ) : (
        <GuestList guests={attendingGuests} />
      )}

      <h2>❌ Not Attending</h2>
      <GuestList guests={notAttendingGuests} />

      {nonResponders.length > 5 && (
        <>
          <h2>⏳ Non-Responders</h2>
          <GuestList guests={nonResponders} />
        </>
      )}
    </div>
  );
};

export default App;