export interface ResumoGeralItem {
  ano: number;
  unidade: string;
  leitos: number;
  internamentos: number;
  procedimentosAmbulatoriais: number;
  cirurgias: number;
}

export interface TaxaOcupacaoItem {
  unidade: string;
  taxa: number;
}

export interface ComparativoInternamentoItem {
  unidade: string;
  ano2023: number;
  ano2024: number;
}

export interface TransplanteItem {
  unidade: string;
  orgao: string;
  ano: number;
  quantidade: number;
}

export type UnidadeFiltro = "TODOS" | "CISAM" | "HUOC" | "PROCAPE";
export type CategoriaFiltro =
  | "TODAS"
  | "Infraestrutura"
  | "Assistencial"
  | "Cirurgico";
export type PeriodoFiltro = "2024" | "2024-S1" | "2024-S2";