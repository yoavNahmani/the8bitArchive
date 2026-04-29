"use client";

import React from "react";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";
import { useSession } from "next-auth/react";
import { useFormik, FormikProvider } from "formik";
import { useTranslations } from "next-intl";
import SearchBar, { type SearchValues } from "./SearchBar";
import SongDetail from "./SongDetail";
import { apiClient } from "@/lib/apiClient";
import { useAuthStore } from "@/store/authStore";
import { useUIStore } from "@/store/uiStore";
import { Container } from "@mui/material";
import { Suggestion } from "@/models/Suggestion";

const PAGE_SIZE = 30;

export default function CoverListClient() {
 const { data: session } = useSession();
 const componentText = useTranslations("Search");
 const setUsername = useAuthStore((s) => s.setUsername);
 const setIsAdmin = useAuthStore((s) => s.setIsAdmin);
 const username = session?.user?.name ?? null;
 const { isLoading, setIsLoading } = useUIStore();

 React.useEffect(() => {
  setUsername(username);
  if (username) {
   fetch("/api/admin/check")
    .then((r) => r.json())
    .then(({ isAdmin }) => setIsAdmin(isAdmin));
  } else {
   setIsAdmin(false);
  }
 }, [username, setUsername, setIsAdmin]);

 const formik = useFormik<SearchValues>({
  initialValues: { query: "", searchMode: "name" },
  onSubmit: () => {},
 });

 const [page, setPage] = React.useState(1);
 const [debouncedQuery, setDebouncedQuery] = React.useState("");
 const [songs, setSongs] = React.useState<Suggestion[]>([]);
 const [total, setTotal] = React.useState(0);
 const [selectedSong, setSelectedSong] = React.useState<Suggestion | null>(null);
 const [refreshKey, setRefreshKey] = React.useState(0);

 const handleRefresh = React.useCallback(() => setRefreshKey((k) => k + 1), []);

 React.useEffect(() => {
  const t = setTimeout(() => setDebouncedQuery(formik.values.query), 300);
  return () => clearTimeout(t);
 }, [formik.values.query]);

 React.useEffect(() => {
  setPage(1);
 }, [debouncedQuery, formik.values.searchMode]);

 const effectiveMode = formik.values.searchMode === "username" ? "user" : formik.values.searchMode;
 const effectiveQuery = formik.values.searchMode === "username" ? (username ?? "") : debouncedQuery;

 React.useEffect(() => {
  setIsLoading(true);
  apiClient
   .getSongs({
    query: effectiveQuery,
    mode: effectiveMode,
    page,
    limit: PAGE_SIZE,
   })
   .then(({ songs, total }) => {
    setSongs(songs);
    setTotal(total);
    setIsLoading(false);
    setSelectedSong((prev) => (prev ? (songs.find((s) => s.id === prev.id) ?? prev) : null));
   });
 }, [effectiveQuery, effectiveMode, page, refreshKey]);

 const isMobile = useMediaQuery("(max-width:600px)");
 const pageCount = Math.ceil(total / PAGE_SIZE);

 const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
  setPage(value);
 };

 return (
  <FormikProvider value={formik}>
   <Container>
    <SearchBar />

    <Stack direction="row" alignItems="flex-start">
     {!isMobile && selectedSong && (
      <SongDetail song={selectedSong} onClose={() => setSelectedSong(null)} onRefresh={handleRefresh} />
     )}

     <Stack flex={1} spacing={0} minWidth={0}>
      <Typography variant="caption" color="text.secondary" px={2} pb={1}>
       {isLoading ? componentText("loading") : componentText("results", { count: total })}
      </Typography>
      {!isLoading && songs.length === 0 ? (
       <Typography textAlign="center" width="100%" py={4}>
        {componentText("noSongs")}
       </Typography>
      ) : (
       <Stack sx={{ opacity: isLoading ? 0.5 : 1, transition: "opacity 0.2s" }}>
        {songs.map((song) => (
         <Stack key={song.id}>
          <Stack
           direction="row"
           justifyContent="space-between"
           alignItems="center"
           paddingX={2}
           paddingY={1}
           onClick={() => setSelectedSong(selectedSong?.id === song.id ? null : song)}
           sx={{
            cursor: "pointer",
            borderLeft: "3px solid transparent",
            bgcolor: selectedSong?.id === song.id ? "action.selected" : "transparent",
            "&:hover": {
             bgcolor: "action.hover",
             borderLeftColor: "primary.main",
            },
           }}
          >
           <Stack minWidth={0} direction="column">
            <Typography fontWeight={500} sx={{ fontSize: { xs: "1.1rem", sm: "1rem" } }}>
             {song.name}
            </Typography>
            <Stack direction="row" alignItems="baseline" gap={1.5} minWidth={0}>
             {song.link && (
              <Typography
               component="a"
               href={song.link}
               target="_blank"
               rel="noopener noreferrer"
               variant="caption"
               noWrap
               onClick={(e) => e.stopPropagation()}
              >
               {song.link}
              </Typography>
             )}
             {song.suggestedBy.length > 0 && (
              <Typography variant="caption" sx={{ fontSize: "0.65rem" }} noWrap>
               {song.suggestedBy.join(", ")}
              </Typography>
             )}
            </Stack>
           </Stack>
           <Stack direction="row" alignItems="center" gap={1}>
            {song.availableHighlight && <OndemandVideoIcon sx={{ color: "error.main" }} />}
            <Typography>{new Date(song.datePlayed).toLocaleDateString(undefined, { timeZone: "UTC" })}</Typography>
           </Stack>
          </Stack>
          {isMobile && selectedSong?.id === song.id && (
           <SongDetail song={selectedSong} onClose={() => setSelectedSong(null)} onRefresh={handleRefresh} />
          )}
         </Stack>
        ))}
       </Stack>
      )}
     </Stack>
    </Stack>

    {pageCount > 1 && (
     <Stack alignItems="center" p={2}>
      <Pagination
       count={pageCount}
       page={page}
       onChange={handlePageChange}
       color="primary"
       sx={{ backgroundColor: "#e0e0e0", borderRadius: 5 }}
      />
     </Stack>
    )}
   </Container>
  </FormikProvider>
 );
}
