from sqlalchemy import Column, Integer, String

from app.database import Base

class SchoolConfig(Base):
    __tablename__ = "school_config"

    id = Column(Integer, primary_key=True, index=True)
    config_key = Column(String, unique=True, index=True)
    config_value = Column(String)
