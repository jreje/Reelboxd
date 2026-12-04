export default function Following() {
    return (
        <section>
            <div className="text-reel-secondary mx-4 mt-10">
                <div className="flex justify-between">
                    <span className="uppercase">Following</span>
                    <a href="#" className="text-sm self-center uppercase">Follower Count</a>
                </div>
                <div className="grid mx-auto mt-2 pt-4 gap-1 mx-4 border-t-1 border-color-reel-secondary">
                    <img 
                        src="https://s.ltrbxd.com/static/img/avatar220-BlsAxsT2.png" 
                        alt="" 
                        className="size-8 shrink-0 rounded-full object-cover sm:size-16 md:size-20"
                        />
                </div>
            </div>
        </section>
    )
}