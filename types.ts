
export enum Sphere {
  FEDERAL = 'Federal',
  ESTADUAL = 'Estadual',
  MUNICIPAL = 'Municipal'
}

export enum Category {
  CONSUMO = 'Consumo',
  RENDA = 'Renda',
  PATRIMONIO = 'Patrimônio',
  TRABALHO = 'Trabalho'
}

export enum ReformStatus {
  EXTINTO = 'Será Extinto',
  FUNDIDO = 'Fundido (IBS/CBS)',
  PERMANECE = 'Permanece',
  NOVO = 'Novo (Pós-Reforma)'
}

export interface Tax {
  id: string;
  name: string;
  acronym: string;
  sphere: Sphere;
  category: Category;
  history: string;
  creator: string;
  event: string;
  destination: string[];
  reformStatus: ReformStatus;
  icon: string;
  description: string;
  curiosity?: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}
