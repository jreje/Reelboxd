import { Fingerprint } from "lucide-react"
import FilmDNACounterComponent from "./FilmDNACounterComponent"
import TasteProfileComponent from "./TasteProfileComponent"

export default function FilmDNAComponent() {
    return (
        <div className="bg-reel-secondary p-4 rounded-lg mx-4 mt-6 ">
            <div className="text-white flex justify-between items-center">
                <span>Your film DNA</span>
                <Fingerprint size={24} />
            </div>
            <FilmDNACounterComponent />
            <TasteProfileComponent />
        </div>
    )
}