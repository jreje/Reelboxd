import { useEffect, useState } from "react";
import { Link } from "react-router";
import { apiRequest } from "../../lib/apiRequest";
import { DEFAULT_AVATAR } from "../../lib/avatar";

export default function UserList({ url, emptyText }) {
    const [request, setRequest] = useState({ page: 1 });
    const [users, setUsers] = useState([]);
    const [result, setResult] = useState({ request: null, hasMore: false, error: null });
    const isLoading = result.request !== request;

    useEffect(() => {
        const controller = new AbortController();

        const load = async () => {
            try {
                const body = await apiRequest(`${url}?page=${request.page}`, { signal: controller.signal });
                if (controller.signal.aborted) return;
                setUsers((current) => {
                    const known = new Set(current.map((user) => user.username));
                    return [...current, ...body.users.filter((user) => !known.has(user.username))];
                });
                setResult({ request, hasMore: body.hasMore, error: null });
            } catch (error) {
                if (!controller.signal.aborted) {
                    setResult((current) => ({ ...current, request, error: error.message }));
                }
            }
        };

        load();
        return () => controller.abort();
    }, [url, request]);

    return (
        <div>
            <ul className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8">
                {users.map((user) => (
                    <li key={user.username} className="min-w-0 border-b border-reel-second-gray">
                        <Link to={`/members/${encodeURIComponent(user.username)}`} className="group flex items-center gap-3 py-3">
                            <img src={user.avatarUrl ?? DEFAULT_AVATAR} alt="" className="size-10 shrink-0 rounded-full border border-reel-secondary object-cover" />
                            <div className="min-w-0">
                                <p className="truncate font-bold text-white group-hover:text-reel-blue">{user.displayName}</p>
                                <p className="truncate text-sm text-[#9ab]">@{user.username}</p>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>

            {!isLoading && !result.error && users.length === 0 && <p className="py-10 text-center text-[#9ab]">{emptyText}</p>}

            {isLoading && <p className="py-6 text-center text-[#9ab]">Loading members...</p>}

            {!isLoading && result.error && (
                <div className="py-6 text-center">
                    <p role="alert" className="text-reel-orange">{result.error}</p>
                    <button type="button" onClick={() => setRequest({ ...request })} className="mt-2 cursor-pointer text-sm text-white underline">Try again</button>
                </div>
            )}

            {!isLoading && !result.error && result.hasMore && (
                <button
                    type="button"
                    onClick={() => setRequest({ page: request.page + 1 })}
                    className="my-4 w-full cursor-pointer rounded-sm bg-reel-second-gray py-3 text-sm font-semibold text-white uppercase hover:bg-reel-secondary"
                >
                    Load more
                </button>
            )}
        </div>
    );
}
