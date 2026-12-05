import { ChevronDown } from "lucide-react"

export default function Filter({ label }) {
    return (
        <div className="flex flex-row w-full items-center">
            <span className="uppercase">{label}</span>
            <ChevronDown/>
        </div>
    )
}