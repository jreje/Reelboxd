import { Badge } from "../ui/badge"

export default function TasteProfileComponent({ tasteProfile }) {
    return (
        <div className="flex flex-col">
            <span className="uppercase text-gray-400">Your Taste Profile</span>
            {!tasteProfile && (
                <span className="mt-2 text-gray-300">Generate recommendations to see what your reviews say about your taste.</span>
            )}
            {tasteProfile && (
                <>
                    <div className="flex gap-2 flex-row flex-wrap mt-2">
                        {tasteProfile.tags.map((tag) => (
                            <Badge key={tag} className="rounded-full bg-[#34404C] text-[#CADBEB]">{tag}</Badge>
                        ))}
                    </div>
                    <span className="mt-4 text-gray-300">{tasteProfile.summary}</span>
                </>
            )}
        </div>
    )
}
