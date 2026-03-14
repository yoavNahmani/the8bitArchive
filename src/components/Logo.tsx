import Image from "next/image";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Logo() {
  return (
    <Stack direction="column" alignItems="center" gap={2}>
      <Image
        src="/logo2.png"
        alt="The8BitDrummer logo"
        width={190}
        height={190}
      />
      <Typography variant="h4" textAlign="center" color="white" fontWeight="bold">
        The8BitDrummer Cover archive
      </Typography>
    </Stack>
  );
}
