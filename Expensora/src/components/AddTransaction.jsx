import { useFormik } from "formik";
import * as yup from "yup";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";

const validationSchema = yup.object({
  title: yup
    .string()
    .min(3, "Minimum 3 characters")
    .required("Title is required"),

  amount: yup
    .number()
    .typeError("Amount must be number")
    .positive("Amount must be positive")
    .required("Amount is required")
    .when("type", {
      is: "expense",
      then: (Schema) => Schema.max(10000, "Expense cannot exceed 10000"),
    }),

  type: yup.string().required("Select type"),
});

function AddTransaction({ addTransaction }) {
  const formik = useFormik({
    initialValues: {
      title: "",
      amount: "",
      type: "expense",
      category: "None",
    },

    validationSchema: validationSchema,

    onSubmit: (values) => {
      addTransaction({
        id: Date.now(),
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        ...values,
      });
    },
  });

  return (
    <Box sx={{ marginTop: "20px" }}>
      <h3>Add Transaction</h3>

      <form onSubmit={formik.handleSubmit}>
        <TextField
          fullWidth
          label="Title"
          name="title"
          value={formik.values.title}
          onChange={formik.handleChange}
          error={formik.touched.title && Boolean(formik.errors.title)}
          helperText={formik.touched.title && formik.errors.title}
          sx={{ marginBottom: "15px" }}
        />

        <TextField
          fullWidth
          label="Amount"
          name="amount"
          type="number"
          value={formik.values.amount}
          onChange={formik.handleChange}
          error={formik.touched.amount && Boolean(formik.errors.amount)}
          helperText={formik.touched.amount && formik.errors.amount}
          sx={{ marginBottom: "15px" }}
        />

        <TextField
          select
          fullWidth
          label="Type"
          name="type"
          value={formik.values.type}
          onChange={formik.handleChange}
          sx={{ marginBottom: "15px" }}
        >
          <MenuItem value="expense">Expense</MenuItem>
          <MenuItem value="income">Income</MenuItem>
        </TextField>

        <TextField
          select
          label="Category"
          name="category"
          value={formik.values.category}
          onChange={formik.handleChange}
          fullWidth
          margin="normal"
        >
          <MenuItem value="None">None</MenuItem>
          <MenuItem value="entertainment">🎬 Entertainment</MenuItem>
          <MenuItem value="emergency">🚑 Emergency</MenuItem>
          <MenuItem value="food">🍔 Food</MenuItem>
          <MenuItem value="travel">✈️ Travel</MenuItem>
          <MenuItem value="shopping">🛒 Shopping</MenuItem>
        </TextField> 
        
        <Button variant="contained" type="submit" fullWidth>
          Add Transaction
        </Button>
      </form>
    </Box>
  );
}

export default AddTransaction;
