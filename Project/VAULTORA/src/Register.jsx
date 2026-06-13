import { useFormik } from "formik";
// import { Link, Navigate, Route, Routes } from "react-router";
import { number, object, string } from "yup";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import { useNavigate } from "react-router";

let loginValidationSchema = object({
  username: string().required('Required'),
  accountnumber: number().required(),
  mobilenumber: number().required(),
  email: string().required(),
  ifsccode: string().required(),
  password: string().required(),
});

export function Register() {
  const navigate = useNavigate()
  const formik = useFormik({
    initialValues: {
      username: "",
      accountnumber: "",
      mobilenumber: "",
      email: "",
      ifsccode: "",
      password: "",
    },
    validationSchema: loginValidationSchema,
    onSubmit: (data) => {
      console.log("When all validations passes");
      console.log("All data", data);
      fetch('https://6971f5e732c6bacb12c5386f.mockapi.io/TodoList',
        {method : "POST" , 
        headers: {
          "Content-Type" : "application/json"
        },
        body: JSON.stringify(data)
      }, 
      )
      .then((res)=>res.json())
      .then(()=>{
        alert("Profile Registered Successfully");
        navigate('/login')
      });
    },
  });

  // const navigate = useNavigate();
  return (
    <>
      <div className="register-ctr">
        <Box
          className="register"
          component="form"
          onSubmit={formik.handleSubmit}
          sx={{ "& > :not(style)": { m: 0, width: "63ch" } }}
          noValidate
          autoComplete="off"
        >
          <div className="heading">
            <h1>First Time Registration</h1>
            {/* <p>Internet Banking</p> */}
          </div>
          <div>
            <TextField
              label="Name"
              variant="outlined"
              type="text"
              placeholder="Enter your username"
              value={formik.values.username}
              onChange={formik.handleChange}
              name="username"
            />

            <TextField
              label="Account Number"
              variant="outlined"
              type="text"
              placeholder="Enter your accountnumber"
              value={formik.values.accountnumber}
              onChange={formik.handleChange}
              name="accountnumber"
            />
          </div>
          <div>
            <TextField
              label="Registered Mobile Number"
              variant="outlined"
              type="text"
              placeholder="Enter your mobilenumber"
              value={formik.values.mobilenumber}
              onChange={formik.handleChange}
              name="mobilenumber"
            />
            <TextField
              label="Email"
              variant="outlined"
              type="text"
              placeholder="Enter your mailId"
              value={formik.values.email}
              onChange={formik.handleChange}
              name="email"
            />
          </div>
          <div>
            <TextField
              label="IFSC Code"
              variant="outlined"
              type="text"
              placeholder="Enter code"
              value={formik.values.ifsccode}
              onChange={formik.handleChange}
              name="ifsccode"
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
          </div>
          <Button
            className="register-button"
            type="submit"
            variant="contained"
            startIcon={<HowToRegIcon />}
          >
            Register Now
          </Button>
          <Button onClick={() => navigate("/login")}>Back to Login</Button>
        </Box>
      </div>
    </>
  );
}
