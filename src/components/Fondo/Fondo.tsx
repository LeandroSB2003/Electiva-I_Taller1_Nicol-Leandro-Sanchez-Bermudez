import "./Fondo.css";
import Video from "../../assets/Video.mp4";

const Fondo = () => {
  return (
    <video autoPlay loop muted className="videoFondo">
      <source src={Video} type="video/mp4" />
    </video>
  );
};

export default Fondo;