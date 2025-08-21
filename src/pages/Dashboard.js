// src/pages/Dashboard.js
import React, { useState } from 'react';
import ServiceCard from '../components/ServiceCard';

const dashboardServices = [
  { id: 1, title: 'Entertainment', description: 'Movies, Music, and Shows' },
  { id: 2, title: 'Storage', description: 'Cloud Storage Services' },
  { id: 3, title: 'Safety', description: 'Security Services' },
  { id: 4, title: 'Weather', description: 'Weather Updates' },
];

const Dashboard = () => {
  const [subscriptions, setSubscriptions] = useState([]);

  const toggleSubscription = (serviceId) => {
    if (subscriptions.includes(serviceId)) {
      setSubscriptions(subscriptions.filter(id => id !== serviceId));
    } else {
      setSubscriptions([...subscriptions, serviceId]);
    }
  };

  return (
    <div className="dashboard-container" style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Dashboard</h1>

      <div
        className="services-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)', // 2 services per row
          gap: '20px',
        }}
      >
        {dashboardServices.map((service) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            description={service.description}
            subscribed={subscriptions.includes(service.id)}
            toggleSubscription={() => toggleSubscription(service.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
