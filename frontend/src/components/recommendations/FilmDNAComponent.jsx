import { Fingerprint } from "lucide-react"

export default function FilmDNAComponent() {
    return (
        <div className="bg-reel-secondary p-4">
            <div className="text-white flex justify-between items-center">
                <span>Your film DNA</span>
                <Fingerprint size={24} />
            </div>
        </div>
    )
}