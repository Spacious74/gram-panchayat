import "./Gallery.css";
import cleanImg from '../../assets/cleanliness-drive-rural-community.png';
import cleanStreetImg from '../../assets/cleanliness-drive.jpeg';
import schoolImg from '../../assets/School.jpg';
import meetingImg from '../../assets/meeting.jpg';
import healthImg from '../../assets/health-camp-rural.png';
const images = [
    {
        src: cleanImg,
        alt: "Community meeting in village hall",
    },
    {
        src: cleanStreetImg,
        alt: "Clean village street",
    },
    {
        src: schoolImg,
        alt: "School children in uniforms",
    },
    {
        src: meetingImg,
        alt: "Tree plantation drive",
    },
    {
        src: healthImg,
        alt: "Health camp checkup",
    },
];

const Gallery = () => {
    return (
        <section id="gallery" className="gallery-section px-8">
            <div className="flex justify-content-between align-items-center gallery-header">
                <div className="gallery-title">गैलरी</div>
                <span className="gallery-subtitle">3–5 Photos</span>
            </div>

            <div className="flex gap-3 flex-wrap gallery-grid">
                {images.slice(0, 5).map((img, i) => (
                    <div key={i} className="img-container">

                        <img
                            src={img.src || "/placeholder.svg"}
                            alt={img.alt}
                            className="gallery-image"
                            loading="lazy"
                        />

                    </div>
                ))}
            </div>
        </section>
    );
}

export default Gallery
