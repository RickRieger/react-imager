import React, { Component } from "react";
import PropTypes from "prop-types";

export class Thumbnail extends Component {
  render() {
    const { handleImageClicked, id, image, alt, isSelected } = this.props;
    return (
      <div className="children">
        {/* a button, so the thumbnails also work with the keyboard */}
        <button
          className="thumbnail"
          aria-label={`Show ${alt}`}
          aria-pressed={isSelected}
          onClick={() => handleImageClicked(id)}
        >
          <img src={image} alt="" />
        </button>
      </div>
    );
  }
}

Thumbnail.propTypes = {
  handleImageClicked: PropTypes.func.isRequired,
  id: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  isSelected: PropTypes.bool.isRequired,
};

export default Thumbnail;
