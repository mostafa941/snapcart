"use client";
import axios from "axios";
import { ArrowRight, Bike, Router, User, UserCog } from "lucide-react";
import { motion } from "motion/react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useRouter } from 'next/navigation';
import { useState } from "react";

function EditRoleMobile() {
  const [roles, setRoles] = useState([
    { id: "admin", label: "Admin", icon: UserCog },
    { id: "user", label: "User", icon: User },
    { id: "deliveryBoy", label: "Delivery Boy", icon: Bike },
  ]);

  const [selectedRole, setSelectedRole] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
const router = useRouter()
const {update} = useSession()
  const handelEdit = async() => { 
     setLoading(false);
    try {
        setLoading(true);
        const result = await axios.post("/api/user/edit-role-mobile",{
            role:selectedRole,
            mobile
        })

        await update({role:selectedRole})

        router.push("/")
    } catch (error) {
       console.log("Error updating profile:", error);
       setLoading(false);
    }
   }
  return (
    <div>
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
        className="text-3xl md:text-4xl font-extrabold text-green-700 text-center mt-8"
      >
        Select Your Role
      </motion.h1>

      <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-10">
        {roles.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole == role.id;
          return (
            <motion.div
              key={role.id}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setSelectedRole(role.id);
              }}
              className={`flex flex-col items-center justify-center w-48 h-44 rounded-2xl border-2 transition-all cursor-pointer
                        ${
                          isSelected
                            ? "border-green-600 bg-green-400 text-white shadow-lg"
                            : "border-gray-300 bg-white hover:border-green-400"
                        }
                        
                    `}
            >
              <Icon />
              <span>{role.label}</span>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 0.5,
          duration: 0.6,
        }}

        className="flex flex-col items-center mt-10"
      >

        <label htmlFor="mobile" className="text-gray-700 font-medium mb-2">Enter Your Mobile Number</label>
        <input onChange={(eo) => { setMobile(eo.target.value) }} type="tel" id="mobile" className="w-64 md:w-80 border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none text-gray-800" placeholder="Tel: 00000000000" />
      <motion.button
        initial={{
          y: 20,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          delay: 0.7,
        }}
       disabled={mobile.length !== 11 || !selectedRole || loading}

        className={`inline-flex gap-2 font-semibold mt-6 py-3 px-8 rounded-2xl shadow-md
            transition-all duration-200 
            ${selectedRole && mobile.length === 11 && !loading
             ? "bg-green-600 hover:bg-green-700 text-white cursor-pointer"
             : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }
            
            `}

            onClick={handelEdit}
      >

        {loading ? "Saving..." : "Go to Home"} <ArrowRight />

      </motion.button>
      </motion.div>
    </div>
  );
}

export default EditRoleMobile;
