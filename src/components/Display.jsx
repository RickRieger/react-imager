import React, { Component } from "react";
import PropTypes from "prop-types";

export class Display extends Component {
  render() {
    const { images, iterator } = this.props;
    const image = images[iterator];
    return (
      <div id="large-image-container">
        <img src={image.url} alt={image.alt} />
        <p className="position" aria-live="polite">
          {iterator + 1} of {images.length}
        </p>
      </div>
    );
  }
}

Display.propTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({ url: PropTypes.string, alt: PropTypes.string })
  ).isRequired,
  iterator: PropTypes.number.isRequired,
};

export default Display;
