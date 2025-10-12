import React from "react";
import { useState } from "react";
import './index.css'
function Tabs({ tabs }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="tab-container">
      <h2 className="tabs-title">Tabs Component with React</h2>
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={tab.id === activeTab ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.title}
          </button>
         
        ))}
      </div>
      <div className="tab-content">{tabs[activeTab].content}</div>
         <div className="tab-paragraph">{tabs[activeTab].paragraph}</div>
    </div>
  );
}

export default Tabs;
