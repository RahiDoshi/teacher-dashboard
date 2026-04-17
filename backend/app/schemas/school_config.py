from pydantic import BaseModel, ConfigDict

class ConfigRead(BaseModel):
    id: int
    config_key: str
    config_value: str

    model_config = ConfigDict(from_attributes=True)
