const footerLinks = ["About", "Pro", "News", "Apps", "Podcast", "Year in Review", "Help", "Terms", "API", "Contact"];
const socialLinks = ["Instagram", "Twitter", "Facebook", "TikTok", "YouTube"];
// absolute bottom-0
export default function FooterComponent() {
    return (
        <footer className="bg-reel-second-gray mt-10 px-4 py-8 text-xs text-[#678] ">
            <div className="mx-auto flex max-w-5xl flex-col gap-5">
                <nav aria-label="Footer">
                    <ul className="flex flex-wrap gap-x-4 gap-y-2">
                        {footerLinks.map((label) => (
                            <li key={label}>
                                <a href="#" className="font-semibold text-[#9ab] hover:text-white">{label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 border-t border-reel-secondary pt-5">
                    {socialLinks.map((label) => (
                        <li key={label}>
                            <a href="#" className="hover:text-white">{label}</a>
                        </li>
                    ))}
                </ul>
                <p className="leading-relaxed">
                    © {new Date().getFullYear()} Reelboxd. Made by film fans in Chapel Hill.
                </p>
            </div>
        </footer>
    )
}
