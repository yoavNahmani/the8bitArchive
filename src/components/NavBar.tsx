"use client";

import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import MenuIcon from "@mui/icons-material/Menu";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";

const NAV_ITEMS = [
 { href: "/", labelKey: "home" },
 { href: "/credits", labelKey: "credits" },
] as const;

export default function NavBar() {
 const t = useTranslations("Nav");
 const pathname = usePathname();
 const [anchor, setAnchor] = useState<HTMLElement | null>(null);

 const isActive = (href: string) => pathname === href;

 return (
  <>
   {/* Desktop nav */}
   <Stack direction="row" spacing={1} sx={{ display: { xs: "none", sm: "flex" } }}>
    {NAV_ITEMS.map(({ href, labelKey }) => (
     <Button
      key={href}
      component={NextLink}
      href={href}
      variant={isActive(href) ? "contained" : "outlined"}
      sx={{
       color: "white",
       borderColor: "rgba(255,255,255,0.4)",
       ...(isActive(href) && { bgcolor: "rgba(255,255,255,0.15)", "&:hover": { bgcolor: "rgba(255,255,255,0.25)" } }),
      }}
     >
      {t(labelKey)}
     </Button>
    ))}
   </Stack>

   {/* Mobile hamburger */}
   <IconButton
    onClick={(e) => setAnchor(e.currentTarget)}
    sx={{ display: { xs: "flex", sm: "none" }, color: "white" }}
    aria-label="open navigation menu"
   >
    <MenuIcon />
   </IconButton>
   <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
    {NAV_ITEMS.map(({ href, labelKey }) => (
     <MenuItem
      key={href}
      component={NextLink}
      href={href}
      selected={isActive(href)}
      onClick={() => setAnchor(null)}
     >
      {t(labelKey)}
     </MenuItem>
    ))}
   </Menu>
  </>
 );
}
