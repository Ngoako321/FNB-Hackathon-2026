from pydantic import BaseModel, ConfigDict, EmailStr

class UserRegister(BaseModel):
    full_name: str
    email: EmailStr
    password: str



class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    full_name: str
    email: EmailStr


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class MatchRequest(BaseModel):
    skills: list[str]

class SkillsUpdate(BaseModel):
    skills: list[str]