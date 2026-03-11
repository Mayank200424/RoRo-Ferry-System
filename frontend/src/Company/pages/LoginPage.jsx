
// // import React, { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import toast from "react-hot-toast";

// // const CompanyLogin = () => {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [error, setError] = useState("");
// //   const [emailError, setEmailError] = useState("");
// //   const [passwordError, setPasswordError] = useState("");
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     const token = localStorage.getItem("companyToken");
// //     if (token) {
// //       navigate("/company/dashboard");
// //     }
// //   }, [navigate]);

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setError("");
// //     setEmailError("");
// //     setPasswordError("");

// //     let isValid = true;

// //     if (!email.trim()) {
// //       setEmailError("Please enter your email.");
// //       isValid = false;
// //     }

// //     if (!password) {
// //       setPasswordError("Please enter your password.");
// //       isValid = false;
// //     }

// //     if (!isValid) return;

// //     try {
// //       const response = await axios.post("http://localhost:5000/api/company-login", {
// //         email,
// //         password,
// //       });

// //       const token = response.data.token;
// //       if (token) {
// //         localStorage.setItem("companyToken", token);
// //         toast.success("Login successful!");
// //         setTimeout(() => {
// //           navigate("/company/dashboard");
// //         }, 2000);
// //       } else {
// //         toast.error("Login failed: No token received.");
// //       }
// //     } catch (error) {
// //       const err = error.response?.data;
// //       if (err?.field === "email") {
// //         setEmailError(err.message);
// //       } else if (err?.field === "password") {
// //         setPasswordError(err.message);
// //       } else {
// //         setError(err?.message || "Invalid credentials.");
// //       }
// //     }
// //   };

// //   return (
// //     <div className="relative flex items-center justify-center h-screen w-screen overflow-auto p-6 bg-black">
// //       <div className="absolute inset-0">
// //         <img
// //           src="https://img.freepik.com/free-photo/moored-ship-monaco-seaport_1268-14849.jpg?t=st=1746108132~exp=1746111732~hmac=436ace42dd3e9be18ec3fa22c3cff0f5aeeb54e4de70aaaf838dd1efa11bdfc6&w=1380"
// //           alt="Background"
// //           className="w-full h-full object-cover brightness-50"
// //         />
// //       </div>

// //       <div className="relative bg-white/10 backdrop-blur-lg p-10 shadow-2xl rounded-2xl w-full max-w-md border border-white/30 transition-all duration-300 hover:shadow-sky-500/50">
// //         <h2 className="text-4xl font-extrabold text-center text-white mb-6">Company Panel</h2>

// //         {error && <p className="text-red-400 text-sm text-center mb-4">{error}</p>}

// //         <form className="space-y-4" onSubmit={handleLogin}>
// //           <div>
// //             <input
// //               type="text"
// //               className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-white placeholder-gray-300 transition-all duration-300"
// //               placeholder="Enter Company Email"
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //             />
// //             {emailError && <p className="text-red-400 text-sm mt-1">{emailError}</p>}
// //           </div>

// //           <div>
// //             <input
// //               type="password"
// //               className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-white placeholder-gray-300 transition-all duration-300"
// //               placeholder="Enter Password"
// //               value={password}
// //               onChange={(e) => setPassword(e.target.value)}
// //             />
// //             {passwordError && <p className="text-red-400 text-sm mt-1">{passwordError}</p>}
// //           </div>

// //           <button
// //             type="submit"
// //             className="w-full mt-6 bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-400 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
// //           >
// //             Login
// //           </button>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default CompanyLogin;

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";

// const CompanyLogin = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [emailError, setEmailError] = useState("");
//   const [passwordError, setPasswordError] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("companyToken");
//     if (token) {
//       navigate("/company/dashboard");
//     }
//   }, [navigate]);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");
//     setEmailError("");
//     setPasswordError("");

//     let isValid = true;

//     if (!email.trim()) {
//       setEmailError("Please enter your email.");
//       isValid = false;
//     }

//     if (!password) {
//       setPasswordError("Please enter your password.");
//       isValid = false;
//     }

//     if (!isValid) return;

//     // ✅ Dummy Login Check
//     if (email === "demo@company.com" && password === "123456") {
//       localStorage.setItem("companyToken", "dummy-token");
//       toast.success("Logged in with demo credentials!");
//       return setTimeout(() => navigate("/company/dashboard"), 1500);
//     }

//     try {
//       const response = await axios.post("http://localhost:5000/api/company-login", {
//         email,
//         password,
//       });

//       const token = response.data.token;
//       if (token) {
//         localStorage.setItem("companyToken", token);
//         toast.success("Login successful!");
//         setTimeout(() => {
//           navigate("/company/dashboard");
//         }, 2000);
//       } else {
//         toast.error("Login failed: No token received.");
//       }
//     } catch (error) {
//       const err = error.response?.data;
//       if (err?.field === "email") {
//         setEmailError(err.message);
//       } else if (err?.field === "password") {
//         setPasswordError(err.message);
//       } else {
//         setError(err?.message || "Invalid credentials.");
//       }
//     }
//   };

//   return (
//     <div className="relative flex items-center justify-center h-screen w-screen overflow-auto p-6 bg-black">
//       <div className="absolute inset-0">
//         <img
//           src="https://img.freepik.com/free-photo/moored-ship-monaco-seaport_1268-14849.jpg?t=st=1746108132~exp=1746111732~hmac=436ace42dd3e9be18ec3fa22c3cff0f5aeeb54e4de70aaaf838dd1efa11bdfc6&w=1380"
//           alt="Background"
//           className="w-full h-full object-cover brightness-50"
//         />
//       </div>

//       <div className="relative bg-white/10 backdrop-blur-lg p-10 shadow-2xl rounded-2xl w-full max-w-md border border-white/30 transition-all duration-300 hover:shadow-sky-500/50">
//         <h2 className="text-4xl font-extrabold text-center text-white mb-6">Company Panel</h2>

//         {error && <p className="text-red-400 text-sm text-center mb-4">{error}</p>}

//         <form className="space-y-4" onSubmit={handleLogin}>
//           <div>
//             <input
//               type="text"
//               className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-white placeholder-gray-300 transition-all duration-300"
//               placeholder="Enter Company Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//             {emailError && <p className="text-red-400 text-sm mt-1">{emailError}</p>}
//           </div>

//           <div>
//             <input
//               type="password"
//               className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-white placeholder-gray-300 transition-all duration-300"
//               placeholder="Enter Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//             {passwordError && <p className="text-red-400 text-sm mt-1">{passwordError}</p>}
//           </div>

//           <button
//             type="submit"
//             className="w-full mt-6 bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-400 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
//           >
//             Login
//           </button>
//         </form>

//         <div className="text-center mt-6 text-sm text-white/70">
//           <p>Demo login: <strong>demo@company.com</strong> / <strong>123456</strong></p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CompanyLogin;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const CompanyLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("companyToken");
    if (token) {
      navigate("/company/dashboard");
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setEmailError("");
    setPasswordError("");

    let isValid = true;
    if (!email.trim()) {
      setEmailError("Please enter your email.");
      isValid = false;
    }
    if (!password) {
      setPasswordError("Please enter your password.");
      isValid = false;
    }
    if (!isValid) return;

    try {
      const response = await axios.post(
        "http://localhost:5000/api/company/login",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      const token = response.data.token;
      if (token) {
        localStorage.setItem("companyToken", token);
        toast.success("Login successful!");
        setTimeout(() => navigate("/company/dashboard"), 1500);
      } else {
        toast.error("Login failed: No token received.");
      }
    } catch (err) {
      const res = err.response?.data;

      if (err.response?.status === 403 && res?.error?.includes("not approved")) {
        setError(res.error);
        toast.error(res.error);
        return;
      }

      if (res?.field === "email") {
        setEmailError(res.message);
      } else if (res?.field === "password") {
        setPasswordError(res.message);
      } else {
        setError(res?.error || "Invalid credentials.");
      }
    }
  };

  return (
    <div className="relative flex items-center justify-center h-screen w-screen overflow-auto p-6 bg-black">
      <div className="absolute inset-0">
        <img
          src="https://img.freepik.com/free-photo/moored-ship-monaco-seaport_1268-14849.jpg"
          alt="Background"
          className="w-full h-full object-cover brightness-50"
        />
      </div>

      <div className="relative bg-white/10 backdrop-blur-lg p-10 shadow-2xl rounded-2xl w-full max-w-md border border-white/30 transition-all duration-300 hover:shadow-sky-500/50">
        <h2 className="text-xl text-center text-white mb-4">
          Sign in to your company
        </h2>

        <p className="text-center text-sm text-white mb-6">
          Or <Link to="/company/register" className="text-blue-300 underline hover:text-blue-200">
            Create an account
          </Link>
        </p>

        {error && <p className="text-red-400 text-sm text-center mb-4">{error}</p>}

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <input
              type="text"
              placeholder="Enter Company Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {emailError && <p className="text-red-400 text-sm mt-1">{emailError}</p>}
          </div>

          <div>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {passwordError && <p className="text-red-400 text-sm mt-1">{passwordError}</p>}
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-400 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default CompanyLogin;
