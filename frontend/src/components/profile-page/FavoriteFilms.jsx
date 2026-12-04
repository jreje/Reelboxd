export default function FavoriteFilms() {
    return (
        <section>
            <div className="text-reel-secondary mx-4 mt-10">
                <div className="flex justify-between border-b-1 border-color-reel-secondary">
                    <span className="uppercase">Favorite Films</span>
                </div>
                <div className="w-fit mx-auto grid grid-cols-4 mt-2 pt-4 gap-4">
                    <img className="aspect-[2/3] object-cover" src="https://placehold.co/150x230" alt="" />
                    <img className="aspect-[2/3] object-cover" src="https://placehold.co/150x230" alt="" />
                    <img className="aspect-[2/3] object-cover" src="https://placehold.co/150x230" alt="" />
                    <img className="aspect-[2/3] object-cover" src="https://placehold.co/150x230" alt="" />
                </div>
            </div>
        </section>
    )
}