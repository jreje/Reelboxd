import FavoriteFilms from "./FavoriteFilms";
import ProfileHeader from "./ProfileHeader";
import Following from "./Following";
import RecentReviews from "./RecentReviews";
import Sidebar from "./Sidebar";

export default function ProfilePage() {
    return (
        <div>
            <ProfileHeader/>
            <main className="flex flex-row">
                <section className="flex-1">
                    <FavoriteFilms/>
                    <RecentReviews/>
                    <Following/>
                </section>

                <div className="w-1/4">
                    <Sidebar/> 
                </div>
            </main>
        </div>
    );
}