import { useState } from "react";
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Stack,
  Link,
  FormControlLabel,
  Checkbox,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import loginBg from "../assets/loginimage2.png";
import Logo from "../assets/Logo.png";
import logo2 from "../assets/logo2.png";
import Group from "../assets/Group.png";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) =>
    event.preventDefault();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        width: "100vw",
        height: "100vh",
      }}
    >
      {/* 왼쪽: 로그인 폼 */}
      <Box
        sx={{
          width: { xs: "100%", md: 450 },
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
          p: 2,
          boxSizing: "border-box",
        }}
      >
        {/* 상단 로고 */}
        <Box component="img" src={Group} alt="Logo" sx={{ width: 100, mt: 4, mb: 3 }} />

        <Container sx={{ maxWidth: 360, p: 0 }}>
          <Typography
            align="center"
            gutterBottom
            sx={{ fontSize: "26px", fontWeight: 550 }}
          >
            Log In
          </Typography>

          {/* 소셜 로그인 */}
          <Stack direction="row" justifyContent="center" spacing={2} sx={{ mt: 2, mb: 2 }}>
            <Button
              variant="outlined"
              startIcon={<img src={Logo} alt="Google" style={{ width: 18, height: 18 }} />}
              fullWidth
              sx={{
                textTransform: "none",
                bgcolor: "#F7F7F8",
                color: "#030229",
                height: 44,
                border: "none",
              }}
            >
              Google
            </Button>
            <Button
              variant="outlined"
              startIcon={<img src={logo2} alt="Facebook" style={{ width: 9, height: 18 }} />}
              fullWidth
              sx={{
                textTransform: "none",
                bgcolor: "#F7F7F8",
                color: "#030229",
                height: 44,
                border: "none",
              }}
            >
              Facebook
            </Button>
          </Stack>

          <Box component="form" noValidate autoComplete="off">
            <Typography variant="subtitle2" sx={{ fontSize: "15px", fontWeight: 500, color: "#030229", mb: 1 }}>
              Email Address
            </Typography>
            <TextField
              placeholder="example@gmail.com"
              margin="none"
              type="email"
              required
              sx={{
                width: "100%",
                height: 44,
                background: "#F7F7F8",
                mb: 2,
                "& .MuiOutlinedInput-root": { borderRadius: 2, "& fieldset": { border: 0 } },
                "& .MuiInputBase-root": { height: "100%" },
                "& .MuiInputBase-input": { padding: "10px" },
              }}
            />

            <Typography variant="subtitle2" sx={{ fontSize: "15px", fontWeight: 500, color: "#030229", mb: 1 }}>
              Password
            </Typography>
            <TextField
              placeholder="●●●●●●●●"
              margin="none"
              type={showPassword ? "text" : "password"}
              required
              sx={{
                width: "100%",
                height: 44,
                background: "#F7F7F8",
                mb: 1,
                "& .MuiOutlinedInput-root": { borderRadius: 2, "& fieldset": { border: 0 } },
                "& .MuiInputBase-root": { height: "100%" },
                "& .MuiInputBase-input": { padding: "10px" },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <FormControlLabel
              control={<Checkbox />}
              label="Remember me"
              sx={{ "& .MuiTypography-root": { fontSize: "0.8rem" } }}
            />

          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={() => navigate("/recover")} // ✅ 클릭 시 Recover 페이지로 이동
            sx={{
              mt: 2,
              borderRadius: 2,
              bgcolor: "#605BFF",
              color: "#fff",
              height: 44,
              textTransform: "none",
              "&:hover": { bgcolor: "#4a47d1" },
            }}
          >
            Log In
          </Button>
          </Box>

          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Don't have an account?{" "}
            <Link component={RouterLink} to="/signup" underline="hover" sx={{ color: "#605BFF" }}>
              Sign Up
            </Link>
          </Typography>
        </Container>
      </Box>

      {/* 오른쪽 배경 이미지 */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          justifyContent: "center",
          alignItems: "center",
          backgroundImage: `url(${loginBg})`,
          backgroundSize: "60%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundColor: "#F5F5F5",
        }}
      />
    </Box>
  );
}