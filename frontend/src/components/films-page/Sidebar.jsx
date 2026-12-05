export default function Sidebar() {
    return (
        <section className="flex flex-col text-reel-secondary mx-4 mt-10">
            <div className="flex justify-between">
                <span className="uppercase">Popular Reviewers</span>
                <a href="#" className="text-sm self-center uppercase">More</a>
            </div>
            <div className="mt-2 border-t border-reel-secondary pt-4">
                <div className="grid w-fit grid-cols-3 gap-1">
                    <img className="w-20 aspect-[2/3] object-cover" src="https://placehold.co/720x1280" alt="Movie" />
                    <img className="w-20 aspect-[2/3] object-cover" src="https://placehold.co/720x1280" alt="Movie" />
                    <img className="w-20 aspect-[2/3] object-cover" src="https://placehold.co/720x1280" alt="Movie" />
                    <img className="w-20 aspect-[2/3] object-cover" src="https://placehold.co/720x1280" alt="Movie" />
                    <img className="w-20 aspect-[2/3] object-cover" src="https://placehold.co/720x1280" alt="Movie" />
                    <img className="w-20 aspect-[2/3] object-cover" src="https://placehold.co/720x1280" alt="Movie" />
                </div>  
            </div>
        </section>
    );
}