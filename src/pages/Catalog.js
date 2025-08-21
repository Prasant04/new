import React, { useContext } from "react";
import ServiceCard from "../components/ServiceCard";
import { ServiceContext } from "../context/ServiceContext";
import { FaFilm, FaMusic, FaGamepad, FaCloud, FaNewspaper, FaSun } from "react-icons/fa";

export default function Catalog() {
  const { subscriptions, toggleSubscription } = useContext(ServiceContext);

  const allServices = [
    { title: "Entertainment", icon: <FaFilm /> },
    { title: "Music", icon: <FaMusic /> },
    { title: "Gaming", icon: <FaGamepad /> },
    { title: "Cloud Storage", icon: <FaCloud /> },
    { title: "News", icon: <FaNewspaper /> },
    { title: "Weather", icon: <FaSun /> }
  ];

  return (
    <div>
      <h2 style={{ color: 'white', marginBottom: '20px', fontSize: '1.5rem', fontWeight: '600' }}>
        Service Catalog
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
      }}>
        {allServices.map((service) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            icon={service.icon}
            subscribed={subscriptions[service.title]}
            onToggle={() => toggleSubscription(service.title)}
          />
        ))}
      </div>
    </div>
  );
}
