import "./About.css";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import img1 from '../../assets/carousel/img1.PNG';
import img2 from '../../assets/carousel/img2.PNG';
import img3 from '../../assets/carousel/img3.PNG';
import img4 from '../../assets/carousel/img4.PNG';
import img5 from '../../assets/carousel/img5.PNG';
import img6 from '../../assets/carousel/img6.PNG';
import img7 from '../../assets/carousel/img7.PNG';

const About = () => {
  let imgArr = [
    img1, img2, img3, img4, img5, img6, img7
  ]
  return (
    <section id="about" className="about-section px-8">
      <div className="about_carousel">
        <div className="carousel_container">
          <Carousel showThumbs={false} showIndicators={false} autoPlay={true} interval={2000} infiniteLoop={true} >
            {
              imgArr.map((img, index) => (
                <img src={img} key={index} alt="Carousel_Image" className="course_image" />
              ))
            }
          </Carousel>
        </div>
        <div className="about-container">
          <h2 className="about-title">हमारे बारे में</h2>
          <p className="about-text">
            हमारी ग्राम पंचायत ग्रामवासियों के सर्वांगीण विकास के लिए निरंतर कार्यरत है। हमारा मुख्य उद्देश्य गाँव को आत्मनिर्भर, स्वच्छ, सशक्त और विकसित बनाना है। हम ग्रामीण जीवन की मूलभूत आवश्यकताओं – स्वच्छ पेयजल, बेहतर सड़क संपर्क, स्वच्छता व्यवस्था, गुणवत्तापूर्ण शिक्षा, सुलभ स्वास्थ्य सेवाएँ और आजीविका के अवसर – को प्राथमिकता देते हैं।
          </p>
          <p className="about-text">
            पंचायत स्तर पर लिए जाने वाले प्रत्येक निर्णय में पारदर्शिता, जवाबदेही और सामूहिक सहभागिता को महत्व दिया जाता है। हमारा प्रयास है कि हर ग्रामवासी तक सरकारी योजनाओं और सुविधाओं का लाभ समय पर पहुँचे तथा कोई भी परिवार वंचित न रहे।
          </p>
          <p className="about-text">
            हम युवाओं को कौशल विकास, महिलाओं को स्व-सहायता समूहों के माध्यम से आत्मनिर्भरता की दिशा में प्रोत्साहित करते हैं। साथ ही, हम कृषि, पशुपालन और स्थानीय संसाधनों के बेहतर उपयोग से गाँव की अर्थव्यवस्था को मजबूत करने पर ध्यान केंद्रित करते हैं।
          </p>
        </div>
      </div>
    </section>
  );
}

export default About
