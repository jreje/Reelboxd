import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { useApi } from "../../lib/useApi"
import PosterLink from "./PosterLink"

export default function PopularFilmsCarousel() {
    const { data, error } = useApi("/api/movies/lists/popular")

    if (!data) return <p className="w-full py-10 text-center text-[#9ab]">{error ?? "Loading films..."}</p>

    return (
        <Carousel className="min-w-0 py-4 w-full" opts={{ align: "start", slidesToScroll: "auto" }}>
            <CarouselContent>
                {data.films.map((film) => (
                <CarouselItem className="basis-1/2 sm:basis-1/3 lg:basis-1/4" key={film.id}>
                    <div className="p-0.5">
                        <PosterLink film={film} size="w500"/>
                    </div>
                </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious/>
            <CarouselNext/>
        </Carousel>
    )
}
