import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import "../Styels/login.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch } from "react-redux";
import { Login } from "../features/login";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Navbar from "./navbar";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
const Logins = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {error} = useSelector((state) => state.log);

const handleSubmit = async (values, { setSubmitting }) => {
  const resultAction = await dispatch(Login(values));
  setSubmitting(false);

  if (Login.fulfilled.match(resultAction)) {
   const token = resultAction.payload?.access_token;
   if(token){
    navigate('/nav');
   }
  } else {
    console.error("Login failed: ", resultAction.payload || resultAction.error.message);
  }
};
 
  const schema = Yup.object().shape({
    email: Yup.string().email().required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  return (
    <div className="bg-light">
        <Navbar/>
      <div className="container d-flex justify-content-center mt-2   p-5">
        <div className="border border-light border-2  p-5 lg-container col-12 col-sm-10 col-md-7 col-lg-8 col-xl-5 shadow-sm" style={{backgroundColor:"#fff"}}>
          <span
            className="d-block text-center mb-3 mt-1 l-head"
            style={{
              color: "#057092",
              fontWeight: "bold",
              fontSize: "20px",
            }}
          >
            Login to ISB Online
          </span>
        {error && <h6 className="text-danger ms-1 mt-1 mb-2">{error}</h6>}
          <Formik
            initialValues={{ email: "", password: "" }}
            onSubmit={handleSubmit}
            validationSchema={schema}
          >
            <Form>
              <label htmlFor="email">Email</label>
              <div className="mb-3 mt-2">
                <Field
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email"
                  className="form-control p-2"
                  style={{
                    borderRadius:0
                  }}
                />
                <ErrorMessage
                  component="div"
                  name="email"
                  className="error mt-2"
                />
              </div>
              <label htmlFor="password">Password</label>

              <div
                className="mb-3 mt-2 position-relative"
                style={{ height: "56px" }}
              >
                <Field
                  type={isPasswordVisible ? "text" : "password"}
                  name="password"
                  id="password"
                  placeholder="Password"
                  className="form-control p-2 pe-5"
                  autoComplete="new-password"
                   style={{
                    borderRadius:0
                  }}
                />
                <span
                  onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                  style={{
                    cursor: "pointer",
                    position: "absolute",
                    right: "12px",
                    top: 0,
                    bottom: 0,
                    display: "flex",
                    alignItems: "center",
                    pointerEvents: "auto",
                  }}
                >
                  <i
                    className={`fa ${
                      isPasswordVisible ? "fa-eye" : "fa-eye-slash" 
                    } fa-xs`}
                  ></i>
                </span>

                <ErrorMessage
                  component="div"
                  name="password"
                  className="error mt-2"
                />
              </div>

              <button
                className="w-100 text-white p-2 mt-3"
                type="submit"
                style={{
                  backgroundColor: "#057092",
                  borderRadius: "8px",
                  border:"none",
                }}
              >
                Login
              </button>

              <div className="mt-5 text-center">
                <small
                  style={{
                    fontSize: "20px",
                  }}
                >
                  Forgot Password ?{" "}
                  <Link to="" className="text-dark text-decoration-none">
                    Send Reset Email
                  </Link>
                </small>
              </div>
            </Form>
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default Logins;
