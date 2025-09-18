import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'a-super-secret-key'
    # Format: mysql+mysqlconnector://user:password@host/database_name
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or \
        'mysql+mysqlconnector://your_mysql_user:your_password@your_host/your_database'
    SQLALCHEMY_TRACK_MODIFICATIONS = False