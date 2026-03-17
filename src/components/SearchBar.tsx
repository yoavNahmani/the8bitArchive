"use client";

import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import SearchIcon from "@mui/icons-material/Search";

export type SearchMode = "name" | "link";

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
    <Stack gap={1.5} px={4}>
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
      <Stack width="100%" alignItems="center">
      <ToggleButtonGroup
        value={mode}
        exclusive
        onChange={handleMode}
      >
        <ToggleButton value="name" aria-label="Search by names">
          Search by names
        </ToggleButton>
        <ToggleButton value="link" aria-label="Search by links">
          Search by links
        </ToggleButton>
      </ToggleButtonGroup>
      </Stack>
    </Stack>
  );
}
