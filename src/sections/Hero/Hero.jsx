import Button from '../../components/Button/Button';
import './Hero.css';
import img from '../../assets/hero2.jpeg'

const HeroSection = () => {
    return (
        <section className="hero-container surface-200 flex flex-column justify-content-center align-items-start">
            <img  className='backgroundImg' src={img} 
            alt="background" />
            <div className="hero-content max-w-30rem">
                {/* Heading */}
                <h1 className="text-5xl font-bold line-height-3">
                    ग्राम पंचायत — लोक कल्याण के लिए समर्पित
                </h1>

                {/* Description */}
                <p className="mt-3 text-lg">
                    स्वच्छता, शिक्षा, स्वास्थ्य और विकास को प्राथमिकता देते हुए,
                    पारदर्शी और सहभागी शासन के लिए प्रतिबद्ध।
                </p>

                {/* Buttons */}
                <div className="flex gap-3 mt-4">
                    <Button variant="filled">और जानें</Button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
