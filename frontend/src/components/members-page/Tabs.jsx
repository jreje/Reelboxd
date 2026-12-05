export default function Tabs({ tabs, selected, onSelect }) {
    return (
        <div className="mt-5 flex gap-6 overflow-x-auto border-b border-reel-secondary">
            {tabs.map(({ value, label }) => (
                <button
                    key={value}
                    type="button"
                    aria-pressed={selected === value}
                    onClick={() => onSelect(value)}
                    className={`cursor-pointer border-b-2 pb-2 text-sm font-semibold uppercase ${selected === value ? "border-reel-primary text-white" : "border-transparent text-[#9ab] hover:text-white"}`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
