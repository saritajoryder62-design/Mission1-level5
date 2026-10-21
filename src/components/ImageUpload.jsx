import styles from "./ImageUpload.module.css";

function ImageUpload({ onImageSelect, previewUrl }) {
  function handleChange(event) {
    const file = event.target.files[0];
    if (!file) return;

    onImageSelect(file);
  }

  return (
    <div className={styles.wrapper}>
      <label htmlFor="car-photo" className={styles.label}>
        Upload a photo of your car to get a insurance quote with Turners
      </label>

      <input
        id="car-photo"
        type="file"
        accept="image/*"
        onChange={handleChange}
        className={styles.input}
      />

      {previewUrl && (
        <img
          src={previewUrl}
          alt="Preview of the uploaded car"
          className={styles.preview}
        />
      )}
    </div>
  );
}

export default ImageUpload;
