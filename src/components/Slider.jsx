
import Image1 from '../assets/images/hero1.jpg';
import Image2 from '../assets/images/hero2.jpg';
import Image3 from '../assets/images/hero3.jpg';
import Image4 from '../assets/images/hero4.jpg';
import '../assets/styles/Slider.css';

function Slider() {

    return (
        <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-indicators">
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
            </div>
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src={Image1} className="d-block w-100 height-xl" alt="..."/>
                </div>
                <div className="carousel-item">
                    <img src={Image2} className="d-block w-100 height-xl" alt="..."/>
                </div>
                <div className="carousel-item">
                    <img src={Image3} className="d-block w-100 height-xl" alt="..."/>
                </div>
                <div className="carousel-item">
                    <img src={Image4} className="d-block w-100 height-xl" alt="..."/>
                </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
}

export default Slider;