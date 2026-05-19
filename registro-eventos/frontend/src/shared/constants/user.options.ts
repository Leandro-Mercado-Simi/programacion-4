import type { SelectOption } from "../../features/participants/types/participants.types";
import type { Modalidad } from "../../features/participants/types/participants.types";

export const countriesOptions: SelectOption[] = [
  {
    value: "Argentina",
    label: "Argentina",
  },
  {
    value: "Chile",
    label: "Chile",
  },
  {
    value: "Uruguay",
    label: "Uruguay",
  },
  {
    value: "México",
    label: "México",
  },
  {
    value: "España",
    label: "España",
  },
];

export const technologiesOptions: string[] = [
  "React",
  "Node",
  "MongoDB",
  "Vue",
  "Angular",
  "SQL",
  "Python",
  "TypeScript",
  "Java",
];

export const modOptions: Modalidad[] = ["Presencial", "Remoto", "Híbrido"];

export const levelOptions: SelectOption[] = [
  { value: "Avanzado", label: "Avanzado" },
  { value: "Intermedio", label: "Intermedio" },
  { value: "Principiante", label: "Principiante" },
];
