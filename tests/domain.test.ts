import { describe, expect, it } from 'vitest';
import {
  isMissionDate,
  buildReport,
  defaultScenario,
  evaluateSite,
  rankSites,
  sites,
  sources,
  type Scenario,
} from '../src/domain';

const generous: Scenario = { ...defaultScenario, energy: 100, terrainLimit: 100 };
const getSite = (id: string) => {
  const site = sites.find((entry) => entry.id === id);
  if (!site) throw new Error(`Fixture desconhecida: ${id}`);
  return site;
};

describe('condições obrigatórias', () => {
  it('não permite que interesse científico compense energia insuficiente', () => {
    const site = { ...getSite('tranquillitatis'), science: 100 };
    const result = evaluateSite(site, { ...generous, energy: site.energy - 1 });
    expect(result.status).toBe('excluded');
    expect(result.score).toBe(0);
    expect(result.reasons.join(' ')).toContain('Energia insuficiente');
  });

  it('não permite que energia compense terreno além da capacidade', () => {
    const site = getSite('cabeus');
    const result = evaluateSite(site, { ...generous, terrainLimit: site.terrain - 1 });
    expect(result.status).toBe('excluded');
    expect(result.score).toBe(0);
    expect(result.reasons.join(' ')).toContain('Terreno além');
  });

  it('considera a igualdade no limite elegível, mas condicionada', () => {
    const site = getSite('tranquillitatis');
    const result = evaluateSite(site, { ...generous, energy: site.energy, terrainLimit: site.terrain });
    expect(result.status).toBe('conditional');
    expect(result.score).toBeGreaterThan(0);
  });

  it('mantém explícitas todas as condições que impedem a operação', () => {
    const result = evaluateSite(getSite('cabeus'), {
      ...generous, resource: 'ree', energy: 0, terrainLimit: 0,
    });
    expect(result.reasons).toHaveLength(3);
    expect(result.status).toBe('excluded');
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY, -1, 101])('rejeita energia inválida: %s', (energy) => {
    const result = evaluateSite(getSite('tranquillitatis'), { ...generous, energy });
    expect(result.status).toBe('excluded');
    expect(result.score).toBe(0);
    expect(result.nextAction).toContain('Corrigir');
  });
});

describe('catálogo de recursos', () => {
  it('água não torna regiões minerais elegíveis por associação genérica', () => {
    const eligible = rankSites({ ...generous, resource: 'water' })
      .filter((entry) => entry.status !== 'excluded');
    expect(eligible.map((entry) => entry.site.id)).toEqual(['cabeus']);
  });

  it('terras raras não trata todo Procellarum como um depósito conhecido', () => {
    const eligible = rankSites({ ...generous, resource: 'ree' })
      .filter((entry) => entry.status !== 'excluded');
    expect(eligible.map((entry) => entry.site.id)).toEqual(['pkt']);
  });

  it('explica que exclusão do catálogo não comprova ausência do recurso', () => {
    const result = evaluateSite(getSite('aristarchus'), { ...generous, resource: 'water' });
    expect(result.score).toBe(0);
    expect(result.reasons.join(' ')).toContain('não comprova ausência');
  });

  it('mantém referências rastreáveis para todos os locais', () => {
    const sourceIds = new Set(sources.map((source) => source.id));
    expect(sourceIds.size).toBe(sources.length);
    for (const site of sites) {
      expect(site.evidence.length).toBeGreaterThanOrEqual(3);
      expect(site.unknowns.length).toBeGreaterThan(0);
      for (const id of site.sourceIds) expect(sourceIds.has(id)).toBe(true);
    }
  });
});

describe('sensibilidade e reprodutibilidade', () => {
  it('energia altera a classificação ao atravessar o limite necessário', () => {
    const site = getSite('cabeus');
    const low = evaluateSite(site, { ...generous, energy: site.energy - 1 });
    const boundary = evaluateSite(site, { ...generous, energy: site.energy });
    const comfortable = evaluateSite(site, { ...generous, energy: site.energy + 10 });
    expect([low.status, boundary.status, comfortable.status]).toEqual(['excluded', 'conditional', 'investigate']);
    expect(comfortable.score).toBeGreaterThan(boundary.score);
  });

  it('aumentar energia ou capacidade de terreno nunca reduz o índice', () => {
    for (const site of sites) {
      let previousEnergy = -1;
      let previousTerrain = -1;
      for (let index = 0; index <= 100; index += 1) {
        const withEnergy = evaluateSite(site, { ...generous, energy: index });
        const withTerrain = evaluateSite(site, { ...generous, terrainLimit: index });
        expect(withEnergy.score).toBeGreaterThanOrEqual(previousEnergy);
        expect(withTerrain.score).toBeGreaterThanOrEqual(previousTerrain);
        expect(withEnergy.score).toBeLessThanOrEqual(100);
        expect(withTerrain.score).toBeLessThanOrEqual(100);
        previousEnergy = withEnergy.score;
        previousTerrain = withTerrain.score;
      }
    }
  });

  it('alterar a data não inventa uma previsão temporal', () => {
    expect(rankSites({ ...generous, date: '2030-01-01' }))
      .toEqual(rankSites({ ...generous, date: '2026-09-13' }));
  });

  it('teste de extração tem demanda maior e permanece condicionado', () => {
    const site = getSite('tranquillitatis');
    expect(evaluateSite(site, { ...generous, energy: site.energy + 10 }).status).toBe('investigate');
    expect(evaluateSite(site, { ...generous, energy: site.energy + 10, objective: 'extraction' }).status).toBe('excluded');
    const result = evaluateSite(site, { ...generous, objective: 'extraction', resource: 'oxygen' });
    expect(result.status).toBe('conditional');
    expect(result.reasons.join(' ')).toContain('ensaios');
  });

  it('compara sem alterar o catálogo ou os parâmetros originais', () => {
    const originalSites = JSON.stringify(sites);
    const originalScenario = JSON.stringify(defaultScenario);
    const first = rankSites(defaultScenario);
    const second = rankSites(defaultScenario);
    expect(first).toEqual(second);
    expect(JSON.stringify(sites)).toBe(originalSites);
    expect(JSON.stringify(defaultScenario)).toBe(originalScenario);
    expect(first.map((entry) => entry.score)).toEqual(first.map((entry) => entry.score).sort((a, b) => b - a));
  });
});

describe('relatório de decisão', () => {
  it('inclui contexto, condições, limitações e links das fontes usadas', () => {
    const scenario = { ...generous, resource: 'ree' as const, date: '2026-09-14' };
    const report = buildReport(scenario, 'pkt');
    expect(report).toContain('2026-09-14');
    expect(report).toContain('Procellarum KREEP Terrane');
    expect(report).toContain('Energia disponível: 100/100');
    expect(report).toContain('Não foi calculada uma janela real');
    expect(report).toContain('Não é probabilidade');
    expect(report).toContain('não constitui uma decisão de missão aprovada');
    expect(report).toContain('https://www.usgs.gov/publications/rare-earth-elements-moon');
    expect(report).toContain('## O que ainda falta saber');
    expect(report).toContain('## Rastreabilidade da análise');
    expect(report).not.toMatch(/[\u2013\u2014]/);
  });

  it('não apresenta um local excluído como recomendação de extração', () => {
    const report = buildReport({ ...generous, energy: 0, objective: 'extraction' }, 'cabeus');
    expect(report).toContain('**Fora do cenário**');
    expect(report).toContain('Energia insuficiente');
    expect(report).toContain('Revisar as condições impeditivas');
  });

  it('rejeita um local desconhecido em vez de relatar outro silenciosamente', () => {
    expect(() => buildReport(defaultScenario, 'inexistente')).toThrow('Local selecionado');
  });
});

describe('datas de referência', () => {
  it('rejeita datas normalizadas automaticamente e anos fora da faixa', () => {
    for (const value of ['2026-02-29', '2026-04-31', '2019-12-31', '2101-01-01', '', null]) {
      expect(isMissionDate(value)).toBe(false);
    }
    for (const value of ['2020-01-01', '2024-02-29', '2100-12-31']) {
      expect(isMissionDate(value)).toBe(true);
    }
  });
});
