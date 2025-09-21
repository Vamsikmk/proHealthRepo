# -*- coding: utf-8 -*-
"""
Created on Sat Apr 12 19:29:21 2025

@author: vamsi
"""

import pandas as pd
import json
import os
from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Union
import anthropic
from anthropic import Anthropic
import uvicorn
from uuid import uuid4

# Pydantic models for request/response validation
class PatientData(BaseModel):
    name: str
    age: int
    gender: str
    symptoms: str
    medical_conditions: List[str] = []
    medications: List[str] = []
    current_supplements: Optional[List[str]] = []
    allergies: List[str] = []
    family_history: Optional[List[str]] = []
    diet_type: Optional[str] = None
    dietary_restrictions: Optional[str] = None
    daily_food: Optional[str] = None
    water_consumption: Optional[str] = None
    alcohol_consumption: Optional[str] = None
    caffeine_consumption: Optional[str] = None
    exercise: Optional[str] = None
    sleep_pattern: Optional[str] = None
    stress_level: Optional[int] = None
    bowel_movements: Optional[str] = None
    digestive_symptoms: Optional[str] = None
    food_triggers: Optional[str] = None
    previous_probiotics: Optional[str] = None
    primary_goal: Optional[str] = None
    secondary_goal: Optional[str] = None
    timeline: Optional[str] = None

class ProbioticRecommendation(BaseModel):
    brand_name: str
    probiotic_strain: str
    rationale: str
    dosage_guidance: str
    evidence_level: str
    image_path: Optional[str] = None

class RecommendationResponse(BaseModel):
    identified_health_concerns: List[str]
    recommended_probiotics: List[ProbioticRecommendation]
    lifestyle_recommendations: List[str]
    dietary_recommendations: List[str] = []  # Added dietary recommendations
    summary: str

class ProbioticProduct(BaseModel):
    brand_name: str
    probiotic_strain: str
    description: Optional[str] = None
    price: Optional[str] = None
    image_path: Optional[str] = None

class ProbioticRecommender:
    def __init__(self, api_key, csv_file_path):
        """Initialize recommender with Claude API key and CSV data path"""
        self.client = Anthropic(api_key=api_key)
        self.probiotic_db = self.load_probiotic_database(csv_file_path)
        
    def load_probiotic_database(self, csv_file_path):
        """Load probiotic data from CSV file"""
        try:
            # Read CSV file
            df = pd.read_csv(csv_file_path)
            
            # Convert DataFrame to list of dictionaries for easier processing
            probiotic_data = df.to_dict('records')
            
            # Perform any necessary data cleaning here
            for product in probiotic_data:
                # Ensure all values are strings to prevent serialization issues
                for key, value in product.items():
                    if pd.isna(value):
                        product[key] = ""
                    else:
                        product[key] = str(value)
            
            print(f"Successfully loaded {len(probiotic_data)} probiotic products from CSV.")
            return probiotic_data
        
        except Exception as e:
            print(f"Error loading probiotic database: {str(e)}")
            return []
    
    def get_recommendations(self, patient_data):
        """Get personalized probiotic recommendations using Claude API"""
        
        # Prepare prompt for Claude
        prompt = f"""
        Based on the following patient health information and the probiotic database provided,
        suggest the most appropriate probiotic supplements for this individual.
        
        PATIENT INFORMATION:
        Name: {patient_data.get('name', 'Patient')}
        Age: {patient_data.get('age')}
        Gender: {patient_data.get('gender')}
        Main health concerns: {patient_data.get('symptoms', '')}
        Medical conditions: {', '.join(patient_data.get('medical_conditions', []))}
        Medications: {', '.join(patient_data.get('medications', []))}
        Dietary restrictions: {patient_data.get('dietary_restrictions', '')}
        Allergies: {', '.join(patient_data.get('allergies', []))}
        Stress level (1-10): {patient_data.get('stress_level', '')}
        Digestive symptoms: {patient_data.get('digestive_symptoms', '')}
        
        PROBIOTIC DATABASE:
        {json.dumps(self.probiotic_db, indent=2)}
        
        Please analyze the patient's health profile and identify appropriate probiotics from the database that would address their specific health concerns.
        
        Provide your response in JSON format with the following structure:
        {{
            "identified_health_concerns": ["concern1", "concern2", ...],
            "recommended_probiotics": [
                {{
                    "brand_name": "Product Name",
                    "probiotic_strain": "Specific strain(s)",
                    "rationale": "Detailed explanation of why this product is recommended for the patient",
                    "dosage_guidance": "Specific dosing recommendations",
                    "evidence_level": "Strength of evidence supporting this recommendation",
                    "image_path": "The image path from the database for this product"
                }},
                // Up to 3 recommendations total
            ],
            "lifestyle_recommendations": [
                "Recommendation 1",
                "Recommendation 2",
                // 3-5 recommendations that complement the probiotic therapy
            ],
            "dietary_recommendations": [
                "Dietary Recommendation 1",
                "Dietary Recommendation 2",
                // 3-5 dietary recommendations specific to the patient's conditions
            ],
            "summary": "A concise summary of the overall recommendation approach"
        }}
        
        Ensure that your response is in valid JSON format and contains detailed, personalized rationales for each recommendation.
        IMPORTANT: 
        1. Make sure to include the 'image_path' from the database for each recommended probiotic.
        2. Include specific dietary recommendations based on the patient's conditions and symptoms.
        3. Dietary recommendations should focus on foods to include or exclude, meal timing, and eating habits.
        """
            
        # Make API call to Claude
        try:
            response = self.client.messages.create(
                model="claude-3-5-sonnet-20241022",
                max_tokens=4000,
                temperature=0.0,
                messages=[
                    {"role": "user", "content": prompt}
                ]
            )
            
            # Extract response content
            claude_response = response.content[0].text
            
            # Try to parse as JSON
            try:
                # Clean up the response to ensure it's valid JSON
                if "```json" in claude_response:
                    claude_response = claude_response.split("```json")[1].split("```")[0].strip()
                elif "```" in claude_response:
                    claude_response = claude_response.split("```")[1].split("```")[0].strip()
                
                recommendations = json.loads(claude_response)
                
                # Ensure dietary_recommendations exists (with default empty list if not provided)
                if "dietary_recommendations" not in recommendations:
                    recommendations["dietary_recommendations"] = []
                    
                return recommendations
            
            except json.JSONDecodeError:
                # If JSON parsing fails, return the raw text
                return {"error": "Failed to parse response as JSON", "raw_response": claude_response}
                
        except Exception as e:
            return {"error": f"API call failed: {str(e)}"}

# Initialize FastAPI
app = FastAPI(
    title="Probiotic Recommendation API",
    description="API for personalized probiotic recommendations based on health profiles",
    version="1.0.0"
)

# Add CORS middleware to allow requests from your React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

try:
    from Hackathon2025.backend.config import CLAUDE_API_KEY
except ImportError:
    # Fallback to environment variables if config.py doesn't exist
    import os
    CLAUDE_API_KEY = os.environ.get("CLAUDE_API_KEY", "ENter API")

# Final CSV file path
CSV_FILE_PATH = './Db/probiotic_products_database.csv'
# Add this right after setting CSV_FILE_PATH
print(f"Using CSV path: {CSV_FILE_PATH}")
print(f"Current working directory: {os.getcwd()}")
print(f"Directory listing: {os.listdir('.')}")
if os.path.exists('Db'):
    print(f"Db directory exists, contents: {os.listdir('Db')}")
else:
    print("Db directory does not exist")

# Initialize the recommender on startup
recommender = ProbioticRecommender(CLAUDE_API_KEY, CSV_FILE_PATH)

# Global recommendation variable - only one recommendation at a time
global_recommendation = None

# In-memory store for patient profile
global_patient = None

@app.get("/")
async def root():
    """Root endpoint, can be used for health check"""
    return {"status": "online", "message": "Probiotic Recommendation API is running"}

@app.post("/recommendations", response_model=RecommendationResponse)
async def create_recommendations(patient_data: PatientData = Body(...)):
    """
    Create personalized probiotic recommendations based on patient health data
    
    This endpoint accepts detailed patient health information and returns
    personalized probiotic recommendations generated by Claude AI.
    """
    try:
        global global_recommendation
        global global_patient
        
        # Convert Pydantic model to dictionary
        patient_dict = patient_data.dict()
        
        # Store the patient data globally
        global_patient = patient_dict
        
        # Print debugging info
        print(f"Received patient data: {patient_dict}")
        
        # Get recommendations
        recommendations = recommender.get_recommendations(patient_dict)
        
        # Check for errors in the response
        if "error" in recommendations:
            print(f"Error in recommendation response: {recommendations['error']}")
            raise HTTPException(status_code=500, detail=recommendations["error"])
        
        # Store the recommendation globally (replacing any previous one)
        global_recommendation = recommendations
        
        print(f"Successfully generated recommendations")
        return recommendations
        
    except Exception as e:
        print(f"Exception in /recommendations endpoint: {str(e)}")
        import traceback
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=str(e))

# GET endpoint to retrieve the current recommendation
@app.get("/recommendations/current", response_model=RecommendationResponse)
async def get_current_recommendation():
    """Get the current recommendation"""
    if global_recommendation is None:
        raise HTTPException(status_code=404, detail="No recommendation has been generated yet")
    
    return global_recommendation

# GET endpoint to retrieve health concerns only
@app.get("/recommendations/health-concerns")
async def get_health_concerns():
    """Get identified health concerns from the current recommendation"""
    if global_recommendation is None:
        raise HTTPException(status_code=404, detail="No recommendation has been generated yet")
    
    return {"identified_health_concerns": global_recommendation.get("identified_health_concerns", [])}

# GET endpoint to retrieve probiotic recommendations only
@app.get("/recommendations/probiotics")
async def get_recommended_probiotics():
    """Get recommended probiotics from the current recommendation"""
    if global_recommendation is None:
        raise HTTPException(status_code=404, detail="No recommendation has been generated yet")
    
    return {"recommended_probiotics": global_recommendation.get("recommended_probiotics", [])}

# GET endpoint to retrieve lifestyle recommendations only
@app.get("/recommendations/lifestyle")
async def get_lifestyle_recommendations():
    """Get lifestyle recommendations from the current recommendation"""
    if global_recommendation is None:
        raise HTTPException(status_code=404, detail="No recommendation has been generated yet")
    
    return {"lifestyle_recommendations": global_recommendation.get("lifestyle_recommendations", [])}

# GET endpoint to retrieve dietary recommendations only
@app.get("/recommendations/dietary")
async def get_dietary_recommendations():
    """Get dietary recommendations from the current recommendation"""
    if global_recommendation is None:
        raise HTTPException(status_code=404, detail="No recommendation has been generated yet")
    
    return {"dietary_recommendations": global_recommendation.get("dietary_recommendations", [])}

# GET endpoint to retrieve the summary only
@app.get("/recommendations/summary")
async def get_recommendation_summary():
    """Get the summary from the current recommendation"""
    if global_recommendation is None:
        raise HTTPException(status_code=404, detail="No recommendation has been generated yet")
    
    return {"summary": global_recommendation.get("summary", "")}

# GET endpoint to retrieve the current patient
@app.get("/patient/current")
async def get_current_patient():
    """Get the current patient profile"""
    if global_patient is None:
        raise HTTPException(status_code=404, detail="No patient has been registered yet")
    
    return global_patient

# GET endpoint to list all probiotic products
@app.get("/probiotics", response_model=List[dict])
async def list_probiotics():
    """List all probiotic products in the database"""
    return recommender.probiotic_db

# GET endpoint to retrieve a specific probiotic product
@app.get("/probiotics/{product_id}")
async def get_probiotic(product_id: int):
    """Get a specific probiotic product by ID"""
    if product_id < 0 or product_id >= len(recommender.probiotic_db):
        raise HTTPException(status_code=404, detail="Product not found")
    
    return recommender.probiotic_db[product_id]

# GET endpoint to search for probiotic products
@app.get("/probiotics/search")
async def search_probiotics(query: str):
    """Search for probiotic products by name or strain"""
    results = []
    for product in recommender.probiotic_db:
        if (query.lower() in product.get("brand_name", "").lower() or 
            query.lower() in product.get("probiotic_strain", "").lower()):
            results.append(product)
    
    return results

# Run the API server when the script is executed directly
if __name__ == "__main__":
    # Default to port 8000 if not specified in environment
    port = int(os.environ.get("PORT", 8000))
    
    # Run the FastAPI application with uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)