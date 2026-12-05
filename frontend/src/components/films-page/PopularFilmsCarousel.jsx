import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function PopularFilmsCarousel() {
    const filmsplaceholder = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ];
    return (
        <Carousel className="min-w-0 py-4 w-full">
            <CarouselContent>
                {filmsplaceholder.map((index)=> (
                <CarouselItem className="basis-[16rem] sm:basis-[18rem] lg:basis-[20rem]" key={index}>
                    <img className="w-full shrink-0 aspect-[2/3] object-cover rounded-sm border border-reel-secondary" src="https://placehold.co/720x1280" alt="Movie poster" />
                </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious/>
            <CarouselNext/>
        </Carousel>
    )
}