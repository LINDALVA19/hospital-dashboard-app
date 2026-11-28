import { Platform } from "react-native";
import {
  ComparativoInternamentoItem,
  ResumoGeralItem,
  TaxaOcupacaoItem,
  TransplanteItem,
} from "../types/indicadores";

// No emulador Android padrão, localhost da máquina host é 10.0.2.2.
// Em dispositivo físico na mesma rede Wi-Fi, substitua pelo IPv4 do seu PC (ex: http://192.168.0.15:3333/api).
const HOST = Platform.OS === "android" ? "10.0.2.2" : "localhost";
export const API_BASE_URL = `http://${HOST}:3333/api`;

export const FALLBACK_DATA = {
  resumo: [
    {
      ano: 2024,
      unidade: "TODAS",
      leitos: 779,
      internamentos: 36074,
      procedimentosAmbulatoriais: 1571580,
      cirurgias: 12815,
    },
  ] as ResumoGeralItem[],
  ocupacao: [
    { unidade: "CISAM", taxa: 83.0 },
    { unidade: "HUOC", taxa: 67.5 },
    { unidade: "PROCAPE", taxa: 64.0 },
  ] as TaxaOcupacaoItem[],
  comparativo: [
    { unidade: "CISAM", ano2023: 8007, ano2024: 7391 },
    { unidade: "HUOC", ano2023: 20178, ano2024: 23008 },
    { unidade: "PROCAPE", ano2023: 6787, ano2024: 5675 },
  ] as ComparativoInternamentoItem[],
  transplantes: [
    { unidade: "HUOC", orgao: "fígado", ano: 2023, quantidade: 74 },
    { unidade: "HUOC", orgao: "fígado", ano: 2024, quantidade: 81 },
    { unidade: "PROCAPE", orgao: "coração", ano: 2023, quantidade: 8 },
    { unidade: "PROCAPE", orgao: "coração", ano: 2024, quantidade: 11 },
  ] as TransplanteItem[],
};

export async function fetchResumo(): Promise<ResumoGeralItem[]> {
  const res = await fetch(`${API_BASE_URL}/indicadores/resumo`);
  if (!res.ok) throw new Error("Falha ao buscar resumo");
  return res.json();
}

export async function fetchTaxaOcupacao(
  unidade?: string
): Promise<TaxaOcupacaoItem[]> {
  const query =
    unidade && unidade !== "TODOS"
      ? `?unidade=${encodeURIComponent(unidade)}`
      : "";
  const res = await fetch(`${API_BASE_URL}/indicadores/ocupacao${query}`);
  if (!res.ok) throw new Error("Falha ao buscar taxa de ocupação");
  return res.json();
}

export async function fetchComparativo(): Promise<
  ComparativoInternamentoItem[]
> {
  const res = await fetch(`${API_BASE_URL}/indicadores/comparativo`);
  if (!res.ok) throw new Error("Falha ao buscar comparativo");
  return res.json();
}

export async function fetchTransplantes(): Promise<TransplanteItem[]> {
  const res = await fetch(`${API_BASE_URL}/indicadores/transplantes`);
  if (!res.ok) throw new Error("Falha ao buscar transplantes");
  return res.json();
}