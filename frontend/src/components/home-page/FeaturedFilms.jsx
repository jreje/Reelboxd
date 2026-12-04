export default function FeaturedFilms() {
    return (
        <div>
            <h1 className="text-white text-center font-semibold text-2xl mb-4">Check out our featured films</h1>
            <div className="grid grid-cols-4 max-w-100 gap-2 mx-4">
                <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
                <img className="w-full object-cover" src="https://placehold.co/150x230" alt="" />
            </div>
        </div>

    )
}
