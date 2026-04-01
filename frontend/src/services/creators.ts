import api from "./api";
import type { Creator, CreateCreatorDto } from "@/types";

export const creatorService = {
  async create(dto: CreateCreatorDto): Promise<Creator> {
    const { data } = await api.post<Creator>("/creators", dto);
    return data;
  },

  async findAll(): Promise<Creator[]> {
    const { data } = await api.get<Creator[]>("/creators");
    return data;
  },
};
