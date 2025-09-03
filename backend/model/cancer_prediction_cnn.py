import tensorflow as tf
from tensorflow.keras import layers, models, optimizers, callbacks
import numpy as np
from PIL import Image
import io
import os
from pathlib import Path
import json
from datetime import datetime
from typing import Tuple, List, Dict, Any, Optional
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class CancerPredictionCNN:
    def __init__(
        self, 
        model_path: str = 'models/cancer_cnn',
        img_size: Tuple[int, int] = (224, 224),
        channels: int = 3,
        learning_rate: float = 0.001
    ):
        self.img_size = img_size
        self.channels = channels
        self.model_path = model_path
        self.learning_rate = learning_rate
        self.model = self._build_model()
        self.history: Dict[str, List[float]] = {}
        
    def _build_model(self) -> models.Model:
        """Build the CNN architecture"""
        model = models.Sequential([
            # First Convolutional Block
            layers.Conv2D(32, (3, 3), activation='relu', padding='same',
                         input_shape=(*self.img_size, self.channels)),
            layers.BatchNormalization(),
            layers.Conv2D(32, (3, 3), activation='relu', padding='same'),
            layers.BatchNormalization(),
            layers.MaxPooling2D((2, 2)),
            layers.Dropout(0.25),
            
            # Second Convolutional Block
            layers.Conv2D(64, (3, 3), activation='relu', padding='same'),
            layers.BatchNormalization(),
            layers.Conv2D(64, (3, 3), activation='relu', padding='same'),
            layers.BatchNormalization(),
            layers.MaxPooling2D((2, 2)),
            layers.Dropout(0.25),
            
            # Third Convolutional Block
            layers.Conv2D(128, (3, 3), activation='relu', padding='same'),
            layers.BatchNormalization(),
            layers.Conv2D(128, (3, 3), activation='relu', padding='same'),
            layers.BatchNormalization(),
            layers.MaxPooling2D((2, 2)),
            layers.Dropout(0.25),
            
            # Dense Layers
            layers.Flatten(),
            layers.Dense(512, activation='relu'),
            layers.BatchNormalization(),
            layers.Dropout(0.5),
            layers.Dense(256, activation='relu'),
            layers.BatchNormalization(),
            layers.Dropout(0.5),
            layers.Dense(1, activation='sigmoid')
        ])
        
        # Compile model with Adam optimizer and binary crossentropy loss
        model.compile(
            optimizer=optimizers.Adam(learning_rate=self.learning_rate),
            loss='binary_crossentropy',
            metrics=['accuracy', tf.keras.metrics.AUC(name='auc')]
        )
        
        return model
    
    def preprocess_image(self, image: Any) -> np.ndarray:
        """Preprocess an image for prediction"""
        if isinstance(image, (bytes, io.BytesIO)):
            if isinstance(image, bytes):
                image = io.BytesIO(image)
            image = Image.open(image).convert('RGB')
        
        # Convert PIL Image to numpy array if necessary
        if isinstance(image, Image.Image):
            image = image.resize(self.img_size)
            image = np.array(image)
        
        # Normalize pixel values
        image = image.astype(np.float32) / 255.0
        
        # Add batch dimension if needed
        if len(image.shape) == 3:
            image = np.expand_dims(image, axis=0)
            
        return image
    
    def train(
        self,
        train_data: Tuple[np.ndarray, np.ndarray],
        validation_data: Optional[Tuple[np.ndarray, np.ndarray]] = None,
        epochs: int = 50,
        batch_size: int = 32,
        class_weights: Optional[Dict[int, float]] = None
    ) -> None:
        """Train the model on the provided data"""
        X_train, y_train = train_data
        
        # Create callbacks
        callbacks_list = [
            callbacks.EarlyStopping(
                monitor='val_loss' if validation_data else 'loss',
                patience=10,
                restore_best_weights=True
            ),
            callbacks.ReduceLROnPlateau(
                monitor='val_loss' if validation_data else 'loss',
                factor=0.5,
                patience=5,
                min_lr=1e-6
            ),
            callbacks.ModelCheckpoint(
                filepath=self.model_path,
                monitor='val_loss' if validation_data else 'loss',
                save_best_only=True
            )
        ]
        
        # Train the model
        history = self.model.fit(
            X_train, y_train,
            epochs=epochs,
            batch_size=batch_size,
            validation_data=validation_data,
            callbacks=callbacks_list,
            class_weights=class_weights
        )
        
        self.history = history.history
        self.save_training_history()
    
    def predict(self, image: Any) -> Dict[str, Any]:
        """Make a prediction on an image"""
        processed_image = self.preprocess_image(image)
        prediction = float(self.model.predict(processed_image)[0][0])
        
        # Calculate confidence and risk level
        confidence = max(prediction, 1 - prediction)
        risk_level = "high" if prediction > 0.7 else "medium" if prediction > 0.3 else "low"
        
        return {
            "probability": prediction,
            "confidence": confidence,
            "risk_level": risk_level,
            "prediction": "Malignant" if prediction > 0.5 else "Benign"
        }
    
    def save_model(self, custom_path: Optional[str] = None) -> None:
        """Save the model to disk"""
        save_path = custom_path or self.model_path
        os.makedirs(os.path.dirname(save_path), exist_ok=True)
        self.model.save(save_path)
        logger.info(f"Model saved to {save_path}")
    
    def load_model(self, custom_path: Optional[str] = None) -> None:
        """Load a saved model from disk"""
        load_path = custom_path or self.model_path
        if os.path.exists(load_path):
            self.model = models.load_model(load_path)
            logger.info(f"Model loaded from {load_path}")
        else:
            logger.warning(f"No saved model found at {load_path}")
    
    def save_training_history(self) -> None:
        """Save training history to a JSON file"""
        if self.history:
            history_path = os.path.join(
                os.path.dirname(self.model_path),
                f"training_history_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
            )
            with open(history_path, 'w') as f:
                json.dump(self.history, f)
            logger.info(f"Training history saved to {history_path}")
    
    def get_model_summary(self) -> str:
        """Get a string representation of the model architecture"""
        string_list = []
        self.model.summary(print_fn=lambda x: string_list.append(x))
        return "\n".join(string_list)

def load_and_preprocess_dataset(
    data_dir: str,
    img_size: Tuple[int, int] = (224, 224),
    validation_split: float = 0.2,
    seed: int = 42
) -> Tuple[Tuple[np.ndarray, np.ndarray], Tuple[np.ndarray, np.ndarray]]:
    """Load and preprocess the dataset from a directory"""
    # Expect structure:
    # data_dir/
    #   malignant/
    #     img1.jpg
    #     img2.jpg
    #     ...
    #   benign/
    #     img1.jpg
    #     img2.jpg
    #     ...
    
    images = []
    labels = []
    
    # Load malignant images (label 1)
    malignant_dir = os.path.join(data_dir, 'malignant')
    if os.path.exists(malignant_dir):
        for img_path in Path(malignant_dir).glob('*'):
            try:
                img = Image.open(img_path).convert('RGB')
                img = img.resize(img_size)
                img_array = np.array(img) / 255.0
                images.append(img_array)
                labels.append(1)
            except Exception as e:
                logger.error(f"Error loading image {img_path}: {e}")
    
    # Load benign images (label 0)
    benign_dir = os.path.join(data_dir, 'benign')
    if os.path.exists(benign_dir):
        for img_path in Path(benign_dir).glob('*'):
            try:
                img = Image.open(img_path).convert('RGB')
                img = img.resize(img_size)
                img_array = np.array(img) / 255.0
                images.append(img_array)
                labels.append(0)
            except Exception as e:
                logger.error(f"Error loading image {img_path}: {e}")
    
    # Convert to numpy arrays
    X = np.array(images)
    y = np.array(labels)
    
    # Shuffle the data
    np.random.seed(seed)
    indices = np.arange(len(X))
    np.random.shuffle(indices)
    X = X[indices]
    y = y[indices]
    
    # Split into train and validation sets
    split_idx = int(len(X) * (1 - validation_split))
    X_train, X_val = X[:split_idx], X[split_idx:]
    y_train, y_val = y[:split_idx], y[split_idx:]
    
    return (X_train, y_train), (X_val, y_val)

def calculate_class_weights(y: np.ndarray) -> Dict[int, float]:
    """Calculate class weights for imbalanced datasets"""
    classes, counts = np.unique(y, return_counts=True)
    total = len(y)
    weights = {cls: total / (len(classes) * count) for cls, count in zip(classes, counts)}
    return weights
