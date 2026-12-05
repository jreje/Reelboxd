export function findTrailer(videos = []) {
    const rank = (video) => (video.type === "Trailer" ? 2 : 0) + (video.official ? 1 : 0);

    return videos
        .filter((video) => video.site === "YouTube" && ["Trailer", "Teaser"].includes(video.type))
        .sort((a, b) => rank(b) - rank(a) || (b.published_at ?? "").localeCompare(a.published_at ?? ""))[0];
}

export function trailerUrl(video) {
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.key)}`;
}
