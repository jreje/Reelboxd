import { Sheet, SheetContent, SheetTrigger, SheetClose } from "../ui/sheet";
import { Menu, X } from 'lucide-react'

export default function NavigationBar() {
    return (
        <header>
            <nav className="flex bg-reel-background justify-between">
                <img src="/logo.png" alt="Reelboxd Logo" className="w-[150px]" />
                {/* <ul className="flex">
                    <li><a href="#">Sign In / Create Account</a></li>
                    <li><a href="#">Films</a></li>
                    <li><a href="#">Recommendations</a></li>
                    <li><a href="#">Members</a></li>
                </ul> */}
                <Sheet>
                    <SheetTrigger className="mr-4">
                        <Menu size={32} className="text-white" />
                    </SheetTrigger>
                    <SheetContent showCloseButton={false} className="bg-reel-background [&>button]:text-white [&>button>svg]:size-24">
                        <SheetClose className="absolute top-4 right-4 cursor-pointer">
                            <X className="size-8!" />
                        </SheetClose>
                        <ul className="flex flex-col gap-8 items-end mt-18 mr-6 text-lg">
                            <li><a href="#" className="text-white">Home</a></li>
                            <li><a href="/signin" className="text-white">Sign In / Create Account</a></li>
                            <li><a href="#" className="text-white">Films</a></li>
                            <li><a href="#" className="text-white">Recommendations</a></li>
                            <li><a href="#" className="text-white">Members</a></li>
                        </ul>
                    </SheetContent>
                </Sheet>
            </nav>
            {/* <input className="border-black" type="text"></input> */}
        </header>
    )
};