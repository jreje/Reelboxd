import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "../../../supabase.js";
import { AVATAR_TYPES, DEFAULT_AVATAR, MAX_AVATAR_BYTES } from "../../lib/avatar";
import { AuthField } from "../signin/AuthLayout";
import { Button } from "../ui/button";

async function request(url, options) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error("Please sign in again.");

    const response = await fetch(url, {
        ...options,
        headers: { ...options.headers, Authorization: `Bearer ${session.access_token}` }
    });
    const body = await response.json().catch(() => null);

    if (!response.ok || !body) {
        throw new Error(body?.error ?? "Your profile couldn't be saved.");
    }

    return body;
}

function EditProfileForm({ user, onUpdated, onDone }) {
    const [displayName, setDisplayName] = useState(user.displayName);
    const [username, setUsername] = useState(user.username);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (!file) return;
        const url = URL.createObjectURL(file);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    const chooseFile = (e) => {
        const chosen = e.target.files[0];
        if (!chosen) return;

        if (!AVATAR_TYPES.includes(chosen.type)) {
            setError("Profile pictures must be a JPEG, PNG, or WebP image.");
            e.target.value = "";
            return;
        }
        if (chosen.size > MAX_AVATAR_BYTES) {
            setError("Profile pictures must be 5 MB or smaller.");
            e.target.value = "";
            return;
        }

        setError("");
        setFile(chosen);
    }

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
            const { user: savedUser } = await request("/api/users/me", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updated)
            });
            onUpdated(savedUser);

            if (file) {
                const { avatarUrl } = await request("/api/users/me/avatar", {
                    method: "PUT",
                    headers: { "Content-Type": file.type },
                    body: file
                });
                onUpdated({ ...savedUser, avatarUrl });
            }

            onDone();
        } catch (error) {
            setError(error.message);
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <form onSubmit={save} className="mt-4 flex flex-col gap-4">
            <div className="flex items-center gap-4">
                <img src={preview ?? user.avatarUrl ?? DEFAULT_AVATAR} alt="" className="size-20 shrink-0 rounded-full object-cover" />
                <label className="flex min-w-0 flex-col gap-1 text-sm text-[#9ab]">
                    Profile picture
                    <input
                        type="file"
                        accept={AVATAR_TYPES.join(",")}
                        onChange={chooseFile}
                        className="w-full text-sm text-[#9ab] file:mr-3 file:cursor-pointer file:rounded file:border-0 file:bg-reel-secondary file:px-3 file:py-1.5 file:font-semibold file:text-white"
                    />
                </label>
            </div>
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

    return (
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
            <Dialog.Trigger className="shrink-0 cursor-pointer rounded bg-reel-secondary px-3 py-2 text-sm font-semibold text-gray-300 hover:text-white sm:text-base">
                Edit Profile
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/70" />
                <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-sm md:max-w-md md:p-6 -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-sm border border-reel-secondary bg-reel-second-gray p-4">
                    <div className="flex items-center justify-between border-b border-reel-secondary pb-2">
                        <Dialog.Title className="font-serif text-xl font-bold text-white">Edit Profile</Dialog.Title>
                        <Dialog.Close aria-label="Close" className="cursor-pointer text-[#9ab] hover:text-white">
                            <X size={24} />
                        </Dialog.Close>
                    </div>
                    <EditProfileForm user={user} onUpdated={onSaved} onDone={() => setIsOpen(false)} />
                </Dialog.Popup>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
