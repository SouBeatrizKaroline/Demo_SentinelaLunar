import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Atom, BookOpen, Check, CheckCircle2, ChevronRight, CircleHelp, Compass, Database, Droplets, ExternalLink, FlaskConical, GitCompareArrows, Info, Layers, Menu, Mountain, Orbit, Radio, RotateCcw, Save, Search, ShieldCheck, SlidersHorizontal, Sparkles, Target, X, Zap } from 'lucide-react';
import Moon from './Moon';
import { sites, sources, defaultScenario, evaluateSite, rankSites, buildReport, type Scenario, type Resource, type Site } from './domain';

type View = 'explore' | 'compare' | 'sources' | 'method';
const resourceNames: Record<Resource, string> = { all: 'Todos os recursos', oxygen: 'Oxigênio', water: 'Água', ree: 'Terras raras' };
const resourceIcons = { all: Layers, oxygen: Atom, water: Droplets, ree: Sparkles };
const statusNames = { investigate: 'Priorizar pesquisa', conditional: 'Exige confirmação', excluded: 'Fora do cenário' };
const STORAGE_KEY = 'sentinela.scenario.v1';
const assetBase = import.meta.env.BASE_URL;

function readSaved(): { scenario: Scenario; selectedId: string } | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved || !sites.some(s => s.id === saved.selectedId)) return null;
    const s = saved.scenario;
    if (!s || !['all', 'water', 'oxygen', 'ree'].includes(s.resource) || !['research', 'extraction'].includes(s.objective)) return null;
    if (![s.energy, s.terrainLimit].every(v => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100)) return null;
    if (typeof s.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s.date) || !Number.isFinite(Date.parse(s.date))) return null;
    return saved;
  } catch { return null; }
}

function formatCoordinate(n: number, lat = false) {
  return `${Math.abs(n).toFixed(1).replace('.', ',')}° ${lat ? (n < 0 ? 'S' : 'N') : (n < 0 ? 'O' : 'L')}`;
}

function Badge({ status }: { status: ReturnType<typeof evaluateSite>['status'] }) {
  return <span className={`status status-${status}`}><span />{statusNames[status]}</span>;
}

function SourceLink({ id }: { id: string }) {
  const source = sources.find(item => item.id === id);
  if (!source) return null;
  return <a className="source-chip" href={source.url} target="_blank" rel="noreferrer">{source.agency} · {source.title}<ArrowUpRight size={13} /></a>;
}

export default function App() {
  const [saved] = useState(readSaved);
  const [scenario, setScenario] = useState<Scenario>(saved?.scenario || defaultScenario);
  const [selectedId, setSelectedId] = useState(saved?.selectedId || sites[0].id);
  const [view, setView] = useState<View>('explore');
  const [compareIds, setCompareIds] = useState<string[]>(sites.slice(0, 3).map(s => s.id));
  const [sourceQuery, setSourceQuery] = useState('');
  const [toast, setToast] = useState('');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [detailTab, setDetailTab] = useState<'evidence' | 'questions'>('evidence');
  const dialog = useRef<HTMLDialogElement>(null);
  const selected = sites.find(s => s.id === selectedId) || sites[0];
  const result = evaluateSite(selected, scenario);
  const rankings = useMemo(() => rankSites(scenario), [scenario]);
  const filtered = sites.filter(s => scenario.resource === 'all' || s.resources.includes(scenario.resource));
  const available = rankings.filter(r => r.status !== 'excluded');
  const visibleSources = sources.filter(s => `${s.title} ${s.agency} ${s.description}`.toLocaleLowerCase('pt-BR').includes(sourceQuery.toLocaleLowerCase('pt-BR')));

  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 4200); return () => clearTimeout(t); } }, [toast]);

  function updateScenario(patch: Partial<Scenario>) {
    setScenario(current => ({ ...current, ...patch }));
    if (patch.resource && patch.resource !== 'all' && !selected.resources.includes(patch.resource)) {
      const next = sites.find(s => s.resources.includes(patch.resource!));
      if (next) setSelectedId(next.id);
    }
  }

  function selectSite(id: string) { setSelectedId(id); setDetailTab('evidence'); }
  function navigate(next: View) { setView(next); setMobileMenu(false); window.scrollTo({ top: 0, behavior: 'instant' }); }
  function saveScenario() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ scenario, selectedId })); setToast('Cenário salvo neste navegador.'); }
    catch { setToast('Este navegador não permitiu salvar. Você pode exportar o relatório.'); }
  }
  function resetScenario() {
    setScenario({ ...defaultScenario }); setSelectedId(sites[0].id);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      setToast('Premissas restauradas só nesta sessão. O cenário salvo pode voltar ao recarregar.');
      return;
    }
    setToast('Premissas iniciais restauradas.');
  }
  function exportReport() {
    const report = buildReport(scenario, selectedId);
    const url = URL.createObjectURL(new Blob([report], { type: 'text/markdown;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = `sentinela-${selectedId}-${scenario.date}.md`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setToast('Relatório exportado com premissas, limites e fontes.');
  }
  function toggleCompare(id: string) {
    setCompareIds(current => current.includes(id) ? current.filter(x => x !== id) : current.length < 3 ? [...current, id] : current);
    if (!compareIds.includes(id) && compareIds.length >= 3) setToast('Compare até três regiões. Remova uma para adicionar outra.');
  }

  const navItems = [
    { id: 'explore' as const, label: 'Explorar a Lua', icon: Compass },
    { id: 'compare' as const, label: 'Comparar regiões', icon: GitCompareArrows },
    { id: 'sources' as const, label: 'Biblioteca de dados', icon: Database },
    { id: 'method' as const, label: 'Como decidimos', icon: ShieldCheck },
  ];

  return <div className="app-shell">
    <a className="skip-link" href="#main">Pular para o conteúdo</a>
    <aside className={`sidebar ${mobileMenu ? 'is-open' : ''}`}>
      <a href="#" onClick={e => { e.preventDefault(); navigate('explore'); }} className="brand" aria-label="SENTINELA Lunar, início">
        <img src={`${assetBase}favicon.svg`} alt="" /><div>SENTINELA<span>L U N A R</span></div>
      </a>
      <div className="sidebar-caption">CENTRO DE MISSÃO</div>
      <nav aria-label="Navegação principal">{navItems.map(item => <button key={item.id} className={view === item.id ? 'active' : ''} aria-current={view === item.id ? 'page' : undefined} onClick={() => navigate(item.id)}><item.icon size={19} /><span>{item.label}</span>{view === item.id && <span className="nav-dot" />}</button>)}</nav>
      <div className="sidebar-note"><Orbit size={26} /><p>Uma boa missão começa com uma boa pergunta.</p><span>Explore. Compare. Investigue.</span></div>
      <div className="sidebar-bottom"><a href="https://trek.nasa.gov/moon/" target="_blank" rel="noreferrer"><ExternalLink size={16} /> Abrir Moon Trek <ArrowUpRight size={15} /></a><div><span className="tiny-dot" /> LABORATÓRIO ABERTO <span>v0.1</span></div></div>
    </aside>
    {mobileMenu && <button className="sidebar-backdrop" aria-label="Fechar navegação" onClick={() => setMobileMenu(false)} />}
    <div className="workspace">
      <header className="topbar"><div className="breadcrumbs"><button className="mobile-toggle icon-button" aria-label="Abrir navegação" onClick={() => setMobileMenu(!mobileMenu)}><Menu size={22} /></button><span>Missão</span><ChevronRight size={14} /><strong>{navItems.find(n => n.id === view)?.label}</strong></div><div className="topbar-right"><span className="demo-pill"><span /> MVP EXPLORATÓRIO</span><button className="help-button" onClick={() => dialog.current?.showModal()}><CircleHelp size={17} /><span>Guia rápido</span></button><a className="avatar" href="https://github.com/SouBeatrizKaroline/sentinela-lunar" target="_blank" rel="noreferrer" aria-label="Repositório no GitHub">SL</a></div></header>
      <main id="main">
        <div className="page-heading"><div><div className="eyebrow"><span /> INTELIGÊNCIA PARA EXPLORAÇÃO</div><h1>{view === 'explore' ? <>A próxima descoberta<br className="mobile-break" /> começa aqui<span>.</span></> : view === 'compare' ? <>Escolhas lado a lado<span>.</span></> : view === 'sources' ? <>Toda decisão tem uma fonte<span>.</span></> : <>O raciocínio por trás da missão<span>.</span></>}</h1><p>{view === 'explore' ? 'Explore recursos lunares e descubra quais perguntas investigar primeiro.' : view === 'compare' ? 'Compare o potencial de pesquisa, as restrições e o que ainda falta saber.' : view === 'sources' ? 'Dados abertos, publicações e ferramentas para aprofundar a investigação.' : 'Premissas visíveis. Restrições explícitas. Decisões que podem ser revisadas.'}</p></div><button className="button secondary export-main" onClick={exportReport}><ArrowDownToLine size={17} /> Exportar missão</button></div>

        {view === 'explore' && <>
          <div className="overview-grid"><div className="overview-item"><span className="overview-icon"><Orbit size={21} /></span><div><span>Regiões de interesse</span><strong>05 <small>áreas de referência</small></strong></div></div><div className="overview-item"><span className="overview-icon"><Atom size={21} /></span><div><span>Frentes de investigação</span><strong>03 <small>água, oxigênio e terras raras</small></strong></div></div><div className="overview-item"><span className="overview-icon"><BookOpen size={21} /></span><div><span>Fontes rastreáveis</span><strong>{sources.length.toString().padStart(2, '0')} <small>referências científicas</small></strong></div></div></div>
          <div className="filter-row"><div className="resource-tabs" role="group" aria-label="Filtrar por recurso">{(Object.keys(resourceNames) as Resource[]).map(r => { const Icon = resourceIcons[r]; return <button key={r} aria-pressed={scenario.resource === r} className={scenario.resource === r ? 'selected' : ''} onClick={() => updateScenario({ resource: r })}><Icon size={16} />{resourceNames[r]}</button>; })}</div><span className="filter-count">{filtered.length} regiões no recorte</span></div>
          <div className="mission-grid">
            <section className="map-panel" aria-label="Explorador lunar"><div className="map-top"><div><span className="map-kicker"><Radio size={14} /> EXPLORADOR LUNAR</span><h2>Um novo ponto de vista.</h2></div><span className="map-tag">LRO · NASA SVS</span></div><Moon sites={sites} selectedId={selectedId} onSelect={id => { const s = sites.find(x => x.id === id)!; if (scenario.resource !== 'all' && !s.resources.includes(scenario.resource)) updateScenario({ resource: 'all' }); selectSite(id); }} mutedIds={sites.filter(s => !filtered.some(f => f.id === s.id)).map(s => s.id)} /><div className="map-bottom"><div><span className="map-legend-dot" /> Região selecionada</div><span>Visualização artística. Sem previsão de iluminação.</span></div></section>
            <section className="scenario-panel" aria-labelledby="scenario-title"><div className="section-title"><span className="eyebrow">SUAS PREMISSAS</span><SlidersHorizontal size={17} /></div><h2 id="scenario-title">Desenhe o cenário</h2><p className="subtle">Uma mudança nas condições pode mudar sua próxima decisão.</p><label className="field-label" htmlFor="objective">Objetivo da missão</label><select id="objective" value={scenario.objective} onChange={e => updateScenario({ objective: e.target.value as Scenario['objective'] })}><option value="research">Pesquisa e prospecção</option><option value="extraction">Teste de extração</option></select>
              <div className="range-block"><label htmlFor="energy"><span><Zap size={16} />Orçamento de energia</span><output>{scenario.energy}<small>/100</small></output></label><input id="energy" type="range" min="0" max="100" step="1" value={scenario.energy} onChange={e => updateScenario({ energy: Number(e.target.value) })} style={{ '--range': `${scenario.energy}%` } as React.CSSProperties} /><div className="range-scale"><span>Restrito</span><span>Amplo</span></div></div>
              <div className="range-block"><label htmlFor="terrain"><span><Mountain size={16} />Capacidade no terreno</span><output>{scenario.terrainLimit}<small>/100</small></output></label><input id="terrain" type="range" min="0" max="100" step="1" value={scenario.terrainLimit} onChange={e => updateScenario({ terrainLimit: Number(e.target.value) })} style={{ '--range': `${scenario.terrainLimit}%` } as React.CSSProperties} /><div className="range-scale"><span>Conservadora</span><span>Avançada</span></div></div>
              <label className="field-label date-label" htmlFor="mission-date">Data de referência</label><input id="mission-date" type="date" min="2020-01-01" max="2100-12-31" value={scenario.date} onChange={e => { if (e.target.value) updateScenario({ date: e.target.value }); }} /><span className="field-hint">Organiza o relatório. Não calcula janelas reais.</span><div className="simulation-note"><Info size={15} /><span>Índices ilustrativos de 0 a 100. Sem unidade física ou medição local.</span></div><div className="scenario-actions"><button className="button primary" onClick={saveScenario}><Save size={16} />Salvar cenário</button><button className="icon-button reset" onClick={resetScenario} title="Restaurar cenário" aria-label="Restaurar cenário"><RotateCcw size={17} /></button></div>
            </section>
          </div>
          <div className="content-heading"><div><span className="eyebrow">DO MAPA À PERGUNTA</span><h2>Regiões para investigar</h2></div><button className="text-button" onClick={() => navigate('compare')}>Comparar regiões <ArrowRight size={17} /></button></div>
          <div className="region-grid">{filtered.map(site => { const value = evaluateSite(site, scenario); const Icon = resourceIcons[site.resources[0]]; return <button key={site.id} className={`region-card ${selectedId === site.id ? 'is-selected' : ''}`} onClick={() => selectSite(site.id)} aria-pressed={selectedId === site.id}><div className="region-card-top"><span className="region-symbol"><Icon size={19} /></span><span className="coordinates">{formatCoordinate(site.lat, true)} · {formatCoordinate(site.lon)}</span><ArrowUpRight size={17} /></div><h3>{site.name}</h3><p>{site.region}</p><div className="region-card-bottom"><Badge status={value.status} /><span className="selected-check">{selectedId === site.id && <CheckCircle2 size={17} />}</span></div></button>; })}</div>
          <section className="detail-panel"><div className="detail-main"><div className="section-title"><span className="eyebrow">ÁREA EM FOCO</span><span className="reference-label">Coordenadas de referência</span></div><h2>{selected.name}</h2><p className="detail-summary">{selected.summary}</p><div className="detail-tabs" role="group" aria-label="Detalhes da região"><button className={detailTab === 'evidence' ? 'active' : ''} onClick={() => setDetailTab('evidence')}>O que sabemos <span>{selected.evidence.length}</span></button><button className={detailTab === 'questions' ? 'active' : ''} onClick={() => setDetailTab('questions')}>O que falta saber <span>{selected.unknowns.length}</span></button></div><ul className="evidence-list">{(detailTab === 'evidence' ? selected.evidence : selected.unknowns).map((text, i) => <li key={text}><span>{(i + 1).toString().padStart(2, '0')}</span>{text}</li>)}</ul><div className="source-chips">{selected.sourceIds.map(id => <SourceLink key={id} id={id} />)}</div></div><div className="decision-card"><div className="section-title"><span className="eyebrow">LEITURA DO CENÁRIO</span><Target size={18} /></div><Badge status={result.status} /><h3>{result.status === 'excluded' ? 'Revise as condições.' : 'A próxima pergunta importa.'}</h3><p>{result.nextAction}</p><ul>{result.reasons.map(reason => <li key={reason}>{reason}</li>)}</ul><div className="score-line"><span>Índice de prioridade simulado</span><strong>{result.score}<small>/100</small></strong></div><div className="score-bar"><span style={{ width: `${result.score}%` }} /></div><span className="field-hint">Não representa probabilidade, teor mineral ou segurança.</span><button className="text-button" onClick={() => navigate('method')}>Entender o método <ArrowRight size={15} /></button></div></section>
          <div className="bottom-note"><ShieldCheck size={19} /><span><strong>{available.length} regiões atendem às restrições simuladas.</strong> A seleção final exige análise local, ensaios e revisão técnica.</span></div>
        </>}

        {view === 'compare' && <>
          <div className="info-banner"><GitCompareArrows size={20} /><div><strong>Compare até três regiões no mesmo cenário.</strong><p>Energia {scenario.energy}/100 · Capacidade de terreno {scenario.terrainLimit}/100 · {scenario.objective === 'research' ? 'Pesquisa e prospecção' : 'Teste de extração'} · {resourceNames[scenario.resource]}</p></div><button className="text-button" onClick={() => navigate('explore')}>Editar cenário <ArrowRight size={16} /></button></div>
          <div className="compare-picker">{sites.map(s => <button key={s.id} aria-pressed={compareIds.includes(s.id)} className={compareIds.includes(s.id) ? 'chosen' : ''} onClick={() => toggleCompare(s.id)}><span>{compareIds.includes(s.id) ? <Check size={14} /> : '+'}</span>{s.name}</button>)}</div>
          {!compareIds.length ? <div className="empty-state"><GitCompareArrows size={36} /><h2>Quais regiões entram na comparação?</h2><p>Selecione uma ou mais opções acima.</p></div> : <div className="comparison-grid">{sites.filter(s => compareIds.includes(s.id)).map(site => <ComparisonCard key={site.id} site={site} scenario={scenario} onExplore={() => { selectSite(site.id); navigate('explore'); }} />)}</div>}
          <div className="info-banner light"><Info size={20} /><p>As restrições vêm antes da pontuação. Um local fora do orçamento ou da capacidade de terreno é excluído, mesmo que tenha interesse científico elevado.</p></div>
        </>}

        {view === 'sources' && <>
          <div className="source-toolbar"><label className="search-field"><Search size={19} /><input aria-label="Buscar fontes" placeholder="Busque por instrumento, agência ou assunto..." value={sourceQuery} onChange={e => setSourceQuery(e.target.value)} /></label><span>{visibleSources.length} referências</span></div><div className="sources-grid">{visibleSources.map((source, i) => <a className="source-card" href={source.url} target="_blank" rel="noreferrer" key={source.id}><div className="source-card-top"><span className="source-index">{String(i + 1).padStart(2, '0')}</span><span className="source-type">{source.kind === 'dataset' ? 'CONJUNTO DE DADOS' : source.kind === 'paper' ? 'PUBLICAÇÃO' : 'PORTAL'}</span><ArrowUpRight size={20} /></div><span className="source-agency">{source.agency}</span><h2>{source.title}</h2><p>{source.description}</p><span className="source-open">Consultar fonte <ExternalLink size={14} /></span></a>)}</div>{!visibleSources.length && <div className="empty-state"><Search size={30} /><h2>Nenhuma fonte encontrada</h2><p>Tente buscar por NASA, mineralogia, água ou terreno.</p><button className="button secondary" onClick={() => setSourceQuery('')}>Limpar busca</button></div>}<div className="info-banner light"><BookOpen size={20} /><p>Fontes reais, integração inicial por curadoria. Os índices do simulador não foram extraídos desses acervos. A textura do globo é do <a href="https://svs.gsfc.nasa.gov/4720/" target="_blank" rel="noreferrer">NASA Scientific Visualization Studio</a>, preparada para visualização artística.</p></div>
        </>}

        {view === 'method' && <>
          <div className="method-hero"><div className="method-orbit"><Orbit size={60} /></div><div><span className="eyebrow">UMA DECISÃO REVISÁVEL</span><h2>A evidência aponta.<br />A missão decide.</h2><p>O laboratório ajuda a tornar uma escolha explícita. Cada recomendação pode ser confrontada com suas fontes, premissas e restrições.</p></div></div>
          <div className="method-grid">{[
            { icon: Database, title: '01. Reunir evidências', text: 'Consultar observações e publicações para identificar o interesse científico. Registrar o que cada instrumento mostra e o que não permite concluir.' },
            { icon: SlidersHorizontal, title: '02. Declarar premissas', text: 'Definir objetivo, recursos de interesse e limites relativos de energia e terreno. Neste MVP, são parâmetros ilustrativos, não dimensionamento de missão.' },
            { icon: ShieldCheck, title: '03. Aplicar restrições', text: 'Retirar locais incompatíveis com o recurso ou que excedam os limites do cenário. Uma pontuação alta não anula um impedimento operacional.' },
            { icon: FlaskConical, title: '04. Escolher a próxima medição', text: 'Identificar qual observação ou ensaio pode reduzir a incerteza. Testes de extração permanecem condicionados à validação local.' },
          ].map(item => <article className="method-card" key={item.title}><item.icon size={26} /><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
          <section className="limits-panel"><h2>O que este MVP entrega</h2><div className="limits-columns"><div><h3><CheckCircle2 size={18} /> Disponível agora</h3><ul><li>Exploração de cinco regiões de referência.</li><li>Comparação explicável de cenários.</li><li>Rastreabilidade das fontes utilizadas.</li><li>Relatório exportável e cenário salvo localmente.</li></ul></div><div><h3><Compass size={18} /> Próximas etapas</h3><ul><li>Extrair e validar dados locais no Moon Trek.</li><li>Integrar geometria solar e modelos térmicos.</li><li>Calibrar parâmetros com equipamentos reais.</li><li>Validar a interpretação com especialistas.</li></ul></div></div><div className="simulation-note"><Info size={17} /><span>Não há previsão operacional, reserva mineral comprovada ou recomendação de pouso. Coordenadas são referências regionais. A data não altera a pontuação.</span></div></section>
          <a className="repo-link" href="https://github.com/SouBeatrizKaroline/sentinela-lunar" target="_blank" rel="noreferrer"><div><span className="eyebrow">PROJETO ABERTO</span><h3>Explore o código e contribua com a próxima etapa.</h3></div><ArrowUpRight size={26} /></a>
        </>}
        <footer className="footer"><span>SENTINELA LUNAR <span>© 2026</span></span><span>Da curiosidade à evidência.</span><a href="https://github.com/SouBeatrizKaroline/sentinela-lunar" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a></footer>
      </main>
    </div>
    <div className={`toast ${toast ? 'visible' : ''}`} role="status" aria-live="polite"><CheckCircle2 size={19} />{toast}</div>
    <dialog ref={dialog} className="guide-dialog" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}><button className="icon-button dialog-close" aria-label="Fechar guia" onClick={() => dialog.current?.close()}><X size={21} /></button><span className="guide-icon"><Orbit size={32} /></span><span className="eyebrow">SEU PRIMEIRO CENÁRIO</span><h2>Explore com uma pergunta em mente.</h2><ol><li><strong>Escolha o recurso.</strong><span>Água, oxigênio ou terras raras. Selecione uma região no globo ou nos cartões.</span></li><li><strong>Mude as condições.</strong><span>Ajuste energia e capacidade de terreno para observar como a decisão muda.</span></li><li><strong>Confronte a recomendação.</strong><span>Leia evidências, lacunas e fontes. Compare áreas e exporte seu raciocínio.</span></li></ol><p>Simulação exploratória com índices ilustrativos. A imagem do globo não representa a iluminação na data selecionada.</p><button className="button primary" onClick={() => dialog.current?.close()}>Começar a explorar <ArrowRight size={17} /></button></dialog>
  </div>;
}

function ComparisonCard({ site, scenario, onExplore }: { site: Site; scenario: Scenario; onExplore: () => void }) {
  const result = evaluateSite(site, scenario);
  return <article className="comparison-card"><span className="eyebrow">{site.region}</span><h2>{site.name}</h2><Badge status={result.status} /><p>{site.summary}</p><div className="comparison-metrics">{[['Demanda de energia', site.energy], ['Exigência de terreno', site.terrain], ['Interesse científico', site.science]].map(([label, value]) => <div key={label}><div><span>{label}</span><strong>{value}/100</strong></div><div className="metric-track"><span style={{ width: `${value}%` }} /></div></div>)}<span className="field-hint">Parâmetros ilustrativos, sem medição local.</span></div><h3>Próxima investigação</h3><p>{result.nextAction}</p><h3>O que pode mudar a decisão</h3><ul>{site.unknowns.slice(0, 2).map(x => <li key={x}>{x}</li>)}</ul><button className="button secondary" onClick={onExplore}>Explorar região <ArrowRight size={16} /></button></article>;
}
