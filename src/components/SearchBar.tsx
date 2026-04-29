"use client";

import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import SearchIcon from "@mui/icons-material/Search";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import SearchModeToggle from "./SearchModeToggle";
import LoginButtons from "./LoginButtons";
import { useAuthStore } from "@/store/authStore";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useFormikContext } from "formik";

export type SearchMode = "name" | "link" | "username";

export interface SearchValues {
 query: string;
 searchMode: SearchMode;
}

export default function SearchBar() {
 const { values, setFieldValue } = useFormikContext<SearchValues>();
 const username = useAuthStore((s) => s.username);
 const isAdmin = useAuthStore((s) => s.isAdmin);
 const router = useRouter();
 const componentText = useTranslations("Search");

 return (
  <Stack gap={1.5}>
   {!username && (
    <Stack marginY={6} direction="column" gap={1}>
     <Typography fontSize="3.5rem">{componentText("viewSuggestions")}</Typography>
     <LoginButtons />
    </Stack>
   )}

   {values.searchMode !== "username" && (
    <TextField
     id="song-search"
     fullWidth
     placeholder={values.searchMode === "name" ? componentText("placeholderName") : componentText("placeholderLink")}
     value={values.query}
     onChange={(e) => setFieldValue("query", e.target.value)}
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
      marginY: 2,
      "& .MuiOutlinedInput-root": {
       "& fieldset": { borderWidth: 2 },
       "&:hover fieldset": { borderWidth: 2 },
       "&.Mui-focused fieldset": { borderWidth: 2 },
      },
     }}
    />
   )}

   <Stack margin={2} direction="row" width="100%" justifyContent="center" gap={2}>
    <SearchModeToggle />
    {isAdmin && (
     <Button variant="outlined" onClick={() => router.push("/admin")}>
      {componentText("admin")}
     </Button>
    )}
   </Stack>
  </Stack>
 );
}
