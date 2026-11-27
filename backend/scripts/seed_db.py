"""
Database Seed Script:
Will be populated with your actual hackathon domain records once the problem statement is locked in.
"""
import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.core.database import SessionLocal, Base, engine
from app.models.item import Item

# Real hackathon domain data will be added here
REAL_PROJECT_DATA = []

def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if not REAL_PROJECT_DATA:
            print("No domain data specified yet. Ready for your actual hackathon records.")
            return

        for data in REAL_PROJECT_DATA:
            item = Item(**data)
            db.add(item)
        db.commit()
        print(f"Successfully seeded {len(REAL_PROJECT_DATA)} records!")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
