import React, { useState, useRef, useEffect } from "react";
import { CircleHelp } from 'lucide-react';
import "./Gallery.css";

function GalleryWidget() {
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=800&auto=format&fit=crop",
    
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoSlide, setAutoSlide] = useState(true);
  const fileInputRef = useRef(null);
  const sliderRef = useRef(null);

  // --- Add new images ---
  const handleAddImage = (event) => {
    const files = event.target.files;
    if (files.length > 0) {
      const newImages = Array.from(files).map((file) =>
        URL.createObjectURL(file)
      );
      setImages((prevImages) => [...prevImages, ...newImages]);
    }
  };

  const triggerFileInput = () => fileInputRef.current.click();

  // --- Move previous ---
  const handlePrevImage = () => {
    setAutoSlide(false); 
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  // --- Move next ---
  const handleNextImage = () => {
    setAutoSlide(false); 
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (images.length > 3 && autoSlide) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) =>
          prev === images.length - 1 ? 0 : prev + 1
        );
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [images, autoSlide]);

  useEffect(() => {
    if (sliderRef.current) {
      const slider = sliderRef.current;
      const imageWidth = slider.firstChild?.clientWidth || 0;
      slider.scrollTo({
        left: currentIndex * (imageWidth + 16),
        behavior: "smooth",
      });
    }
  }, [currentIndex]);

  return (
    <div className="gallery-container bg-zinc-800">
      <div> <CircleHelp className="text-gray-400" size={20} /></div>
      <div className="header">
        <button className="gallery-button">Gallery</button>
        <div className="actions">
          <input
            type="file"
            accept="image/*"
            multiple
            ref={fileInputRef}
            onChange={handleAddImage}
            style={{ display: "none" }}
          />
          <button className="add-image-button" onClick={triggerFileInput}>
            + ADD IMAGE
          </button>
          <button onClick={handlePrevImage} className="arrow-button">←</button>
          <button onClick={handleNextImage} className="arrow-button">→</button>
        </div>
      </div>

      <div className="thumbnail-grid" ref={sliderRef}>
        {images.map((image, index) => (
          <div
            key={index}
            className={`thumbnail-item ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          >
            <img src={image} alt={`Thumbnail ${index}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default GalleryWidget;
