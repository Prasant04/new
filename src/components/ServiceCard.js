// src/components/ServiceCard.js
import React from 'react';

const ServiceCard = ({ title, description, subscribed, toggleSubscription }) => {
  return (
    <div
      className={`service-card ${subscribed ? 'subscribed' : ''}`}
      style={{
        borderRadius: '12px',
        padding: '25px 20px',
        textAlign: 'center',
        cursor: 'pointer',
        backgroundColor: subscribed ? '#C31331' : '#CBB2AB', // red if subscribed, neutral if not
        color: subscribed ? '#fff' : '#171923',
        boxShadow: '0 6px 15px rgba(0,0,0,0.2)',
        transition: 'all 0.3s ease',
      }}
      onClick={toggleSubscription}
    >
      <h3 style={{ fontSize: '22px', marginBottom: '15px', color: subscribed ? '#F79E1B' : '#C31331' }}>
        {title}
      </h3>
      <p style={{ fontSize: '16px', marginBottom: '20px', minHeight: '50px' }}>{description}</p>
      <button
        style={{
          padding: '10px 20px',
          border: 'none',
          borderRadius: '6px',
          backgroundColor: subscribed ? '#F79E1B' : '#C31331',
          color: '#fff',
          fontWeight: 'bold',
          cursor: 'pointer',
          fontSize: '14px',
          transition: '0.3s ease',
        }}
      >
        {subscribed ? 'Unsubscribe' : 'Subscribe'}
      </button>
    </div>
  );
};

export default ServiceCard;
