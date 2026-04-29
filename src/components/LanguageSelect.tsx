"use client";

import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Tooltip from "@mui/material/Tooltip";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useCookieConsent } from "@/hooks/useCookieConsent";

const LOCALES = [
 { code: "en", label: "English" },
 { code: "ja", label: "日本語" },
] as const;

export default function LanguageSelect() {
 const locale = useLocale();
 const router = useRouter();
 const consent = useCookieConsent();
 const t = useTranslations("CookieConsent");
 const declined = consent === "declined";

 return (
  <Tooltip title={declined ? t("disabledTooltip") : ""} placement="top">
   <FormControl fullWidth size="small" disabled={declined}>
    <InputLabel sx={{ color: "rgba(255,255,255,0.6)", "&.Mui-focused": { color: "rgba(255,255,255,0.9)" } }}>
     Language
    </InputLabel>
    <Select
     value={locale}
     label="Language"
     onChange={(e) => {
      document.cookie = `NEXT_LOCALE=${e.target.value}; path=/; max-age=31536000; SameSite=Lax`;
      router.refresh();
     }}
     sx={{
      color: "white",
      minWidth: 130,
      ".MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.3)" },
      "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.6)" },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.8)" },
      ".MuiSvgIcon-root": { color: "white" },
     }}
    >
     {LOCALES.map(({ code, label }) => (
      <MenuItem key={code} value={code}>{label}</MenuItem>
     ))}
    </Select>
   </FormControl>
  </Tooltip>
 );
}
