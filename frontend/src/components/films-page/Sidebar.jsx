import { CircleCheck, CirclePlus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { apiRequest } from "../../lib/apiRequest";
import { DEFAULT_AVATAR } from "../../lib/avatar";
import { useApi } from "../../lib/useApi";
import { useSession } from "../../lib/useSession";

function Reviewer({ reviewer, isSignedIn }) {
    const [followed, setFollowed] = useState(reviewer.followed);
    const [isBusy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const profilePath = `/members/${encodeURIComponent(reviewer.username)}`;
    const Icon = followed ? CircleCheck : CirclePlus;

    const toggleFollow = async () => {
        if (!isSignedIn) {
            navigate("/signin");
            return;
        }

        setBusy(true);
        setError("");

        try {
            await apiRequest(`/api/users/${encodeURIComponent(reviewer.username)}/follow`, { method: followed ? "DELETE" : "PUT" });
            setFollowed(!followed);
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <li className="py-3">
            <div className="flex justify-between items-center gap-2">
                <Link to={profilePath} className="group flex min-w-0 gap-3 items-center">
                    <img
                        src={reviewer.avatarUrl ?? DEFAULT_AVATAR}
                        alt=""
                        className="size-10 shrink-0 rounded-full border border-reel-secondary object-cover sm:size-12"
                    />
                    <div className="min-w-0 text-left">
                        <h3 className="truncate font-serif text-lg leading-tight font-bold text-white group-hover:text-reel-blue">{reviewer.displayName}</h3>
                        <p className="text-sm text-[#9ab]">
                            {reviewer.filmCount} {reviewer.filmCount === 1 ? "film" : "films"}, {reviewer.reviewCount} {reviewer.reviewCount === 1 ? "review" : "reviews"}
                        </p>
                    </div>
                </Link>
                <button
                    type="button"
                    aria-label={`Follow ${reviewer.displayName}`}
                    aria-pressed={followed}
                    disabled={isBusy}
                    onClick={toggleFollow}
                    className={`shrink-0 cursor-pointer disabled:opacity-50 ${followed ? "text-reel-primary" : "hover:text-white"}`}
                >
                    <Icon size={28}/>
                </button>
            </div>
            {error && <p role="alert" className="mt-1 text-sm text-reel-orange">{error}</p>}
        </li>
    );
}

function ReviewerList({ isSignedIn }) {
    const { data, error } = useApi("/api/feed/reviewers");

    if (!data) return <p className="py-6 text-center text-[#9ab]">{error ?? "Loading reviewers..."}</p>;
    if (data.reviewers.length === 0) return <p className="py-6 text-center text-[#9ab]">No reviewers yet.</p>;

    return (
        <ul className="divide-y divide-reel-second-gray">
            {data.reviewers.map((reviewer) => (
                <Reviewer key={reviewer.username} reviewer={reviewer} isSignedIn={isSignedIn}/>
            ))}
        </ul>
    );
}

export default function Sidebar() {
    const session = useSession();

    return (
        <section className="flex flex-col text-reel-secondary mx-4 mt-10">
            <div className="flex justify-between">
                <span className="uppercase">Popular Reviewers</span>
                <Link to="/members" className="text-sm self-center uppercase hover:text-white">More</Link>
            </div>
            <div className="mt-2 border-t border-reel-secondary">
                {session !== undefined && <ReviewerList key={session?.user.id ?? "guest"} isSignedIn={Boolean(session)}/>}
            </div>
        </section>
    );
}
