import { redirect } from "next/navigation";
import ClientDashboard from "./client-dashboard";
import { cookies } from "next/headers";
import { getPair } from "@/utils/get-pair";
import { getKudos } from "@/utils/get-kudos";
import { getFriendKey } from "@/utils/getFriendKey";

const Dashboard: React.FC = async () => {
    const cookieStore = await cookies();
    const sessionID = cookieStore.get("session")?.value;

    console.log(sessionID);

    if (!sessionID) {
        redirect("/api/login");
    }

    const kudoers = await getKudos();

    if (!kudoers) {
        console.log("dashboard: Could not retrive kudoers");
        return <ClientDashboard />;
    }

    const friendKey = await getFriendKey(sessionID);

    if (friendKey) {
        console.log(kudoers.get(friendKey));
        console.log(kudoers.get("MayaB"));
    }

    return <ClientDashboard data={kudoers} friendKey={friendKey} />;
};

export default Dashboard;
