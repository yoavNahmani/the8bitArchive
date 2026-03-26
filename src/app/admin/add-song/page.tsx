"use client";

import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";

const validationSchema = Yup.object({
  name: Yup.string().required("Song name is required"),
  link: Yup.string().url("Must be a valid URL").required("Song URL is required"),
  datePlayed: Yup.string().required("Date played is required"),
  coverLink: Yup.string().url("Must be a valid URL").optional(),
});

export default function AddSongPage() {
  const isAdmin = useAuthStore((s) => s.isAdmin);
  const router = useRouter();
  const [submitStatus, setSubmitStatus] = React.useState<"idle" | "success" | "error">("idle");

  React.useEffect(() => {
    if (!isAdmin) router.replace("/");
  }, [isAdmin, router]);

  const formik = useFormik({
    initialValues: {
      name: "",
      link: "",
      datePlayed: "",
      coverLink: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      setSubmitStatus("idle");
      try {
        const res = await fetch("/api/admin/add-song", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        if (res.ok) {
          setSubmitStatus("success");
          resetForm();
        } else {
          setSubmitStatus("error");
        }
      } catch {
        setSubmitStatus("error");
      }
    },
  });

  if (!isAdmin) return null;

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Stack gap={3}>
        <Typography variant="h4">Add Song</Typography>
        <form onSubmit={formik.handleSubmit}>
          <Stack gap={2}>
            <TextField
              label="Song Name"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && !!formik.errors.name}
              helperText={formik.touched.name && formik.errors.name}
              fullWidth
            />
            <TextField
              label="Song URL"
              name="link"
              value={formik.values.link}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.link && !!formik.errors.link}
              helperText={formik.touched.link && formik.errors.link}
              fullWidth
            />
            <TextField
              label="Date Played"
              name="datePlayed"
              type="date"
              value={formik.values.datePlayed}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.datePlayed && !!formik.errors.datePlayed}
              helperText={formik.touched.datePlayed && formik.errors.datePlayed}
              fullWidth
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
              label="Stream Highlight Link (optional)"
              name="coverLink"
              value={formik.values.coverLink}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.coverLink && !!formik.errors.coverLink}
              helperText={formik.touched.coverLink && formik.errors.coverLink}
              fullWidth
            />
            <Stack direction="row" alignItems="center" gap={2}>
              <Button
                type="submit"
                variant="contained"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? "Adding…" : "Add Song"}
              </Button>
              {submitStatus === "success" && (
                <Typography variant="body2" color="success.main">
                  Song added successfully.
                </Typography>
              )}
              {submitStatus === "error" && (
                <Typography variant="body2" color="error">
                  Failed to add song.
                </Typography>
              )}
            </Stack>
          </Stack>
        </form>
      </Stack>
    </Container>
  );
}
