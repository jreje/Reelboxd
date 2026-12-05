import { Heart, Star, X } from "lucide-react"
import { useState } from "react";

export default function RatingSelector() {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [hovering, setHovering] = useState(false);
    let stars = [1, 2, 3, 4, 5];

    return (
        <div className="flex flex-col gap-1 text-sm text-white">
            <div className="flex flex-row justify-between">
                <span>Rating {rating} out of 5</span>
            </div>

            <div className="flex flex-row items-center">
                {stars.map((value) => (
                    <button
                        key={value}
                        type="button"
                        aria-label={`Rate ${value} out of 5 stars`}
                        aria-pressed={rating === value}
                        onMouseOver={() => {
                            setHoverRating(value);
                            setHovering(true);
                        }}
                        onMouseLeave={() => setHovering(false)}
                        onClick={() => setRating(value)}
                    >
                        <Star
                            strokeWidth={0}
                            className={
                                value <= (hoverRating || rating)
                                ? "fill-reel-primary"
                                : "fill-slate-900"
                            }
                        />
                    </button>
                ))}

                <button
                onClick={() => {
                    setHoverRating(0);
                    setRating(0);
                }}
                >
                    <X size={20} className={hovering ? "text-gray-300" : "text-gray-700"}/>   
                </button> 
            </div>
        </div>
    );
}