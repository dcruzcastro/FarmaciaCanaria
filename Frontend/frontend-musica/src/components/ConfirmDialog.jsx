import React from 'react';

const ConfirmDialog = ({ visible, message, onConfirm, onCancel }) => {
  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
      justifyContent: 'center', alignItems: 'center', zIndex: 10000
    }}>
      <div style={{
        backgroundColor: 'white', padding: '20px', borderRadius: '8px',
        maxWidth: '400px', width: '100%', textAlign: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
      }}>
        <p>{message}</p>
        <button style={{ marginRight: '10px' }} onClick={onConfirm}>Sí</button>
        <button onClick={onCancel}>No</button>
      </div>
    </div>
  );
};

export default ConfirmDialog;
