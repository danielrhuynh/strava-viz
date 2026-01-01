"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import { useRouter } from "next/navigation";
import { HomeIcon } from "lucide-react";

interface iNavBar {
    text: string;
}

const NavBar: React.FC<iNavBar> = ({ text }: iNavBar) => {
    const router = useRouter();

    const handleCreate = async () => {
        const url = "/api/pair/create";
        const res = await axios.post(url);

        const data = res.data;
        router.push(data.url);
    };

    const handleJoin = async () => {
        router.push("/pair");
    };

    const handleLogout = async () => {
        window.location.href = "/api/logout";
    };

    const handleHome = () => {
        router.push("/dashboard");
    };

    return (
        <div className="flex items-center justify-between mb-4">
            <div className="flex flex-row items-center gap-4">
                <h1 className="text-4xl font-extrabold tracking-tight text-balance text-shadow-sm text-shadow-slate-500">
                    {text}
                </h1>
                <Button variant={"outline"} onClick={handleHome}>
                    <HomeIcon />
                </Button>
            </div>
            <div className="flex flex-row gap-4">
                <Button variant="outline" onClick={handleCreate}>
                    Create Pair
                </Button>
                <Button variant="outline" onClick={handleJoin}>
                    Join Pair
                </Button>
                <Button variant="outline" onClick={handleLogout}>
                    Logout
                </Button>
            </div>
        </div>
    );
};

export default NavBar;
