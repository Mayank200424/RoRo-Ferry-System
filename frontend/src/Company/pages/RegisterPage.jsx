// // // import React, { useState } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import toast from "react-hot-toast";

// // // const CompanyRegister = () => {
// // //   const navigate = useNavigate();
// // //   const [formData, setFormData] = useState({
// // //     companyName: "",
// // //     email: "",
// // //     password: "",
// // //     contact: "",
// // //     address: ""
// // //   });

// // //   const handleChange = (e) => {
// // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // //   };

// // //   const handleSubmit = (e) => {
// // //     e.preventDefault();

// // //     // TODO: send formData to backend API
// // //     console.log("Registering company:", formData);

// // //     toast.success("Registration successful");
// // //     navigate("/company/login");
// // //   };

// // //   return (
// // //     <div className="max-w-md mx-auto p-6 bg-white rounded shadow mt-10">
// // //       <h2 className="text-2xl font-bold mb-4 text-center">Company Register</h2>
// // //       <form onSubmit={handleSubmit} className="space-y-4">
// // //         <input name="companyName" type="text" placeholder="Company Name" onChange={handleChange} className="w-full border p-2 rounded" required />
// // //         <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full border p-2 rounded" required />
// // //         <input name="contact" type="text" placeholder="Contact Number" onChange={handleChange} className="w-full border p-2 rounded" required />
// // //         <input name="address" type="text" placeholder="Company Address" onChange={handleChange} className="w-full border p-2 rounded" />
// // //         <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full border p-2 rounded" required />
// // //         <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Register</button>
// // //       </form>
// // //     </div>
// // //   );
// // // };

// // // export default CompanyRegister;

// // import React, { useState } from "react";
// // import axios from "axios";
// // import toast from "react-hot-toast";

// // const CompanyRegister = () => {
// //   const [form, setForm] = useState({
// //     name: "",
// //     email: "",
// //     password: "",
// //     profilePhoto: null,
// //   });
// //   const [preview, setPreview] = useState(null);
// //   const [errors, setErrors] = useState({});

// //   const handleChange = (e) => {
// //     const { name, value, files } = e.target;
// //     if (name === "profilePhoto") {
// //       const file = files[0];
// //       setForm({ ...form, profilePhoto: file });
// //       setPreview(URL.createObjectURL(file));
// //     } else {
// //       setForm({ ...form, [name]: value });
// //     }
// //   };

// //   const validate = () => {
// //     const errs = {};
// //     if (!form.name.trim()) errs.name = "Company name is required.";
// //     if (!form.email.trim()) errs.email = "Email is required.";
// //     if (!form.password) errs.password = "Password is required.";
// //     if (!form.profilePhoto) errs.profilePhoto = "Profile photo is required.";
// //     return errs;
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     const validationErrors = validate();
// //     setErrors(validationErrors);
// //     if (Object.keys(validationErrors).length > 0) return;

// //     try {
// //       const formData = new FormData();
// //       formData.append("name", form.name);
// //       formData.append("email", form.email);
// //       formData.append("password", form.password);
// //       formData.append("profilePhoto", form.profilePhoto);

// //       await axios.post("http://localhost:5000/api/company-register", formData);
// //       toast.success("Company registered successfully!");
// //       setForm({ name: "", email: "", password: "", profilePhoto: null });
// //       setPreview(null);
// //     } catch (err) {
// //       toast.error("Registration failed.");
// //       console.error(err);
// //     }
// //   };

// //   return (
// //     <div className="relative flex items-center justify-center h-screen w-screen overflow-auto p-6 bg-black">
// //       <div className="absolute inset-0">
// //         <img
// //           src="https://img.freepik.com/free-photo/moored-ship-monaco-seaport_1268-14849.jpg?t=st=1746108132~exp=1746111732~hmac=436ace42dd3e9be18ec3fa22c3cff0f5aeeb54e4de70aaaf838dd1efa11bdfc6&w=1380"
// //           alt="Sea Boat Background"
// //           className="w-full h-full object-cover brightness-50"
// //         />
// //       </div>

// //       <div className="relative bg-white/10 backdrop-blur-lg p-10 shadow-2xl rounded-2xl w-full max-w-md border border-white/30 transition-all duration-300 hover:shadow-sky-500/50">
// //         <h2 className="text-4xl font-extrabold text-center text-white mb-6">Company Register</h2>

// //         <form className="space-y-4" onSubmit={handleSubmit}>
// //           <div>
// //             <input
// //               type="text"
// //               name="name"
// //               placeholder="Enter Company Name"
// //               value={form.name}
// //               onChange={handleChange}
// //               className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
// //             />
// //             {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
// //           </div>

// //           <div>
// //             <input
// //               type="email"
// //               name="email"
// //               placeholder="Enter Company Email"
// //               value={form.email}
// //               onChange={handleChange}
// //               className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
// //             />
// //             {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
// //           </div>

// //           <div>
// //             <input
// //               type="password"
// //               name="password"
// //               placeholder="Enter Password"
// //               value={form.password}
// //               onChange={handleChange}
// //               className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
// //             />
// //             {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
// //           </div>

// //           <div>
// //             <input
// //               type="file"
// //               name="profilePhoto"
// //               accept="image/*"
// //               onChange={handleChange}
// //               className="w-full text-white mt-1"
// //             />
// //             {errors.profilePhoto && <p className="text-red-400 text-sm mt-1">{errors.profilePhoto}</p>}
// //             {preview && (
// //               <div className="mt-3 flex justify-center">
// //                 <img
// //                   src={preview}
// //                   alt="Profile Preview"
// //                   className="h-20 w-20 object-cover rounded-full border border-white shadow"
// //                 />
// //               </div>
// //             )}
// //           </div>

// //           <button
// //             type="submit"
// //             className="w-full mt-6 bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-400 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
// //           >
// //             Register
// //           </button>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default CompanyRegister;


// import React, { useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";

// const CompanyRegister = () => {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     city: "",
//     contactNumber: "",
//     logo: null,
//   });
//   const [preview, setPreview] = useState(null);
//   const [errors, setErrors] = useState({});
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "logo") {
//       const file = files[0];
//       setForm({ ...form, logo: file });
//       setPreview(URL.createObjectURL(file));
//     } else {
//       setForm({ ...form, [name]: value });
//     }
//   };

//   const validate = () => {
//     const errs = {};
//     if (!form.name.trim()) errs.name = "Company name is required.";
//     if (!form.email.trim()) errs.email = "Email is required.";
//     if (!form.password) errs.password = "Password is required.";
//     if (!form.city.trim()) errs.city = "City is required.";
//     if (!form.contactNumber.trim()) errs.contactNumber = "Contact number is required.";
//     if (!form.logo) errs.logo = "Company logo is required.";
//     return errs;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     setErrors(validationErrors);
//     if (Object.keys(validationErrors).length > 0) return;

//     try {
//       const formData = new FormData();
//       formData.append("name", form.name);
//       formData.append("email", form.email);
//       formData.append("password", form.password);
//       formData.append("city", form.city);
//       formData.append("contactNumber", form.contactNumber);
//       formData.append("logo", form.logo);

//       await axios.post("http://localhost:5000/api/company/register", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       toast.success("Company registered successfully!");
//       setTimeout(() => navigate("/company/login"), 1500);
//       setForm({ name: "", email: "", password: "", city: "", contactNumber: "", logo: null });
//       setPreview(null);
//     } catch (err) {
//       toast.error(err.response?.data?.error || "Registration failed.");
//       console.error(err);
//     }
//   };

//   return (
//     <div className="relative flex items-center justify-center h-screen w-screen overflow-auto p-6 bg-black">
//       <div className="absolute inset-0">
//         <img
//           src="https://img.freepik.com/free-photo/moored-ship-monaco-seaport_1268-14849.jpg"
//           alt="Sea Boat Background"
//           className="w-full h-full object-cover brightness-50"
//         />
//       </div>

//       <div className="relative bg-white/10 backdrop-blur-lg p-10 shadow-2xl rounded-2xl w-full max-w-md border border-white/30 transition-all duration-300 hover:shadow-sky-500/50">
//         <h2 className="text-4xl font-extrabold text-center text-white mb-6">Company Register</h2>


//         <form className="space-y-4" onSubmit={handleSubmit}>

//           {/* <div>
//             <input
//               type="file"
//               name="logo"
//               accept="image/*"
//               onChange={handleChange}
//               className="w-full text-white mt-1"
//             />
//             {errors.logo && <p className="text-red-400 text-sm mt-1">{errors.logo}</p>}
//             {preview && (
//               <div className="mt-3 flex justify-center">
//                 <img
//                   src={preview}
//                   alt="Logo Preview"
//                   className="h-20 w-20 object-cover rounded-full border border-white shadow"
//                 />
//               </div>
//             )}
//           </div> */}
//           <div className="flex flex-col items-center">
//             {/* Hidden file input */}
//             <input
//               type="file"
//               id="logo"
//               name="logo"
//               accept="image/*"
//               onChange={handleChange}
//               className="hidden"
//             />

//             {/* Circular clickable label */}
//             <label
//               htmlFor="logo"
//               className="flex items-center justify-center h-24 w-24 rounded-full border-2 border-dashed border-gray-400 cursor-pointer hover:border-blue-400 transition"
//             >
//               {preview ? (
//                 <img
//                   src={preview}
//                   alt="Logo Preview"
//                   className="h-24 w-24 object-cover rounded-full"
//                 />
//               ) : (
//                 <span className="text-white-500 text-sm text-center">Upload Logo</span>
//               )}
//             </label>

//             {/* Error Message */}
//             {errors.logo && (
//               <p className="text-red-400 text-sm mt-2">{errors.logo}</p>
//             )}
//           </div>


//           {["name", "email", "password", "city", "contactNumber"].map((field) => (
//             <div key={field}>
//               <input
//                 type={field === "password" ? "password" : "text"}
//                 name={field}
//                 placeholder={`Enter ${field.charAt(0).toUpperCase() + field.slice(1)}`}
//                 value={form[field]}
//                 onChange={handleChange}
//                 className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
//               />
//               {errors[field] && <p className="text-red-400 text-sm mt-1">{errors[field]}</p>}
//             </div>
//           ))}


//           <button
//             type="submit"
//             className="w-full mt-6 bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-400 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
//           >
//             Register
//           </button>
//           <p className="text-center text-sm text-white mt-4">
//             Already have an registered?{" "}
//             <Link to="/company/login" className="text-blue-400 underline hover:text-blue-300">
//               Sign in
//             </Link>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CompanyRegister;

import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const CompanyRegister = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    city: "",
    contactNumber: "",
    logo: null,
  });

  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "logo") {
      const file = files[0];
      setForm({ ...form, logo: file });
      setPreview(URL.createObjectURL(file));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Company name is required.";
    if (!form.email.trim()) errs.email = "Email is required.";
    if (!form.password) errs.password = "Password is required.";
    if (!form.confirmPassword) errs.confirmPassword = "Confirm password is required.";

    if (form.password !== form.confirmPassword)
      errs.confirmPassword = "Passwords do not match.";

    if (!form.city.trim()) errs.city = "City is required.";
    if (!form.contactNumber.trim()) errs.contactNumber = "Contact number is required.";
    if (!form.logo) errs.logo = "Company logo is required.";

    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("password", form.password);
      formData.append("city", form.city);
      formData.append("contactNumber", form.contactNumber);
      formData.append("logo", form.logo);

      await axios.post("http://localhost:5000/api/company/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Company registered successfully!");
      setTimeout(() => navigate("/company/login"), 1500);

      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        city: "",
        contactNumber: "",
        logo: null,
      });

      setPreview(null);
    } catch (err) {
      toast.error(err.response?.data?.error || "Registration failed.");
      console.error(err);
    }
  };

  return (
    <div className="relative flex items-center justify-center h-screen w-screen overflow-auto p-6 bg-black">
      <div className="absolute inset-0">
        <img
          src="https://img.freepik.com/free-photo/moored-ship-monaco-seaport_1268-14849.jpg"
          alt="Sea Boat Background"
          className="w-full h-full object-cover brightness-50"
        />
      </div>

      <div className="relative bg-white/10 backdrop-blur-lg p-10 shadow-2xl rounded-2xl w-full max-w-md border border-white/30 transition-all duration-300 hover:shadow-sky-500/50">
        <h2 className="text-4xl font-extrabold text-center text-white mb-6">
          Company Register
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Logo Upload */}
          <div className="flex flex-col items-center">
            <input
              type="file"
              id="logo"
              name="logo"
              accept="image/*"
              onChange={handleChange}
              className="hidden"
            />

            <label
              htmlFor="logo"
              className="flex items-center justify-center h-24 w-24 rounded-full border-2 border-dashed border-gray-400 cursor-pointer hover:border-blue-400 transition"
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Logo Preview"
                  className="h-24 w-24 object-cover rounded-full"
                />
              ) : (
                <span className="text-white text-sm text-center">Upload Logo</span>
              )}
            </label>

            {errors.logo && (
              <p className="text-red-400 text-sm mt-2">{errors.logo}</p>
            )}
          </div>

          {/* Input Fields */}
          {["name", "email", "password", "confirmPassword", "city", "contactNumber"].map(
            (field) => (
              <div key={field}>
                <input
                  type={
                    field === "password" || field === "confirmPassword"
                      ? "password"
                      : "text"
                  }
                  name={field}
                  placeholder={`Enter ${field
                    .charAt(0)
                    .toUpperCase() + field.slice(1)}`}
                  value={form[field]}
                  onChange={handleChange}
                  className="w-full p-4 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                {errors[field] && (
                  <p className="text-red-400 text-sm mt-1">{errors[field]}</p>
                )}
              </div>
            )
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full mt-6 bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-400 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
          >
            Register
          </button>

          <p className="text-center text-sm text-white mt-4">
            Already have a registered account?{" "}
            <Link to="/company/login" className="text-blue-400 underline hover:text-blue-300">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default CompanyRegister;
