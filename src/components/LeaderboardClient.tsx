"use client";

import React from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";

export interface TopSong {
  name: string;
  count: number;
  link: string;
}
export interface TopUser {
  user: string;
  count: number;
}
export interface TopDate {
  date: string;
  count: number;
}

export interface LeaderboardData {
  topSongs: TopSong[];
  topUsers: TopUser[];
  topDates: TopDate[];
}

const MEDAL: Record<number, { bg: string; label: string }> = {
  0: { bg: "#FFD700", label: "#7a6000" },
  1: { bg: "#C0C0C0", label: "#4a4a4a" },
  2: { bg: "#CD7F32", label: "#5a2d00" },
};

function RankBadge({ rank }: { rank: number }) {
  const medal = MEDAL[rank];
  return (
    <Box
      sx={{
        width: 32,
        height: 32,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        bgcolor: medal?.bg ?? "grey.200",
        fontWeight: 700,
        fontSize: "0.8rem",
        color: medal?.label ?? "text.secondary",
      }}
    >
      {rank + 1}
    </Box>
  );
}

function LeaderboardRow({
  rank,
  primary,
  secondary,
  count,
  countPrefix,
  countSuffix,
}: {
  rank: number;
  primary: string;
  secondary?: string;
  count: number;
  countPrefix?: string;
  countSuffix: string;
}) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={2}
      px={3}
      py={1.5}
      sx={{ borderBottom: "1px solid", borderColor: "divider" }}
    >
      <RankBadge rank={rank} />
      <Stack flex={1} minWidth={0}>
        <Typography fontWeight={600} >
          {primary}
        </Typography>
        {secondary && (
          <Typography variant="caption" color="text.secondary" >
            {secondary}
          </Typography>
        )}
      </Stack>
      <Chip
        label={
          countPrefix
            ? `${countPrefix} ${count} ${countSuffix}`
            : `${count} ${countSuffix}`
        }
        size="small"
        sx={{ fontWeight: 700 }}
      />
    </Stack>
  );
}

export default function LeaderboardClient({ data }: { data: LeaderboardData }) {
  const [tab, setTab] = React.useState(0);

  return (
    <Stack>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={tab}
          onChange={(_e, v) => setTab(v)}
          centered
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
          <Tab label="TOP SELECTED SONGS" sx={{ fontWeight: 600 }} />
          <Tab label="TOP SONG SUGGESTORS" sx={{ fontWeight: 600 }} />
          <Tab label="Busiest Streams" sx={{ fontWeight: 600 }} />
        </Tabs>
      </Box>

      {tab === 0 && (
        <Stack>
          {data.topSongs.map((s, i) => (
            <LeaderboardRow
              key={s.name}
              rank={i}
              primary={s.name}
              secondary={s.link || undefined}
              count={s.count}
              countPrefix="played song request"
              countSuffix="times"
            />
          ))}
        </Stack>
      )}

      {tab === 1 && (
        <Stack>
          {data.topUsers.map((u, i) => (
            <LeaderboardRow
              key={u.user}
              rank={i}
              primary={u.user}
              count={u.count}
              countPrefix="played"
              countSuffix="songs"
            />
          ))}
        </Stack>
      )}

      {tab === 2 && (
        <Stack>
          {data.topDates.map((d, i) => (
            <LeaderboardRow
              key={d.date}
              rank={i}
              primary={new Date(d.date).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
              count={d.count}
              countSuffix="songs played"
            />
          ))}
        </Stack>
      )}
    </Stack>
  );
}
