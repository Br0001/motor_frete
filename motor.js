// ============================================================
// MOTOR DE ANÁLISE DE FRETE — Lógica matemática pura
// Sem IA, sem dependências externas.
// ============================================================

function analisarFrete(dados) {
  const {
    valor_frete,
    distancia_km,
    consumo_km_por_litro,
    preco_diesel,
    pedagio,
    custo_desgaste_km,
    outros_custos
  } = dados;

  // 1. Combustível
  const litros_consumidos = distancia_km / consumo_km_por_litro;
  const custo_diesel = litros_consumidos * preco_diesel;

  // 2. Desgaste do caminhão
  const custo_desgaste = distancia_km * custo_desgaste_km;

  // 3. Custo total da viagem
  const custo_total = custo_diesel + pedagio + custo_desgaste + outros_custos;

  // 4. Resultado financeiro
  const lucro = valor_frete - custo_total;
  const lucro_por_km = lucro / distancia_km;
  const margem = (lucro / valor_frete) * 100;

  // 5. Score e recomendação por faixa de margem
  let score, classificacao, recomendacao;

  if (margem >= 35) {
    score = Math.min(100, 80 + (margem - 35) * 0.5);
    classificacao = "excelente";
    recomendacao = "Frete excelente. Aceite sem hesitar.";
  } else if (margem >= 20) {
    score = 60 + ((margem - 20) / 15) * 20;
    classificacao = "bom";
    recomendacao = "Frete bom. Vale a pena aceitar.";
  } else if (margem >= 8) {
    score = 40 + ((margem - 8) / 12) * 20;
    classificacao = "aceitável";
    recomendacao = "Frete no limite. Avalie sua necessidade.";
  } else if (margem >= 0) {
    score = (margem / 8) * 40;
    classificacao = "ruim";
    recomendacao = "Margem muito baixa. Evite se possível.";
  } else {
    score = 0;
    classificacao = "prejuízo";
    recomendacao = "Frete com prejuízo. Recuse.";
  }

  return {
    litros_consumidos,
    custo_diesel,
    custo_desgaste,
    custo_total,
    lucro,
    lucro_por_km,
    margem,
    score: Math.round(score),
    classificacao,
    recomendacao
  };
}
