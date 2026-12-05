import { CirclePlus } from "lucide-react";

export default function Sidebar() {
    return (
        <section className="flex flex-col text-reel-secondary mx-4 mt-10">
            <div className="flex justify-between">
                <span className="uppercase">Popular Reviewers</span>
                <a href="#" className="text-sm self-center uppercase">More</a>
            </div>
            <div className="mt-2 border-t border-reel-secondary">
                <article className="flex justify-between items-center gap-2 py-4">
                        <div className="flex gap-3 flex-row items-center"> 
                            <img
                            src="https://s.ltrbxd.com/static/img/avatar220-BlsAxsT2.png"
                            alt=""
                            className="size-6 shrink-0 rounded-full object-cover sm:size-12 md:size-16"
                            />
                            <div className="gap-2 min-w-0">
                                <h3 className="font-serif text-lg leading-tight font-bold text-white">Name</h3>
                                <h4 className="">891 Films, 593 Reviews</h4>
                            </div>
                        </div>
                        <button
                            aria-label="Follow User"
                        >
                            <CirclePlus size={32}/>
                        </button>
                </article>  
            </div>
        </section>
    );
}