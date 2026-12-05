import { Dialog } from "@base-ui/react/dialog";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useSession } from "../../lib/useSession";
import MovieSearch from "./MovieSearch";
import ReviewForm from "./ReviewForm";

function ReviewFlow({ onSaved }) {
    const [movie, setMovie] = useState(null);

    if (!movie) return <MovieSearch onSelect={setMovie} />;

    return <ReviewForm movie={movie} onChangeMovie={() => setMovie(null)} onSaved={onSaved} />;
}

const NAV_TRIGGER_CLASS = "flex cursor-pointer items-center gap-1 rounded border border-reel-primary bg-reel-primary px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-transparent hover:text-reel-primary";

export default function ReviewModal({ triggerClassName = NAV_TRIGGER_CLASS, children }) {
    const [isOpen, setIsOpen] = useState(false);
    const session = useSession();
    const navigate = useNavigate();

    const handleSaved = () => {
        setIsOpen(false);
        navigate("/profile");
    }

    return (
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
            <Dialog.Trigger className={triggerClassName}>
                {children ?? <><Plus size={16} /> Log</>}
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/70" />
                <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg md:max-w-2xl md:p-6 -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-sm border border-reel-secondary bg-reel-second-gray p-4">
                    <div className="mb-4 flex items-center justify-between border-b border-reel-secondary pb-2">
                        <Dialog.Title className="font-serif text-xl font-bold text-white">I watched...</Dialog.Title>
                        <Dialog.Close aria-label="Close" className="cursor-pointer text-[#9ab] hover:text-white">
                            <X size={24} />
                        </Dialog.Close>
                    </div>
                    {session && <ReviewFlow key={session.user.id} onSaved={handleSaved} />}
                    {session === null && (
                        <p className="py-6 text-center text-[#9ab]">
                            <Link to="/signin" onClick={() => setIsOpen(false)} className="text-white underline">Sign in</Link> to log a film.
                        </p>
                    )}
                </Dialog.Popup>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
