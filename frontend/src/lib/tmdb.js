export function posterUrl(path, size = "w342") {
    return path ? `https://image.tmdb.org/t/p/${size}${path}` : "https://placehold.co/342x513?text=No+poster";
}

export function releaseYear(date) {
    return date?.slice(0, 4) ?? "";
}
