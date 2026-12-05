import { X, Heart } from "lucide-react"
import { useState } from "react"
import RatingSelector from "./RatingSelector";
import { Button } from "../ui/button";


export default function ReviewPage() {
    const [text, setText] = useState("");
    const [liked, setLiked] = useState(false);

    return (
        <div className="bg-slate-600 p-4 rounded-lg">
            <div className="flex flex-row justify-between mb-4 border-b-1 border-slate-700 pb-2 ">
                <h1 className="text-white font-semibold text-2xl">I watched...</h1>
                <button>
                    <X className="text-2xl text-gray-300"></X>
                </button>
            </div>

            <article className="flex flex-col gap-3 py-4 md:flex-row">
                <img className="w-32 shrink-0 aspect-[2/3] object-cover rounded-sm border border-reel-secondary md:self-start" src="https://placehold.co/720x1280" alt="Movie poster" />
                <div className="flex flex-1 min-w-0 flex-col gap-2">
                    <h3 className="font-serif text-lg leading-tight font-bold text-white">
                        Movie Name <span className="font-sans text-base font-normal text-[#9ab]">Year</span>
                    </h3>

                    <textarea 
                        type="text"
                        value={text}
                        placeholder="Add a review..."
                        onChange={(e) => setText(e.target.value)}
                        className="p-2 w-full h-full bg-blue-100 rounded"
                    ></textarea>

                    <div className="flex justify-between">
                        <RatingSelector/>
                        <div className="flex flex-col text-white">
                            <span>Like</span>
                            <button
                                type="button"
                                onClick={() => setLiked((current) => !current)}
                            >
                                <Heart 
                                    strokeWidth={0} 
                                    className={liked 
                                        ? "fill-reel-orange"
                                        : "fill-slate-900"
                                    }
                                    />
                            </button>
                        </div>
                    </div>
                </div>
            </article>
            <div className="flex justify-end">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {}}
                    className="justify-end shrink-0 py-2 px-3 bg-reel-primary text-sm sm:text-base text-gray-300 rounded-2xl font-semibold font-sans"
                    >
                        Save
                </Button>
            </div>
        </div>
    )
}