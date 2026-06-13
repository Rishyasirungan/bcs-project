import { useFormik } from "formik";
// import { Link, Navigate, Route, Routes } from "react-router";
import { number, object, string } from "yup";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { useNavigate } from "react-router";


let loginValidationSchema = object({
  username: string().required(),
  password: string().required()
});


export function Login() {

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: loginValidationSchema,
  });
  const navigate = useNavigate();
  return (
    <> <div className="login-ctr">

   
    <Box
      className="login"
      component="form"
      onSubmit={formik.handleSubmit}
      sx={{ "& > :not(style)": { m: 1, width: "50ch" } }}
      noValidate
      autoComplete="off"
    >
      <h1>Login To Vaultora</h1>
      <TextField
        label="Username"
        variant="outlined"
        type="text"
        placeholder="Enter your username"
        value={formik.values.username}
        onChange={formik.handleChange}
        name="username"
      />

      <TextField
        label="Password"
        variant="outlined"
        type="password"
        placeholder="Enter your password"
        value={formik.values.password}
        onChange={formik.handleChange}
        name="password"
      />
      <Button type="submit" variant="contained" endIcon={<NavigateNextIcon />} >
        Log In
      </Button>
      <div className="first-time-register">
      <p>First time user on Vaultora?</p>
      <Button onClick={()=>navigate("/register")}>Register your Account</Button>
      </div>
    </Box>
     </div>
    </>
  );
}


