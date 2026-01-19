import { Box, Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

import Bg from "../assets/bg.png"; 
import Firework from "../assets/Illustration.png"; 
import ThumbsUp from "../assets/thumbsup.png"; 

export default function ConfirmPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "#F7F7F8",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 중앙 카드 */}
      <Container
        sx={{
          width: 520,
          height: 520,
          backgroundColor: "#fff",
          borderRadius: 4,
          boxShadow: "0px 10px 40px rgba(0,0,0,0.05)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          position: "relative",
        }}
      >
        {/* 원형 배경 */}
        <Box
          sx={{
            width: 140,
            height: 140,
            backgroundImage: `url(${Bg})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "contain",
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mb: 3,
          }}
        >
          {/* 따봉 */}
          <Box
            component="img"
            src={ThumbsUp}
            alt="success"
            sx={{
              width: 48,
              zIndex: 2,
            }}
          />

          {/* 폭죽 */}
          <Box
            component="img"
            src={Firework}
            alt="firework"
            sx={{
              position: "absolute",
              top: -20,
              width: 120,
            }}
          />
        </Box>

        {/* 문구 */}
        <Typography
          sx={{
            fontSize: "16px",
            fontWeight: 500,
            color: "#030229",
            mb: 3,
          }}
        >
          Your account successfully created.
        </Typography>

        {/* 버튼 */}
        <Button
          variant="contained"
          onClick={() => navigate("/")}
          sx={{
            bgcolor: "#605BFF",
            color: "#fff",
            textTransform: "none",
            borderRadius: 2,
            px: 4,
            height: 44,
            fontSize: "14px",
            fontWeight: 500,
            "&:hover": {
              bgcolor: "#4e49d6",
            },
          }}
        >
          Go to Home
        </Button>
      </Container>
    </Box>
  );
}