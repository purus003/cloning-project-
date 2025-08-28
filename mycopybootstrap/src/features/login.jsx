import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import CryptoJS from "crypto-js";

const initialState = {
  user: null,
  error: null,
  loading: false,
  result:null,
  message:null,
  isLoggedIn: localStorage.getItem("isLoggedIn") || null,
  token: localStorage.getItem('Token') || null,
};

const crypto_secret_key = "secret key 123";

export const Login = createAsyncThunk(
  "log/Login",
  async (values, thunkAPI) => {
    try {
   
      const encryptedPassword = CryptoJS.AES.encrypt(
        values.password, 
        crypto_secret_key
      ).toString();

      const encryptedValues = {
        ...values,
        password: encryptedPassword,
      };
      const response = await axios.post(
        "https://isbdemo.quantana.top/backend/login/isb/user",
        encryptedValues,
        
        {
          //  withCredentials: true ,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
        if (!response.data?.access_token) {
        return thunkAPI.rejectWithValue(
          "Invalid Email or Password"
        );
      }
      localStorage.setItem('Token', response.data.access_token);
      return response.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message || "Login failed"
      );
    }
  }
);


export const Logout = createAsyncThunk(
  "log/Logout",
  async (_, thunkAPI) => {
    try {
      const response = await axios.post(
        "https://isbdemo.quantana.top/backend/logout/isb/user",
      );
      return response.data;
    } catch (err) {
      thunkAPI.rejectWithValue(err.response?.data?.message || "Logout failed");
    }
  }
);

const LoginSlice = createSlice({
  name: "log",
  initialState,
  reducers: {
    // logout(state) {
    //   state.token = null;
    //   localStorage.removeItem('Token');
    //   localStorage.removeItem('isLoggedIn');
    //   state.isLoggedIn = null;
    // },
  },
  extraReducers: (builder) => {
    builder
      .addCase(Login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(Login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.message =action.payload.message;
        state.token = action.payload.access_token;
        state.result = action.payload.result;
        localStorage.setItem("isLoggedIn", true);
      })
      .addCase(Login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(Logout.pending,(state) =>{
          state.loading = true;
      })
      .addCase(Logout.fulfilled,(state) =>{
        state.loading= false;
        state.user = null;
        state.token= null;
        localStorage.removeItem('Token');
        localStorage.removeItem('isLoggedIn');
        state.isLoggedIn=false;
      })
      .addCase(Logout.rejected,(state,action) => {
        state.loading = false;
        state.error = action.payload;
      })
  },
});

export const { logout } = LoginSlice.actions;
export default LoginSlice.reducer;
