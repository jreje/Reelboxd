import { useState } from "react";
import { Link } from "react-router";
import { useSession } from "../../lib/useSession";
import AIRecommendations from "./AIRecommendations";
import FilmDNAComponent from "./FilmDNAComponent";
import ReelboxdIntelligenceHeader from "./ReelboxdIntelligenceHeader";

function SignedInRecommendations() {
    const [tasteProfile, setTasteProfile] = useState(null);

    return (
        <div className="mx-auto w-full max-w-5xl text-left md:max-w-2xl lg:grid lg:max-w-5xl lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start lg:gap-4 lg:px-2">
            <FilmDNAComponent tasteProfile={tasteProfile} />
            <AIRecommendations onTasteProfile={setTasteProfile} />
        </div>
    );
}

export default function RecommendationPageContainer() {
    const session = useSession();

    return (
        <main>
            <ReelboxdIntelligenceHeader />
            {session && <SignedInRecommendations key={session.user.id} />}
            {session === null && (
                <p className="mx-4 py-16 text-center text-[#9ab]">
                    <Link to="/signin" className="text-white underline">Sign in</Link> to get recommendations.
                </p>
            )}
        </main>
    );
}
