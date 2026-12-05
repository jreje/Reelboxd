import { Link } from "react-router";
import { DEFAULT_AVATAR } from "../../lib/avatar";
import { useApi } from "../../lib/useApi";

export default function Following({ username, count }) {
    const { data, error } = useApi(`/api/users/${encodeURIComponent(username)}/following`);

    return (
        <section>
            <div className="text-reel-secondary mx-4 mt-10">
                <div className="flex justify-between">
                    <span className="uppercase">Following</span>
                    <span className="text-sm self-center">{count}</span>
                </div>
                <div className="flex flex-wrap mt-2 pt-4 gap-3 border-t-1 border-color-reel-secondary">
                    {!data && <p className="text-[#9ab]">{error ?? "Loading..."}</p>}
                    {data?.users.length === 0 && <p className="text-[#9ab]">Not following anyone yet.</p>}
                    {data?.users.map((followed) => (
                        <Link key={followed.username} to={`/members/${encodeURIComponent(followed.username)}`} className="shrink-0">
                            <img
                                src={followed.avatarUrl ?? DEFAULT_AVATAR}
                                alt={followed.displayName}
                                title={followed.displayName}
                                className="size-8 rounded-full object-cover sm:size-16 md:size-20 lg:size-14"
                            />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
