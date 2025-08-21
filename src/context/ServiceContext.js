import React, { createContext, useState } from "react";

export const ServiceContext = createContext();

export const ServiceProvider = ({ children }) => {
  const [subscriptions, setSubscriptions] = useState({
    Sports: false,
    Astrology: false,
    News: false,
    Entertainment: false,
    Weather: false,
  });

  const toggleSubscription = (serviceName) => {
    setSubscriptions((prev) => ({
      ...prev,
      [serviceName]: !prev[serviceName],
    }));
  };

  return (
    <ServiceContext.Provider value={{ subscriptions, toggleSubscription }}>
      {children}
    </ServiceContext.Provider>
  );
};
