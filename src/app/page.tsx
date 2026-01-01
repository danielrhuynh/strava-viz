import { Button } from "@/components/ui/button";

const Home: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen justify-center items-center">
            <h1 className="scroll-m-20 text-center text-8xl font-extrabold tracking-tight text-balance text-shadow-sm text-shadow-slate-500 mb-6">
                Strava-Viz
            </h1>
            <a href="/api/login">
                <Button variant="outline" className="min-w-sm cursor-pointer">
                    Connect Strava
                </Button>
            </a>
        </div>
    );
};

export default Home;
