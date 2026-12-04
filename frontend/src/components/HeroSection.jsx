import { useEffect, useState } from "react"

export default function HeroSection() {

    const [movie, setMovie] = useState(null);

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
        .then(setMovie)
        .catch(console.error)
        console.log(movie)
    }, [])

    return (
        <div>

        </div>
    )
}