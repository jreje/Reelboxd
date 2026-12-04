import AIRecommendations from "./AIRecommendations";
import FilmDNAComponent from "./FilmDNAComponent";
import ReelboxdIntelligenceHeader from "./ReelboxdIntelligenceHeader";

export default function RecommendationPageContainer() {
    return (
        <main>
            <ReelboxdIntelligenceHeader />
            <FilmDNAComponent />
            <AIRecommendations />
        </main>
    )
}