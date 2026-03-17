// ============================================================
// UI — Interface do Motor de Análise de Frete
// Depende de: motor.js (função analisarFrete)
// ============================================================

const recConfig = {
  "excelente": { bg: 'rgba(77,204,138,0.08)',  dot: '#4dcc8a', color: '#4dcc8a' },
  "bom":       { bg: 'rgba(77,204,138,0.05)',  dot: '#4dcc8a', color: '#4dcc8a' },
  "aceitável": { bg: 'rgba(245,166,35,0.08)',  dot: '#f5a623', color: '#f5a623' },
  "ruim":      { bg: 'rgba(255,92,92,0.08)',   dot: '#ff5c5c', color: '#ff5c5c' },
  "prejuízo":  { bg: 'rgba(255,92,92,0.12)',   dot: '#ff5c5c', color: '#ff5c5c' }
};

function fmt(v) {
  return v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function scoreColor(score) {
  if (score >= 60) return '#4dcc8a';
  if (score >= 40) return '#f5a623';
  return '#ff5c5c';
}

function calcular() {
  const get = id => parseFloat(document.getElementById(id).value) || 0;

  const dados = {
    valor_frete:          get('valor_frete'),
    distancia_km:         get('distancia_km'),
    consumo_km_por_litro: get('consumo_km_por_litro') || 1,
    preco_diesel:         get('preco_diesel'),
    pedagio:              get('pedagio'),
    custo_desgaste_km:    get('custo_desgaste_km'),
    outros_custos:        get('outros_custos')
  };

  if (!dados.valor_frete || !dados.distancia_km) {
    document.getElementById('resultado').innerHTML = `
      <div class="card">
        <div class="placeholder"><p>Informe ao menos o valor do frete e a distância para calcular.</p></div>
      </div>`;
    return;
  }

  const r = analisarFrete(dados);
  const cfg = recConfig[r.classificacao] || recConfig["ruim"];
  const barColor = scoreColor(r.score);
  const lucroClass = r.lucro >= 0 ? 'accent' : 'danger';

  document.getElementById('resultado').innerHTML = `
    <div class="card">
      <p class="card-title">Custos da viagem</p>
      <div class="results-grid">
        <div class="metric">
          <div class="m-label">Litros consumidos</div>
          <div class="m-value">${fmt(r.litros_consumidos)} L</div>
        </div>
        <div class="metric">
          <div class="m-label">Custo diesel</div>
          <div class="m-value">R$ ${fmt(r.custo_diesel)}</div>
        </div>
        <div class="metric">
          <div class="m-label">Custo desgaste</div>
          <div class="m-value">R$ ${fmt(r.custo_desgaste)}</div>
        </div>
        <div class="metric">
          <div class="m-label">Custo total</div>
          <div class="m-value">R$ ${fmt(r.custo_total)}</div>
        </div>
      </div>

      <hr />

      <p class="card-title">Resultado financeiro</p>
      <div class="results-grid">
        <div class="metric ${lucroClass}">
          <div class="m-label">Lucro líquido</div>
          <div class="m-value">R$ ${fmt(r.lucro)}</div>
        </div>
        <div class="metric ${lucroClass}">
          <div class="m-label">Lucro por km</div>
          <div class="m-value">R$ ${fmt(r.lucro_por_km)}/km</div>
        </div>
        <div class="metric">
          <div class="m-label">Margem</div>
          <div class="m-value">${r.margem.toFixed(1)}%</div>
        </div>
        <div class="metric">
          <div class="m-label">Score</div>
          <div class="m-value">${r.score}/100</div>
        </div>
      </div>

      <div class="score-bar-wrap">
        <div class="score-bar-bg">
          <div class="score-bar-fill" style="width: ${Math.max(0, Math.min(100, r.score))}%; background: ${barColor};"></div>
        </div>
        <div class="score-label" style="color: ${barColor};">${r.score} pts</div>
      </div>

      <div class="rec-box" style="background: ${cfg.bg};">
        <div class="rec-dot" style="background: ${cfg.dot};"></div>
        <div>
          <div class="rec-class" style="color: ${cfg.color};">${r.classificacao}</div>
          <div class="rec-text" style="color: ${cfg.color};">${r.recomendacao}</div>
          <div class="rec-margin" style="color: ${cfg.color};">Margem de ${r.margem.toFixed(1)}% sobre o frete bruto</div>
        </div>
      </div>
    </div>
  `;
}

// Permitir Enter para calcular
document.addEventListener('keydown', e => { if (e.key === 'Enter') calcular(); });
