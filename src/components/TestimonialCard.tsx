interface TestimonialCardProps {
    image: string;
    text: string;
    stars: number;
    name: string;
    occupation: string;
    starIcon: string;
    starOuterIcon: string;
}

export default function TestimonialCard({
    image,
    text,
    stars,
    name,
    occupation,
    starIcon,
    starOuterIcon
}: TestimonialCardProps) {
    return (
        <div className="carousel-card">
            <img src={image} alt={`Foto de ${name}`} />

            <span className="testimony">
                <p>{text}</p>
            </span>

            <span className="rating">
                {Array.from({ length: 5 }, (_, index) => (
                    <img
                        key={index}
                        src={index < stars ? starIcon : starOuterIcon}
                        alt={index < stars ? "estrela preenchida" : "estrela vazia"}
                        width={22}
                        height={20}
                    />
                ))}
            </span>

            <span className="names">
                <p>{name}</p>
                <p>{occupation}</p>
            </span>
        </div>
    );
}