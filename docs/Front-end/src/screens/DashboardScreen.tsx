import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  FALLBACK_DATA,
  fetchComparativo,
  fetchResumo,
  fetchTaxaOcupacao,
  fetchTransplantes,
} from "../services/api";
import { colors } from "../themes/colors";
import {
  CategoriaFiltro,
  ComparativoInternamentoItem,
  PeriodoFiltro,
  ResumoGeralItem,
  TaxaOcupacaoItem,
  TransplanteItem,
  UnidadeFiltro,
} from "../types/indicadores";

const UNIDADES_INFO = [
  {
    sigla: "CISAM" as const,
    nome: "Centro Integrado de Saúde Amaury de Medeiros",
    foco: "Referência em saúde da mulher, obstetrícia, neonatologia e atenção materno-infantil, com atuação acadêmica e de extensão.",
    local: "Encruzilhada • Recife-PE",
  },
  {
    sigla: "HUOC" as const,
    nome: "Hospital Universitário Oswaldo Cruz",
    foco: "Hospital universitário de alta complexidade em clínica, cirurgia, doenças infecciosas, oncologia e residências em saúde.",
    local: "Santo Amaro • Recife-PE",
  },
  {
    sigla: "PROCAPE" as const,
    nome: "Pronto-Socorro Cardiológico Universitário de Pernambuco",
    foco: "Referência regional em cardiologia clínica, hemodinâmica, urgências cardiovasculares e procedimentos cirúrgicos cardíacos.",
    local: "Santo Amaro • Recife-PE",
  },
];

const NOTICIAS = [
  {
    tag: "Transparência",
    data: "Anuário 2025",
    titulo: "CH em Números reúne dados de assistência, infraestrutura e ensino",
    resumo:
      "Documento consolidado com ano-base 2024 apoia a consulta pública e o planejamento institucional das unidades da UPE.",
  },
  {
    tag: "Ensino & Residência",
    data: "Pós-Graduação",
    titulo: "10 programas lato sensu ampliam a formação em saúde no complexo",
    resumo:
      "São 113 vagas de especialização médica e multiprofissional integrando prática assistencial e qualificação profissional.",
  },
  {
    tag: "Cidades Inteligentes",
    data: "Saúde Pública",
    titulo: "Visualização estruturada de indicadores amplia o controle social",
    resumo:
      "Filtros por unidade, categoria e período facilitam a leitura de dados públicos de forma clara em desktop e celular.",
  },
];

function formatarNumero(valor: number): string {
  return Math.round(valor).toLocaleString("pt-BR");
}

export function DashboardScreen() {
  const [unidade, setUnidade] = useState<UnidadeFiltro>("TODOS");
  const [categoria, setCategoria] = useState<CategoriaFiltro>("TODAS");
  const [periodo, setPeriodo] = useState<PeriodoFiltro>("2024");
  const [busca, setBusca] = useState("");

  const [resumo, setResumo] = useState<ResumoGeralItem[]>(FALLBACK_DATA.resumo);
  const [ocupacao, setOcupacao] = useState<TaxaOcupacaoItem[]>(
    FALLBACK_DATA.ocupacao
  );
  const [comparativo, setComparativo] = useState<ComparativoInternamentoItem[]>(
    FALLBACK_DATA.comparativo
  );
  const [transplantes, setTransplantes] = useState<TransplanteItem[]>(
    FALLBACK_DATA.transplantes
  );

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [apiOnline, setApiOnline] = useState(true);

  const carregarDados = useCallback(async () => {
    try {
      const [resData, ocupData, compData, transpData] = await Promise.all([
        fetchResumo(),
        fetchTaxaOcupacao(unidade),
        fetchComparativo(),
        fetchTransplantes(),
      ]);
      setResumo(resData);
      setOcupacao(ocupData);
      setComparativo(compData);
      setTransplantes(transpData);
      setApiOnline(true);
    } catch {
      setResumo(FALLBACK_DATA.resumo);
      setOcupacao(
        unidade === "TODOS"
          ? FALLBACK_DATA.ocupacao
          : FALLBACK_DATA.ocupacao.filter((item) => item.unidade === unidade)
      );
      setComparativo(FALLBACK_DATA.comparativo);
      setTransplantes(FALLBACK_DATA.transplantes);
      setApiOnline(false);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [unidade]);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  const onRefresh = () => {
    setRefreshing(true);
    carregarDados();
  };

  const fatorPeriodo = periodo === "2024" ? 1 : 0.5;

  const kpis = useMemo(() => {
    const base = resumo[0] || FALLBACK_DATA.resumo[0];
    const lista = [
      {
        id: "leitos",
        titulo: "Leitos Operacionais",
        categoria: "Infraestrutura" as const,
        badge: `${base.ano} • ${base.unidade}`,
        valor: base.leitos,
        descricao: "Capacidade instalada operacional no Complexo Hospitalar UPE",
      },
      {
        id: "internamentos",
        titulo: "Internações Hospitalares",
        categoria: "Assistencial" as const,
        badge: `${base.ano} • Total`,
        valor: base.internamentos * fatorPeriodo,
        descricao: "Internações registradas no complexo em 2024",
      },
      {
        id: "ambulatorial",
        titulo: "Procedimentos Ambulatoriais",
        categoria: "Assistencial" as const,
        badge: `${base.ano} • Volume`,
        valor: base.procedimentosAmbulatoriais * fatorPeriodo,
        descricao: "Atendimentos e procedimentos ambulatoriais realizados",
      },
      {
        id: "cirurgias",
        titulo: "Internações Cirúrgicas",
        categoria: "Cirurgico" as const,
        badge: `${base.ano} • Cirurgia`,
        valor: base.cirurgias * fatorPeriodo,
        descricao: "Internações hospitalares de natureza cirúrgica",
      },
    ];

    if (categoria === "TODAS") return lista;
    return lista.filter((item) => item.categoria === categoria);
  }, [resumo, categoria, fatorPeriodo]);

  const comparativoFiltrado = useMemo(() => {
    if (unidade === "TODOS") return comparativo;
    return comparativo.filter((item) => item.unidade === unidade);
  }, [comparativo, unidade]);

  const maxComparativo = useMemo(() => {
    return Math.max(
      ...comparativoFiltrado.map((item) => Math.max(item.ano2023, item.ano2024)),
      1
    );
  }, [comparativoFiltrado]);

  const registrosDetalhados = useMemo(() => {
    const base = resumo[0] || FALLBACK_DATA.resumo[0];
    const itens = [
      {
        indicador: "Leitos Operacionais Totais (CH/UPE)",
        categoria: "Infraestrutura",
        unidade: "TODOS",
        unidadeLabel: "Consolidado CH/UPE",
        valor: formatarNumero(base.leitos),
        obs: "Anuário Estatístico 2025 (ano-base 2024)",
      },
      {
        indicador: "Internamentos Hospitalares Totais",
        categoria: "Assistencial",
        unidade: "TODOS",
        unidadeLabel: "Consolidado CH/UPE",
        valor: formatarNumero(base.internamentos * fatorPeriodo),
        obs: "Assistência hospitalar integrada",
      },
      {
        indicador: "Procedimentos Ambulatoriais Realizados",
        categoria: "Assistencial",
        unidade: "TODOS",
        unidadeLabel: "Consolidado CH/UPE",
        valor: formatarNumero(base.procedimentosAmbulatoriais * fatorPeriodo),
        obs: "Volume ambulatorial consolidado",
      },
      {
        indicador: "Internações Hospitalares Cirúrgicas",
        categoria: "Cirurgico",
        unidade: "TODOS",
        unidadeLabel: "Consolidado CH/UPE",
        valor: formatarNumero(base.cirurgias * fatorPeriodo),
        obs: "Cirurgias hospitalares registradas",
      },
      ...ocupacao.map((o) => ({
        indicador: `Taxa de Ocupação Hospitalar (${o.unidade})`,
        categoria: "Infraestrutura",
        unidade: o.unidade,
        unidadeLabel: o.unidade,
        valor: `${o.taxa.toFixed(1).replace(".", ",")}%`,
        obs: "Taxa média de ocupação de leitos",
      })),
      ...comparativo.flatMap((c) => [
        {
          indicador: `Internamentos ${c.unidade} (2023)`,
          categoria: "Assistencial",
          unidade: c.unidade,
          unidadeLabel: c.unidade,
          valor: formatarNumero(c.ano2023),
          obs: "Série histórica • Base 2023",
        },
        {
          indicador: `Internamentos ${c.unidade} (2024)`,
          categoria: "Assistencial",
          unidade: c.unidade,
          unidadeLabel: c.unidade,
          valor: formatarNumero(c.ano2024 * fatorPeriodo),
          obs: "Série histórica • Base 2024",
        },
      ]),
      ...transplantes.map((t) => ({
        indicador: `Transplantes de ${t.orgao} (${t.ano})`,
        categoria: "Cirurgico",
        unidade: t.unidade,
        unidadeLabel: t.unidade,
        valor: formatarNumero(t.quantidade),
        obs: `Unidade: ${t.unidade} • Ano ${t.ano}`,
      })),
    ];

    const termo = busca.trim().toLowerCase();
    return itens.filter((row) => {
      const okUnid =
        unidade === "TODOS" || row.unidade === unidade || row.unidade === "TODOS";
      const okCat = categoria === "TODAS" || row.categoria === categoria;
      const okBusca =
        !termo ||
        row.indicador.toLowerCase().includes(termo) ||
        row.categoria.toLowerCase().includes(termo) ||
        row.unidadeLabel.toLowerCase().includes(termo) ||
        row.obs.toLowerCase().includes(termo);
      return okUnid && okCat && okBusca;
    });
  }, [resumo, ocupacao, comparativo, transplantes, unidade, categoria, busca, fatorPeriodo]);

  const resetarFiltros = () => {
    setUnidade("TODOS");
    setCategoria("TODAS");
    setPeriodo("2024");
    setBusca("");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.sidebarBg} />

      {/* HEADER INSTITUCIONAL (ESTILO SIDEBAR / TOPBAR) */}
      <View style={styles.header}>
        <View style={styles.headerBrandRow}>
          <View style={styles.brandMark}>
            <Text style={styles.brandPlus}>+</Text>
          </View>
          <View style={styles.headerTextWrap}>
            <Text style={styles.eyebrow}>RECIFE • PERNAMBUCO • SUS / UPE</Text>
            <Text style={styles.headerTitle}>CH/UPE Dados</Text>
            <Text style={styles.headerSub}>
              Indicadores Hospitalares e Transparência • Anuário 2025
            </Text>
          </View>
        </View>

        <View style={styles.statusPill}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: apiOnline ? "#34d399" : "#f59e0b" },
            ]}
          />
          <Text style={styles.statusPillText}>
            {apiOnline ? "API Conectada (:3333)" : "Modo Offline (Cache)"}
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.greenMain}
          />
        }
      >
        {/* PAINEL DE FILTROS */}
        <View style={styles.panel}>
          <View style={styles.filterHeaderRow}>
            <Text style={styles.sectionLabel}>FILTROS DE CONSULTA</Text>
            <TouchableOpacity onPress={resetarFiltros} style={styles.ghostBtn}>
              <Text style={styles.ghostBtnText}>Resetar</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.fieldLabel}>UNIDADE DO COMPLEXO</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.chipRow}
          >
            {(["TODOS", "CISAM", "HUOC", "PROCAPE"] as UnidadeFiltro[]).map(
              (item) => {
                const active = unidade === item;
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setUnidade(item)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {item === "TODOS" ? "Consolidado CH/UPE" : item}
                    </Text>
                  </TouchableOpacity>
                );
              }
            )}
          </ScrollView>

          <Text style={styles.fieldLabel}>CATEGORIA</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.chipRow}
          >
            {(
              [
                "TODAS",
                "Infraestrutura",
                "Assistencial",
                "Cirurgico",
              ] as CategoriaFiltro[]
            ).map((cat) => {
              const active = categoria === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setCategoria(cat)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {cat === "TODAS" ? "Todas" : cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={styles.fieldLabel}>PERÍODO</Text>
          <View style={styles.periodRow}>
            {(
              [
                { id: "2024", label: "Ano 2024" },
                { id: "2024-S1", label: "1º Sem (Proj.)" },
                { id: "2024-S2", label: "2º Sem (Proj.)" },
              ] as { id: PeriodoFiltro; label: string }[]
            ).map((p) => {
              const active = periodo === p.id;
              return (
                <TouchableOpacity
                  key={p.id}
                  onPress={() => setPeriodo(p.id)}
                  style={[styles.periodBtn, active && styles.chipActive]}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {p.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.filterStatusBar}>
            <View style={styles.greenDot} />
            <Text style={styles.filterStatusText}>
              Escopo ativo: {unidade === "TODOS" ? "Consolidado CH/UPE" : unidade}{" "}
              • {categoria} • {periodo}
            </Text>
          </View>
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={colors.greenMain}
            style={{ marginVertical: 24 }}
          />
        ) : (
          <>
            {/* GRADE DE KPIS */}
            <View style={styles.kpiGrid}>
              {kpis.map((item) => (
                <View key={item.id} style={styles.kpiCard}>
                  <View style={styles.kpiTop}>
                    <Text style={styles.kpiCat}>
                      {item.categoria.toUpperCase()}
                    </Text>
                    <Text style={styles.kpiBadge}>{item.badge}</Text>
                  </View>
                  <Text style={styles.kpiNum}>{formatarNumero(item.valor)}</Text>
                  <Text style={styles.kpiLabel}>{item.titulo}</Text>
                  <Text style={styles.kpiDesc}>{item.descricao}</Text>
                </View>
              ))}
            </View>

            {/* PAINEL GRÁFICO 1: COMPARATIVO DE INTERNAMENTOS (2023 vs 2024) */}
            <View style={styles.panel}>
              <View style={styles.tagPill}>
                <Text style={styles.tagPillText}>DADOS DA API • COMPARATIVO</Text>
              </View>
              <Text style={styles.blockTitle}>
                Comparativo de Internamentos (2023 vs. 2024)
              </Text>
              <Text style={styles.blockSub}>
                Evolução anual de internações hospitalares por unidade
              </Text>

              <View style={styles.chartGroup}>
                {comparativoFiltrado.map((item) => {
                  const w2023 = Math.max(
                    8,
                    Math.round((item.ano2023 / maxComparativo) * 100)
                  );
                  const w2024 = Math.max(
                    8,
                    Math.round((item.ano2024 / maxComparativo) * 100)
                  );
                  return (
                    <View key={item.unidade} style={styles.barBlock}>
                      <Text style={styles.barUnit}>{item.unidade}</Text>

                      <View style={styles.barTrackRow}>
                        <Text style={styles.barYear}>2023</Text>
                        <View style={styles.barTrack}>
                          <View
                            style={[
                              styles.barFill,
                              {
                                width: `${w2023}%`,
                                backgroundColor: colors.slateBar,
                              },
                            ]}
                          />
                        </View>
                        <Text style={styles.barVal}>
                          {formatarNumero(item.ano2023)}
                        </Text>
                      </View>

                      <View style={styles.barTrackRow}>
                        <Text style={styles.barYear}>2024</Text>
                        <View style={styles.barTrack}>
                          <View
                            style={[
                              styles.barFill,
                              {
                                width: `${w2024}%`,
                                backgroundColor: colors.greenMain,
                              },
                            ]}
                          />
                        </View>
                        <Text style={styles.barVal}>
                          {formatarNumero(item.ano2024)}
                        </Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>

            {/* PAINEL GRÁFICO 2: TAXA DE OCUPAÇÃO POR UNIDADE */}
            <View style={styles.panel}>
              <Text style={styles.blockTitle}>
                Taxa de Ocupação Hospitalar (%)
              </Text>
              <Text style={styles.blockSub}>
                Percentual de ocupação de leitos por unidade assistencial
              </Text>

              <View style={styles.chartGroup}>
                {ocupacao.map((item) => (
                  <View key={item.unidade} style={styles.ocupacaoRow}>
                    <View style={styles.ocupacaoHead}>
                      <Text style={styles.barUnit}>{item.unidade}</Text>
                      <Text style={styles.ocupacaoPct}>
                        {item.taxa.toFixed(1).replace(".", ",")}%
                      </Text>
                    </View>
                    <View style={styles.barTrack}>
                      <View
                        style={[
                          styles.barFill,
                          {
                            width: `${Math.min(100, item.taxa)}%`,
                            backgroundColor: colors.greenMain,
                          },
                        ]}
                      />
                    </View>
                  </View>
                ))}
              </View>
            </View>

            {/* UNIDADES HOSPITALARES */}
            <View style={styles.sectionBlock}>
              <Text style={styles.blockTitle}>
                Unidades do Complexo Hospitalar da UPE
              </Text>
              <Text style={styles.blockSub}>
                Mais de 53.000 m² de área construída em Recife-PE voltados à
                assistência, ensino, pesquisa e extensão.
              </Text>

              {UNIDADES_INFO.map((u) => (
                <View key={u.sigla} style={styles.unitCard}>
                  <View style={styles.unitCodeBadge}>
                    <Text style={styles.unitCodeText}>{u.sigla}</Text>
                  </View>
                  <Text style={styles.unitName}>{u.nome}</Text>
                  <Text style={styles.unitFoco}>{u.foco}</Text>
                  <View style={styles.unitFoot}>
                    <Text style={styles.unitLocal}>{u.local}</Text>
                    <TouchableOpacity
                      style={styles.secondaryBtn}
                      onPress={() => setUnidade(u.sigla)}
                    >
                      <Text style={styles.secondaryBtnText}>
                        Filtrar {u.sigla}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>

            {/* DETALHAMENTO DOS INDICADORES (TABELA ADAPTADA PARA MOBILE) */}
            <View style={styles.sectionBlock}>
              <Text style={styles.blockTitle}>
                Detalhamento dos Indicadores
              </Text>
              <Text style={styles.blockSub}>
                Registros consolidados, ocupação, comparativo e transplantes
              </Text>

              <TextInput
                value={busca}
                onChangeText={setBusca}
                placeholder="Filtrar por nome, unidade ou palavra-chave..."
                placeholderTextColor={colors.inkSoft}
                style={styles.searchInput}
              />

              {registrosDetalhados.length === 0 ? (
                <View style={styles.panel}>
                  <Text style={styles.emptyText}>
                    Nenhum registro encontrado para os filtros selecionados.
                  </Text>
                </View>
              ) : (
                registrosDetalhados.map((row, idx) => (
                  <View key={`${row.indicador}-${idx}`} style={styles.rowCard}>
                    <View style={styles.rowTop}>
                      <View style={styles.catPill}>
                        <Text style={styles.catPillText}>{row.categoria}</Text>
                      </View>
                      <Text style={styles.rowUnit}>{row.unidadeLabel}</Text>
                    </View>
                    <Text style={styles.rowTitle}>{row.indicador}</Text>
                    <View style={styles.rowBottom}>
                      <Text style={styles.rowObs}>{row.obs}</Text>
                      <Text style={styles.rowValue}>{row.valor}</Text>
                    </View>
                  </View>
                ))
              )}
            </View>

            {/* NOTÍCIAS E CAMPANHAS */}
            <View style={styles.sectionBlock}>
              <Text style={styles.blockTitle}>
                Notícias, Atualizações e Campanhas de Saúde
              </Text>
              {NOTICIAS.map((n) => (
                <View key={n.titulo} style={styles.newsCard}>
                  <View style={styles.newsMeta}>
                    <Text style={styles.newsTag}>{n.tag}</Text>
                    <Text style={styles.newsTag}>{n.data}</Text>
                  </View>
                  <Text style={styles.newsTitle}>{n.titulo}</Text>
                  <Text style={styles.newsResumo}>{n.resumo}</Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* RODAPÉ */}
        <View style={styles.footer}>
          <Text style={styles.footerStrong}>
            Plataforma de Gestão, Visualização e Transparência de Indicadores
            Hospitalares
          </Text>
          <Text style={styles.footerText}>
            Projeto de Extensão • Bacharelado em Sistemas de Informação —
            UNINASSAU Olinda
          </Text>
          <Text style={styles.footerMono}>
            Fonte: CH em Números (Anuário 2025 • Base 2024) • LGPD
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.sidebarBg,
  },
  header: {
    backgroundColor: colors.sidebarBg,
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },
  headerBrandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  brandMark: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.greenMain,
    alignItems: "center",
    justifyContent: "center",
  },
  brandPlus: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
    lineHeight: 24,
  },
  headerTextWrap: {
    flex: 1,
  },
  eyebrow: {
    color: "#34d399",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.6,
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
  },
  headerSub: {
    color: colors.sidebarMuted,
    fontSize: 12,
  },
  statusPill: {
    marginTop: 12,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.sidebarSurface,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  statusPillText: {
    color: colors.sidebarInk,
    fontSize: 11,
    fontWeight: "600",
  },
  scroll: {
    flex: 1,
    backgroundColor: colors.bgCanvas,
  },
  content: {
    padding: 16,
    gap: 20,
    paddingBottom: 36,
  },
  panel: {
    backgroundColor: colors.bgSurface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.lineSubtle,
    padding: 16,
    gap: 10,
  },
  filterHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.greenMain,
    letterSpacing: 0.7,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.inkSoft,
    marginTop: 4,
  },
  chipRow: {
    flexDirection: "row",
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    backgroundColor: colors.bgSurface,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: colors.greenMain,
    borderColor: colors.greenMain,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.inkStrong,
  },
  chipTextActive: {
    color: "#ffffff",
  },
  periodRow: {
    flexDirection: "row",
    gap: 8,
  },
  periodBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    alignItems: "center",
  },
  ghostBtn: {
    backgroundColor: colors.bgMuted,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  ghostBtnText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.inkBody,
  },
  filterStatusBar: {
    marginTop: 6,
    backgroundColor: colors.bgMuted,
    padding: 10,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  greenDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.greenMain,
  },
  filterStatusText: {
    fontSize: 12,
    color: colors.inkBody,
    fontWeight: "500",
    flex: 1,
  },
  kpiGrid: {
    gap: 12,
  },
  kpiCard: {
    backgroundColor: colors.bgSurface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.lineSubtle,
    padding: 16,
    gap: 6,
  },
  kpiTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  kpiCat: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.greenMain,
    letterSpacing: 0.6,
  },
  kpiBadge: {
    fontSize: 11,
    color: colors.inkSoft,
    backgroundColor: colors.bgMuted,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  kpiNum: {
    fontSize: 26,
    fontWeight: "700",
    color: colors.inkStrong,
  },
  kpiLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.inkStrong,
  },
  kpiDesc: {
    fontSize: 12,
    color: colors.inkSoft,
  },
  tagPill: {
    alignSelf: "flex-start",
    backgroundColor: colors.greenTint,
    borderColor: colors.greenBorder,
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  tagPillText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.greenMain,
  },
  blockTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.inkStrong,
  },
  blockSub: {
    fontSize: 13,
    color: colors.inkSoft,
  },
  chartGroup: {
    marginTop: 8,
    gap: 14,
  },
  barBlock: {
    gap: 6,
  },
  barUnit: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.inkStrong,
  },
  barTrackRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  barYear: {
    width: 36,
    fontSize: 11,
    fontWeight: "600",
    color: colors.inkSoft,
  },
  barTrack: {
    flex: 1,
    height: 10,
    backgroundColor: colors.bgMuted,
    borderRadius: 6,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 6,
  },
  barVal: {
    width: 56,
    textAlign: "right",
    fontSize: 12,
    fontWeight: "700",
    color: colors.inkStrong,
  },
  ocupacaoRow: {
    gap: 6,
  },
  ocupacaoHead: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  ocupacaoPct: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.greenMain,
  },
  sectionBlock: {
    gap: 12,
  },
  unitCard: {
    backgroundColor: colors.bgSurface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.lineSubtle,
    padding: 16,
    gap: 8,
  },
  unitCodeBadge: {
    alignSelf: "flex-start",
    backgroundColor: colors.greenTint,
    borderWidth: 1,
    borderColor: colors.greenBorder,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 6,
  },
  unitCodeText: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.greenMain,
  },
  unitName: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.inkStrong,
  },
  unitFoco: {
    fontSize: 13,
    color: colors.inkBody,
    lineHeight: 19,
  },
  unitFoot: {
    marginTop: 6,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.lineSubtle,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  unitLocal: {
    fontSize: 12,
    color: colors.inkSoft,
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: colors.lineStrong,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  secondaryBtnText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.inkStrong,
  },
  searchInput: {
    backgroundColor: colors.bgSurface,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: colors.inkStrong,
  },
  rowCard: {
    backgroundColor: colors.bgSurface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.lineSubtle,
    padding: 14,
    gap: 6,
  },
  rowTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  catPill: {
    backgroundColor: colors.bgMuted,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  catPillText: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.inkStrong,
  },
  rowUnit: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.inkSoft,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.inkStrong,
  },
  rowBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
    gap: 10,
  },
  rowObs: {
    flex: 1,
    fontSize: 12,
    color: colors.inkSoft,
  },
  rowValue: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.greenMain,
  },
  emptyText: {
    textAlign: "center",
    color: colors.inkSoft,
    fontSize: 13,
  },
  newsCard: {
    backgroundColor: colors.bgSurface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.lineSubtle,
    padding: 16,
    gap: 6,
  },
  newsMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  newsTag: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.greenMain,
  },
  newsTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.inkStrong,
  },
  newsResumo: {
    fontSize: 13,
    color: colors.inkBody,
  },
  footer: {
    backgroundColor: colors.bgSurface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.lineSubtle,
    padding: 16,
    gap: 4,
  },
  footerStrong: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.inkStrong,
  },
  footerText: {
    fontSize: 12,
    color: colors.inkSoft,
  },
  footerMono: {
    marginTop: 4,
    fontSize: 11,
    color: colors.inkSoft,
  },
});