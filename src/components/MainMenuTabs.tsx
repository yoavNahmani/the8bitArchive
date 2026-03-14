"use client";

import React from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";

interface TabItem {
  label: string;
  panel: React.ReactNode;
}

interface MainMenuTabsProps {
  tabs: TabItem[];
}

export default function MainMenuTabs({ tabs }: MainMenuTabsProps) {
  const [activeTab, setActiveTab] = React.useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <>
      <Box paddingY={3} sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={activeTab}
          centered
          onChange={handleChange}
          orientation="horizontal"
          sx={{
            "& .MuiTabs-flexContainer": {
              flexWrap: { xs: "wrap", sm: "nowrap" },
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
            },
            "& .MuiTabs-indicator": {
              display: { xs: "none", sm: "block" },
            },
          }}
        >
          {tabs.map(({ label }, index) => (
            <Tab
              key={label}
              label={label}
              id={`tab-${index}`}
              aria-controls={`tabpanel-${index}`}
              sx={{
                fontSize: "1.1rem",
                px: 4,
                py: 2,
                fontWeight: 600,
                color: "black",
                borderBottom: { xs: "1px solid", sm: "none" },
                borderColor: { xs: "divider", sm: "transparent" },
              }}
            />
          ))}
        </Tabs>
      </Box>
      {tabs.map(({ label, panel }, index) => (
        <div
          key={label}
          role="tabpanel"
          hidden={activeTab !== index}
          id={`tabpanel-${index}`}
          aria-labelledby={`tab-${index}`}
        >
          {activeTab === index && <Box>{panel}</Box>}
        </div>
      ))}
    </>
  );
}
