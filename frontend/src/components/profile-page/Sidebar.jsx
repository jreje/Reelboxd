export default function Sidebar() {
    // Not sure how we're doing things here or if we need to
    return (
        <section className="flex flex-col text-reel-secondary mx-4 mt-10">
            <div className="flex justify-between">
                <span className="uppercase">Ratings</span>
                <a href="#" className="text-sm self-center uppercase">7</a>
            </div>
            <div className="flex flex-col divide-y divide-reel-second-gray border-t border-reel-secondary mt-2">
                Bar graph here
            </div>


            <div className="flex justify-between">
                <span className="uppercase">Activity</span>
                <a href="#" className="text-sm self-center uppercase">All</a>
            </div>
            <div className="flex flex-col divide-y divide-reel-second-gray border-t border-reel-secondary mt-2">
                Timeline of what the user has done
            </div>

        </section>
    );
}