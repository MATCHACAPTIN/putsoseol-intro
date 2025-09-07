import React, { useState } from 'react';
import '../styles/Modal.css';

const Modal = ({ images, isOpen, onClose }) => {
  console.log(images);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isOpen) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          x
        </button>

        <div className="slider">
          <button className="arrow left" onClick={handlePrev}>
            &lt;
          </button>
          <img src={images[currentIndex]} alt="Slide" className="slide-image" />
          <button className="arrow right" onClick={handleNext}>
            &gt;
          </button>
        </div>

        <div className="dots">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`dot ${currentIndex == idx ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Modal;
