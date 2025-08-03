import Image from 'react-bootstrap/Image';
import './Img.css';
function FluidExample() {
  return <div className="container">
    <Image src="https://images.pexels.com/photos/814898/pexels-photo-814898.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" fluid />;
    <div className="card"></div>
  </div>
}

export default FluidExample;