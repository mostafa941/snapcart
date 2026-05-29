import {
  ArrowLeft,
  EyeIcon,
  EyeOff,
  Leaf,
  Loader2,
  Lock,
  LogIn,
  Mail,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import {useState } from "react";
type propType = {
  previousStep: (s: number) => void;
};
import googleImage from "@/assets/google.png";
import axios from "axios";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
function RegisterForm({ previousStep }: propType) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter()

  const handelRegister = async (eo:React.FormEvent) => { 
    eo.preventDefault()
    setLoading(true)
    try {
        const result = await axios.post("/api/auth/register" , {
            name,email,password
            
        })

        router.push("/login")
        setLoading(false)
    } catch (error) {
        console.log(error)
        setLoading(false)
    }
   }
  return (
    <div className="flex flex-col items-center justify-center px-6 py-10 min-h-screen bg-white relative">
      <div
        onClick={() => {
          previousStep(1);
        }}
        className="absolute top-6 left-6 flex items-center gap-2 text-green-700 hover:text-green-800 cursor-pointer transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back</span>
      </div>

      <motion.h1
        initial={{
          y: -10,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
        }}
        className="text-4xl font-extrabold text-green-700"
      >
        Create Account
      </motion.h1>

      <p className="text-gray-600 flex items-center gap-2 mb-8">
        Join Snapcart today <Leaf className="w-5 h-5 text-green-400" />
      </p>
      <motion.form
      onSubmit={handelRegister}
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.6,
        }}
        className="flex flex-col gap-5 w-full max-w-sm"
      >
        <div className="relative">
          <User className="absolute top-3.5 left-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-green-500 focus:outline-none"
            onChange={(eo) => {
              setName(eo.target.value);
            }}
            value={name}
          />
        </div>
        <div className="relative">
          <Mail className="absolute top-3.5 left-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Your Email"
            className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-green-500 focus:outline-none"
            onChange={(eo) => {
              setEmail(eo.target.value);
            }}
            value={email}
          />
        </div>
        <div className="relative">
          <Lock className="absolute top-3.5 left-3 w-5 h-5 text-gray-400" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Your Password"
            className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-green-500 focus:outline-none"
            onChange={(eo) => {
              setPassword(eo.target.value);
            }}
            value={password}
          />
          {showPassword ? (
            <EyeOff
              className="absolute right-3 top-3.5 w-5 h-5 text-gray-500"
              onClick={() => {
                setShowPassword(false);
              }}
            />
          ) : (
            <EyeIcon
              className="absolute right-3 top-3.5 w-5 h-5 text-gray-500"
              onClick={() => {
                setShowPassword(true);
              }}
            />
          )}
        </div>

        {(() => {
          const formValidation = name !== "" && email !== "" && password !== "";
          return (
            <button
            disabled={!formValidation || loading}
              className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 shadow-md inline-flex items-center justify-center gap-2 ${
                formValidation
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
             {loading ? <Loader2 className="w-5 h-5 animate-spin" /> :  "Register"}
            </button>
          );
        })()}

        <div className="flex items-center text-gray-400 gap-2 text-sm mt-2">
          <span className="flex-1 h-px bg-gray-300"></span>
          OR
          <span className="flex-1 h-px bg-gray-300"></span>
        </div>

        <button type="button" onClick={() => {signIn("google" , {callbackUrl:"/"})}} className="w-full flex items-center justify-center gap-3 border border-gray-300 hover:bg-gray-50 py-3 rounded-xl text-gray-700 transition-all duration-200 font-medium cursor-pointer">
          <Image src={googleImage} width={20} height={20} alt="googleImage" />
          Continue with Google
        </button>
      </motion.form>
      <p className="text-gray-600 mt-6 text-sm flex items-center gap-1" onClick={() => { router.push("/login") }}>Already have an account ? <LogIn className="w-4 h-4"/> <span className="text-green-600 font-medium cursor-pointer">Sign in</span></p>
    </div>
  );
}

export default RegisterForm;
