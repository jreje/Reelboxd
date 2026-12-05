import JustReviewed from "../home-page/JustReviewed";
import PopularReviews from "../home-page/PopularReviews";
import FilmRow from "./FilmRow";
import PopularFilms from "./PopularFilms";
import SearchItems from "./SearchItems";
import Sidebar from "./Sidebar";

export default function FilmsPage() {
    return(
        <main className="mx-auto w-full max-w-5xl pb-6 md:px-2">
            <SearchItems/>
            <PopularFilms/>
            <JustReviewed showIntro={false}/>
            <FilmRow title="Now in theaters" list="now-playing"/>
            <FilmRow title="Coming soon" list="upcoming"/>
            <FilmRow title="Top rated of all time" list="top-rated"/>

            <div className="flex flex-col md:flex-row">
                <div className="min-w-0 flex-[2]">
                    <PopularReviews/>
                </div>
                <div className="min-w-0 flex-[1]">
                    <Sidebar/>
                </div>
            </div>
        </main>
    )
}
