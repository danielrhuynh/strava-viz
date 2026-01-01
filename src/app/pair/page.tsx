"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import NavBar from "@/components/ui/nav-bar";

const Join: React.FC = () => {
    const [code, setCode] = useState<string>("");

    const router = useRouter();
    const join = async () => {
        try {
            await axios.post("/api/pair/join", {
                code: code,
            });

            router.push("/dashboard");
        } catch (err: any) {
            console.log(err);
            if (err?.response?.status === 409) {
                console.log("error 2");
                toast.error("Error", {
                    description: "Pairing code is in use",
                });
            }
            if (err?.response.status === 401) {
                router.push(`/connect?next=/pair/${code}`);
                return;
            }
        }
    };

    return (
        <div className="p-10 flex flex-col">
            <NavBar text={"Join Session"} />
            <div className="flex flex-col gap-4 min-w-2xl mx-auto my-auto">
                <Input
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Pair Code Ex: f97fd49d8b813595642a2197b006681"
                ></Input>
                <Button variant={"outline"} onClick={join}>
                    Join
                </Button>
            </div>
        </div>
    );
};

export default Join;
