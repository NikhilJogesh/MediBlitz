import tensorflow as tf
from tensorflow.keras import layers, models
import numpy as np
from skimage.draw import ellipse, disk
from PIL import Image, ImageDraw, ImageFilter
import io
from tqdm import tqdm
import random
import os

class BrainMRIModel:
    def __init__(self, img_size=(224, 224)):
        self.img_size = img_size
        self.model = self._build_model()

    def _build_model(self):
        """Build the CNN model architecture"""
        model = models.Sequential([
            layers.Conv2D(32, (3, 3), activation='relu', input_shape=(*self.img_size, 1)),
            layers.MaxPooling2D((2, 2)),
            layers.Conv2D(64, (3, 3), activation='relu'),
            layers.MaxPooling2D((2, 2)),
            layers.Conv2D(64, (3, 3), activation='relu'),
            layers.MaxPooling2D((2, 2)),
            layers.Conv2D(128, (3, 3), activation='relu'),
            layers.MaxPooling2D((2, 2)),
            layers.Flatten(),
            layers.Dense(128, activation='relu'),
            layers.Dropout(0.5),
            layers.Dense(64, activation='relu'),
            layers.Dropout(0.3),
            layers.Dense(1, activation='sigmoid')
        ])

        model.compile(
            optimizer='adam',
            loss='binary_crossentropy',
            metrics=['accuracy']
        )
        return model

    def generate_synthetic_mri(self, has_tumor=False):
        """Generate a synthetic brain MRI image"""
        # Create base brain shape
        img = np.zeros(self.img_size, dtype=np.float32)

        # Generate brain outline (ellipse)
        center_x = self.img_size[0] // 2
        center_y = self.img_size[1] // 2
        rr, cc = ellipse(center_x, center_y, self.img_size[0]//3, self.img_size[1]//2.5)
        img[rr, cc] = 0.8 + np.random.normal(0, 0.1, size=len(rr))

        # Add brain structures (random shapes)
        for _ in range(5):
            x = np.random.randint(center_x-30, center_x+30)
            y = np.random.randint(center_y-30, center_y+30)
            radius = np.random.randint(10, 25)
            rr, cc = disk((x, y), radius)
            try:
                img[rr, cc] = 0.6 + np.random.normal(0, 0.1, size=len(rr))
            except IndexError:
                continue

        if has_tumor:
            # Add tumor-like structure
            tumor_x = np.random.randint(center_x-20, center_x+20)
            tumor_y = np.random.randint(center_y-20, center_y+20)
            tumor_radius = np.random.randint(15, 25)
            rr, cc = disk((tumor_x, tumor_y), tumor_radius)
            try:
                img[rr, cc] = 1.0 + np.random.normal(0, 0.1, size=len(rr))
            except IndexError:
                pass

        # Add noise and blur
        img += np.random.normal(0, 0.05, size=self.img_size)
        img = np.clip(img, 0, 1)

        # Convert to PIL Image for filtering
        img_pil = Image.fromarray((img * 255).astype(np.uint8))
        img_pil = img_pil.filter(ImageFilter.GaussianBlur(radius=1))

        # Convert back to numpy array
        img = np.array(img_pil).astype(np.float32) / 255.0
        return np.expand_dims(img, axis=-1)

    def generate_dataset(self, num_samples=1000):
        """Generate a synthetic dataset of brain MRI images"""
        X = []
        y = []

        print("Generating synthetic MRI dataset...")
        for _ in tqdm(range(num_samples)):
            has_tumor = random.random() > 0.5
            img = self.generate_synthetic_mri(has_tumor)
            X.append(img)
            y.append(float(has_tumor))

        return np.array(X), np.array(y)

    def train(self, num_samples=1000, epochs=10, validation_split=0.2):
        """Train the model on synthetic data"""
        # Generate synthetic dataset
        X, y = self.generate_dataset(num_samples)

        # Train the model
        print("\nTraining model...")
        history = self.model.fit(
            X, y,
            epochs=epochs,
            validation_split=validation_split,
            batch_size=32
        )
        return history

    def save_model(self, path='model/brain_mri_model'):
        """Save the trained model"""
        os.makedirs(os.path.dirname(path), exist_ok=True)
        self.model.save(path)

    def load_model(self, path='model/brain_mri_model'):
        """Load a trained model"""
        self.model = models.load_model(path)

    def predict(self, image):
        """Make a prediction on a single image"""
        if isinstance(image, (bytes, io.BytesIO)):
            # Handle image data from FastAPI UploadFile
            if isinstance(image, bytes):
                image = io.BytesIO(image)
            pil_image = Image.open(image).convert('L')  # Convert to grayscale
            pil_image = pil_image.resize(self.img_size)
            image = np.array(pil_image).astype(np.float32) / 255.0
            image = np.expand_dims(image, axis=-1)

        # Add batch dimension if needed
        if len(image.shape) == 3:
            image = np.expand_dims(image, axis=0)

        return float(self.model.predict(image)[0][0])

def train_and_save_model():
    """Utility function to train and save the model"""
    model = BrainMRIModel()
    model.train(num_samples=2000, epochs=20)
    model.save_model()
    return model
