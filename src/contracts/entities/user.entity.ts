import { ExperienceLevel } from '../enums/experience-level.enum';

export interface User {
  id: string;
  name: string;
  email: string;
  sport: string;
  experienceLevel: ExperienceLevel;
  createdAt: Date;
  updatedAt: Date;
}
