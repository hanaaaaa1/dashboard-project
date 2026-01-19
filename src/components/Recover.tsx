import { Box, Container, TextField, Button, Typography } from "@mui/material";
import Group from "../assets/Group.png";
import { useNavigate } from "react-router-dom";

export default function RecoverPage() {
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
      {/* 중앙 흰색 박스 */}
      <Container
        sx={{
          width: "500px", 
          height: "500px",
          backgroundColor: "#fff",
          borderRadius: 3,
          boxShadow: "0px 4px 20px rgba(0,0,0,0.05)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 4,
        }}
      >
        {/* 로고 */}
        <Box
          component="img"
          src={Group}
          alt="Logo"
          sx={{ width: 100, mb: 3 }}
        />

        {/* 타이틀 */}
        <Typography
          variant="h5"
          sx={{ fontWeight: 600, mb: 3, color: "#030229" }}
        >
          Recover
        </Typography>

        {/* 이메일 입력칸 */}
        <Box component="form" noValidate autoComplete="off" sx={{ width: "100%" }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontSize: "15px",
              fontWeight: 500,
              color: "#030229",
              mb: 1,
            }}
          >
            Email Address
          </Typography>
          <TextField
            fullWidth
            placeholder="example@gmail.com"
            type="email"
            required
            sx={{
              background: "#F7F7F8",
              height: 44,
              mb: 3,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "& fieldset": { border: 0 },
              },
              "& .MuiInputBase-input": { padding: "10px" },
            }}
          />

          {/* 버튼 */}
          <Button
            fullWidth
            variant="contained"
            onClick={() => navigate("/confirm")}
            sx={{
              bgcolor: "#605BFF",
              color: "#fff",
              textTransform: "none",
              borderRadius: 2,
              height: 44,
            }}
          >
            Reset Your Password
          </Button>
        </Box>
      </Container>
    </Box>
  );
}