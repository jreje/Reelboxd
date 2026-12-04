import { Badge } from "../ui/badge"

export default function TasteProfileComponent() {
    return (
        <div className="flex flex-col">
            <span className="uppercase text-gray-400">Your Taste Profile</span>
            <div className="flex gap-2 flex-row flex-wrap mt-2">
                <Badge className="rounded-full bg-[#34404C] text-[#CADBEB]">Psychological thrillers</Badge>
                <Badge className="rounded-full bg-[#34404C] text-[#CADBEB]">Sci-fi</Badge>
                <Badge className="rounded-full bg-[#34404C] text-[#CADBEB]">Character-driven</Badge>
                <Badge className="rounded-full bg-[#34404C] text-[#CADBEB]">Slow burn</Badge>
            </div>
            <span className="mt-4 text-gray-300">You gravitate toward morally complex characters, atmospheric storytelling and films that leave you thinking long after the credits.</span>
        </div>
    )
}