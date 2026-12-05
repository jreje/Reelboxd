import { Sheet, SheetContent, SheetTrigger, SheetClose } from "../ui/sheet";
import { Menu, X } from 'lucide-react'
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useSession } from "../../lib/useSession";
import ReviewModal from "../review-page/ReviewModal";
import { supabase } from "../../../supabase.js";

export default function NavigationBar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = () => setIsMenuOpen(false);
    const session = useSession();
    const navigate = useNavigate();

    const signOut = async () => {
        const { error } = await supabase.auth.signOut({ scope: "local" });
        if (error) {
            console.error(error);
            return;
        }
        closeMenu();
        navigate("/");
    }
    const linkClass = ({ isActive }) => isActive ? "text-reel-primary" : "text-white transition-colors hover:text-reel-primary";

    return (
        <header>
            <nav className="mx-auto flex w-full max-w-5xl bg-reel-background justify-between md:px-2">
                <Link to="/">
                    <img src="/logo.png" alt="Reelboxd Logo" className="w-[150px]" />
                </Link>
                {/* <ul className="flex">
                    <li><a href="#">Sign In / Create Account</a></li>
                    <li><a href="#">Films</a></li>
                    <li><a href="#">Recommendations</a></li>
                    <li><a href="#">Members</a></li>
                </ul> */}
                <div className="flex items-center gap-4 md:pr-4 lg:gap-8">
                    <ul className="hidden items-center gap-4 text-sm font-semibold uppercase md:flex lg:gap-8">
                        <li><NavLink to="/films" className={linkClass}>Films</NavLink></li>
                        <li><NavLink to="/recommendations" className={linkClass}>Recommendations</NavLink></li>
                        <li><NavLink to="/members" className={linkClass}>Members</NavLink></li>
                        <li><NavLink to="/profile" className={linkClass}>Profile</NavLink></li>
                        <li>
                            {session
                                ? <button type="button" onClick={signOut} className="cursor-pointer uppercase text-white transition-colors hover:text-reel-primary">Sign Out</button>
                                : <NavLink to="/signin" className={linkClass}>Sign In</NavLink>}
                        </li>
                    </ul>
                    <ReviewModal />
                    <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                        <SheetTrigger aria-label="Open menu" className="mr-4 md:hidden">
                            <Menu size={32} className="text-white" />
                        </SheetTrigger>
                        <SheetContent showCloseButton={false} className="bg-reel-background [&>button]:text-white [&>button>svg]:size-24">
                            <SheetClose className="absolute top-4 right-4 cursor-pointer">
                                <X className="size-8!" />
                            </SheetClose>
                            <ul className="flex flex-col gap-8 items-end mt-18 mr-6 text-lg">
                                <li><NavLink to="/" onClick={closeMenu} className={linkClass}>Home</NavLink></li>
                                <li>
                                    {session
                                        ? <button type="button" onClick={signOut} className="cursor-pointer text-white transition-colors hover:text-reel-primary">Sign Out</button>
                                        : <NavLink to="/signin" onClick={closeMenu} className={linkClass}>Sign In / Create Account</NavLink>}
                                </li>
                                <li><NavLink to="/films" onClick={closeMenu} className={linkClass}>Films</NavLink></li>
                                <li><NavLink to="/recommendations" onClick={closeMenu} className={linkClass}>Recommendations</NavLink></li>
                                <li><NavLink to="/profile" onClick={closeMenu} className={linkClass}>Profile</NavLink></li>
                                <li><NavLink to="/members" onClick={closeMenu} className={linkClass}>Members</NavLink></li>
                            </ul>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
            {/* <input className="border-black" type="text"></input> */}
        </header>
    )
};