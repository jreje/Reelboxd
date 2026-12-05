import Filters from "./Filters";

export default function SearchItems() {
    return (
        <div className="flex flex-col items-center gap-4 justify-between md:flex-row px-4 mt-8">
            <Filters/>
            <div className="flex flex-row gap-2">
                <h3 className="uppercase text-gray-400">Find a Film</h3>
                <input
                    type="text"
                    className="bg-reel-secondary rounded"
                ></input>
            </div>
        </div>
    )
}