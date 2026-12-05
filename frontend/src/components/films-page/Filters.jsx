import Filter from "./Filter"

export default function Filters() {
    const filters = ["Year", "Rating", "Popular", "Genre", "Service"];
    return (
        <section className="flex flex-col uppercase text-gray-400 gap-2 items-center md:flex-row">
            <h3 className="">Browse By</h3>
            <ul className="md:inline-flex border-1 border-gray-400 rounded p-2 mx-4">
                {filters.map((filterName) => (
                    <li key={filterName}>
                        <Filter label={filterName}/>
                    </li>
                ))
                }
            </ul>
        </section>
    )
}