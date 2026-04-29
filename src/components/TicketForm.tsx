"use client";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import type { TicketType } from "@/models/Ticket";

const TICKET_TYPE_KEYS: TicketType[] = ["bug", "suggestion", "timestamp", "question", "other"];

export default function TicketForm() {
 const { data: session } = useSession();
 const username = session?.user?.name ?? null;
 const t = useTranslations("TicketForm");
 const tFooter = useTranslations("Footer");

 const [open, setOpen] = useState(false);
 const [type, setType] = useState<TicketType>("bug");
 const [message, setMessage] = useState("");
 const [loading, setLoading] = useState(false);
 const [snackbar, setSnackbar] = useState<{ open: boolean; success: boolean }>({ open: false, success: true });

 const handleClose = () => { setOpen(false); setMessage(""); setType("bug"); };

 const handleSubmit = async () => {
  if (!message.trim()) return;
  setLoading(true);
  try {
   const res = await fetch("/api/tickets", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, message }),
   });
   setSnackbar({ open: true, success: res.ok });
   if (res.ok) handleClose();
  } catch {
   setSnackbar({ open: true, success: false });
  } finally {
   setLoading(false);
  }
 };

 return (
  <>
   <Button
    fullWidth
    variant="outlined"
    onClick={() => setOpen(true)}
    sx={{ color: "white", borderColor: "rgba(255,255,255,0.4)" }}
   >
    {tFooter("submitTicket")}
   </Button>

   <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
    <DialogTitle>
     {t("dialogTitle")}
     {username && (
      <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontStyle: "italic" }}>
       {t("submittingAs", { username })}
      </Typography>
     )}
    </DialogTitle>

    <DialogContent>
     <Stack spacing={2} pt={1}>
      <Select value={type} onChange={(e) => setType(e.target.value as TicketType)} size="small" fullWidth>
       {TICKET_TYPE_KEYS.map((key) => (
        <MenuItem key={key} value={key}>{t(key)}</MenuItem>
       ))}
      </Select>

      <TextField
       value={message}
       onChange={(e) => setMessage(e.target.value)}
       placeholder={t("placeholder")}
       multiline
       rows={4}
       size="small"
       fullWidth
      />
     </Stack>
    </DialogContent>

    <DialogActions>
     <Button onClick={handleClose} color="inherit">{t("cancel")}</Button>
     <Button
      variant="contained"
      onClick={handleSubmit}
      disabled={loading || !message.trim()}
      startIcon={loading ? <CircularProgress size={14} color="inherit" /> : null}
     >
      {loading ? t("sending") : t("submit")}
     </Button>
    </DialogActions>
   </Dialog>

   <Snackbar
    open={snackbar.open}
    autoHideDuration={4000}
    onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
    anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
   >
    <Alert severity={snackbar.success ? "success" : "error"} onClose={() => setSnackbar((s) => ({ ...s, open: false }))}>
     {snackbar.success ? t("successMessage") : t("errorMessage")}
    </Alert>
   </Snackbar>
  </>
 );
}
