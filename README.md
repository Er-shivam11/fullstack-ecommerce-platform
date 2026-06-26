# Full Stack E-commerce Project

This repository contains a full-stack e-commerce application built with Django REST Framework for the backend and React + Vite for the frontend. It supports user authentication, product browsing, shopping cart, checkout, seller management, order handling, and an admin dashboard.

## Features

- User registration and login with JWT authentication
- Product listing, product details, and category-based browsing
- Shopping cart and checkout flow
- Seller dashboard for managing products and shop information
- Admin dashboard for managing users and platform data
- Order tracking and order details
- REST API documentation via Swagger and Redoc

## Tech Stack

### Backend
- Python
- Django 4.2
- Django REST Framework
- Simple JWT
- MySQL
- Pillow for image handling

### Frontend
- React 18
- Vite
- Tailwind CSS
- Bootstrap
- React Router
- Axios

## Project Structure

- backend/ - Django backend project and API apps
- frontend/ - React frontend application
- genaimodels/ - optional AI-related service module


## Prerequisites

Make sure you have the following installed:

- Python 3.10+
- Node.js 18+
- MySQL Server
- npm or yarn

## Backend Setup

Open PowerShell from the project root:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
cd ecommerce
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

The API will be available at:
- http://127.0.0.1:8000/
- Swagger UI: http://127.0.0.1:8000/swagger/
- Redoc: http://127.0.0.1:8000/redoc/

## Frontend Setup

In a separate terminal:

```powershell
cd frontend
npm install
npm run dev
```

The frontend will run at:
- http://localhost:5173/

## Database Configuration

The backend is currently configured to use MySQL. Before running the project, create a database named `ecommerce` and update the database credentials in:

- backend/ecommerce/ecommerce/settings.py

## Notes

- The project uses JWT-based authentication for API access.
- Static and media files are configured under the backend media directory.
- You can customize the app further by extending the existing user, product, order, and payment modules.

## Development Notes

If you want to contribute or continue development:

1. Create a feature branch
2. Make your changes
3. Test both backend and frontend flows
4. Submit a pull request

## License

This project is intended for learning and development purposes.
