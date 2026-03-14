"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const theme = createTheme({
  palette: {
    mode: "light",
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          padding: 0,
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          gap: "8px",
          "& .MuiToggleButtonGroup-grouped": {
            borderRadius: "4px !important",
            border: "2px solid #0275d8 !important",
          },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          color: "#0275d8",
          fontWeight: 700,
          paddingLeft: "18px",
          paddingRight: "18px",
          "&.Mui-selected": {
            backgroundColor: "#0275d8",
            color: "white",
            "&:hover": {
              backgroundColor: "#025aa5",
            },
          },
        },
      },
    }
  },
});

export default function ThemeRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
