"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import NavBar from "@/components/ui/nav-bar";

export interface iClientJoinPair {
    code: string;
}

export const ClientJoinPair: React.FC<iClientJoinPair> = ({
    code,
}: iClientJoinPair) => {
    const router = useRouter();

    const [msg, setMsg] = useState<string>("");

    const join = async () => {
        try {
            const res = await axios.post("/api/pair/join", {
                code: code,
            });
            setMsg("Paired");

            if (res.status === 409) {
                setMsg("Code in use");
            } else {
                router.push("/dashboard");
            }
        } catch (err: any) {
            if (err?.response.status === 401) {
                router.push(`/connect?next=/pair/${code}`);
                return;
            }

            const serverMsg =
                err?.response?.data?.toString?.() ??
                err?.response?.data?.message ??
                "Join failed";
            setMsg(serverMsg);
            return;
        }
    };

    return (
        <div className="p-10 flex flex-col">
            <NavBar text={"Pair Session"} />
            <div className="flex flex-col">
                <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
                    Pair Code: {code}
                </h4>
                <p className="leading-7 [&:not(:first-child)]:mt-6">{msg}</p>
            </div>
            <Button variant={"outline"} onClick={join} className="max-w-md">
                Join
            </Button>
        </div>
    );
};
