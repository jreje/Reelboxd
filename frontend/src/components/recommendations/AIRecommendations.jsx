import { useState } from "react";
import { Sparkles } from "lucide-react";
import { supabase } from "../../../supabase.js";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import RecommendationOption from "./RecommendationOption";
import RecommendationResults from "./RecommendationResults";

const MOODS = [
    { value: "surprise-me", label: "Surprise me" },
    { value: "emotional", label: "Something emotional" },
    { value: "mindbending", label: "Mind-bending" },
    { value: "feelgood", label: "Feel-good" },
    { value: "hidden", label: "Hidden Gems" },
    { value: "dark", label: "Dark & Intense" }
];

export default function AIRecommendations({ onTasteProfile }) {
    const [moods, setMoods] = useState([]);
    const [notes, setNotes] = useState("");
    const [onlyUnwatched, setOnlyUnwatched] = useState(true);
    const [useReviews, setUseReviews] = useState(true);
    const [result, setResult] = useState(null);
    const [shownIds, setShownIds] = useState([]);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const generate = async () => {
        setError("");
        setIsLoading(true);

        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) throw new Error("Please sign in again.");

            const response = await fetch("/api/recommendations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${session.access_token}`
                },
                body: JSON.stringify({ moods, notes, onlyUnwatched, useReviews, exclude: shownIds })
            });
            const body = await response.json().catch(() => null);

            if (!response.ok || !body) {
                throw new Error(body?.error ?? "Recommendations couldn't be generated.");
            }

            setResult(body);
            setShownIds((ids) => [...ids, ...body.recommendations.map((movie) => movie.id)]);
            onTasteProfile(body.tasteProfile);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="flex mx-4 justify-center flex-col">
            <span className="text-white text-2xl mt-8 text-center">What are you in the mood for?</span>
            <ToggleGroup multiple value={moods} onValueChange={setMoods} className="flex w-full flex-wrap mt-4">
                {MOODS.map(({ value, label }) => (
                    <ToggleGroupItem key={value} value={value} className="bg-reel-secondary text-gray-300 data-[pressed]:bg-[#16492D] data-[pressed]:text-reel-primary">{label}</ToggleGroupItem>
                ))}
            </ToggleGroup>
            <Textarea
                aria-label="Anything more specific?"
                maxLength={500}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Anything more specific? E.g. a film like Interstellar, but more unsettling..."
                className="bg-reel-secondary text-white placeholder:text-gray-500 placeholder:italic border-gray-700 rounded-lg min-h-32 resize-none focus-visible:ring-reel-primary mt-4"
            />
            <div className="flex flex-col gap-3 mt-4">
                <RecommendationOption label="Only recommend films I haven't watched" checked={onlyUnwatched} onChange={setOnlyUnwatched} />
                <RecommendationOption label="Consider my written reviews" checked={useReviews} onChange={setUseReviews} />
            </div>
            <Button onClick={generate} disabled={isLoading} className="w-full h-12 mt-4 bg-reel-primary text-white uppercase font-bold hover:bg-reel-primary/80">
                <Sparkles />
                {isLoading ? "Reading your reviews..." : "Generate recommendations"}
            </Button>
            {error && (
                <p role="alert" className="mt-4 rounded-sm border border-reel-orange bg-reel-orange/10 px-3 py-2 text-sm text-reel-orange">{error}</p>
            )}
            {result && <RecommendationResults recommendations={result.recommendations} reviewCount={result.reviewCount} />}
            <div className="flex justify-center items-center gap-1 py-6 text-sm text-gray-400">
                <Sparkles size={14} />
                <span>Powered by Google Gemini</span>
            </div>
        </div>
    )
}
