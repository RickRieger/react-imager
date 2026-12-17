import React, { Component } from "react";
import { v4 as uuidv4 } from "uuid";
import "./Imager.css";
import Display from "./Display";
import Thumbnail from "./Thumbnail";

// The 12 photos are in public/images, so their paths start at "images/".
// Each has a smaller copy in images/thumbs for the thumbnails.
const NUMBER_OF_IMAGES = 12;

export class Imager extends Component {
  state = {
    images: Array.from({ length: NUMBER_OF_IMAGES }, (_, i) => ({
      id: uuidv4(),
      url: `images/car${i + 1}.jpg`,
      thumbnail: `images/thumbs/car${i + 1}.jpg`,
      alt: `Fair Lady Z, photo ${i + 1}`,
    })),
    // the index of the photo shown large; the buttons and thumbnails
    // work with the index, since it says where a photo is in the array
    iterator: 0,
  };

  getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }

  handleRandomButtonClicked = () => {
    this.setState((prevState) => {
      // pick from the other photos, so random always changes the photo
      let number = this.getRandomInt(prevState.images.length - 1);
      if (number >= prevState.iterator) {
        number = number + 1;
      }
      return { iterator: number };
    });
  };

  handleLeftButton = () => {
    this.setState((prevState) => ({
      iterator: Math.max(prevState.iterator - 1, 0),
    }));
  };

  handleRightButton = () => {
    this.setState((prevState) => ({
      iterator: Math.min(prevState.iterator + 1, prevState.images.length - 1),
    }));
  };

  handleImageClicked = (index) => {
    this.setState({
      iterator: index,
    });
  };

  render() {
    const { images, iterator } = this.state;
    return (
      <main className="body">
        <div className="large-img-container">
          <h1>Fair Lady Z</h1>
          <Display images={images} iterator={iterator} />
        </div>

        <div className="controls">
          <button onClick={this.handleRandomButtonClicked}>random</button>
          <div className="arrows">
            <button
              onClick={this.handleLeftButton}
              disabled={iterator === 0}
              aria-label="Previous photo"
            >
              {"<"}
            </button>
            <button
              onClick={this.handleRightButton}
              disabled={iterator === images.length - 1}
              aria-label="Next photo"
            >
              {">"}
            </button>
          </div>
        </div>

        <div className="cars">
          {images.map((img, index) => (
            <Thumbnail
              key={img.id}
              image={img.thumbnail}
              alt={img.alt}
              id={index}
              isSelected={index === iterator}
              handleImageClicked={this.handleImageClicked}
            />
          ))}
        </div>
      </main>
    );
  }
}

export default Imager;
