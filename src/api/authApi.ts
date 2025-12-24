import api from "./axios";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
} from "../types/auth"

export const register = async (data: RegisterRequest) => {
  const response = await api.post("/users/register", data);
  return response.data;
};

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/users/login", data);
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get("/users/profile");
  return response.data;
};
