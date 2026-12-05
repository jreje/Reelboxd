import { useApi } from "../../lib/useApi";

const DEFAULT_AVATAR = "https://s.ltrbxd.com/static/img/avatar220-BlsAxsT2.png";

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
                        <img
                            key={followed.username}
                            src={DEFAULT_AVATAR}
                            alt={followed.displayName}
                            title={followed.displayName}
                            className="size-8 shrink-0 rounded-full object-cover sm:size-16 md:size-20"
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
