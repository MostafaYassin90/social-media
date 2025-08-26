// import { useState } from "react";
// import toast from "react-hot-toast";
// import { useNavigate } from "react-router-dom";

// const Login = ({ isLoggedIn, setIsLoggedIn }) => {
//   const [userName, setUsername] = useState("")
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const navigate = useNavigate();

//   if (isLoggedIn) {
//     navigate("/")
//   }

//   const onSubmitHandler = (e) => {
//     e.preventDefault();
//     if (userName === "" || email || "" || password || "") {
//       toast.error("Please Fill you fields")
//     }
//     if (password.length < 6) {
//       toast.error("Password Must Be At Least 6 Characters")
//       return null;
//     }
//     console.log({
//       username: userName,
//       email: email,
//       password: password
//     })
//     try {
//       setIsLoggedIn(true)
//       window.localStorage.setItem("isLogged", true)
//       navigate("/")
//     } catch (error) {
//       toast.error("Failed To Login")
//     }
//   }

//   return (
//     <div className="py-20 px-[3vw] sm:px-[4vw] md:px-[5vw] lg:px-[7vw]">

//       <div className="w-full mx-auto  lg:w-[800px] flex justify-center">
//         <form onSubmit={onSubmitHandler} className="w-full flex flex-col gap-6">
//           {/* Username */}
//           <div className="flex flex-col gap-2 w-full">
//             <label htmlFor="username">Username</label>
//             <input onChange={((event) => setUsername(event.target.value))} value={userName}
//               required id="username" type="username" placeholder="Type Here ..."
//               className="w-full py-2 px-3 rounded-md outline-none border border-gray-400"
//             />
//           </div>
//           {/* Email */}
//           <div className="flex flex-col gap-2 w-full">
//             <label htmlFor="email">Email</label>
//             <input onChange={((event) => setEmail(event.target.value))} value={email}
//               required id="email" type="email" placeholder="Type Here ..."
//               className="w-full py-2 px-3 rounded-md outline-none border border-gray-400"
//             />
//           </div>
//           {/* Password */}
//           <div className="flex flex-col gap-2 w-full">
//             <label htmlFor="password">Password</label>
//             <input onChange={((event) => setPassword(event.target.value))} value={password}
//               required id="password" type="password" placeholder="Type Here ..."
//               className="w-full py-2 px-3 rounded-md outline-none border border-gray-400"
//             />
//           </div>
//           {/* Submit Button */}
//           <button type="submit" className="w-full block py-2 px-3 rounded-md bg-[#0075ff] text-white cursor-pointer">Register</button>
//         </form>
//       </div>

//     </div>
//   )
// }

// export default Login