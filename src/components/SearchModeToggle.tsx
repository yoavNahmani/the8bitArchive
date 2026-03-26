"use client";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { signOut } from "next-auth/react";
import type { SearchMode, SearchValues } from "./SearchBar";
import { useAuthStore } from "@/store/authStore";
import { useFormikContext } from "formik";

export default function SearchModeToggle() {
  const { values, setValues } = useFormikContext<SearchValues>();
  const username = useAuthStore((s) => s.username);

  const handleChange = (_event: React.MouseEvent, newMode: SearchMode | "logout" | null) => {
    if (!newMode) return;
    if (newMode === "logout") {
      signOut();
      return;
    }
    setValues({ query: "", searchMode: newMode });
  };

  return (
    <ToggleButtonGroup value={values.searchMode} exclusive onChange={handleChange} sx={{ flexWrap: "wrap", justifyContent: "center" }}>
      <ToggleButton value="name" aria-label="Search by names">
        Search by names
      </ToggleButton>
      <ToggleButton value="link" aria-label="Search by links">
        Search by links
      </ToggleButton>
      {username && (
        <ToggleButton value="username" aria-label="My suggestions">
          My Suggestions
        </ToggleButton>
      )}
      {username && (
        <ToggleButton value="logout" aria-label="Disconnect">
          Disconnect
        </ToggleButton>
      )}
    </ToggleButtonGroup>
  );
}
