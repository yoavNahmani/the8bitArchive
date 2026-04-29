"use client";

import React from "react";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { useTranslations } from "next-intl";
import { apiClient } from "@/lib/apiClient";

const STORAGE_KEY = "site_last_liked";
const MS_24H = 24 * 60 * 60 * 1000;

export default function LikeButton() {
 const componentText = useTranslations("LikeButton");
 const [count, setCount] = React.useState<number | null>(null);
 const [liked, setLiked] = React.useState(false);

 React.useEffect(() => {
  const lastLiked = localStorage.getItem(STORAGE_KEY);
  if (lastLiked && Date.now() - parseInt(lastLiked) < MS_24H) {
   setLiked(true);
  }

  apiClient.getLikes().then(setCount);
 }, []);

 const handleLike = async () => {
  if (liked) return;
  setLiked(true);
  localStorage.setItem(STORAGE_KEY, Date.now().toString());
  setCount(await apiClient.incrementLikes());
 };

 return (
  <Stack alignItems="center">
   <IconButton onClick={handleLike} disabled={liked} sx={{ color: "white" }}>
    {liked ? (
     <FavoriteIcon sx={{ fontSize: 36, color: "#e05c7c" }} />
    ) : (
     <FavoriteBorderIcon sx={{ fontSize: 36, color: "white" }} />
    )}
   </IconButton>
   <Typography variant="caption" color="grey.400">
    {count === null ? "..." : componentText("likes", { count })}
   </Typography>
  </Stack>
 );
}
