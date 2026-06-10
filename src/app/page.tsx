import { auth} from "@/auth";
import AdminDashboard from "@/Components/AdminDashboard";
import DeliveryBoy from "@/Components/DeliveryBoy";
import EditRoleMobile from "@/Components/EditRoleMobile";
import Nav from "@/Components/Nav";
import UserDashboard from "@/Components/UserDashboard";
import connectDB from "@/lib/db";
import User from "@/models/user.model";
import { redirect } from "next/navigation";

async function Home() {
  await connectDB()
  const session = await auth()

  if (!session?.user?.id) {
    redirect("/login")
  }

  const user = await User.findById(session.user.id)

  if (!user) {
   redirect("/login?error=SessionExpired");
  }

  const inComplete = !user.mobile || !user.role;

  if (inComplete) {
    return <EditRoleMobile/>
  }

  const plainUser = JSON.parse(JSON.stringify(user))
  return (
    <>
      <Nav user={plainUser}/>
      {user.role == "user" ? (
        <UserDashboard/>
      ) : user.role == "admin" ? (
        <AdminDashboard/>
      ) : <DeliveryBoy/>}
    </>
  )
}

export default Home