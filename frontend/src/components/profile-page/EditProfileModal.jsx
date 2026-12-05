import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useState } from "react";
import { supabase } from "../../../supabase.js";
import { AuthField } from "../signin/AuthLayout";
import { Button } from "../ui/button";

function EditProfileForm({ user, onSaved }) {
    const [displayName, setDisplayName] = useState(user.displayName);
    const [username, setUsername] = useState(user.username);
    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const save = async (e) => {
        e.preventDefault();
        setError("");

        const updated = { displayName: displayName.trim(), username: username.trim() };

        if (!updated.displayName) {
            setError("Please enter your name.");
            return;
        }
        if (updated.username !== user.username && !/^[A-Za-z0-9_]{3,20}$/.test(updated.username)) {
            setError("Usernames must be 3-20 letters, numbers, or underscores.");
            return;
        }

        setIsSaving(true);

        try {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) throw new Error("Please sign in again.");

            const response = await fetch("/api/users/me", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${session.access_token}`
                },
                body: JSON.stringify(updated)
            });
            const body = await response.json().catch(() => null);

            if (!response.ok || !body) {
                throw new Error(body?.error ?? "Your profile couldn't be saved.");
            }

            onSaved(body.user);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <form onSubmit={save} className="mt-4 flex flex-col gap-4">
            <AuthField label="Name" autoComplete="name" value={displayName} onChange={setDisplayName} />
            <AuthField label="Username" autoComplete="username" value={username} onChange={setUsername} />
            {error && (
                <p role="alert" className="rounded-sm border border-reel-orange bg-reel-orange/10 px-3 py-2 text-sm text-reel-orange">{error}</p>
            )}
            <Button type="submit" disabled={isSaving} className="w-full bg-reel-primary py-5 text-base font-semibold text-white">
                {isSaving ? "Saving..." : "Save changes"}
            </Button>
        </form>
    );
}

export default function EditProfileModal({ user, onSaved }) {
    const [isOpen, setIsOpen] = useState(false);

    const handleSaved = (updated) => {
        onSaved(updated);
        setIsOpen(false);
    }

    return (
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
            <Dialog.Trigger className="shrink-0 cursor-pointer rounded bg-reel-secondary px-3 py-2 text-sm font-semibold text-gray-300 hover:text-white sm:text-base">
                Edit Profile
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/70" />
                <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-sm border border-reel-secondary bg-reel-second-gray p-4">
                    <div className="flex items-center justify-between border-b border-reel-secondary pb-2">
                        <Dialog.Title className="font-serif text-xl font-bold text-white">Edit Profile</Dialog.Title>
                        <Dialog.Close aria-label="Close" className="cursor-pointer text-[#9ab] hover:text-white">
                            <X size={24} />
                        </Dialog.Close>
                    </div>
                    <EditProfileForm user={user} onSaved={handleSaved} />
                </Dialog.Popup>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
