from sqlalchemy.orm import Session
from app.models.school_config import SchoolConfig

def get_all_config(db: Session):
    configs = db.query(SchoolConfig).all()
    # Convert to key-value dict
    return {c.config_key: c.config_value for c in configs}
