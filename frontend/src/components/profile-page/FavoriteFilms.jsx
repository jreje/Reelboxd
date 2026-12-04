export default function FavoriteFilms() {
    return (
        <section>
            <div className="text-reel-secondary mx-4 mt-10">
                <div className="flex justify-between">
                    <span className="uppercase">Favorite Films</span>
                </div>
                <div className="grid grid-cols-4 mx-auto mt-2 pt-4 gap-1 mx-4 border-t-1 border-color-reel-secondary">
                    <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                    <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                    <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                    <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                </div>
            </div>
        </section>
    )
}