import JustReviewed from "../home-page/JustReviewed";
import PopularReviews from "../home-page/PopularReviews";
import PopularFilms from "./PopularFilms";
import SearchItems from "./SearchItems";
import Sidebar from "./Sidebar";

export default function FilmsPage() {
    return(
        <div>
            <SearchItems/>
            <PopularFilms/>
            <div className="text-reel-secondary px-4 pt-4">
                <div className="flex justify-between border-b-1 border-reel-secondary pb-2">
                    <span className="uppercase">Just reviewed...</span>
                    <span className="text-sm self-center">0 films watched</span>
                </div>
                
                <div className="grid grid-cols-4 max-w-100 mt-2 pt-2 gap-1">
                    <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                    <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                    <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                    <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                </div>
            </div>

            <div className="flex flex-col md:flex-row">
                <div className="flex-[3]">
                    <PopularReviews/>
                </div>
                <div className="flex-[1]">
                    <Sidebar/>
                </div>
            </div>
        </div>
    )
}