import { Check } from "lucide-react"

export default function RecommendationOption({ label, checked, onChange }) {
    return (
        <label className="flex items-center gap-3 text-gray-200 cursor-pointer">
            <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-gray-500 text-transparent peer-checked:border-white peer-checked:bg-white peer-checked:text-reel-background peer-focus-visible:ring-2 peer-focus-visible:ring-reel-primary">
                <Check size={14} strokeWidth={3} />
            </span>
            {label}
        </label>
    )
}
