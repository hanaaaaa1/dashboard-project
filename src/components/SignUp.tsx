import { useState } from "react";
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Divider,
  Stack,
  Link,
  FormControlLabel,
  Checkbox,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link as RouterLink, useNavigate } from "react-router-dom"; // ✅ useNavigate 추가
import Group from "../assets/Group.png";
import signupBg from "../assets/loginimage1.png";
import Logo from "../assets/Logo.png";
import logo2 from "../assets/logo2.png";

export default function SignUpPage() {
  const navigate = useNavigate(); // ✅ 추가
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
      {/* 왼쪽: 회원가입 폼 */}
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
        <Box component="img" src={Group} alt="Logo" sx={{ width: 100, mt: 4, mb: 3 }} />

        <Container sx={{ maxWidth: 360, p: 0 }}>
          <Typography align="center" gutterBottom sx={{ fontSize: "26px", fontWeight: 550 }}>
            Sign Up
          </Typography>

          {/* 소셜 회원가입 */}
          <Stack direction="row" justifyContent="center" spacing={2} sx={{ mt: 2, mb: 2 }}>
            <Button
              variant="outlined"
              startIcon={<img src={Logo} alt="Google" style={{ width: 18, height: 18 }} />}
              fullWidth
              sx={{
                textTransform: "none", // 대문자 해제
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

          <Divider sx={{ my: 2 }}>Or</Divider>

          <Box component="form" noValidate autoComplete="off">
            {["Full Name", "Email Address", "Username"].map((label, idx) => (
              <Box key={label} sx={{ mb: idx < 2 ? 2 : 1 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontSize: "15px", fontWeight: 500, color: "#030229" }}
                >
                  {label}
                </Typography>
                <TextField
                  placeholder={
                    label === "Email Address"
                      ? "example@gmail.com"
                      : label === "Username"
                      ? "johnkevine4362"
                      : "Jiangyu"
                  }
                  margin="none"
                  type={label === "Email Address" ? "email" : "text"}
                  required
                  sx={{
                    width: "100%",
                    height: 44,
                    background: "#F7F7F8",
                    mb: 1,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      "& fieldset": { border: 0 },
                    },
                    "& .MuiInputBase-root": { height: "100%" },
                    "& .MuiInputBase-input": { padding: "10px" },
                  }}
                />
              </Box>
            ))}

            {/* Password */}
            <Typography
              variant="subtitle2"
              sx={{ fontSize: "15px", fontWeight: 500, color: "#030229", mb: 1 }}
            >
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
              label={
                <>
                  By creating an account you agree to the{" "}
                  <Link href="#" sx={{ color: "#605BFF", textDecoration: "underline" }}>
                    terms of use
                  </Link>{" "}
                  and our{" "}
                  <Link href="#" sx={{ color: "#605BFF", textDecoration: "underline" }}>
                    privacy policy
                  </Link>
                  .
                </>
              }
              sx={{ "& .MuiTypography-root": { fontSize: "0.8rem" } }}
            />

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={() => navigate("/confirm")} // ✅ Confirm 페이지로 이동
              sx={{
                mt: 2,
                borderRadius: 2,
                bgcolor: "#605BFF",
                color: "#fff",
                height: 44,
                textTransform: "none", 
              }}
            >
              Create account
            </Button>
          </Box>

          <Typography variant="body2" align="center" sx={{ mt: 2, mb: 2 }}>
            Already have an account?{" "}
            <Link
              component={RouterLink}
              to="/login"
              underline="hover"
              sx={{ color: "#605BFF", fontWeight: 500 }}
            >
              Log in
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
          backgroundImage: `url(${signupBg})`,
          backgroundSize: "60%",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundColor: "#FAFAFA", 
        }}
      />
    </Box>
  );
}