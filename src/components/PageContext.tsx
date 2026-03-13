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
        <Box textAlign="center" padding={6}>
          <Typography variant="h1" fontSize={80}>
            {title}
          </Typography>
          <p>{text}</p>
        </Box>
      </Container>
    </Stack>
  );
}
