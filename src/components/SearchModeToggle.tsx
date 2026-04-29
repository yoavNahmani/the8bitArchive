"use client";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import type { SearchMode, SearchValues } from "./SearchBar";
import { useAuthStore } from "@/store/authStore";
import { useFormikContext } from "formik";

export default function SearchModeToggle() {
 const { values, setValues } = useFormikContext<SearchValues>();
 const username = useAuthStore((s) => s.username);
 const componentText = useTranslations("Search");

 const handleChange = (_event: React.MouseEvent, newMode: SearchMode | "logout" | null) => {
  if (!newMode) return;
  if (newMode === "logout") { signOut(); return; }
  setValues({ query: "", searchMode: newMode });
 };

 return (
  <ToggleButtonGroup
   value={values.searchMode}
   exclusive
   onChange={handleChange}
   sx={{ flexWrap: "wrap", justifyContent: "center" }}
  >
   <ToggleButton value="name" aria-label={componentText("byName")}>{componentText("byName")}</ToggleButton>
   <ToggleButton value="link" aria-label={componentText("byLink")}>{componentText("byLink")}</ToggleButton>
   {username && <ToggleButton value="username" aria-label={componentText("mySuggestions")}>{componentText("mySuggestions")}</ToggleButton>}
   {username && <ToggleButton value="logout" aria-label={componentText("disconnect")}>{componentText("disconnect")}</ToggleButton>}
  </ToggleButtonGroup>
 );
}
