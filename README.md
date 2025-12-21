# Social Network Web Application

A full-stack social networking web application integrated with a Machine Learning service to predict toxic comments.


---

## Overview

This project is a Social Network Web Application that combines modern web technologies with Machine Learning.
Besides user authentication and real-time messaging, the system integrates a Machine Learning model for toxic comment classification, helping detect and analyze harmful user-generated text via a separate ML service.


---

## Key Features

- User authentication using JWT
- Secure password hashing and token-based authorization
- Real-time one-to-one messaging using Socket.io
- Apply Machine Learning to predict toxic comments
- Message history stored in MongoDB
- User search to quickly find and start conversations
- Integration with a Machine Learning service for text classification
- Responsive user interface for desktop and mobile devices

---

## Machine Learning Module

The project includes a Machine Learning module designed to analyze and classify text data.

- Text preprocessing: cleaning, normalization, and stopword removal
- Feature extraction using TF-IDF
- Text classification using a trained machine learning model
- ML model deployed as a REST API using FastAPI
- Backend communicates with the ML service to obtain prediction results

---

## Technologies Used

### Backend
- NestJS
- MongoDB (Mongoose)
- JWT Authentication
- Socket.io
- RESTful APIs

### Frontend
- ReactJS
- Tailwind CSS
- Ant Design

### Machine Learning
- Python
- FastAPI
- TF-IDF Vectorization
- Naive Bayes Model
- Logistic Regression Model

### Other Tools
- Docker
- Postman
- Git and GitHub

---

## System Architecture

- Frontend: ReactJS
- Backend: NestJS
- ML Service: FastAPI (Python)
- Database: MongoDB

The backend sends text data to the Machine Learning service and receives prediction results through REST APIs.

---

## Machine Learning Workflow

1. Collect and prepare text data
2. Text preprocessing (cleaning, tokenization, stopword removal)
3. Feature extraction using TF-IDF
4. Train and evaluate the classification model
5. Deploy the trained model using FastAPI
6. Integrate the ML API into the backend system

## Application Screenshots
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/305160e3-1652-41bc-be06-3c6e07242be4" />
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/080fe9f6-c89f-4d40-a5a9-b43b6145f4bd" />
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/c54bd29f-7735-4d34-81f7-4f447e3dbab6" />


