"use client";

import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import SearchIcon from "@mui/icons-material/Search";

export type SearchMode = "name" | "link" | "user";

interface SearchBarProps {
  value: string;
  mode: SearchMode;
  onChange: (value: string) => void;
  onModeChange: (mode: SearchMode) => void;
}

export default function SearchBar({
  value,
  mode,
  onChange,
  onModeChange,
}: SearchBarProps) {
  const handleMode = (_event: React.MouseEvent, newMode: SearchMode | null) => {
    if (newMode) onModeChange(newMode);
  };

  return (
    <Stack gap={1.5} px={8}>
      <TextField
        id="song-search"
        fullWidth
        placeholder={
          mode === "name"
            ? "Search by song name…"
            : mode === "link"
              ? "Paste a YouTube URL for exact match…"
              : "Search by username…"
        }
        value={value}
        onChange={(e) => onChange(e.target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderWidth: 2 },
            "&:hover fieldset": { borderWidth: 2 },
            "&.Mui-focused fieldset": { borderWidth: 2 },
          },
        }}
      />
      <ToggleButtonGroup
        value={mode}
        exclusive
        onChange={handleMode}
        sx={{
          alignSelf: "center",
          gap: 1,
          "& .MuiToggleButtonGroup-grouped": {
            borderRadius: "4px !important",
            border: "2px solid #0275d8 !important",
          },
          "& .MuiToggleButton-root": {
            color: "#0275d8",
            fontWeight: 700,
            px: 3,
          },
          "& .MuiToggleButton-root.Mui-selected": {
            bgcolor: "#0275d8",
            color: "white",
          },
          "& .MuiToggleButton-root.Mui-selected:hover": { bgcolor: "#025aa5" },
        }}
      >
        <ToggleButton value="name" aria-label="Search by names">
          Search by names
        </ToggleButton>
        <ToggleButton value="link" aria-label="Search by links">
          Search by links
        </ToggleButton>
        <ToggleButton value="user" aria-label="Search by users">
          Search by users
        </ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  );
}
