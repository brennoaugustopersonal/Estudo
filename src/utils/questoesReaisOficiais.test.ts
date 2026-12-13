import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTOES_DATA } from '../data/questoes';
import {
  QUESTOES_REAIS_DEPEN_2020,
  QUESTOES_REAIS_DEPEN_2020_I31_I40,
  QUESTOES_REAIS_DEPEN_2020_I41_I53,
  QUESTOES_REAIS_DEPEN_2020_I65_I70,
  QUESTOES_REAIS_DEPEN_2020_I71_I80,
  QUESTOES_REAIS_DEPEN_2020_I81_I90,
  QUESTOES_REAIS_DEPEN_2020_I91_I99,
  QUESTOES_REAIS_DEPEN_2020_I1_I10,
  QUESTOES_REAIS_DEPEN_2020_I11_I21,
  QUESTOES_REAIS_DEPEN_2020_I22_I30,
  QUESTOES_REAIS_FGV_PCMA_2012,
  QUESTOES_REAIS_FGV_PCMA_2012_CONST_ADM,
  QUESTOES_REAIS_FGV_PCMA_2012_FINAL,
  QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q1_Q10,
  QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q11_Q20,
  QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q21_Q30,
  QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q31_Q40,
  QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q41_Q70,
  QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q1_Q10,
  QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q11_Q20,
  QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q21_Q30,
  QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q31_Q40,
  QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q41_Q47,
  QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q51_Q60,
  QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q61_Q70,
  QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q1_Q10,
  QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q11_Q20,
  QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q21_Q30,
  QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q31_Q40,
  QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q41_Q50,
  QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q51_Q60,
  QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q61_Q70,
  QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q21_Q30,
  QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q11_Q20,
  QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q1_Q10,
  QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q31_Q40,
  QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q21_Q30,
  QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q11_Q20,
  QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q1_Q10,
  QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q31_Q40,
  QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q41_Q50,
  QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q51_Q60,
  QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q41_Q50,
  QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q51_Q60,
  QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q1_Q10,
  QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q11_Q20,
  QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q21_Q30,
  QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q31_Q40,
  QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q41_Q50,
  QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q51_Q60,
  QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q48_Q50,
  QUESTOES_REAIS_OFICIAIS,
  QUESTOES_REAIS_PCMA_2018_ESPECIFICAS,
  QUESTOES_REAIS_PCMA_2018_ESP_Q21_Q34,
  QUESTOES_REAIS_PCMA_2018_ESP_Q45_Q52,
  QUESTOES_REAIS_PCMA_2018_ESP_Q54_Q60,
  QUESTOES_REAIS_PCMA_2018_Q11_Q20,
  QUESTOES_REAIS_PCMA_DELEGADO_2018_Q1_Q20,
  QUESTOES_REAIS_PCMA_DELEGADO_2018_Q21_Q30,
  QUESTOES_REAIS_PCMA_DELEGADO_2018_Q31_Q40,
  QUESTOES_REAIS_PCMA_DELEGADO_2018_Q41_Q50,
  QUESTOES_REAIS_PCMA_DELEGADO_2018_Q51_Q60,
  QUESTOES_REAIS_PCMA_DELEGADO_2018_Q61_Q70,
  QUESTOES_REAIS_PCMA_DELEGADO_2018_Q71_Q80,
  QUESTOES_REAIS_PCMA_DELEGADO_2018_Q81_Q100,
  QUESTOES_REAIS_PCMA_DELEGADO_2026,
  QUESTOES_REAIS_PCMA_DELEGADO_2026_Q35_Q40,
  QUESTOES_REAIS_PCMA_DELEGADO_2026_Q41_Q50,
  QUESTOES_REAIS_PCMA_DELEGADO_2026_Q53_Q60,
  QUESTOES_REAIS_PCMA_DELEGADO_2026_Q61_Q64,
  QUESTOES_REAIS_PCMA_DELEGADO_2026_Q65_Q70,
  QUESTOES_REAIS_PCMA_DELEGADO_2026_Q71_Q80,
  QUESTOES_REAIS_PCMA_DELEGADO_2026_Q81_Q100,
  QUESTOES_REAIS_PCMA_DELEGADO_2026_Q2_Q21,
  QUESTOES_REAIS_PF_2018,
  QUESTOES_REAIS_PF_2018_I41_I60,
  QUESTOES_REAIS_PF_2018_I61_I72,
  QUESTOES_REAIS_PF_2018_I73_I80,
  QUESTOES_REAIS_PF_2018_I84_I90,
  QUESTOES_REAIS_PF_2018_I92_I96,
  QUESTOES_REAIS_PF_2018_I97_I105,
  QUESTOES_REAIS_PF_2018_I106_I111,
  QUESTOES_REAIS_PF_2018_I112_I120,
  QUESTOES_REAIS_PF_2021_I97_I120,
  QUESTOES_REAIS_PF_2021_I81_I96,
  QUESTOES_REAIS_PF_2021_I61_I80,
  QUESTOES_REAIS_PF_2021_I49_I60,
  QUESTOES_REAIS_PF_2021_I37_I48,
  QUESTOES_REAIS_PF_2021_I19_I24,
  QUESTOES_REAIS_PF_2021_I9_I18,
  QUESTOES_REAIS_PF_2021_I1_I8,
  QUESTOES_REAIS_PF_2018_I81_I83,
  QUESTOES_REAIS_PF_2018_I25_I28,
  QUESTOES_REAIS_PF_2018_I1_I8,
  QUESTOES_REAIS_PF_2018_I9_I11,
  QUESTOES_REAIS_PF_2018_I12_I24,
  QUESTOES_REAIS_PF_2021,
  QUESTOES_REAIS_PF_2025_ESPECIFICO_I97_I120,
  QUESTOES_REAIS_PF_2025_BLOCO2_I61_I96,
  QUESTOES_REAIS_PF_2025_BLOCO1,
  QUESTOES_REAIS_PF_2025_I1_I16,
  QUESTOES_REAIS_PF_2025_I35_I44,
  QUESTOES_REAIS_PF_2025_I45_I51,
  QUESTOES_REAIS_PF_2025_I53_I60,
  QUESTOES_REAIS_PMMA_2026_CG,
  QUESTOES_REAIS_PMMA_2026_CE_Q51_Q75,
  QUESTOES_REAIS_PMMA_2017_SOLDADO_CG_Q1_Q20,
  QUESTOES_REAIS_PMMA_2017_SOLDADO_CG_Q21_Q40,
  QUESTOES_REAIS_PMMA_2017_SOLDADO_CG_Q41_Q60,
  QUESTOES_REAIS_PMMA_2017_SOLDADO_ESP_Q61_Q80,
  QUESTOES_REAIS_PMMA_2017_SOLDADO_ESP_Q81_Q100,
  QUESTOES_REAIS_PMMA_2017_SOLDADO_ESP_Q101_Q120,
  QUESTOES_REAIS_PMMA_2026_CE_Q76_Q100,
  QUESTOES_REAIS_PMMA_2026_CE_Q101_Q120,
  QUESTOES_REAIS_AGPEN_MA_2013_Q1_Q20,
  QUESTOES_REAIS_AGPEN_MA_2013_Q21_Q30,
  QUESTOES_REAIS_AGPEN_MA_2013_Q31_Q40,
  QUESTOES_REAIS_AGPEN_MA_2013_Q42_Q50,
  QUESTOES_REAIS_AGPEN_MA_2013_Q51_Q60,
  QUESTOES_REAIS_AGPEN_MA_2013_Q61_Q65,
  QUESTOES_REAIS_AGPEN_MA_2013_Q66_Q70,
  QUESTOES_REAIS_ANTRA_2013_Q1_Q10,
  QUESTOES_REAIS_ANTRA_2013_Q11_Q20,
  QUESTOES_REAIS_ANTRA_2013_Q21_Q30,
  QUESTOES_REAIS_ANTRA_2013_Q31_Q40,
  QUESTOES_REAIS_ANTRA_2013_Q41_Q50,
  QUESTOES_REAIS_ANTRA_2013_Q51_Q60,
  QUESTOES_REAIS_ANTRA_2013_Q61_Q70,
  QUESTOES_REAIS_FGV_PCMA_2012_Q1_Q10,
  QUESTOES_REAIS_FGV_PCMA_2012_Q11_Q20,
  QUESTOES_REAIS_FGV_PCRJ_2021_Q1_Q10,
  QUESTOES_REAIS_FGV_PCRJ_2021_Q11_Q20,
  QUESTOES_REAIS_FGV_PCRJ_2021_Q21_Q30,
  QUESTOES_REAIS_FGV_PCRJ_2021_Q31_Q40,
  QUESTOES_REAIS_FGV_PCRJ_2021_Q41_Q50,
  QUESTOES_REAIS_FGV_PCRJ_2021_Q51_Q60,
  QUESTOES_REAIS_FGV_PCRJ_2021_Q61_Q70,
  QUESTOES_REAIS_FGV_PCRJ_2021_Q71_Q80,
  QUESTOES_REAIS_FGV_PCRJ_2021_Q81_Q90,
  QUESTOES_REAIS_FGV_PCRJ_2021_Q91_Q100,
  QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q1_Q10,
  QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q11_Q20,
  QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q21_Q30,
  QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q31_Q40,
  QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q41_Q50,
  QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q51_Q60,
  QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q61_Q70,
  QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q71_Q80,
  QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q81_Q90,
  QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q91_Q100,
  QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q1_Q10,
  QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q11_Q20,
  QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q21_Q30,
  QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q31_Q40,
  QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q41_Q50,
  QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q51_Q60,
  QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q61_Q70,
  QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q71_Q80,
  QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q81_Q90,
  QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q91_Q100,
  QUESTOES_REAIS_PMSC_2023_SOLDADO_Q1_Q10,
  QUESTOES_REAIS_PMSC_2023_SOLDADO_Q11_Q20,
  QUESTOES_REAIS_PMSC_2023_SOLDADO_Q21_Q30,
  QUESTOES_REAIS_PMSC_2023_SOLDADO_Q31_Q40,
  QUESTOES_REAIS_PMSC_2023_SOLDADO_Q41_Q58,
  QUESTOES_REAIS_PMPA_2023_CFP_Q1_Q20,
  QUESTOES_REAIS_PMPA_2023_CFP_Q21_Q40,
  QUESTOES_REAIS_PMPA_2023_CFP_Q41_Q60,
  QUESTOES_REAIS_PCPE_2023_AGENTE_Q1_Q20,
  QUESTOES_REAIS_PCPE_2023_AGENTE_Q21_Q40,
  QUESTOES_REAIS_PCPE_2023_AGENTE_Q41_Q60,
  QUESTOES_REAIS_PCPE_2023_DELEGADO_Q1_Q20,
  QUESTOES_REAIS_PCPE_2023_DELEGADO_Q21_Q40,
  QUESTOES_REAIS_PCPE_2023_DELEGADO_Q41_Q60,
  QUESTOES_REAIS_SDSPE_2016_CG_Q1_Q20,
  QUESTOES_REAIS_SDSPE_2016_ESCRIVAO_Q21_Q60,
  QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q81_Q100,
  QUESTOES_REAIS_PCCE_2025_DELEGADO_Q1_Q20,
  QUESTOES_REAIS_PCCE_2025_DELEGADO_Q21_Q40,
  QUESTOES_REAIS_PCCE_2025_DELEGADO_Q41_Q60,
  QUESTOES_REAIS_PCCE_2025_DELEGADO_Q61_Q80,
  QUESTOES_REAIS_PCCE_2025_DELEGADO_Q81_Q100,
  QUESTOES_REAIS_PCSE_2018_DELEGADO_Q31_Q50,
  QUESTOES_REAIS_PCSE_2018_DELEGADO_Q51_Q70,
  QUESTOES_REAIS_PCSE_2018_DELEGADO_Q71_Q90,
  QUESTOES_REAIS_PCSE_2018_DELEGADO_Q91_Q110,
  QUESTOES_REAIS_PCSE_2018_DELEGADO_Q111_Q130,
  QUESTOES_REAIS_PCSE_2018_DELEGADO_Q131_Q150,
  QUESTOES_REAIS_PCSE_2018_DELEGADO_CG_Q1_Q14,
  QUESTOES_REAIS_PCSE_2018_DELEGADO_CG_Q15_Q30,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q1_Q10,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q11_Q20_VALIDOS,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q21_Q30,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q31_Q40_VALIDOS,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q41_Q50_VALIDOS,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q51_Q60,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q61_Q70,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q71_Q80,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q81_Q90,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q91_Q100,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q101_Q110,
  QUESTOES_REAIS_PCAL_2021_AGENTE_Q111_Q120,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q1_Q10,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q11_Q20_VALIDOS,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q21_Q29,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q30,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q31_Q40,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q41_Q50,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q51_Q60_VALIDOS,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q61_Q70_VALIDOS,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q71_Q80,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q81_Q90_VALIDOS,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q91_Q100_VALIDOS,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q101_Q110_VALIDOS,
  QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q111_Q120,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_CG_Q1_Q8,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_CG_Q9_Q12,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_CG_Q13_Q20,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_CG_Q21_Q30,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q31_Q40_VALIDAS,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q41_Q50,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q51_Q60,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q61_Q70,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q71_Q80,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q81_Q90_VALIDAS,
  QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q91_Q100_VALIDAS,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q1_Q10,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q21_Q30,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q31_Q40_VALIDAS,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q41_Q50,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q51_Q60,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q61_Q70,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q71_Q75,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q76_Q85,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q86_Q95,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q96_Q100,
  QUESTOES_REAIS_PCSE_2021_CG_Q1_Q30_VALIDAS,
  QUESTOES_REAIS_PCSE_2021_AGENTE_Q31_Q50_VALIDAS,
  QUESTOES_REAIS_PCSE_2021_AGENTE_Q51_Q70_VALIDAS,
  QUESTOES_REAIS_PCSE_2021_AGENTE_Q71_Q78_VALIDAS,
  QUESTOES_REAIS_PCSE_2021_AGENTE_Q79_Q90_VALIDAS,
  QUESTOES_REAIS_PCSE_2021_AGENTE_Q91_Q100_VALIDAS,
  QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q31_Q50_VALIDAS,
  QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q51_Q70_VALIDAS,
  QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q71_Q90_VALIDAS,
  QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q91_Q100_VALIDAS,
  QUESTOES_REAIS_PCPB_2021_AGENTE_CG_Q1_Q18_VALIDAS,
  QUESTOES_REAIS_PCPB_2021_AGENTE_ESP_Q21_Q40_VALIDAS,
  QUESTOES_REAIS_PCPB_2021_AGENTE_ESP_Q41_Q60_VALIDAS,
  QUESTOES_REAIS_PCPB_2021_AGENTE_ESP_Q61_Q80_VALIDAS,
  QUESTOES_REAIS_PCPB_2021_ESCRIVAO_CG_VALIDAS,
  QUESTOES_REAIS_PCPB_2021_ESCRIVAO_ESP_Q21_Q40_VALIDAS,
  QUESTOES_REAIS_PCPB_2021_ESCRIVAO_ESP_Q41_Q60_VALIDAS,
  QUESTOES_REAIS_PCPB_2021_ESCRIVAO_ESP_Q61_Q80_VALIDAS,
  QUESTOES_REAIS_PMRO_2022_OFICIAL_Q11_Q20,
  QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q61_Q80,
  QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q41_Q60,
  QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q21_Q40,
  QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q1_Q20,
  QUESTOES_REAIS_SDSPE_2016_AGENTE_Q21_Q60,
  QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q1_Q10,
  QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q11_Q20,
  QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q21_Q30,
  QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q31_Q40,
  QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q41_Q50,
  QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q51_Q60,
  QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q61_Q70,
  QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q71_Q80,
  QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q81_Q90,
  QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q91_Q100,
  QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q1_Q10,
  QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q31_Q40,
  QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q41_Q50,
  QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q51_Q60,
  QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q61_Q70,
  QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q71_Q80,
  QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q81_Q90,
  QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q91_Q100,
  QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q1_Q10,
  QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q11_Q20,
  QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q21_Q30,
  QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q31_Q40,
  QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q41_Q50,
  QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q51_Q60,
  QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q61_Q70,
  QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q71_Q80,
  QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q21_Q30,
  QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q11_Q20,
  QUESTOES_REAIS_FGV_PCMA_2012_Q21_Q30,
  QUESTOES_REAIS_FGV_PCMA_2012_Q31_Q40,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q1_Q10,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q11_Q20,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q21_Q30,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q31_Q35,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q36_Q40,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q41_Q45,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q46_Q50,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q51_Q55,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q56_Q60,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q61_Q65,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q66_Q70,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q71_Q75,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q76_Q79,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q81_Q85,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q86_Q90,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q91_Q95,
  QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q96_Q100,
  QUESTOES_REAIS_ASTRA_2013_Q1_Q10,
  QUESTOES_REAIS_ASTRA_2013_Q12_Q20,
  QUESTOES_REAIS_ASTRA_2013_Q21_Q30,
  QUESTOES_REAIS_ASTRA_2013_Q31_Q40,
  QUESTOES_REAIS_ASTRA_2013_Q41_Q50,
  QUESTOES_REAIS_ASTRA_2013_Q51_Q60,
  QUESTOES_REAIS_ASTRA_2013_Q61_Q70,
  QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q1_Q10,
  QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q11_Q20,
  QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q21_Q30,
  QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q1_Q10,
  QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q11_Q20,
  QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q21_Q30,
  QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q31_Q40,
  QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q41_Q50,
  QUESTOES_REAIS_PMMA_2012_MUSICO_Q1_Q10,
  QUESTOES_REAIS_PMMA_2012_MUSICO_Q11_Q20,
  QUESTOES_REAIS_PMMA_2012_MUSICO_Q21_Q30,
  QUESTOES_REAIS_PMMA_2012_MUSICO_Q31_Q40,
  QUESTOES_REAIS_PMMA_2012_MUSICO_Q41_Q50,
  QUESTOES_REAIS_PMMA_2012_MUSICO_Q51_Q60,
  QUESTOES_REAIS_PMAM_2021_SOLDADO_Q1_Q10,
  QUESTOES_REAIS_PMAM_2021_SOLDADO_Q11_Q20,
  QUESTOES_REAIS_PMAM_2021_SOLDADO_Q21_Q30,
  QUESTOES_REAIS_PMAM_2021_SOLDADO_Q31_Q40,
  QUESTOES_REAIS_PMAM_2021_SOLDADO_Q41_Q50,
  QUESTOES_REAIS_PMAM_2021_SOLDADO_Q51_Q60,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q1_Q10,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q11_Q20,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q21_Q25,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q26_Q30,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q31_Q34,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q35_Q40,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q41_Q45,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q46_Q50,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q51_Q56,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q57_Q60,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q62_Q65,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q66_Q68,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q69_Q72,
  QUESTOES_REAIS_PMAM_2021_OFICIAL_Q73_Q80,
  QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q51_Q60,
  QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q31_Q40,
  QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q41_Q50,
  QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q51_Q60,
  QUESTOES_REAIS_PMMA_2026_I1_I21,
  QUESTOES_REAIS_PMMA_2026_I36_I44,
  QUESTOES_REAIS_PMMA_2026_I45_I50,
  QUESTOES_REAIS_PRF_2018_FIGURAS_I24_I26,
  QUESTOES_REAIS_PRF_2018_FIGURAS_I82_I85,
  QUESTOES_REAIS_PRF_2018_I21_I40,
  QUESTOES_REAIS_PRF_2018_I81_I90,
  QUESTOES_REAIS_PRF_2018_I73_I80,
  QUESTOES_REAIS_PRF_2018_I63_I70,
  QUESTOES_REAIS_PRF_2018_I51_I60,
  QUESTOES_REAIS_PRF_2018_I41_I50,
  QUESTOES_REAIS_PRF_2018_I1_I20,
  QUESTOES_REAIS_PRF_2018,
  QUESTOES_REAIS_PRF_2018_I101_I110,
  QUESTOES_REAIS_PRF_2018_I111_I120,
  QUESTOES_REAIS_PRF_2021,
  QUESTOES_REAIS_PRF_2021_I109_I120,
  QUESTOES_REAIS_PRF_2021_I90_I97,
  QUESTOES_REAIS_PRF_2021_I86_I88,
  QUESTOES_REAIS_PRF_2021_I71_I85,
  QUESTOES_REAIS_PRF_2021_I56_I60,
  QUESTOES_REAIS_PRF_2021_I51_I55,
  QUESTOES_REAIS_PRF_2021_I46_I50,
  QUESTOES_REAIS_PRF_2021_I40_I44,
  QUESTOES_REAIS_PRF_2021_I31_I38,
  QUESTOES_REAIS_PRF_2021_I27_I30,
  QUESTOES_REAIS_PRF_2021_I22_I26,
  QUESTOES_REAIS_PRF_2021_I9_I21,
  QUESTOES_REAIS_PRF_2021_I61_I65,
  QUESTOES_REAIS_PRF_2021_I66_I70,
  QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q1_Q10,
  QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q11_Q20,
  QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q21_Q30,
  QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q31_Q40,
  QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q41_Q50,
  QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q51_Q60,
  QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q61_Q70,
  QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q71_Q80,
  QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q81_Q90,
  QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q91_Q100,
} from '../data/questoesReaisOficiais';
import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';

test('questões reais oficiais possuem procedência, gabarito e comentário por alternativa', () => {
  assert.equal(QUESTOES_REAIS_OFICIAIS.length, 4222);
  assert.ok(QUESTOES_REAIS_OFICIAIS.every((q) => q.tipo === 'REAL'));
  assert.ok(QUESTOES_REAIS_OFICIAIS.every((q) => q.fonteOficialUrl.startsWith('https://')));
  assert.ok(QUESTOES_REAIS_OFICIAIS.every((q) => q.explicacao.length > 40));

  const idsBanco = new Set(QUESTOES_DATA.map((q) => q.id));
  assert.ok(QUESTOES_REAIS_OFICIAIS.every((q) => idsBanco.has(q.id)), 'todas as questões reais devem entrar no banco geral');
  assert.equal(
    QUESTOES_DATA.filter((q) => q.tipo === 'REAL').length,
    4222,
    'somente questões com caderno e gabarito oficial verificados podem permanecer como REAL'
  );

  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q31_Q40_VALIDAS.map((q) => q.numeroOriginal), [32,33,34,35,37,38,40]);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q31_Q40_VALIDAS.map((q) => q.gabaritoOficial), ['C','E','C','D','A','E','D']);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q41_Q50.map((q) => q.numeroOriginal), [41,42,43,44,45,46,47,48,49,50]);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q41_Q50.map((q) => q.gabaritoOficial), ['D','B','D','E','E','E','B','C','D','E']);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q51_Q60.map((q) => q.numeroOriginal), [51,52,53,54,55,56,57,58,59,60]);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q51_Q60.map((q) => q.gabaritoOficial), ['E','C','A','C','D','C','E','D','A','A']);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q61_Q70.map((q) => q.numeroOriginal), [61,62,63,64,65,66,67,68,69,70]);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q61_Q70.map((q) => q.gabaritoOficial), ['D','D','B','D','D','E','A','C','A','B']);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q71_Q80.map((q) => q.numeroOriginal), [71,72,73,74,75,76,77,78,79,80]);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q71_Q80.map((q) => q.gabaritoOficial), ['E','B','A','A','D','B','E','E','E','B']);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q81_Q90_VALIDAS.map((q) => q.numeroOriginal), [81,82,83,84,87,88,89,90]);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q81_Q90_VALIDAS.map((q) => q.gabaritoOficial), ['A','B','C','E','B','B','C','B']);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q91_Q100_VALIDAS.map((q) => q.numeroOriginal), [91,92,94,95,96,99,100]);
  assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_ESP_Q91_Q100_VALIDAS.map((q) => q.gabaritoOficial), ['A','B','E','B','B','D','B']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q1_Q10.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q1_Q10.map((q) => q.gabaritoOficial), ['C','E','A','E','B','C','E','E','D','C']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q21_Q30.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,30]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q21_Q30.map((q) => q.gabaritoOficial), ['E','B','B','C','D','B','B','E','D','B']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q31_Q40_VALIDAS.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,38,39]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q31_Q40_VALIDAS.map((q) => q.gabaritoOficial), ['B','C','A','C','A','A','C','D','D']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q41_Q50.map((q) => q.numeroOriginal), [41,42,43,44,45,46,47,48,49,50]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q41_Q50.map((q) => q.gabaritoOficial), ['E','D','D','C','D','A','D','C','E','D']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q51_Q60.map((q) => q.numeroOriginal), [51,52,53,54,55,56,57,58,59,60]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q51_Q60.map((q) => q.gabaritoOficial), ['C','E','A','C','A','B','E','D','C','A']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q61_Q70.map((q) => q.numeroOriginal), [61,62,63,64,65,66,67,68,69,70]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q61_Q70.map((q) => q.gabaritoOficial), ['D','B','A','A','E','E','C','B','D','A']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q71_Q75.map((q) => q.numeroOriginal), [71,72,73,74,75]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q71_Q75.map((q) => q.gabaritoOficial), ['B','D','D','E','C']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q76_Q85.map((q) => q.numeroOriginal), [76,77,78,79,80,81,82,83,84,85]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q76_Q85.map((q) => q.gabaritoOficial), ['C','D','E','D','C','B','B','D','A','E']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q86_Q95.map((q) => q.numeroOriginal), [86,87,88,89,90,91,92,93,94,95]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q86_Q95.map((q) => q.gabaritoOficial), ['D','E','E','D','C','B','B','B','E','D']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q96_Q100.map((q) => q.numeroOriginal), [96,97,98,99,100]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q96_Q100.map((q) => q.gabaritoOficial), ['B','A','D','E','B']);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q11_Q20.map((q) => q.numeroOriginal), [11,12,13,14,15,16,17,18,19,20]);
  assert.deepEqual(QUESTOES_REAIS_PMRO_2022_OFICIAL_Q11_Q20.map((q) => q.gabaritoOficial), ['E','E','B','A','B','D','C','D','D','B']);

  const caudasDeExtracao = [
    'CONCURSO PARA POLÍCIA',
    'Realização',
    'Direito Administrativo',
    'Lei Orgânica da PCMG',
    'Criminalística',
    'Medicina Legal',
    'Tipo Branca',
  ];
  for (const q of QUESTOES_REAIS_OFICIAIS) {
    const letras = (q.alternativas || []).map((a) => a.letra);
    assert.ok(letras.includes(q.gabaritoOficial), `gabarito inválido em ${q.id}`);
    assert.ok(q.justificativaAlternativas, `${q.id} sem análise de alternativas`);
    assert.ok(letras.every((letra) => q.justificativaAlternativas?.[letra]), `${q.id} sem comentário completo`);
    const hifenQuebrado = /[A-Za-zÀ-ÖØ-öø-ÿ]+-\s+[A-Za-zÀ-ÖØ-öø-ÿ]/;
    assert.ok(!hifenQuebrado.test(q.enunciado), `${q.id} enunciado com hifenização de PDF não recomposta`);
    for (const alternativa of q.alternativas || []) {
      assert.ok(!caudasDeExtracao.some((cauda) => alternativa.texto.endsWith(cauda)), `${q.id} alternativa ${alternativa.letra} com cauda de extração`);
      assert.ok(!alternativa.texto.includes('\ufffd'), `${q.id} alternativa ${alternativa.letra} com caractere inválido`);
      assert.ok(!hifenQuebrado.test(alternativa.texto), `${q.id} alternativa ${alternativa.letra} com hifenização de PDF não recomposta`);
    }
  }
});

test('recortes reais PCMA e PF estão presentes nos cadernos longos com gabaritos oficiais conferidos', () => {
  const pcma = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pcma2018-investigador-q1-q10');
  const pf = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pf2025-bloco1-i17-i34');
  const pcmaEsp = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pcma2018-especificas-q35-q44');
  const fgv = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-fgv-pcma2012-q56-q65');
  const pmma = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pmma2026-cg-i22-i34');
  const pcmaDelegado = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pcmadelegado2026-q24-q34');
  const depen = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-depen2020-i55-i64');
  const prf = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-prf2018-i92-i100');
  const prfPenal = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-prf2018-i101-i110');
  const prfDh = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-prf2018-i111-i120');
  const fgvFinal = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-fgv2012-q66-q70');
  const pfInicial = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pf2025-i1-i16');
  const pfLegEsp = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pf2025-i35-i44');
  const pfLogic = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pf2025-i53-i60');
  const pfStats = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pf2025-i45-i51');
  const pmmaInicial = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pmma2026-i1-i21');
  const pmmaGeo = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pmma2026-i36-i44');
  const pmmaLogic = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pmma2026-i45-i50');
  const pf2021 = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pf2021-i25-i36');
  const prf2021 = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-prf2021-i100-i108');
  const pf2018 = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pf2018-i31-i40');
  const depenInicial = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-depen2020-i31-i40');
  const fgvConstAdm = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-fgv-pcma2012-q41-q55');
  const depenDireitosHumanos = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-depen2020-i65-i70');
  const depenLegislacao = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-depen2020-i71-i80');
  const depenAdmPenal = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-depen2020-i41-i53');
  const depenComplementar = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-depen2020-i81-i90');
  const depenExecucao = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-depen2020-i91-i99');
  const depenPortInicial = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-depen2020-i1-i10');
  const depenMistoInicial = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-depen2020-i11-i21');
  const depenLogicaInfo = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-depen2020-i22-i30');
  assert.ok(pcma && pf && pcmaEsp && fgv && fgvFinal && pmma && pfInicial && pfLegEsp && pfLogic && pfStats && pmmaInicial && pmmaGeo && pmmaLogic && pcmaDelegado && depen && prf && prfPenal && prfDh && pf2021 && prf2021 && pf2018 && depenInicial && fgvConstAdm && depenDireitosHumanos && depenLegislacao && depenAdmPenal && depenComplementar && depenExecucao && depenPortInicial && depenMistoInicial && depenLogicaInfo, 'recortes reais oficiais ausentes');

  assert.equal(pcma.questoes.length, 10);
  assert.deepEqual(
    pcma.questoes.map((q) => q.gabaritoOficial),
    ['D', 'B', 'B', 'D', 'A', 'B', 'C', 'A', 'C', 'D']
  );

  assert.equal(pf.questoes.length, 18);
  assert.deepEqual(
    pf.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'E', 'C', 'C', 'E', 'C', 'C', 'E', 'C', 'E', 'E', 'C', 'E', 'E', 'C', 'C', 'E']
  );

  const gabaritoPf = new Map(QUESTOES_REAIS_PF_2025_BLOCO1.map((q) => [q.numeroOriginal, q.gabaritoOficial]));
  assert.equal(gabaritoPf.get(12), undefined);
  assert.equal(gabaritoPf.get(17), 'E');
  assert.equal(gabaritoPf.get(20), 'C');
  assert.equal(gabaritoPf.get(34), 'E');

  assert.equal(pcmaEsp.questoes.length, 10);
  assert.deepEqual(
    pcmaEsp.questoes.map((q) => q.gabaritoOficial),
    ['B', 'D', 'A', 'A', 'A', 'B', 'D', 'B', 'A', 'A']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_2018_ESPECIFICAS.map((q) => q.numeroOriginal),
    [35, 36, 37, 38, 39, 40, 41, 42, 43, 44]
  );

  assert.equal(fgv.questoes.length, 10);
  assert.deepEqual(
    fgv.questoes.map((q) => q.gabaritoOficial),
    ['D', 'A', 'E', 'E', 'B', 'D', 'E', 'C', 'D', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_FGV_PCMA_2012.map((q) => q.numeroOriginal),
    [56, 57, 58, 59, 60, 61, 62, 63, 64, 65]
  );

  assert.equal(pmma.questoes.length, 11);
  assert.deepEqual(
    pmma.questoes.map((q) => q.gabaritoOficial),
    ['E', 'C', 'E', 'E', 'C', 'E', 'E', 'E', 'C', 'E', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PMMA_2026_CG.map((q) => q.numeroOriginal),
    [22, 23, 24, 26, 27, 28, 30, 31, 32, 33, 34]
  );

  assert.equal(pcmaDelegado.questoes.length, 10);
  assert.deepEqual(
    pcmaDelegado.questoes.map((q) => q.gabaritoOficial),
    ['C', 'E', 'D', 'B', 'A', 'D', 'B', 'D', 'E', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026.map((q) => q.numeroOriginal),
    [24, 25, 26, 27, 28, 29, 30, 32, 33, 34]
  );

  assert.equal(depen.questoes.length, 10);
  assert.deepEqual(
    depen.questoes.map((q) => q.gabaritoOficial),
    ['E', 'C', 'C', 'C', 'C', 'E', 'C', 'E', 'C', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_DEPEN_2020.map((q) => q.numeroOriginal),
    [55, 56, 57, 58, 59, 60, 61, 62, 63, 64]
  );


  assert.equal(prfPenal.questoes.length, 9);
  assert.deepEqual(
    prfPenal.questoes.map((q) => q.gabaritoOficial),
    ['C', 'E', 'C', 'E', 'E', 'E', 'E', 'C', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PRF_2018_I101_I110.map((q) => q.numeroOriginal),
    [101, 102, 103, 104, 105, 106, 107, 108, 110]
  );

  assert.equal(prfDh.questoes.length, 9);
  assert.deepEqual(
    prfDh.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'C', 'E', 'C', 'E', 'E', 'E', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PRF_2018_I111_I120.map((q) => q.numeroOriginal),
    [111, 112, 114, 115, 116, 117, 118, 119, 120]
  );

  assert.equal(fgvFinal.questoes.length, 4);
  assert.deepEqual(
    fgvFinal.questoes.map((q) => q.gabaritoOficial),
    ['E', 'B', 'C', 'A']
  );
  assert.deepEqual(
    QUESTOES_REAIS_FGV_PCMA_2012_FINAL.map((q) => q.numeroOriginal),
    [66, 68, 69, 70]
  );

  assert.equal(pmmaGeo.questoes.length, 9);
  assert.deepEqual(
    pmmaGeo.questoes.map((q) => q.gabaritoOficial),
    ['E', 'C', 'E', 'C', 'E', 'E', 'E', 'C', 'C']
  );
  assert.equal(pfStats.questoes.length, 7);
  assert.deepEqual(
    pfStats.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'C', 'C', 'E', 'E', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PF_2025_I45_I51.map((q) => q.numeroOriginal),
    [45, 46, 47, 48, 49, 50, 51]
  );

  assert.deepEqual(
    QUESTOES_REAIS_PCMA_2018_Q11_Q20.map((q) => q.numeroOriginal),
    [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_2018_Q11_Q20.map((q) => q.gabaritoOficial),
    ['C', 'B', 'C', 'D', 'E', 'B', 'B', 'C', 'D', 'A']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PCMA_2018_ESP_Q21_Q34.map((q) => q.numeroOriginal),
    [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_2018_ESP_Q21_Q34.map((q) => q.gabaritoOficial),
    ['E', 'C', 'B', 'B', 'B', 'C', 'C', 'D', 'E', 'B', 'C', 'A', 'B', 'D']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PCMA_2018_ESP_Q45_Q52.map((q) => q.numeroOriginal),
    [45, 46, 47, 48, 49, 50, 51, 52]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_2018_ESP_Q45_Q52.map((q) => q.gabaritoOficial),
    ['B', 'A', 'B', 'C', 'A', 'C', 'C', 'B']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PCMA_2018_ESP_Q54_Q60.map((q) => q.numeroOriginal),
    [54, 55, 56, 57, 58, 60]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_2018_ESP_Q54_Q60.map((q) => q.gabaritoOficial),
    ['C', 'A', 'E', 'B', 'B', 'C']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q35_Q40.map((q) => q.numeroOriginal),
    [35, 36, 37, 38, 39, 40]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q35_Q40.map((q) => q.gabaritoOficial),
    ['A', 'B', 'B', 'A', 'B', 'C']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q41_Q50.map((q) => q.numeroOriginal),
    [41, 42, 43, 44, 45, 47, 48, 49, 50]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q41_Q50.map((q) => q.gabaritoOficial),
    ['C', 'D', 'E', 'D', 'C', 'C', 'E', 'D', 'A']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q53_Q60.map((q) => q.numeroOriginal),
    [53, 54, 55, 56, 57, 59, 60]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q53_Q60.map((q) => q.gabaritoOficial),
    ['B', 'E', 'D', 'A', 'D', 'E', 'E']
  );

  assert.deepEqual(
    [...QUESTOES_REAIS_PCMA_DELEGADO_2026_Q61_Q64, ...QUESTOES_REAIS_PCMA_DELEGADO_2026_Q65_Q70].map((q) => q.numeroOriginal),
    [61, 62, 63, 64, 65, 66, 67, 68, 69, 70]
  );
  assert.deepEqual(
    [...QUESTOES_REAIS_PCMA_DELEGADO_2026_Q61_Q64, ...QUESTOES_REAIS_PCMA_DELEGADO_2026_Q65_Q70].map((q) => q.gabaritoOficial),
    ['A', 'B', 'A', 'D', 'C', 'C', 'B', 'A', 'C', 'E']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q71_Q80.map((q) => q.numeroOriginal),
    [71, 72, 73, 74, 75, 77, 78, 79, 80]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q71_Q80.map((q) => q.gabaritoOficial),
    ['A', 'A', 'E', 'C', 'B', 'C', 'C', 'E', 'B']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q81_Q100.map((q) => q.numeroOriginal),
    Array.from({ length: 20 }, (_, i) => i + 81)
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q81_Q100.map((q) => q.gabaritoOficial),
    ['A', 'B', 'C', 'B', 'C', 'A', 'E', 'A', 'B', 'B', 'C', 'E', 'A', 'B', 'E', 'C', 'E', 'B', 'E', 'C']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q2_Q21.map((q) => q.numeroOriginal),
    [2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_DELEGADO_2026_Q2_Q21.map((q) => q.gabaritoOficial),
    ['C', 'A', 'D', 'C', 'E', 'B', 'A', 'C', 'C', 'A', 'A', 'D', 'D', 'A', 'A', 'C', 'E', 'E']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PF_2018_I41_I60.map((q) => q.numeroOriginal),
    [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 52, 53, 54, 55, 56, 57, 58, 59, 60]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PF_2018_I41_I60.map((q) => q.gabaritoOficial),
    ['C', 'C', 'E', 'E', 'C', 'E', 'C', 'E', 'C', 'E', 'E', 'C', 'C', 'E', 'C', 'C', 'E', 'C', 'E']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PRF_2021_I109_I120.map((q) => q.numeroOriginal),
    Array.from({ length: 12 }, (_, i) => i + 109)
  );
  assert.deepEqual(
    QUESTOES_REAIS_PRF_2021_I109_I120.map((q) => q.gabaritoOficial),
    ['C', 'E', 'C', 'C', 'C', 'C', 'E', 'C', 'E', 'C', 'C', 'E']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PRF_2021_I90_I97.map((q) => q.numeroOriginal),
    Array.from({ length: 8 }, (_, i) => i + 90)
  );
  assert.deepEqual(
    QUESTOES_REAIS_PRF_2021_I90_I97.map((q) => q.gabaritoOficial),
    ['C', 'E', 'C', 'E', 'C', 'C', 'E', 'C']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PRF_2021_I86_I88.map((q) => q.numeroOriginal),
    [86, 87, 88]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PRF_2021_I86_I88.map((q) => q.gabaritoOficial),
    ['E', 'E', 'E']
  );

  assert.deepEqual(
    QUESTOES_REAIS_PRF_2021_I71_I85.map((q) => q.numeroOriginal),
    [71, 72, 73, 74, 75, 77, 78, 79, 80, 81, 82, 84, 85]
  );
  assert.deepEqual(
    QUESTOES_REAIS_PRF_2021_I71_I85.map((q) => q.gabaritoOficial),
    ['C', 'C', 'E', 'E', 'E', 'C', 'E', 'E', 'C', 'E', 'E', 'C', 'E']
  );

  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I56_I60.map((q) => q.numeroOriginal), [56, 57, 58, 59, 60]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I56_I60.map((q) => q.gabaritoOficial), ['C', 'C', 'E', 'E', 'C']);

  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I61_I65.map((q) => q.numeroOriginal), [61, 62, 63, 64, 65]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I61_I65.map((q) => q.gabaritoOficial), ['E', 'E', 'C', 'C', 'C']);

  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I51_I55.map((q) => q.numeroOriginal), [51, 52, 53, 54, 55]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I51_I55.map((q) => q.gabaritoOficial), ['C', 'E', 'C', 'C', 'E']);

  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I46_I50.map((q) => q.numeroOriginal), [46, 47, 48, 49, 50]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I46_I50.map((q) => q.gabaritoOficial), ['E', 'C', 'C', 'E', 'C']);

  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I31_I38.map((q) => q.numeroOriginal), [31, 32, 33, 34, 35, 36, 37, 38]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I31_I38.map((q) => q.gabaritoOficial), ['C', 'C', 'E', 'E', 'C', 'C', 'E', 'E']);

  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I27_I30.map((q) => q.numeroOriginal), [27, 28, 29, 30]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I27_I30.map((q) => q.gabaritoOficial), ['C', 'E', 'E', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I22_I26.map((q) => q.numeroOriginal), [22, 23, 24, 25, 26]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I22_I26.map((q) => q.gabaritoOficial), ['E', 'E', 'C', 'E', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I9_I21.map((q) => q.numeroOriginal), [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I9_I21.map((q) => q.gabaritoOficial), ['C', 'E', 'C', 'C', 'C', 'E', 'E', 'C', 'C', 'E', 'C', 'E', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I40_I44.map((q) => q.numeroOriginal), [40, 41, 42, 43, 44]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I40_I44.map((q) => q.gabaritoOficial), ['C', 'E', 'E', 'C', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I1_I8.map((q) => q.numeroOriginal), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I1_I8.map((q) => q.gabaritoOficial), ['C', 'C', 'E', 'E', 'E', 'C', 'E', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I9_I11.map((q) => q.numeroOriginal), [9, 10, 11]);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I9_I11.map((q) => q.gabaritoOficial), ['E', 'C', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I12_I24.map((q) => q.numeroOriginal), [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I12_I24.map((q) => q.gabaritoOficial), ['E', 'C', 'E', 'C', 'E', 'E', 'E', 'C', 'C', 'E', 'C', 'C', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I81_I83.map((q) => q.numeroOriginal), [81, 82, 83]);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I81_I83.map((q) => q.gabaritoOficial), ['E', 'E', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I92_I96.map((q) => q.numeroOriginal), [92, 93, 94, 95, 96]);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I92_I96.map((q) => q.gabaritoOficial), ['E', 'E', 'E', 'E', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I97_I105.map((q) => q.numeroOriginal), [97, 98, 99, 100, 101, 102, 103, 104, 105]);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I97_I105.map((q) => q.gabaritoOficial), ['C', 'E', 'E', 'E', 'C', 'C', 'E', 'E', 'C']);
  assert.ok(QUESTOES_REAIS_PF_2018_I97_I105.every((q) => q.disciplinaNome === 'Contabilidade Geral'), 'Itens contábeis da PF 2018 devem renderizar disciplina própria');
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I106_I111.map((q) => q.numeroOriginal), [106, 107, 108, 109, 110, 111]);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I106_I111.map((q) => q.gabaritoOficial), ['C', 'C', 'E', 'C', 'C', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I112_I120.map((q) => q.numeroOriginal), [112, 113, 114, 115, 116, 118, 119, 120]);
  assert.deepEqual(QUESTOES_REAIS_PF_2018_I112_I120.map((q) => q.gabaritoOficial), ['E', 'E', 'E', 'C', 'E', 'C', 'C', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I1_I8.map((q) => q.numeroOriginal), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I1_I8.map((q) => q.gabaritoOficial), ['E', 'C', 'E', 'E', 'E', 'C', 'E', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I9_I18.map((q) => q.numeroOriginal), [9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I9_I18.map((q) => q.gabaritoOficial), ['C', 'E', 'E', 'E', 'E', 'C', 'C', 'C', 'E', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I19_I24.map((q) => q.numeroOriginal), [19, 20, 21, 22, 23, 24]);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I19_I24.map((q) => q.gabaritoOficial), ['C', 'C', 'E', 'E', 'C', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I37_I48.map((q) => q.numeroOriginal), [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48]);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I37_I48.map((q) => q.gabaritoOficial), ['C', 'C', 'E', 'E', 'E', 'E', 'E', 'C', 'E', 'E', 'C', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I49_I60.map((q) => q.numeroOriginal), [49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60]);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I49_I60.map((q) => q.gabaritoOficial), ['C', 'C', 'E', 'E', 'E', 'C', 'C', 'E', 'C', 'C', 'E', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I61_I80.map((q) => q.numeroOriginal), Array.from({ length: 20 }, (_, i) => 61 + i));
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I61_I80.map((q) => q.gabaritoOficial), ['E', 'C', 'E', 'E', 'C', 'C', 'C', 'E', 'E', 'E', 'E', 'E', 'C', 'C', 'E', 'C', 'E', 'E', 'C', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I81_I96.map((q) => q.numeroOriginal), [81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 93, 94, 95, 96]);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I81_I96.map((q) => q.gabaritoOficial), ['E', 'E', 'E', 'E', 'E', 'C', 'E', 'E', 'E', 'C', 'C', 'E', 'C', 'C', 'E']);
  assert.ok(!QUESTOES_REAIS_PF_2021_I81_I96.some((q) => q.numeroOriginal === 92), 'Item 92 da PF 2021 está anulado e deve ficar fora do recorte');
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I97_I120.map((q) => q.numeroOriginal), [97, 98, 99, 100, 101, 102, 103, 104, 105, 107, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 120]);
  assert.deepEqual(QUESTOES_REAIS_PF_2021_I97_I120.map((q) => q.gabaritoOficial), ['C', 'C', 'E', 'E', 'E', 'C', 'C', 'E', 'C', 'E', 'E', 'C', 'E', 'C', 'C', 'E', 'E', 'E', 'C', 'C', 'C']);
  assert.ok(![106, 108, 119].some((n) => QUESTOES_REAIS_PF_2021_I97_I120.some((q) => q.numeroOriginal === n)), 'Itens 106, 108 e 119 da PF 2021 estão anulados e devem ficar fora do recorte');

  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I66_I70.map((q) => q.numeroOriginal), [66, 68, 70]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2021_I66_I70.map((q) => q.gabaritoOficial), ['E', 'E', 'E']);

  assert.equal(pfLogic.questoes.length, 8);
  assert.deepEqual(
    pfLogic.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'C', 'C', 'E', 'C', 'C', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PF_2025_I53_I60.map((q) => q.numeroOriginal),
    [53, 54, 55, 56, 57, 58, 59, 60]
  );

  assert.equal(pfLegEsp.questoes.length, 9);
  assert.deepEqual(
    pfLegEsp.questoes.map((q) => q.gabaritoOficial),
    ['C', 'E', 'C', 'E', 'C', 'E', 'C', 'C', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PF_2025_I35_I44.map((q) => q.numeroOriginal),
    [35, 36, 38, 39, 40, 41, 42, 43, 44]
  );

  assert.equal(pfInicial.questoes.length, 16);
  assert.deepEqual(
    pfInicial.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'C', 'E', 'E', 'C', 'E', 'C', 'C', 'C', 'E', 'E', 'C', 'E', 'E', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PF_2025_I1_I16.map((q) => q.numeroOriginal),
    Array.from({ length: 16 }, (_, i) => i + 1)
  );
  assert.deepEqual(QUESTOES_REAIS_PF_2025_BLOCO2_I61_I96.map((q) => q.numeroOriginal), [61, 63, 64, 65, 66, 67, 68, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 86, 87, 88, 89, 90, 92, 93, 95, 96]);
  assert.deepEqual(QUESTOES_REAIS_PF_2025_BLOCO2_I61_I96.map((q) => q.gabaritoOficial), ['C', 'E', 'C', 'E', 'C', 'E', 'E', 'E', 'E', 'C', 'E', 'C', 'C', 'E', 'E', 'E', 'E', 'C', 'C', 'C', 'E', 'C', 'C', 'E', 'C', 'E', 'C', 'E', 'C', 'E', 'E']);
  assert.ok(![62, 69, 85, 91, 94].some((n) => QUESTOES_REAIS_PF_2025_BLOCO2_I61_I96.some((q) => q.numeroOriginal === n)), 'Itens 62, 69, 85, 91 e 94 do Bloco II PF 2025 estão anulados e devem ficar fora');
  assert.deepEqual(QUESTOES_REAIS_PF_2025_ESPECIFICO_I97_I120.map((q) => q.numeroOriginal), [97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 113, 114, 115, 116, 118, 119, 120]);
  assert.deepEqual(QUESTOES_REAIS_PF_2025_ESPECIFICO_I97_I120.map((q) => q.gabaritoOficial), ['E', 'E', 'E', 'E', 'C', 'E', 'C', 'C', 'E', 'C', 'E', 'C', 'C', 'C', 'C', 'C', 'E', 'E', 'E', 'C', 'E']);
  assert.ok(![111, 112, 117].some((n) => QUESTOES_REAIS_PF_2025_ESPECIFICO_I97_I120.some((q) => q.numeroOriginal === n)), 'Itens 111, 112 e 117 do específico PF 2025 Agente estão anulados e devem ficar fora');
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I1_I20.map((q) => q.numeroOriginal), [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I1_I20.map((q) => q.gabaritoOficial), ['C', 'E', 'C', 'E', 'C', 'E', 'E', 'C', 'C', 'E', 'C', 'C', 'E', 'E', 'E', 'E', 'C', 'C', 'E']);
  assert.equal(QUESTOES_REAIS_PRF_2018_I1_I20.some((q) => q.numeroOriginal === 3), false, 'Item 3 PRF 2018 está anulado e deve ficar fora');
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I41_I50.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 41 + i));
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I41_I50.map((q) => q.gabaritoOficial), ['E', 'E', 'C', 'C', 'C', 'E', 'E', 'C', 'E', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I51_I60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I51_I60.map((q) => q.gabaritoOficial), ['C', 'C', 'E', 'E', 'E', 'C', 'C', 'E', 'E', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I63_I70.map((q) => q.numeroOriginal), Array.from({ length: 8 }, (_, i) => 63 + i));
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I63_I70.map((q) => q.gabaritoOficial), ['C', 'E', 'E', 'E', 'C', 'C', 'C', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I73_I80.map((q) => q.numeroOriginal), [73, 75, 76, 77, 78, 79, 80]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I73_I80.map((q) => q.gabaritoOficial), ['E', 'E', 'E', 'E', 'C', 'C', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I81_I90.map((q) => q.numeroOriginal), [81, 86, 87, 88, 89, 90]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I81_I90.map((q) => q.gabaritoOficial), ['C', 'C', 'E', 'C', 'E', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I21_I40.map((q) => q.numeroOriginal), [21, 22, 23, 27, 28, 29, 30, 32, 34, 35, 36, 37, 38, 39, 40]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_I21_I40.map((q) => q.gabaritoOficial), ['E', 'E', 'C', 'E', 'C', 'E', 'C', 'C', 'C', 'E', 'E', 'C', 'E', 'C', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_FIGURAS_I24_I26.map((q) => q.numeroOriginal), [24, 25, 26]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_FIGURAS_I24_I26.map((q) => q.gabaritoOficial), ['E', 'C', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_FIGURAS_I82_I85.map((q) => q.numeroOriginal), [82, 84, 85]);
  assert.deepEqual(QUESTOES_REAIS_PRF_2018_FIGURAS_I82_I85.map((q) => q.gabaritoOficial), ['E', 'E', 'C']);
  assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q1_Q20.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10,11,12,13,15,16,17,18,19,20]);
assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q1_Q20.map((q) => q.gabaritoOficial), ['C','A','D','A','A','B','A','C','A','B','A','E','C','E','D','A','E','A','D']);
assert.deepEqual(QUESTOES_REAIS_PMMA_2026_CE_Q51_Q75.map((q) => q.numeroOriginal), [51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,67,68,69,70,71,72,73,74,75]);
assert.deepEqual(QUESTOES_REAIS_PMMA_2026_CE_Q51_Q75.map((q) => q.gabaritoOficial), ['E','C','E','E','E','E','E','C','C','C','C','C','C','E','E','C','C','E','E','C','E','C','E','E']);
assert.deepEqual(QUESTOES_REAIS_PMMA_2026_CE_Q76_Q100.map((q) => q.numeroOriginal), Array.from({ length: 25 }, (_, i) => 76 + i));
assert.deepEqual(QUESTOES_REAIS_PMMA_2026_CE_Q76_Q100.map((q) => q.gabaritoOficial), ['C','C','C','E','E','C','C','E','E','E','C','E','C','C','E','E','C','C','C','E','C','E','E','C','E']);
assert.deepEqual(QUESTOES_REAIS_PMMA_2026_CE_Q101_Q120.map((q) => q.numeroOriginal), [101,102,103,104,105,106,107,109,110,111,112,113,114,115,117,118,119,120]);
assert.deepEqual(QUESTOES_REAIS_PMMA_2026_CE_Q101_Q120.map((q) => q.gabaritoOficial), ['C','C','C','E','E','E','C','C','C','E','C','E','E','C','E','C','C','E']);
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q1_Q20.map((q) => q.numeroOriginal), Array.from({ length: 20 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q1_Q20.map((q) => q.gabaritoOficial), ['B','A','E','A','D','C','D','B','A','E','A','E','C','B','B','E','A','D','B','C']);
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q21_Q30.map((q) => q.gabaritoOficial), ['C','D','E','D','C','E','C','D','B','C']);
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q31_Q40.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q31_Q40.map((q) => q.gabaritoOficial), ['D','B','E','A','A','E','C','D','B','E']);
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q42_Q50.map((q) => q.numeroOriginal), Array.from({ length: 9 }, (_, i) => 42 + i));
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q42_Q50.map((q) => q.gabaritoOficial), ['E','D','C','B','D','A','B','E','A']);
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q51_Q60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q51_Q60.map((q) => q.gabaritoOficial), ['E','C','A','B','D','E','D','B','E','C']);
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q61_Q65.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 61 + i));
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q61_Q65.map((q) => q.gabaritoOficial), ['E','A','C','D','B']);
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q66_Q70.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 66 + i));
assert.deepEqual(QUESTOES_REAIS_AGPEN_MA_2013_Q66_Q70.map((q) => q.gabaritoOficial), ['C','C','B','A','A']);
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q1_Q10.map((q) => q.gabaritoOficial), ['B','E','C','D','C','A','E','A','D','C']);
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q1_Q10.map((q) => q.gabaritoOficial), ['A','C','D','B','A','E','C','B','C','B']);
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q11_Q20.map((q) => q.gabaritoOficial), ['D','C','A','D','A','D','B','C','B','B']);
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q21_Q30.map((q) => q.gabaritoOficial), ['A','C','D','D','A','B','A','E','A','A']);
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q31_Q40.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 31 + i));
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q31_Q40.map((q) => q.gabaritoOficial), ['C','B','D','B','C','B','E','D','B','E']);
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q41_Q50.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 41 + i));
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q41_Q50.map((q) => q.gabaritoOficial), ['D','C','C','C','E','A','A','B','E','E']);
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q51_Q60.map((q) => q.numeroOriginal), [51,52,53,54,55,56,57,58,60]);
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q51_Q60.map((q) => q.gabaritoOficial), ['E','B','D','D','C','A','B','B','B']);
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q61_Q70.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 61 + i));
assert.deepEqual(QUESTOES_REAIS_ANTRA_2013_Q61_Q70.map((q) => q.gabaritoOficial), ['A','D','B','E','C','C','E','D','D','C']);
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q12_Q20.map((q) => q.numeroOriginal), Array.from({ length: 9 }, (_, i) => 12 + i));
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q12_Q20.map((q) => q.gabaritoOficial), ['A','C','D','D','E','A','D','C','A']);
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q21_Q30.map((q) => q.gabaritoOficial), ['B','E','E','D','C','A','A','D','C','B']);
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q31_Q40.map((q) => q.numeroOriginal), [31,32,33,34,35,36,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q31_Q40.map((q) => q.gabaritoOficial), ['C','A','A','D','B','C','D','B','E']);
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q41_Q50.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 41 + i));
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q41_Q50.map((q) => q.gabaritoOficial), ['E','C','A','B','B','D','A','D','E','B']);
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q51_Q60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q51_Q60.map((q) => q.gabaritoOficial), ['E','C','E','B','D','E','E','B','E','D']);
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q61_Q70.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 61 + i));
assert.deepEqual(QUESTOES_REAIS_ASTRA_2013_Q61_Q70.map((q) => q.gabaritoOficial), ['D','A','A','C','C','D','B','E','A','B']);
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q1_Q10.map((q) => q.gabaritoOficial), ['E','B','A','E','C','A','A','C','D','E']);
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q11_Q20.map((q) => q.gabaritoOficial), ['D','A','B','C','C','A','E','D','B','E']);
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q21_Q30.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,30]);
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q21_Q30.map((q) => q.gabaritoOficial), ['D','C','B','D','B','C','E','A','D','A']);
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q31_Q40.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,40]);
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q31_Q40.map((q) => q.gabaritoOficial), ['E','B','A','D','C','B','B','C']);
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q41_Q50.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 41 + i));
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q41_Q50.map((q) => q.gabaritoOficial), ['E','E','C','B','B','A','E','D','C','D']);
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q51_Q60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_COMBATENTE_Q51_Q60.map((q) => q.gabaritoOficial), ['E','B','C','D','C','A','B','A','D','B']);
assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
  assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q21_Q30.map((q) => q.gabaritoOficial), ['C', 'D', 'A', 'E', 'A', 'B', 'B', 'C', 'A', 'E']);
  assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q31_Q40.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 31 + i));
  assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q31_Q40.map((q) => q.gabaritoOficial), ['A', 'C', 'A', 'A', 'B', 'A', 'D', 'B', 'D', 'A']);
  assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q41_Q50.map((q) => q.numeroOriginal), [41, 42, 43, 44, 45, 46, 48, 49, 50]);
  assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q41_Q50.map((q) => q.gabaritoOficial), ['E', 'D', 'B', 'A', 'A', 'E', 'A', 'B', 'C']);

assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q51_Q60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q51_Q60.map((q) => q.gabaritoOficial), ['B', 'B', 'B', 'B', 'A', 'A', 'C', 'C', 'C', 'A']);

assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q61_Q70.map((q) => q.numeroOriginal), [61, 62, 64, 65, 66, 67, 68, 69, 70]);
assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q61_Q70.map((q) => q.gabaritoOficial), ['E', 'D', 'C', 'D', 'E', 'C', 'D', 'B', 'C']);

assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q71_Q80.map((q) => q.numeroOriginal), [71, 72, 73, 74, 75, 76, 77, 78, 80]);
assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q71_Q80.map((q) => q.gabaritoOficial), ['A', 'A', 'C', 'A', 'B', 'C', 'A', 'D', 'C']);

assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q81_Q100.map((q) => q.numeroOriginal), [81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,98,99,100]);
assert.deepEqual(QUESTOES_REAIS_PCMA_DELEGADO_2018_Q81_Q100.map((q) => q.gabaritoOficial), ['D','D','C','B','C','C','A','E','C','C','C','B','A','D','E','E','C','B','E']);
  assert.ok(QUESTOES_REAIS_PRF_2018_FIGURAS_I24_I26.every((q) => q.imagemBaseUrl?.startsWith('/provas/prf2018/')), 'Itens 24–26 devem carregar figuras oficiais');
  assert.ok(QUESTOES_REAIS_PRF_2018_FIGURAS_I82_I85.every((q) => q.imagemBaseUrl?.startsWith('/provas/prf2018/')), 'Itens 82/84/85 devem carregar figuras oficiais');
  assert.equal(QUESTOES_REAIS_PRF_2018_I21_I40.some((q) => q.numeroOriginal === 31 || q.numeroOriginal === 33), false, 'Itens 31 e 33 PRF 2018 estão anulados e devem ficar fora');
  assert.equal(QUESTOES_REAIS_PRF_2018_I81_I90.some((q) => q.numeroOriginal === 83), false, 'Item 83 PRF 2018 está anulado e deve ficar fora');
  assert.equal(QUESTOES_REAIS_PRF_2018_I73_I80.some((q) => q.numeroOriginal === 71 || q.numeroOriginal === 72 || q.numeroOriginal === 74), false, 'Itens 71, 72 e 74 PRF 2018 estão anulados e devem ficar fora');
  assert.equal(QUESTOES_REAIS_PRF_2018_I63_I70.some((q) => q.numeroOriginal === 61 || q.numeroOriginal === 62), false, 'Itens 61 e 62 PRF 2018 estão anulados e devem ficar fora');

  assert.equal(pmmaInicial.questoes.length, 21);
  assert.deepEqual(
    pmmaInicial.questoes.map((q) => q.gabaritoOficial),
    ['C', 'E', 'E', 'C', 'E', 'C', 'C', 'C', 'E', 'E', 'E', 'C', 'C', 'C', 'E', 'C', 'C', 'E', 'C', 'E', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PMMA_2026_I1_I21.map((q) => q.numeroOriginal),
    Array.from({ length: 21 }, (_, i) => i + 1)
  );

  assert.deepEqual(
    QUESTOES_REAIS_PMMA_2026_I36_I44.map((q) => q.numeroOriginal),
    [36, 37, 38, 39, 40, 41, 42, 43, 44]
  );

  assert.equal(pmmaLogic.questoes.length, 6);
  assert.deepEqual(
    pmmaLogic.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'C', 'C', 'E', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PMMA_2026_I45_I50.map((q) => q.numeroOriginal),
    [45, 46, 47, 48, 49, 50]
  );

  assert.equal(prf.questoes.length, 9);
  assert.deepEqual(
    prf.questoes.map((q) => q.gabaritoOficial),
    ['C', 'E', 'E', 'E', 'E', 'E', 'E', 'C', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PRF_2018.map((q) => q.numeroOriginal),
    [92, 93, 94, 95, 96, 97, 98, 99, 100]
  );

  assert.equal(pf2021.questoes.length, 11);
  assert.deepEqual(
    pf2021.questoes.map((q) => q.gabaritoOficial),
    ['C', 'E', 'E', 'C', 'E', 'E', 'C', 'C', 'E', 'E', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PF_2021.map((q) => q.numeroOriginal),
    [25, 26, 27, 29, 30, 31, 32, 33, 34, 35, 36]
  );




  assert.equal(fgvConstAdm.questoes.length, 15);
  assert.deepEqual(
    fgvConstAdm.questoes.map((q) => q.gabaritoOficial),
    ['B', 'E', 'C', 'D', 'D', 'D', 'C', 'D', 'C', 'A', 'E', 'E', 'C', 'E', 'B']
  );
  assert.deepEqual(
    QUESTOES_REAIS_FGV_PCMA_2012_CONST_ADM.map((q) => q.numeroOriginal),
    [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55]
  );


  assert.equal(depenLogicaInfo.questoes.length, 9);
  assert.deepEqual(
    depenLogicaInfo.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'C', 'C', 'C', 'C', 'E', 'C', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_DEPEN_2020_I22_I30.map((q) => q.numeroOriginal),
    [22, 23, 24, 25, 26, 27, 28, 29, 30]
  );

  assert.equal(depenMistoInicial.questoes.length, 11);
  assert.deepEqual(
    depenMistoInicial.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'C', 'E', 'E', 'C', 'E', 'C', 'E', 'C', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_DEPEN_2020_I11_I21.map((q) => q.numeroOriginal),
    [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]
  );

  assert.equal(depenPortInicial.questoes.length, 9);
  assert.deepEqual(
    depenPortInicial.questoes.map((q) => q.gabaritoOficial),
    ['C', 'C', 'E', 'E', 'E', 'C', 'E', 'C', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_DEPEN_2020_I1_I10.map((q) => q.numeroOriginal),
    [1, 2, 3, 4, 5, 7, 8, 9, 10]
  );

  assert.equal(depenExecucao.questoes.length, 9);
  assert.deepEqual(
    depenExecucao.questoes.map((q) => q.gabaritoOficial),
    ['C', 'E', 'C', 'C', 'C', 'C', 'E', 'E', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_DEPEN_2020_I91_I99.map((q) => q.numeroOriginal),
    [91, 92, 93, 94, 95, 96, 97, 98, 99]
  );

  assert.equal(depenComplementar.questoes.length, 10);
  assert.deepEqual(
    depenComplementar.questoes.map((q) => q.gabaritoOficial),
    ['C', 'C', 'C', 'E', 'E', 'E', 'C', 'C', 'E', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_DEPEN_2020_I81_I90.map((q) => q.numeroOriginal),
    [81, 82, 83, 84, 85, 86, 87, 88, 89, 90]
  );

  assert.equal(depenAdmPenal.questoes.length, 12);
  assert.deepEqual(
    depenAdmPenal.questoes.map((q) => q.gabaritoOficial),
    ['C', 'E', 'E', 'C', 'E', 'C', 'E', 'E', 'E', 'E', 'C', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_DEPEN_2020_I41_I53.map((q) => q.numeroOriginal),
    [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 53]
  );

  assert.equal(depenLegislacao.questoes.length, 10);
  assert.deepEqual(
    depenLegislacao.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'C', 'E', 'E', 'C', 'C', 'E', 'E', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_DEPEN_2020_I71_I80.map((q) => q.numeroOriginal),
    [71, 72, 73, 74, 75, 76, 77, 78, 79, 80]
  );

  assert.equal(depenDireitosHumanos.questoes.length, 6);
  assert.deepEqual(
    depenDireitosHumanos.questoes.map((q) => q.gabaritoOficial),
    ['C', 'E', 'C', 'C', 'E', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_DEPEN_2020_I65_I70.map((q) => q.numeroOriginal),
    [65, 66, 67, 68, 69, 70]
  );

  assert.equal(
    depenDireitosHumanos.questoes.every((q) => q.textoBaseId === 'txt-real-depen2020-direitos-humanos'),
    true,
    'o recorte 65–70 não pode reutilizar o texto-base de processo penal'
  );
  assert.match(depenDireitosHumanos.textosBase[0].referencia, /itens 65 a 70/);
  assert.doesNotMatch(depenDireitosHumanos.textosBase[0].titulo, /processo penal/i);

  assert.equal(depenInicial.questoes.length, 9);
  assert.deepEqual(
    depenInicial.questoes.map((q) => q.gabaritoOficial),
    ['E', 'C', 'E', 'E', 'E', 'E', 'C', 'C', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_DEPEN_2020_I31_I40.map((q) => q.numeroOriginal),
    [31, 32, 33, 35, 36, 37, 38, 39, 40]
  );

  assert.equal(pf2018.questoes.length, 10);
  assert.deepEqual(
    pf2018.questoes.map((q) => q.gabaritoOficial),
    ['E', 'C', 'C', 'E', 'C', 'E', 'E', 'E', 'E', 'C']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PF_2018.map((q) => q.numeroOriginal),
    [31, 32, 33, 34, 35, 36, 37, 38, 39, 40]
  );

  assert.equal(prf2021.questoes.length, 9);
  assert.deepEqual(
    prf2021.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'C', 'E', 'C', 'E', 'C', 'E', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PRF_2021.map((q) => q.numeroOriginal),
    [100, 101, 102, 103, 104, 105, 106, 107, 108]
  );
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_Q1_Q10.map((q) => q.gabaritoOficial), ['B','A','E','C','A','D','C','B','A','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_Q11_Q20.map((q) => q.gabaritoOficial), ['A','E','C','B','D','D','C','E','B','A']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_Q21_Q30.map((q) => q.gabaritoOficial), ['D','E','B','C','B','D','B','D','D','E']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_Q31_Q40.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,39,40]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_Q31_Q40.map((q) => q.gabaritoOficial), ['E','A','E','A','C','A','A','E','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q1_Q10.map((q) => q.gabaritoOficial), ['B','A','C','A','B','C','D','A','D','E']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q11_Q20.map((q) => q.gabaritoOficial), ['C','E','E','A','D','D','E','D','A','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q21_Q30.map((q) => q.gabaritoOficial), ['D','E','C','D','C','B','B','D','A','E']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q31_Q35.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 31 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q31_Q35.map((q) => q.gabaritoOficial), ['A','D','B','D','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q36_Q40.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 36 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q36_Q40.map((q) => q.gabaritoOficial), ['B','D','E','B','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q41_Q45.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 41 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q41_Q45.map((q) => q.gabaritoOficial), ['C','B','A','C','A']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q46_Q50.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 46 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q46_Q50.map((q) => q.gabaritoOficial), ['E','D','E','C','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q51_Q55.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q51_Q55.map((q) => q.gabaritoOficial), ['E','E','A','B','A']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q56_Q60.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 56 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q56_Q60.map((q) => q.gabaritoOficial), ['C','B','E','E','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q61_Q65.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 61 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q61_Q65.map((q) => q.gabaritoOficial), ['B','E','D','D','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q66_Q70.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 66 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q66_Q70.map((q) => q.gabaritoOficial), ['D','C','B','B','A']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q71_Q75.map((q) => q.numeroOriginal), [71,73,74,75]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q71_Q75.map((q) => q.gabaritoOficial), ['C','E','D','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q76_Q79.map((q) => q.numeroOriginal), Array.from({ length: 4 }, (_, i) => 76 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q76_Q79.map((q) => q.gabaritoOficial), ['C','D','A','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q81_Q85.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 81 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q81_Q85.map((q) => q.gabaritoOficial), ['B','C','B','E','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q86_Q90.map((q) => q.numeroOriginal), [86,87,88,90]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q86_Q90.map((q) => q.gabaritoOficial), ['D','C','E','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q91_Q95.map((q) => q.numeroOriginal), Array.from({ length: 5 }, (_, i) => 91 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q91_Q95.map((q) => q.gabaritoOficial), ['E','B','D','A','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q96_Q100.map((q) => q.numeroOriginal), [97,99,100]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_DELEGADO_2012_Q96_Q100.map((q) => q.gabaritoOficial), ['A','E','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q1_Q10.map((q) => q.gabaritoOficial), ['D','C','A','B','B','D','A','D','A','E']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q11_Q20.map((q) => q.gabaritoOficial), ['A','E','B','C','B','D','B','A','B','A']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q21_Q30.map((q) => q.gabaritoOficial), ['C','D','C','E','A','E','E','A','C','A']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q31_Q40.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 31 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q31_Q40.map((q) => q.gabaritoOficial), ['D','B','C','A','A','B','E','A','D','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q41_Q50.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 41 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q41_Q50.map((q) => q.gabaritoOficial), ['C','E','D','A','A','C','E','B','C','A']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q51_Q60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q51_Q60.map((q) => q.gabaritoOficial), ['D','C','A','D','A','B','B','C','E','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q61_Q70.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 61 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q61_Q70.map((q) => q.gabaritoOficial), ['E','E','C','A','B','E','D','E','C','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q71_Q80.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 71 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q71_Q80.map((q) => q.gabaritoOficial), ['A','B','C','C','A','D','E','A','B','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q81_Q90.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 81 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q81_Q90.map((q) => q.gabaritoOficial), ['E','D','B','A','A','C','B','C','D','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q91_Q100.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 91 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_Q91_Q100.map((q) => q.gabaritoOficial), ['C','C','C','A','D','D','A','E','D','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q1_Q10.map((q) => q.gabaritoOficial), ['B','E','A','B','C','D','A','C','E','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q11_Q20.map((q) => q.gabaritoOficial), ['B','C','A','E','D','E','D','D','A','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q21_Q30.map((q) => q.gabaritoOficial), ['B','E','C','E','E','C','A','C','B','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q31_Q40.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 31 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q31_Q40.map((q) => q.gabaritoOficial), ['B','D','E','B','E','B','C','B','A','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q41_Q50.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 41 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q41_Q50.map((q) => q.gabaritoOficial), ['B','E','C','E','B','A','D','D','B','E']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q51_Q60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q51_Q60.map((q) => q.gabaritoOficial), ['E','C','C','C','B','E','B','A','E','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q61_Q70.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 61 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q61_Q70.map((q) => q.gabaritoOficial), ['E','C','E','B','E','D','C','A','E','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q71_Q80.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 71 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q71_Q80.map((q) => q.gabaritoOficial), ['A','D','E','A','A','A','B','C','A','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q81_Q90.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 81 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q81_Q90.map((q) => q.gabaritoOficial), ['C','D','C','A','B','A','E','D','D','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q91_Q100.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 91 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_INSPETOR_Q91_Q100.map((q) => q.gabaritoOficial), ['E','D','C','C','B','C','C','D','E','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q1_Q10.map((q) => q.gabaritoOficial), ['A','C','E','C','B','B','D','E','C','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q11_Q20.map((q) => q.gabaritoOficial), ['C','D','C','D','C','A','C','D','E','E']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q21_Q30.map((q) => q.gabaritoOficial), ['A','B','D','E','B','E','A','A','B','A']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q31_Q40.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 31 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q31_Q40.map((q) => q.gabaritoOficial), ['A','C','C','B','E','D','D','C','A','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q41_Q50.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 41 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q41_Q50.map((q) => q.gabaritoOficial), ['D','B','D','C','B','C','D','C','D','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q51_Q60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q51_Q60.map((q) => q.gabaritoOficial), ['A','D','C','C','B','B','E','B','C','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q61_Q70.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 61 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q61_Q70.map((q) => q.gabaritoOficial), ['D','E','D','A','B','B','D','C','E','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q71_Q80.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 71 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q71_Q80.map((q) => q.gabaritoOficial), ['D','C','E','B','D','B','A','D','D','A']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q81_Q90.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 81 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q81_Q90.map((q) => q.gabaritoOficial), ['E','A','C','D','B','C','A','E','A','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q91_Q100.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 91 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_DELEGADO_Q91_Q100.map((q) => q.gabaritoOficial), ['E','D','A','E','A','D','D','E','C','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q1_Q10.map((q) => q.gabaritoOficial), ['B','E','C','E','B','B','C','B','A','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q31_Q40.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 31 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q31_Q40.map((q) => q.gabaritoOficial), ['A','C','B','B','D','A','A','D','A','E']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q41_Q50.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 41 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q41_Q50.map((q) => q.gabaritoOficial), ['A','E','D','A','A','A','E','C','C','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q51_Q60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q51_Q60.map((q) => q.gabaritoOficial), ['A','C','E','D','D','E','E','B','B','A']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q61_Q70.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 61 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q61_Q70.map((q) => q.gabaritoOficial), ['A','C','E','D','B','E','E','E','C','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q71_Q80.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 71 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q71_Q80.map((q) => q.gabaritoOficial), ['D','C','C','A','D','E','B','D','E','B']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q81_Q90.map((q) => q.numeroOriginal), [81,82,83,84,85,86,87,90]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q81_Q90.map((q) => q.gabaritoOficial), ['A','B','B','C','D','C','D','C']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q91_Q100.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 91 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q91_Q100.map((q) => q.gabaritoOficial), ['D','C','B','B','E','B','B','E','B','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q1_Q10.map((q) => q.gabaritoOficial), ['E','B','B','B','E','E','A','D','E','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q21_Q30.map((q) => q.gabaritoOficial), ['A','C','B','E','E','E','D','B','A','D']);
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCAM_2021_DELEGADO_Q11_Q20.map((q) => q.gabaritoOficial), ['A','E','D','B','B','D','E','C','A','E']);
});

assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q11_Q20.map((q) => q.gabaritoOficial), ['C','D','D','A','D','D','E','C','B','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q21_Q30.map((q) => q.gabaritoOficial), ['E','E','B','A','C','A','A','C','D','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q31_Q40.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 31 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q31_Q40.map((q) => q.gabaritoOficial), ['C','D','A','B','A','B','E','C','A','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q41_Q50.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 41 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q41_Q50.map((q) => q.gabaritoOficial), ['D','E','B','E','C','C','D','A','A','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q51_Q60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q51_Q60.map((q) => q.gabaritoOficial), ['A','B','E','A','D','B','B','E','A','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q61_Q70.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 61 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q61_Q70.map((q) => q.gabaritoOficial), ['D','E','A','A','A','C','D','D','B','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q71_Q80.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 71 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMG_2024_DELEGADO_Q71_Q80.map((q) => q.gabaritoOficial), ['D','E','E','D','D','B','E','D','D','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q1_Q10.map((q) => q.gabaritoOficial), ['A','C','B','A','B','C','B','B','B','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q11_Q20.map((q) => q.gabaritoOficial), ['A','B','E','C','A','C','C','B','D','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q21_Q30.map((q) => q.gabaritoOficial), ['E','D','A','E','C','E','A','B','E','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q31_Q40.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 31 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q31_Q40.map((q) => q.gabaritoOficial), ['A','B','C','D','E','D','E','D','E','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q41_Q50.map((q) => q.numeroOriginal), [41,43,44,45,46,47,48,49,50]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q41_Q50.map((q) => q.gabaritoOficial), ['D','B','B','D','C','C','A','D','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q51_Q60.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 51 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q51_Q60.map((q) => q.gabaritoOficial), ['E','C','B','C','D','B','C','B','E','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q61_Q70.map((q) => q.numeroOriginal), [61,62,63,64,65,66,68,69,70]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q61_Q70.map((q) => q.gabaritoOficial), ['D','A','B','E','B','E','D','D','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q71_Q80.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 71 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q71_Q80.map((q) => q.gabaritoOficial), ['D','C','E','B','E','A','E','A','C','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q81_Q90.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 81 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q81_Q90.map((q) => q.gabaritoOficial), ['D','A','E','A','D','A','C','B','E','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q91_Q100.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 91 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRJ_2021_PERITO_LEGISTA_Q91_Q100.map((q) => q.gabaritoOficial), ['C','A','B','E','D','C','A','D','E','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q1_Q10.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 1 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q1_Q10.map((q) => q.gabaritoOficial), ['B','E','A','C','A','E','E','E','D','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q11_Q20.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 11 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q11_Q20.map((q) => q.gabaritoOficial), ['A','A','B','E','D','D','C','E','B','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q21_Q30.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, i) => 21 + i));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q21_Q30.map((q) => q.gabaritoOficial), ['D','E','B','C','B','D','B','D','E','D']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q31_Q40.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,39,40]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q31_Q40.map((q) => q.gabaritoOficial), ['E','A','E','A','C','A','A','E','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q41_Q70.map((q) => q.numeroOriginal), [41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 69, 70]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ESCRIVAO_Q41_Q70.map((q) => q.gabaritoOficial), ['B', 'E', 'C', 'D', 'D', 'D', 'C', 'D', 'C', 'A', 'E', 'E', 'C', 'E', 'B', 'D', 'A', 'E', 'E', 'B', 'D', 'E', 'C', 'D', 'E', 'E', 'C', 'B', 'A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q1_Q10.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q1_Q10.map((q) => q.gabaritoOficial), ['B','A','B','E','C','D','D','C','A','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q11_Q20.map((q) => q.numeroOriginal), [11,12,13,14,16,17,18,19,20]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q11_Q20.map((q) => q.gabaritoOficial), ['B','C','E','D','B','E','D','C','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q21_Q30.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,30]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q21_Q30.map((q) => q.gabaritoOficial), ['A','D','C','A','E','B','C','C','B','D']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q31_Q40.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q31_Q40.map((q) => q.gabaritoOficial), ['E','C','D','D','B','D','E','D','A','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q41_Q47.map((q) => q.numeroOriginal), [41,42,43,44,45,46,47]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q41_Q47.map((q) => q.gabaritoOficial), ['E','A','B','C','D','D','D']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q48_Q50.map((q) => q.numeroOriginal), [48,49,50]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q48_Q50.map((q) => q.gabaritoOficial), ['B','C','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q51_Q60.map((q) => q.numeroOriginal), [51,52,53,54,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q51_Q60.map((q) => q.gabaritoOficial), ['C','D','A','E','D','B','B','A','C','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q61_Q70.map((q) => q.numeroOriginal), [61,62,63,64,65,66,67,68,69,70]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_AUX_PERICIA_Q61_Q70.map((q) => q.gabaritoOficial), ['A','A','B','B','C','C','D','E','C','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q1_Q10.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q1_Q10.map((q) => q.gabaritoOficial), ['B','A','E','C','A','D','C','B','A','D']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q11_Q20.map((q) => q.numeroOriginal), [11,12,13,14,15,16,17,18,19,20]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q11_Q20.map((q) => q.gabaritoOficial), ['A','E','C','B','D','D','C','E','B','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q21_Q30.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,30]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q21_Q30.map((q) => q.gabaritoOficial), ['D','E','B','C','B','D','B','D','D','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q31_Q40.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,39,40]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q31_Q40.map((q) => q.gabaritoOficial), ['E','A','E','A','C','A','A','E','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q41_Q50.map((q) => q.numeroOriginal), [41,42,43,45,46,47,48,49,50]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q41_Q50.map((q) => q.gabaritoOficial), ['E','E','A','D','A','D','B','B','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q51_Q60.map((q) => q.numeroOriginal), [51,52,53,54,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q51_Q60.map((q) => q.gabaritoOficial), ['D','E','E','A','D','B','B','D','E','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q61_Q70.map((q) => q.numeroOriginal), [61,62,63,64,65,66,67,68,69,70]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_PERITO_Q61_Q70.map((q) => q.gabaritoOficial), ['B','D','B','B','C','E','D','B','B','B']);

assert.deepEqual([...QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q1_Q10, ...QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q11_Q20, ...QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q21_Q30].map((q) => q.numeroOriginal), Array.from({length:30},(_,i)=>i+1));
assert.deepEqual([...QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q1_Q10, ...QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q11_Q20, ...QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q21_Q30].map((q) => q.gabaritoOficial), ['B','A','E','C','A','D','C','B','A','D','A','E','C','B','D','D','C','E','B','A','D','E','B','C','B','D','B','D','D','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q31_Q40.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q31_Q40.map((q) => q.gabaritoOficial), ['D','A','E','A','C','E','B','C','C','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q41_Q50.map((q) => q.numeroOriginal), [41,42,43,44,45,46,47,48,49,50]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q41_Q50.map((q) => q.gabaritoOficial), ['A','D','C','A','A','B','B','D','C','D']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q51_Q60.map((q) => q.numeroOriginal), [51,52,53,54,55,56,57,59,60]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_ODONTO_Q51_Q60.map((q) => q.gabaritoOficial), ['A','E','E','D','A','A','C','E','C']);

assert.deepEqual([...QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q1_Q10, ...QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q11_Q20, ...QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q21_Q30].map((q) => q.numeroOriginal), Array.from({length:30},(_,i)=>i+1));
assert.deepEqual([...QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q1_Q10, ...QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q11_Q20, ...QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q21_Q30].map((q) => q.gabaritoOficial), ['B','A','E','C','A','D','C','B','A','D','A','E','C','B','D','D','C','E','B','A','D','E','B','C','B','D','B','D','D','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q31_Q40.map((q) => q.numeroOriginal), [31,32,34,35,36,37,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q31_Q40.map((q) => q.gabaritoOficial), ['B','B','A','A','E','D','E','D','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q41_Q50.map((q) => q.numeroOriginal), [41,42,43,44,45,47,48,49,50]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q41_Q50.map((q) => q.gabaritoOficial), ['D','D','E','B','C','A','C','D','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q51_Q60.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+51));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_MEDICO_Q51_Q60.map((q) => q.gabaritoOficial), ['D','E','C','E','C','D','E','D','A','B']);

assert.deepEqual([...QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q1_Q10, ...QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q11_Q20, ...QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q21_Q30].map((q) => q.numeroOriginal), Array.from({length:30},(_,i)=>i+1));
assert.deepEqual([...QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q1_Q10, ...QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q11_Q20, ...QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q21_Q30].map((q) => q.gabaritoOficial), ['B','A','E','C','A','D','C','B','A','D','A','E','C','B','D','D','C','E','B','A','D','E','B','C','B','D','B','D','D','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q31_Q40.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+31));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q31_Q40.map((q) => q.gabaritoOficial), ['E','C','C','B','A','A','E','D','D','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q41_Q50.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+41));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q41_Q50.map((q) => q.gabaritoOficial), ['D','C','D','A','E','A','C','C','D','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q51_Q60.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+51));
assert.deepEqual(QUESTOES_REAIS_FGV_PCMA_2012_FARMACIA_Q51_Q60.map((q) => q.gabaritoOficial), ['B','B','C','A','D','A','B','B','C','E']);

assert.deepEqual([...QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q1_Q10,...QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q11_Q20,...QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q21_Q30].map((q) => q.numeroOriginal), Array.from({length:30},(_,i)=>i+1));
assert.deepEqual([...QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q1_Q10,...QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q11_Q20,...QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q21_Q30].map((q) => q.gabaritoOficial), ['E','B','A','E','C','A','A','C','D','E','D','A','B','C','C','A','E','D','B','E','D','C','B','D','B','C','E','A','D','A']);

assert.deepEqual(QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q31_Q40.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+31));
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q31_Q40.map((q) => q.gabaritoOficial), ['E','E','C','B','B','A','E','D','C','D']);

assert.deepEqual(QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q41_Q50.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+41));
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q41_Q50.map((q) => q.gabaritoOficial), ['E','C','C','D','A','D','A','B','B','B']);

assert.deepEqual(QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q51_Q60.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+51));
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_BOMBEIRO_Q51_Q60.map((q) => q.gabaritoOficial), ['D','A','C','E','E','C','D','A','E','B']);

assert.deepEqual([...QUESTOES_REAIS_PMMA_2012_MUSICO_Q1_Q10,...QUESTOES_REAIS_PMMA_2012_MUSICO_Q11_Q20,...QUESTOES_REAIS_PMMA_2012_MUSICO_Q21_Q30,...QUESTOES_REAIS_PMMA_2012_MUSICO_Q31_Q40,...QUESTOES_REAIS_PMMA_2012_MUSICO_Q41_Q50].map((q) => q.numeroOriginal), Array.from({length:50},(_,i)=>i+1));
assert.deepEqual([...QUESTOES_REAIS_PMMA_2012_MUSICO_Q1_Q10,...QUESTOES_REAIS_PMMA_2012_MUSICO_Q11_Q20,...QUESTOES_REAIS_PMMA_2012_MUSICO_Q21_Q30,...QUESTOES_REAIS_PMMA_2012_MUSICO_Q31_Q40,...QUESTOES_REAIS_PMMA_2012_MUSICO_Q41_Q50].map((q) => q.gabaritoOficial), ['E','B','A','E','C','A','A','C','D','E','D','A','B','C','C','A','E','D','B','E','D','C','B','D','B','C','E','A','D','A','E','E','C','B','B','A','E','D','C','D','E','C','C','D','A','D','A','B','B','B']);

assert.deepEqual(QUESTOES_REAIS_PMMA_2012_MUSICO_Q51_Q60.map((q) => q.numeroOriginal), [51,52,54,55,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_PMMA_2012_MUSICO_Q51_Q60.map((q) => q.gabaritoOficial), ['B','D','D','A','D','D','A','C']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q1_Q10.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+1));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q1_Q10.map((q) => q.gabaritoOficial), ['A','C','E','C','E','A','B','C','D','E']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q11_Q20.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+11));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q11_Q20.map((q) => q.gabaritoOficial), ['D','A','A','C','C','B','E','E','C','C']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q21_Q30.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+21));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q21_Q30.map((q) => q.gabaritoOficial), ['A','C','B','B','E','D','C','A','D','C']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q31_Q40.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+31));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q31_Q40.map((q) => q.gabaritoOficial), ['D','D','B','A','E','A','C','D','D','E']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q41_Q50.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+41));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q41_Q50.map((q) => q.gabaritoOficial), ['D','B','A','B','E','E','D','D','D','D']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q51_Q60.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+51));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_SOLDADO_Q51_Q60.map((q) => q.gabaritoOficial), ['B','D','E','B','C','C','E','A','A','D']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q1_Q10.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+1));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q1_Q10.map((q) => q.gabaritoOficial), ['B','C','D','D','C','A','D','E','E','B']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q11_Q20.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+11));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q11_Q20.map((q) => q.gabaritoOficial), ['C','E','B','E','C','E','C','B','D','A']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q21_Q25.map((q) => q.numeroOriginal), Array.from({length:5},(_,i)=>i+21));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q21_Q25.map((q) => q.gabaritoOficial), ['E','D','A','B','B']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q26_Q30.map((q) => q.numeroOriginal), Array.from({length:5},(_,i)=>i+26));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q26_Q30.map((q) => q.gabaritoOficial), ['E','E','A','C','C']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q31_Q34.map((q) => q.numeroOriginal), Array.from({length:4},(_,i)=>i+31));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q31_Q34.map((q) => q.gabaritoOficial), ['D','B','C','E']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q35_Q40.map((q) => q.numeroOriginal), Array.from({length:6},(_,i)=>i+35));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q35_Q40.map((q) => q.gabaritoOficial), ['C','C','B','A','A','C']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q41_Q45.map((q) => q.numeroOriginal), Array.from({length:5},(_,i)=>i+41));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q41_Q45.map((q) => q.gabaritoOficial), ['E','E','A','B','E']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q46_Q50.map((q) => q.numeroOriginal), Array.from({length:5},(_,i)=>i+46));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q46_Q50.map((q) => q.gabaritoOficial), ['A','D','E','C','D']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q51_Q56.map((q) => q.numeroOriginal), [51,52,54,55,56]);
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q51_Q56.map((q) => q.gabaritoOficial), ['B','A','E','E','C']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q57_Q60.map((q) => q.numeroOriginal), Array.from({length:4},(_,i)=>i+57));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q57_Q60.map((q) => q.gabaritoOficial), ['C','A','E','E']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q62_Q65.map((q) => q.numeroOriginal), Array.from({length:4},(_,i)=>i+62));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q62_Q65.map((q) => q.gabaritoOficial), ['A','C','D','B']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q66_Q68.map((q) => q.numeroOriginal), Array.from({length:3},(_,i)=>i+66));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q66_Q68.map((q) => q.gabaritoOficial), ['D','D','B']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q69_Q72.map((q) => q.numeroOriginal), Array.from({length:4},(_,i)=>i+69));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q69_Q72.map((q) => q.gabaritoOficial), ['B','D','A','C']);

assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q73_Q80.map((q) => q.numeroOriginal), Array.from({length:8},(_,i)=>i+73));
assert.deepEqual(QUESTOES_REAIS_PMAM_2021_OFICIAL_Q73_Q80.map((q) => q.gabaritoOficial), ['D','E','D','A','D','C','B','D']);

assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_CG_Q1_Q20.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20]);
assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_CG_Q1_Q20.map((q) => q.gabaritoOficial), ['E','C','E','E','C','C','C','E','E','C','E','C','E','E','C','C','E','C','C']);

assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_CG_Q21_Q40.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,31,32,33,34,35,36,37,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_CG_Q21_Q40.map((q) => q.gabaritoOficial), ['C','E','E','C','E','E','C','E','E','E','E','C','C','C','C','C','E','E','C']);

assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_CG_Q41_Q60.map((q) => q.numeroOriginal), [41,42,43,44,45,46,47,48,51,52,53,54,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_CG_Q41_Q60.map((q) => q.gabaritoOficial), ['E','E','C','C','C','C','E','E','E','E','C','E','E','C','C','E','E','C']);

assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_ESP_Q61_Q80.map((q) => q.numeroOriginal), [61,62,63,64,65,66,67,68,69,70,71,72,74,75,76,77,78,79,80]);
assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_ESP_Q61_Q80.map((q) => q.gabaritoOficial), ['E','C','C','C','C','E','C','E','E','C','E','E','E','E','C','C','E','C','C']);

assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_ESP_Q81_Q100.map((q) => q.numeroOriginal), Array.from({length:20},(_,i)=>i+81));
assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_ESP_Q81_Q100.map((q) => q.gabaritoOficial), ['E','E','E','C','C','E','C','C','C','C','E','E','C','C','C','C','E','E','C','E']);

assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_ESP_Q101_Q120.map((q) => q.numeroOriginal), Array.from({length:20},(_,i)=>i+101));
assert.deepEqual(QUESTOES_REAIS_PMMA_2017_SOLDADO_ESP_Q101_Q120.map((q) => q.gabaritoOficial), ['E','C','E','C','E','C','E','E','E','C','E','E','E','C','C','C','E','C','C','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q1_Q10.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+1));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q1_Q10.map((q) => q.gabaritoOficial), ['C','C','E','A','C','C','D','E','D','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q11_Q20.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+11));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q11_Q20.map((q) => q.gabaritoOficial), ['A','C','E','D','C','C','E','D','D','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q21_Q30.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+21));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q21_Q30.map((q) => q.gabaritoOficial), ['D','C','B','E','A','A','D','D','D','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q31_Q40.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+31));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q31_Q40.map((q) => q.gabaritoOficial), ['D','D','D','E','A','D','A','C','C','A']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q41_Q50.map((q) => q.numeroOriginal), [41,42,44,45,46,47,48,49,50]);
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q41_Q50.map((q) => q.gabaritoOficial), ['A','C','B','E','C','D','A','B','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q51_Q60.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+51));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q51_Q60.map((q) => q.gabaritoOficial), ['D','E','B','E','B','B','C','A','A','D']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q61_Q70.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+61));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q61_Q70.map((q) => q.gabaritoOficial), ['B','E','A','B','E','E','D','D','A','E']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q71_Q80.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+71));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q71_Q80.map((q) => q.gabaritoOficial), ['A','C','C','B','A','A','B','E','C','C']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q81_Q90.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+81));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q81_Q90.map((q) => q.gabaritoOficial), ['C','B','A','E','C','C','C','B','E','B']);

assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q91_Q100.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+91));
assert.deepEqual(QUESTOES_REAIS_FGV_PCRN_2020_AGENTE_ESCRIVAO_Q91_Q100.map((q) => q.gabaritoOficial), ['A','D','B','C','A','C','E','A','E','C']);

assert.deepEqual(QUESTOES_REAIS_PMSC_2023_SOLDADO_Q1_Q10.map((q) => q.numeroOriginal), [1,2,4,5,6,7,8,9,10]);
assert.deepEqual(QUESTOES_REAIS_PMSC_2023_SOLDADO_Q1_Q10.map((q) => q.gabaritoOficial), ['C','A','C','E','D','E','A','B','D']);

assert.deepEqual(QUESTOES_REAIS_PMSC_2023_SOLDADO_Q11_Q20.map((q) => q.numeroOriginal), [11,12,13,14,15,16,17,18,20]);
assert.deepEqual(QUESTOES_REAIS_PMSC_2023_SOLDADO_Q11_Q20.map((q) => q.gabaritoOficial), ['E','A','E','D','C','B','B','D','E']);

assert.deepEqual(QUESTOES_REAIS_PMSC_2023_SOLDADO_Q21_Q30.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29]);
assert.deepEqual(QUESTOES_REAIS_PMSC_2023_SOLDADO_Q21_Q30.map((q) => q.gabaritoOficial), ['B','C','A','C','D','B','D','E','E']);

assert.deepEqual(QUESTOES_REAIS_PMSC_2023_SOLDADO_Q31_Q40.map((q) => q.numeroOriginal), Array.from({length:10},(_,i)=>i+31));
assert.deepEqual(QUESTOES_REAIS_PMSC_2023_SOLDADO_Q31_Q40.map((q) => q.gabaritoOficial), ['A','A','D','A','C','B','D','E','B','E']);

assert.deepEqual(QUESTOES_REAIS_PMSC_2023_SOLDADO_Q41_Q58.map((q) => q.numeroOriginal), [41,42,43,44,45,47,48,49,50,51,52,53,54,55,56,58]);
assert.deepEqual(QUESTOES_REAIS_PMSC_2023_SOLDADO_Q41_Q58.map((q) => q.gabaritoOficial), ['C','C','D','A','B','C','C','E','A','B','B','E','D','C','A','D']);

assert.deepEqual(QUESTOES_REAIS_PMPA_2023_CFP_Q1_Q20.map((q) => q.numeroOriginal), [2,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19]);
assert.deepEqual(QUESTOES_REAIS_PMPA_2023_CFP_Q1_Q20.map((q) => q.gabaritoOficial), ['B','A','C','E','E','D','A','D','E','D','D','E','C','A','E','D']);

assert.deepEqual(QUESTOES_REAIS_PMPA_2023_CFP_Q21_Q40.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,30,31,32,33,34,36,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_PMPA_2023_CFP_Q21_Q40.map((q) => q.gabaritoOficial), ['D','E','C','A','C','D','C','B','E','C','A','D','E','A','E','C','E','D']);

assert.deepEqual(QUESTOES_REAIS_PMPA_2023_CFP_Q41_Q60.map((q) => q.numeroOriginal), [41,42,43,44,45,46,47,48,49,50,51,52,53,56,59,60]);
assert.deepEqual(QUESTOES_REAIS_PMPA_2023_CFP_Q41_Q60.map((q) => q.gabaritoOficial), ['A','C','A','B','C','D','A','C','A','C','A','C','D','D','C','D']);

assert.deepEqual(QUESTOES_REAIS_PCPE_2023_AGENTE_Q1_Q20.map((q) => q.numeroOriginal), [1,2,3,5,6,7,8,9,10,11,12,13,15,16,17,18,19,20]);
assert.deepEqual(QUESTOES_REAIS_PCPE_2023_AGENTE_Q1_Q20.map((q) => q.gabaritoOficial), ['E','C','D','A','C','B','D','D','E','E','A','C','B','E','B','D','C','A']);

assert.deepEqual(QUESTOES_REAIS_PCPE_2023_AGENTE_Q21_Q40.map((q) => q.numeroOriginal), [21,22,23,24,26,27,28,29,30,31,32,33,34,36,37,38,39]);
assert.deepEqual(QUESTOES_REAIS_PCPE_2023_AGENTE_Q21_Q40.map((q) => q.gabaritoOficial), ['A','B','C','D','A','B','C','D','E','E','B','A','E','D','B','D','E']);

assert.deepEqual(QUESTOES_REAIS_PCPE_2023_AGENTE_Q41_Q60.map((q) => q.numeroOriginal), [41,42,43,44,45,46,48,49,50,51,52,53,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_PCPE_2023_AGENTE_Q41_Q60.map((q) => q.gabaritoOficial), ['D','B','C','A','D','C','C','C','D','E','D','E','E','C','B','E','C','A']);

assert.deepEqual(QUESTOES_REAIS_PCPE_2023_DELEGADO_Q1_Q20.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,20]);
assert.deepEqual(QUESTOES_REAIS_PCPE_2023_DELEGADO_Q1_Q20.map((q) => q.gabaritoOficial), ['C','E','B','D','B','C','D','C','D','B','B','A','D','C','B','E','A','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCPE_2023_DELEGADO_Q21_Q40.map((q) => q.numeroOriginal), [21,22,23,25,26,27,28,29,30,31,32,33,34,35,37,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_PCPE_2023_DELEGADO_Q21_Q40.map((q) => q.gabaritoOficial), ['B','D','A','E','A','B','B','C','B','E','A','E','C','D','C','B','D','C']);

assert.deepEqual(QUESTOES_REAIS_PCPE_2023_DELEGADO_Q41_Q60.map((q) => q.numeroOriginal), [41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,58,59]);
assert.deepEqual(QUESTOES_REAIS_PCPE_2023_DELEGADO_Q41_Q60.map((q) => q.gabaritoOficial), ['D','B','A','A','B','A','B','D','C','D','E','B','D','D','D','A','D','A']);

assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CG_Q1_Q20.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19,20]);
assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CG_Q1_Q20.map((q) => q.gabaritoOficial), ['B','C','A','C','E','A','B','A','C','C','B','E','E','B','A','D','B','D','D']);

assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_AGENTE_Q21_Q60.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,30,31,32,34,35,36,37,38,39,40,41,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_AGENTE_Q21_Q60.map((q) => q.gabaritoOficial), ['D','A','A','E','B','D','E','E','D','D','A','B','E','C','A','B','B','E','E','C','C','D','E','B','E','D','E','A','E','E','E','D','C','E','D','B','A','B']);

assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_ESCRIVAO_Q21_Q60.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_ESCRIVAO_Q21_Q60.map((q) => q.gabaritoOficial), ['B','E','B','B','D','D','A','A','E','A','C','B','A','D','B','A','C','B','E','B','C','E','C','C','D','B','B','D','D','D','A','E','E','B','C','A','C','C','E','C']);

assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q1_Q20.map((q) => q.numeroOriginal), [2,3,5,6,7,8,9,10,11,12,13,15,16,17,18,19,20]);
assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q1_Q20.map((q) => q.gabaritoOficial), ['B','B','A','A','B','D','D','D','A','C','E','B','B','A','D','A','E']);

assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q21_Q40.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,30,31,32,33,34,35,36,37,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q21_Q40.map((q) => q.gabaritoOficial), ['D','B','B','B','A','D','C','E','C','D','A','A','C','C','D','A','A','B','B']);

assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q41_Q60.map((q) => q.numeroOriginal), [41,42,43,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q41_Q60.map((q) => q.gabaritoOficial), ['A','D','C','E','D','D','B','C','A','A','E','A','D','D','E','B','B','D','D']);

assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q61_Q80.map((q) => q.numeroOriginal), [61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,78,79,80]);
assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q61_Q80.map((q) => q.gabaritoOficial), ['B','D','B','E','D','A','C','C','A','C','C','B','D','A','A','C','B','A','A']);

assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q81_Q100.map((q) => q.numeroOriginal), [81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100]);
assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_DELEGADO_Q81_Q100.map((q) => q.gabaritoOficial), ['A','B','B','C','B','A','E','B','C','E','C','D','C','C','A','A','A','E','B','A']);

assert.deepEqual(QUESTOES_REAIS_PCCE_2025_DELEGADO_Q1_Q20.map((q) => q.numeroOriginal), [1,2,3,4,6,7,8,9,10,12,13,14,15,16,17,19,20]);
assert.deepEqual(QUESTOES_REAIS_PCCE_2025_DELEGADO_Q1_Q20.map((q) => q.gabaritoOficial), ['D','D','B','B','E','B','D','C','A','D','B','A','B','A','E','B','A']);

assert.deepEqual(QUESTOES_REAIS_PCCE_2025_DELEGADO_Q21_Q40.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,31,32,33,34,35,36,37,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_PCCE_2025_DELEGADO_Q21_Q40.map((q) => q.gabaritoOficial), ['D','E','D','C','C','D','C','B','B','C','C','D','E','C','D','E','A','A','B']);

assert.deepEqual(QUESTOES_REAIS_PCCE_2025_DELEGADO_Q41_Q60.map((q) => q.numeroOriginal), [41,42,43,44,45,46,49,50,51,52,53,54,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_PCCE_2025_DELEGADO_Q41_Q60.map((q) => q.gabaritoOficial), ['D','D','C','D','D','C','B','E','D','B','E','A','E','C','D','E','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCCE_2025_DELEGADO_Q61_Q80.map((q) => q.numeroOriginal), [61,62,63,64,65,66,68,69,70,71,73,74,75,76,77,78,80]);
assert.deepEqual(QUESTOES_REAIS_PCCE_2025_DELEGADO_Q61_Q80.map((q) => q.gabaritoOficial), ['C','B','A','A','D','D','A','E','D','E','C','D','D','D','E','D','C']);

assert.deepEqual(QUESTOES_REAIS_PCCE_2025_DELEGADO_Q81_Q100.map((q) => q.numeroOriginal), [81,83,84,85,86,87,88,89,90,91,92,93,94,95,97,98,99,100]);
assert.deepEqual(QUESTOES_REAIS_PCCE_2025_DELEGADO_Q81_Q100.map((q) => q.gabaritoOficial), ['E','E','C','D','A','E','D','A','D','C','C','C','B','A','C','C','A','D']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q31_Q50.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q31_Q50.map((q) => q.gabaritoOficial), ['E','C','E','C','C','C','E','C','E','C','C','E','C','C','E','C','E','E','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q51_Q70.map((q) => q.numeroOriginal), [51,52,53,54,55,56,57,58,59,60,61,62,63,65,66,67,68,69,70]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q51_Q70.map((q) => q.gabaritoOficial), ['C','C','E','E','E','C','E','C','E','E','C','E','C','E','C','C','C','C','C']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q71_Q90.map((q) => q.numeroOriginal), [71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q71_Q90.map((q) => q.gabaritoOficial), ['C','E','E','E','C','C','E','E','C','E','E','E','E','E','C','E','E','E','C','C']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q91_Q110.map((q) => q.numeroOriginal), [91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q91_Q110.map((q) => q.gabaritoOficial), ['E','E','E','C','E','C','E','E','C','E','C','E','E','C','C','C','E','C','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q111_Q130.map((q) => q.numeroOriginal), [111,112,113,114,115,117,118,119,120,121,122,123,124,125,126,127,128,129,130]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q111_Q130.map((q) => q.gabaritoOficial), ['E','C','E','C','C','C','C','E','E','C','E','E','E','C','C','E','C','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q131_Q150.map((q) => q.numeroOriginal), [131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,149,150]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_Q131_Q150.map((q) => q.gabaritoOficial), ['C','C','E','E','C','C','E','C','E','C','E','C','C','C','E','E','C','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_CG_Q1_Q14.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10,11,12,13,14]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_CG_Q1_Q14.map((q) => q.gabaritoOficial), ['E','E','C','E','C','E','E','E','E','C','C','C','E','C']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_CG_Q15_Q30.map((q) => q.numeroOriginal), [15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2018_DELEGADO_CG_Q15_Q30.map((q) => q.gabaritoOficial), ['E','C','E','C','C','C','E','E','E','E','E','C','C','E','E','C']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q1_Q10.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q1_Q10.map((q) => q.gabaritoOficial), ['E','C','C','E','C','C','E','E','C','C']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q11_Q20_VALIDOS.map((q) => q.numeroOriginal), [11,13,14,15,16,17,18,19]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q11_Q20_VALIDOS.map((q) => q.gabaritoOficial), ['C','E','C','C','E','E','C','C']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q21_Q30.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,30]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q21_Q30.map((q) => q.gabaritoOficial), ['C','C','E','E','E','C','C','E','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q31_Q40_VALIDOS.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,38,40]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q31_Q40_VALIDOS.map((q) => q.gabaritoOficial), ['E','C','C','E','C','C','E','C','C']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q41_Q50_VALIDOS.map((q) => q.numeroOriginal), [41,42,43,44,45,46,47,49,50]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q41_Q50_VALIDOS.map((q) => q.gabaritoOficial), ['E','C','E','E','C','C','E','E','C']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q51_Q60.map((q) => q.numeroOriginal), [51,52,53,54,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q51_Q60.map((q) => q.gabaritoOficial), ['E','E','E','E','C','C','C','E','E','C']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q61_Q70.map((q) => q.numeroOriginal), [61,62,63,64,65,66,67,68,69,70]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q61_Q70.map((q) => q.gabaritoOficial), ['C','C','E','E','C','E','C','C','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q71_Q80.map((q) => q.numeroOriginal), [71,72,73,74,75,76,77,78,79,80]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q71_Q80.map((q) => q.gabaritoOficial), ['E','E','C','E','C','E','E','E','E','C']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q81_Q90.map((q) => q.numeroOriginal), [81,82,83,84,85,86,87,88,89,90]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q81_Q90.map((q) => q.gabaritoOficial), ['E','E','C','C','E','C','E','C','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q91_Q100.map((q) => q.numeroOriginal), [91,92,93,94,95,96,97,98,99,100]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q91_Q100.map((q) => q.gabaritoOficial), ['C','C','E','E','E','C','C','E','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q101_Q110.map((q) => q.numeroOriginal), [101,102,103,104,105,106,107,108,109,110]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q101_Q110.map((q) => q.gabaritoOficial), ['C','E','E','C','C','E','E','C','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q111_Q120.map((q) => q.numeroOriginal), [111,112,113,114,115,116,117,118,119,120]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2021_AGENTE_Q111_Q120.map((q) => q.gabaritoOficial), ['E','C','E','C','E','E','C','C','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q1_Q10.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q1_Q10.map((q) => q.gabaritoOficial), ['E','C','C','E','C','E','E','C','E','C']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q11_Q20_VALIDOS.map((q) => q.numeroOriginal), [11,12,13,14,15,17,18,19,20]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q11_Q20_VALIDOS.map((q) => q.gabaritoOficial), ['C','E','E','C','C','C','C','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q21_Q29.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q21_Q29.map((q) => q.gabaritoOficial), ['E','C','C','C','C','C','E','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q30.map((q) => q.numeroOriginal), [30]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_CG_Q30.map((q) => q.gabaritoOficial), ['E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q31_Q40.map((q) => q.numeroOriginal), [31,32,33,34,35,36,37,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q31_Q40.map((q) => q.gabaritoOficial), ['C','E','C','E','E','C','E','E','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q41_Q50.map((q) => q.numeroOriginal), [41,42,43,44,45,46,47,48,49,50]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q41_Q50.map((q) => q.gabaritoOficial), ['C','C','E','C','E','C','C','E','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q51_Q60_VALIDOS.map((q) => q.numeroOriginal), [51,53,54,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q51_Q60_VALIDOS.map((q) => q.gabaritoOficial), ['E','C','C','C','C','C','E','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q61_Q70_VALIDOS.map((q) => q.numeroOriginal), [61,62,63,64,65,66,67,68,70]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q61_Q70_VALIDOS.map((q) => q.gabaritoOficial), ['C','C','E','C','E','E','E','C','C']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q71_Q80.map((q) => q.numeroOriginal), [71,72,73,74,75,76,77,78,79,80]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q71_Q80.map((q) => q.gabaritoOficial), ['E','E','C','E','E','C','C','C','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q81_Q90_VALIDOS.map((q) => q.numeroOriginal), [81,82,84,85,86,87,88,89,90]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q81_Q90_VALIDOS.map((q) => q.gabaritoOficial), ['C','C','C','E','E','C','C','C','C']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q91_Q100_VALIDOS.map((q) => q.numeroOriginal), [91,92,93,94,95,96,97,99,100]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q91_Q100_VALIDOS.map((q) => q.gabaritoOficial), ['E','C','C','E','C','E','C','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q101_Q110_VALIDOS.map((q) => q.numeroOriginal), [101,102,103,104,105,107,108,109,110]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q101_Q110_VALIDOS.map((q) => q.gabaritoOficial), ['E','E','C','C','E','E','C','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q111_Q120.map((q) => q.numeroOriginal), [111,112,113,114,115,116,117,118,119,120]);
assert.deepEqual(QUESTOES_REAIS_PCAL_2022_DELEGADO_ESP_Q111_Q120.map((q) => q.gabaritoOficial), ['E','C','E','C','E','C','E','E','E','C']);

assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_CG_Q1_Q8.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8]);
assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_CG_Q1_Q8.map((q) => q.gabaritoOficial), ['A','D','E','D','B','A','C','A']);

assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_CG_Q9_Q12.map((q) => q.numeroOriginal), [9,10,11,12]);
assert.deepEqual(QUESTOES_REAIS_SDSPE_2016_CIENTIFICA_CG_Q9_Q12.map((q) => q.gabaritoOficial), ['E','C','B','D']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2021_CG_Q1_Q30_VALIDAS.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,24,25,26,27,28,29,30]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2021_CG_Q1_Q30_VALIDAS.map((q) => q.gabaritoOficial), ['E','C','E','E','C','E','E','C','E','C','E','C','E','E','E','C','C','E','E','E','C','C','E','C','C','E','C','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2021_AGENTE_Q31_Q50_VALIDAS.map((q) => q.numeroOriginal), [32,33,34,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2021_AGENTE_Q31_Q50_VALIDAS.map((q) => q.gabaritoOficial), ['E','C','E','C','E','E','E','C','E','E','C','C','C','C','E','E','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2021_AGENTE_Q51_Q70_VALIDAS.map((q) => q.numeroOriginal), [51,52,53,54,55,56,57,59,60,61,62,63,64,65,66,67,68,69,70]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2021_AGENTE_Q51_Q70_VALIDAS.map((q) => q.gabaritoOficial), ['E','C','E','C','E','C','C','E','E','E','C','E','C','C','E','C','C','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2021_AGENTE_Q79_Q90_VALIDAS.map((q) => q.numeroOriginal), [79,80,81,82,83,84,85,86,87,88,89,90]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2021_AGENTE_Q79_Q90_VALIDAS.map((q) => q.gabaritoOficial), ['E','C','C','E','E','E','C','E','C','E','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2021_AGENTE_Q91_Q100_VALIDAS.map((q) => q.numeroOriginal), [91,92,93,95,96,97,98,100]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2021_AGENTE_Q91_Q100_VALIDAS.map((q) => q.gabaritoOficial), ['E','C','E','C','C','E','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2021_AGENTE_Q71_Q78_VALIDAS.map((q) => q.numeroOriginal), [71,72,73,74,75,76,77,78]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2021_AGENTE_Q71_Q78_VALIDAS.map((q) => q.gabaritoOficial), ['E','C','C','E','E','C','E','C']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q31_Q50_VALIDAS.map((q) => q.numeroOriginal), [31,32,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q31_Q50_VALIDAS.map((q) => q.gabaritoOficial), ['C','E','C','E','E','E','C','E','C','C','C','E','E','C','E','C','E','C','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q51_Q70_VALIDAS.map((q) => q.numeroOriginal), Array.from({ length: 20 }, (_, index) => index + 51));
assert.deepEqual(QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q51_Q70_VALIDAS.map((q) => q.gabaritoOficial), ['C','C','E','E','E','C','E','C','C','E','C','C','C','E','C','C','E','E','E','C']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q71_Q90_VALIDAS.map((q) => q.numeroOriginal), [71,72,73,74,75,76,77,78,79,80,81,82,83,85,86,87,89,90]);
assert.deepEqual(QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q71_Q90_VALIDAS.map((q) => q.gabaritoOficial), ['C','E','C','E','E','E','C','E','E','E','C','E','E','C','C','E','E','E']);

assert.deepEqual(QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q91_Q100_VALIDAS.map((q) => q.numeroOriginal), Array.from({ length: 10 }, (_, index) => index + 91));
assert.deepEqual(QUESTOES_REAIS_PCSE_2021_ESCRIVAO_Q91_Q100_VALIDAS.map((q) => q.gabaritoOficial), ['C','C','E','C','E','C','E','E','E','C']);

assert.deepEqual(QUESTOES_REAIS_PCPB_2021_AGENTE_CG_Q1_Q18_VALIDAS.map((q) => q.numeroOriginal), Array.from({ length: 18 }, (_, index) => index + 1));
assert.deepEqual(QUESTOES_REAIS_PCPB_2021_AGENTE_CG_Q1_Q18_VALIDAS.map((q) => q.gabaritoOficial), ['D','B','D','C','A','D','E','D','E','D','C','C','A','E','C','C','A','D']);

assert.deepEqual(QUESTOES_REAIS_PCPB_2021_AGENTE_ESP_Q21_Q40_VALIDAS.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,30,32,33,34,35,36,38,39,40]);
assert.deepEqual(QUESTOES_REAIS_PCPB_2021_AGENTE_ESP_Q21_Q40_VALIDAS.map((q) => q.gabaritoOficial), ['C','E','B','A','E','B','B','D','C','D','A','D','E','D','B','C','D']);

assert.deepEqual(QUESTOES_REAIS_PCPB_2021_AGENTE_ESP_Q41_Q60_VALIDAS.map((q) => q.numeroOriginal), [41,42,43,44,46,47,48,49,50,51,52,53,54,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_PCPB_2021_AGENTE_ESP_Q41_Q60_VALIDAS.map((q) => q.gabaritoOficial), ['C','A','B','B','D','E','D','B','B','C','E','C','D','A','D','A','E','C']);

assert.deepEqual(QUESTOES_REAIS_PCPB_2021_AGENTE_ESP_Q61_Q80_VALIDAS.map((q) => q.numeroOriginal), [61,62,63,64,65,66,67,69,70,73,74,76,77,78,79,80]);
assert.deepEqual(QUESTOES_REAIS_PCPB_2021_AGENTE_ESP_Q61_Q80_VALIDAS.map((q) => q.gabaritoOficial), ['D','D','A','E','C','D','D','E','E','D','C','A','A','B','B','C']);

assert.deepEqual(QUESTOES_REAIS_PCPB_2021_ESCRIVAO_CG_VALIDAS.map((q) => q.numeroOriginal), [1,2,3,4,5,6,7,9,10,11,12,13,14,15,16,17,19,20]);
assert.deepEqual(QUESTOES_REAIS_PCPB_2021_ESCRIVAO_CG_VALIDAS.map((q) => q.gabaritoOficial), ['A','A','D','E','C','C','C','D','B','D','E','C','B','C','E','B','B','C']);

assert.deepEqual(QUESTOES_REAIS_PCPB_2021_ESCRIVAO_ESP_Q21_Q40_VALIDAS.map((q) => q.numeroOriginal), [21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,40]);
assert.deepEqual(QUESTOES_REAIS_PCPB_2021_ESCRIVAO_ESP_Q21_Q40_VALIDAS.map((q) => q.gabaritoOficial), ['E','A','A','A','B','D','C','E','A','E','B','C','E','C','A','A','C','C','B']);

assert.deepEqual(QUESTOES_REAIS_PCPB_2021_ESCRIVAO_ESP_Q41_Q60_VALIDAS.map((q) => q.numeroOriginal), [41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60]);
assert.deepEqual(QUESTOES_REAIS_PCPB_2021_ESCRIVAO_ESP_Q41_Q60_VALIDAS.map((q) => q.gabaritoOficial), ['E','B','C','A','B','A','E','E','B','B','D','A','C','A','E','C','A','D','B','E']);

assert.deepEqual(QUESTOES_REAIS_PCPB_2021_ESCRIVAO_ESP_Q61_Q80_VALIDAS.map((q) => q.numeroOriginal), [61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80]);
assert.deepEqual(QUESTOES_REAIS_PCPB_2021_ESCRIVAO_ESP_Q61_Q80_VALIDAS.map((q) => q.gabaritoOficial), ['B','A','D','C','E','B','E','A','A','C','D','E','A','E','D','E','C','C','E','C']);
