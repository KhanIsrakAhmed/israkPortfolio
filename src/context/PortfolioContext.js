import React, { createContext, useContext } from "react";
import portfolioData from "../data/portfolioData";

// Static provider: the themed components read their content through
// usePortfolio(); here it simply comes from src/data/portfolioData.js.
const PortfolioContext = createContext({ portfolio: portfolioData });

export function PortfolioProvider({ children }) {
  return (
    <PortfolioContext.Provider value={{ portfolio: portfolioData }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolio = () => useContext(PortfolioContext);
