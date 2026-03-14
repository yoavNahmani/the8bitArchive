import Stack from "@mui/material/Stack";
import { Box, Container, Typography } from "@mui/material";

export default function PageContext({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <Stack bgcolor="#0275d8" color="white">
      <Container>
        <Box textAlign="center" paddingY={6}>
          <Typography variant="h1" fontSize="4.5rem">
            {title}
          </Typography>
          <p>{text}</p>
        </Box>
      </Container>
    </Stack>
  );
}
