import { useEffect, useState } from "react"
import { Link } from "react-router-dom";
import { cn } from "cn";
import { buttonVariants } from "../ui/button";
import { useSession } from "../../lib/useSession";
import ReviewModal from "../review-page/ReviewModal";

export default function HeroSection() {

    const [movie, setMovie] = useState(null);
    const session = useSession();
    const actionClass = cn(buttonVariants({ className: "bg-reel-primary mx-8 py-6 text-lg font-semibold mt-4 font-sans md:self-center md:px-10 md:mt-6" }));

    useEffect(() => {
        fetch("/api/movies/random")
            .then(res => {
                if (!res.ok) {
                    throw new Error("Movie unavailable.");
                }
                else {
                    return res.json();
                }
            })
            .then(data => {
                console.log(data);
                setMovie(data);
            })
            .catch(console.error)

    }, []);

    return (
        <div className="grid">
            {movie && (
                <div className="relative col-start-1 row-start-1">
                    <img className="h-100 w-full object-cover md:h-112 lg:h-136" src={`https://image.tmdb.org/t/p/original${movie.backdrop}`} alt={movie.title + " poster"} />
                    <div className="absolute inset-0 bg-radial from-transparent from-30% to-reel-background/90" />
                    <div className="absolute inset-0 bg-linear-to-t from-reel-background via-transparent to-transparent" />
                </div>
            )}
            <div className="flex flex-col text-center text-2xl text-white md:text-3xl lg:text-4xl lg:gap-1 col-start-1 row-start-1 z-50 font-bold place-self-center font-serif">
                <span>Track the films you watch.</span>
                <span>Tell your friends what's up.</span>
                <span>Find your next film.</span>
                {session && <ReviewModal triggerClassName={cn(actionClass, "cursor-pointer")}>Review a film</ReviewModal>}
                {session === null && <Link to="/signup" className={actionClass}>Get started -- It's free!</Link>}
            </div>
        </div>

    )
}