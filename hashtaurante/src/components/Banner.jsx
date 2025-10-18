import imgRestaurante from "../assets/Restaurante.jpg";

const Banner = () => {
    return (
        <div className="banner">
            <img src={imgRestaurante} alt="Banner do Restaurante" />
        </div>
    );
};

export default Banner;