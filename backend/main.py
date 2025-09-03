from fastapi import FastAPI, HTTPException, Depends, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel
from typing import Optional
import tensorflow as tf
import numpy as np
from PIL import Image
import io
import jwt
from datetime import datetime, timedelta

app = FastAPI()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
MONGODB_URL = "mongodb://localhost:27017"
client = AsyncIOMotorClient(MONGODB_URL)
db = client.mediblitz

# JWT settings
SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"

# Models
class User(BaseModel):
    username: str
    password: str

class Patient(BaseModel):
    patient_id: str
    name: str
    age: int
    blood_group: str
    blood_pressure: str
    cholesterol: float
    user_id: str
    doctors_referred: list
    disease_diagnosed: str
    risk_level: str

# Authentication endpoint
@app.post("/auth/login")
async def login(user: User):
    db_user = await db.users.find_one({"username": user.username})
    if not db_user or db_user["password"] != user.password:  # In production, use proper password hashing
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

# Patient endpoints
@app.post("/patients")
async def create_patient(patient: Patient):
    result = await db.patients.insert_one(patient.dict())
    return {"id": str(result.inserted_id)}

@app.get("/patients")
async def get_patients():
    patients = await db.patients.find().to_list(1000)
    return patients

# Import the CNN model
from model.cancer_prediction_cnn import CancerPredictionCNN, load_and_preprocess_dataset, calculate_class_weights
import os

# Initialize the model
cnn_model = None

@app.on_event("startup")
async def startup_event():
    global cnn_model
    cnn_model = CancerPredictionCNN(model_path='models/cancer_cnn')
    try:
        cnn_model.load_model()
        print("Loaded existing CNN model")
    except:
        print("Initializing new CNN model...")

# Cancer prediction endpoint
@app.post("/predict/cancer")
async def predict_cancer(file: UploadFile = File(...)):
    if not cnn_model:
        raise HTTPException(status_code=500, detail="Model not initialized")
    
    try:
        contents = await file.read()
        prediction = cnn_model.predict(contents)
        return prediction
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

# Model information endpoint
@app.get("/model/info")
async def get_model_info():
    if not cnn_model:
        raise HTTPException(status_code=500, detail="Model not initialized")
    
    return {
        "architecture": cnn_model.get_model_summary(),
        "training_history": cnn_model.history if hasattr(cnn_model, 'history') else None
    }

# Training endpoint
@app.post("/train/model")
async def train_model(
    data_dir: str,
    epochs: int = 50,
    batch_size: int = 32,
    validation_split: float = 0.2
):
    global cnn_model
    
    try:
        if not os.path.exists(data_dir):
            raise HTTPException(status_code=400, detail=f"Data directory {data_dir} not found")
        
        # Load and preprocess the dataset
        print("Loading and preprocessing dataset...")
        try:
            (X_train, y_train), (X_val, y_val) = load_and_preprocess_dataset(
                data_dir,
                img_size=cnn_model.img_size,
                validation_split=validation_split
            )
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Error loading dataset: {str(e)}")
        
        if len(X_train) == 0:
            raise HTTPException(status_code=400, detail="No training data found")
        
        # Calculate class weights for imbalanced dataset
        class_weights = calculate_class_weights(y_train)
        
        print(f"Training with {len(X_train)} samples, {len(X_val)} validation samples")
        
        # Train the model
        cnn_model.train(
            train_data=(X_train, y_train),
            validation_data=(X_val, y_val),
            epochs=epochs,
            batch_size=batch_size,
            class_weights=class_weights
        )
        
        # Save the trained model
        cnn_model.save_model()
        
        return {
            "message": "Model trained successfully",
            "training_history": cnn_model.history,
            "dataset_info": {
                "training_samples": len(X_train),
                "validation_samples": len(X_val),
                "class_distribution": {
                    "train": dict(zip(*np.unique(y_train, return_counts=True))),
                    "validation": dict(zip(*np.unique(y_val, return_counts=True)))
                }
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Training failed: {str(e)}")

# Model evaluation endpoint
@app.post("/evaluate/model")
async def evaluate_model(data_dir: str):
    if not cnn_model:
        raise HTTPException(status_code=500, detail="Model not initialized")
    
    try:
        # Load test dataset
        (X_test, y_test), _ = load_and_preprocess_dataset(
            data_dir,
            img_size=cnn_model.img_size,
            validation_split=0
        )
        
        # Evaluate the model
        results = cnn_model.model.evaluate(X_test, y_test)
        metrics = dict(zip(cnn_model.model.metrics_names, results))
        
        # Make predictions for confusion matrix
        y_pred = (cnn_model.model.predict(X_test) > 0.5).astype(int)
        
        # Calculate confusion matrix
        from sklearn.metrics import confusion_matrix, classification_report
        cm = confusion_matrix(y_test, y_pred)
        report = classification_report(y_test, y_pred, output_dict=True)
        
        return {
            "metrics": metrics,
            "confusion_matrix": cm.tolist(),
            "classification_report": report
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Evaluation failed: {str(e)}")# Utility functions
def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=30)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
