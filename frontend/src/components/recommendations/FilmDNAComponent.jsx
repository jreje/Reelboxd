import { Fingerprint } from "lucide-react"
import FilmDNACounterComponent from "./FilmDNACounterComponent"
import TasteProfileComponent from "./TasteProfileComponent"

export default function FilmDNAComponent({ tasteProfile }) {
    return (
        <div className="bg-reel-secondary p-4 rounded-lg mx-4 mt-6 md:p-6 lg:mt-8">
            <div className="text-white flex justify-between items-center">
                <span>Your film DNA</span>
                <Fingerprint size={24} />
            </div>
            <FilmDNACounterComponent />
            <TasteProfileComponent tasteProfile={tasteProfile} />
        </div>
    )
}
