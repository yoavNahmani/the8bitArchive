import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { TypographyVariant } from "@mui/material";

interface TextBlockProps {
 title: string;
 titleVariant?: Extract<TypographyVariant, "h4" | "h5" | "h6">;
 titleAlign?: "left" | "center";
 subtitle?: string;
 body?: React.ReactNode;
 spacing?: number;
 children?: React.ReactNode;
}

export default function TextBlock({
 title,
 titleVariant = "h6",
 titleAlign = "left",
 subtitle,
 body,
 spacing = 1,
 children,
}: TextBlockProps) {
 return (
  <Stack spacing={spacing}>
   <Stack spacing={0.5}>
    <Typography variant={titleVariant} fontWeight={titleVariant === "h6" ? 600 : 700} textAlign={titleAlign}>
     {title}
    </Typography>
    {subtitle && (
     <Typography variant="caption" color="text.disabled">
      {subtitle}
     </Typography>
    )}
   </Stack>
   {body && (
    <Typography variant="body2" color="text.secondary" textAlign={titleAlign === "center" ? "center" : "left"}>
     {body}
    </Typography>
   )}
   {children}
  </Stack>
 );
}
