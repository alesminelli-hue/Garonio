// Tutte le frasi in più dei personaggi, divise per gruppi (un file per gruppo).
// src/data/png.js le aggiunge a quelle che ci sono già.
import { FRASI_PERSONAGGI } from '../frasi_personaggi.js';
import { FRASI_CASA_BAR } from './casa_bar.js';
import { FRASI_PAESE } from './paese.js';
import { FRASI_CHIESA_SALUTE } from './chiesa_salute.js';
import { FRASI_CIBO_NOTTE } from './cibo_notte.js';
import { FRASI_CAMPAGNA } from './campagna.js';
import { FRASI_CASTELLO_PARCO } from './castello_parco.js';

export const FRASI_TUTTE = { ...FRASI_PERSONAGGI, ...FRASI_CASA_BAR, ...FRASI_PAESE, ...FRASI_CHIESA_SALUTE, ...FRASI_CIBO_NOTTE, ...FRASI_CAMPAGNA, ...FRASI_CASTELLO_PARCO };
