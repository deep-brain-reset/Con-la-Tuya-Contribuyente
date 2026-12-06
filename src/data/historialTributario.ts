export const taxLevels = ['Nación', 'Provincia', 'Municipio'] as const;
export const taxActions = ['Creación', 'Suba', 'Baja', 'Prórroga', 'Vencimiento', 'Derogación', 'Exención'] as const;

type Source = { label: string; url: string };
type TaxDecision = {
  id: string;
  tax: string;
  year: number;
  level: typeof taxLevels[number];
  jurisdiction: string;
  action: typeof taxActions[number];
  administration: string;
  decision: string;
  impact: string;
  term?: string;
  sources: Source[];
};

const infoleg = (label: string, path: string): Source => ({
  label, url: `https://www.argentina.gob.ar/normativa/nacional/${path}`,
});

export const taxDecisions: TaxDecision[] = [
  {
    id: 'eventuales-1946', tax: 'Ganancias eventuales', year: 1946, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Creación', administration: 'Edelmiro J. Farrell',
    decision: 'El Poder Ejecutivo de facto dictó el Decreto-Ley 14.342 el 20 de mayo de 1946.',
    impact: 'Estableció un impuesto de emergencia a las ganancias eventuales. Su sanción fue anterior a la asunción de Juan D. Perón en junio.',
    term: 'La calificación de emergencia por sí sola no determina el vencimiento. La trayectoria posterior está pendiente de reconstrucción en este registro.',
    sources: [infoleg('Decreto-Ley 14.342/1946', 'decreto_ley-14342-1946-295465')],
  },
  {
    id: 'iva-1973', tax: 'IVA', year: 1973, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Creación', administration: 'Juan D. Perón',
    decision: 'El Congreso sancionó la Ley 20.631 el 27 de diciembre de 1973, durante la tercera presidencia de Perón.',
    impact: 'Instituyó el impuesto al valor agregado. La sanción original y cada cambio posterior de alícuota son decisiones distintas.',
    sources: [infoleg('Ley 20.631', 'ley-20631-62459')],
  },
  {
    id: 'bienes-1991', tax: 'Bienes Personales', year: 1991, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Creación', administration: 'Carlos Menem',
    decision: 'El Congreso creó el impuesto por el artículo 16 de la Ley 23.966, durante la presidencia de Menem.',
    impact: 'Estableció un gravamen patrimonial de emergencia sobre bienes personales.',
    term: 'Nueve períodos fiscales desde el 31/12/1991. El Congreso lo prorrogó posteriormente.',
    sources: [infoleg('Ley 23.966, art. 16', 'ley-23966-365/texto')],
  },
  {
    id: 'iva-1995', tax: 'IVA', year: 1995, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Suba', administration: 'Carlos Menem',
    decision: 'El Congreso sancionó la Ley 24.468 durante la presidencia de Menem.',
    impact: 'Aumentó la alícuota general de 18 % a 21 %, tres puntos porcentuales sobre la base gravada.',
    term: 'La medida fijó un plazo de un año. El texto ordenado por el Decreto 280/1997 ya consignaba 21 % como alícuota general. Esta ficha no reconstruye todos los actos intermedios.',
    sources: [infoleg('Ley 24.468, arts. 2 y 3', 'ley-24468-15722/texto'), infoleg('Decreto 280/1997, art. 28', 'norma-42701/texto')],
  },
  {
    id: 'gmp-1998', tax: 'Ganancia Mínima Presunta', year: 1998, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Creación', administration: 'Carlos Menem',
    decision: 'El Congreso lo instituyó mediante la Ley 25.063 durante la presidencia de Menem.',
    impact: 'Creó un impuesto determinado sobre activos valuados según la ley.',
    term: 'El plazo de origen fue de diez ejercicios anuales. Fue prorrogado y luego derogado por otra ley.',
    sources: [infoleg('Ley 25.063, título V', 'ley-25063-1998-55190/texto'), {
      label: 'BCRA · Información tributaria, punto 2.19',
      url: 'https://www.bcra.gob.ar/archivos/Pdfs/Informacion_usuario/pta_44_201706.pdf#page=136',
    }],
  },
  {
    id: 'bienes-1999', tax: 'Bienes Personales', year: 1999, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Prórroga', administration: 'Fernando de la Rúa',
    decision: 'El Congreso extendió la vigencia por el artículo 16 de la Ley 25.239, durante la presidencia de De la Rúa.',
    impact: 'Agregó dos períodos fiscales desde el 1/1/2000.',
    term: 'La extensión superó el plazo de nueve períodos de la norma de creación.',
    sources: [infoleg('Ley 25.239, art. 16', 'ley-25239-61784/actualizacion')],
  },
  {
    id: 'cheque-2001', tax: 'Débitos y Créditos Bancarios', year: 2001, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Creación', administration: 'Fernando de la Rúa',
    decision: 'El Congreso sancionó la Ley 25.413 durante la presidencia de De la Rúa. La ley delegó al Ejecutivo la fijación de la alícuota dentro del tope original.',
    impact: 'Gravó créditos y débitos en cuentas corrientes bancarias con un tope inicial de 6 por mil.',
    term: 'El artículo 7 fijó el vencimiento inicial en el 31/12/2002. Hubo extensiones posteriores.',
    sources: [infoleg('Ley 25.413, arts. 1 y 7', 'ley-25413-66533/texto')],
  },
  {
    id: 'gmp-2016', tax: 'Ganancia Mínima Presunta', year: 2016, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Derogación', administration: 'Mauricio Macri',
    decision: 'El Congreso aprobó la derogación en el artículo 76 de la Ley 27.260 durante la presidencia de Macri.',
    impact: 'El impuesto quedó derogado para ejercicios iniciados a partir del 1/1/2019.',
    term: 'La fecha de aprobación fue 2016 y la fecha de efecto general fue 2019.',
    sources: [{
      label: 'Ministerio de Economía · Ley 27.260, art. 76',
      url: 'https://www.argentina.gob.ar/sites/default/files/legislacion3trim2016.pdf#page=8',
    }],
  },
  {
    id: 'cheque-2017', tax: 'Débitos y Créditos Bancarios', year: 2017, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Prórroga', administration: 'Mauricio Macri',
    decision: 'El Congreso sancionó la Ley 27.432 durante la presidencia de Macri.',
    impact: 'Prorrogó el impuesto al cheque hasta el 31/12/2022. La misma norma dispuso la asignación del tributo a la ANSES.',
    term: 'El nuevo plazo extendió la vigencia más allá del vencimiento inicial de 2002.',
    sources: [infoleg('Ley 27.432, arts. 1 y 3', 'ley-27432-305264/texto')],
  },
  {
    id: 'inmobiliario-2019', tax: 'Inmobiliario · Componente complementario', year: 2018, level: 'Provincia', jurisdiction: 'Buenos Aires',
    action: 'Exención', administration: 'María Eugenia Vidal',
    decision: 'La Legislatura provincial sancionó la Ley 15.079, promulgada el 10/12/2018 durante la gobernación de Vidal.',
    impact: 'Para 2019 eximió del componente complementario a conjuntos de inmuebles cuyo importe calculado por ese componente fuera inferior a $1.550. El componente básico siguió su propio régimen.',
    sources: [{
      label: 'Ley bonaerense 15.079, arts. 10 y 11',
      url: 'https://normas.gba.gob.ar/documentos/VNRndsMV.html',
    }],
  },
  {
    id: 'pais-2019', tax: 'Impuesto PAIS', year: 2019, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Creación', administration: 'Alberto Fernández',
    decision: 'El Congreso sancionó la Ley 27.541 y el Ejecutivo de Alberto Fernández la promulgó por el Decreto 58/2019.',
    impact: 'Creó el impuesto PAIS para operaciones alcanzadas en moneda extranjera. Las operaciones y tasas aplicables cambiaron durante su vigencia.',
    term: 'Cinco períodos fiscales desde la entrada en vigencia de la ley el 23/12/2019.',
    sources: [infoleg('Ley 27.541, arts. 35 a 44', 'ley-27541-333564/actualizacion'), infoleg('Decreto 58/2019', 'norma-333565/texto')],
  },
  {
    id: 'cheque-2022', tax: 'Débitos y Créditos Bancarios', year: 2022, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Prórroga', administration: 'Alberto Fernández',
    decision: 'El Congreso sancionó la Ley 27.702 durante la presidencia de Alberto Fernández.',
    impact: 'Extendió de nuevo la vigencia del impuesto al cheque hasta el 31/12/2027 inclusive.',
    term: 'Ese es el plazo documentado por esta norma. Una eventual nueva extensión requiere su propia fuente.',
    sources: [infoleg('Ley 27.702, art. 1', 'ley-27702-375742/texto')],
  },
  {
    id: 'pais-suba-2023', tax: 'Impuesto PAIS', year: 2023, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Suba', administration: 'Javier Milei',
    decision: 'El Poder Ejecutivo aplicó el Decreto 29/2023 en diciembre de 2023.',
    impact: 'El gravamen sobre las importaciones reconstruidas por la Comisión Nacional de Comercio Exterior pasó de 7,5 % a 17,5 %. La variación fue de diez puntos porcentuales.',
    sources: [{
      label: 'Comisión Nacional de Comercio Exterior · Cuadro A.I.5 y decretos aplicables',
      url: 'https://www.argentina.gob.ar/sites/default/files/if-2025-54185485-apn-cncemec_-_itdfr_resinas.brasil.pdf#page=44',
    }],
  },
  {
    id: 'vial-2024', tax: 'Tasa vial sobre combustibles', year: 2024, level: 'Municipio', jurisdiction: 'General Pueyrredon, Buenos Aires',
    action: 'Creación', administration: 'Guillermo Montenegro',
    decision: 'El Concejo Deliberante creó la tasa por la Ordenanza 26.193, promulgada por el intendente Montenegro. La Ordenanza Impositiva 26.192 fijó su alícuota.',
    impact: 'El artículo 83 fijó 3 % sobre el precio neto de impuestos para los combustibles líquidos listados. Tres pesos por cada cien pesos de base.',
    sources: [{
      label: 'Ordenanza Impositiva 26.192, art. 83 y promulgación',
      url: 'https://www.concejomdp.gov.ar/biblioteca/novedadesnormativas/26192%20-%20ORDENANZA%20IMPOSITIVA%202024.pdf#page=56',
    }, {
      label: 'Ordenanza 26.193 · Creación de la tasa',
      url: 'https://www.concejomdp.gov.ar/biblioteca/docs/o26193.html',
    }],
  },
  {
    id: 'pais-baja-2024', tax: 'Impuesto PAIS', year: 2024, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Baja', administration: 'Javier Milei',
    decision: 'El Poder Ejecutivo modificó dos alícuotas mediante el Decreto 777/2024.',
    impact: 'Redujo de 17,5 % a 7,5 % las alícuotas de los incisos d) y e) del artículo 13 bis del Decreto 99/2019. La modificación fue específica para esas operaciones.',
    sources: [infoleg('Decreto 777/2024', 'decreto-777-2024-403569')],
  },
  {
    id: 'pais-fin-2024', tax: 'Impuesto PAIS', year: 2024, level: 'Nación', jurisdiction: 'Argentina',
    action: 'Vencimiento', administration: 'Javier Milei',
    decision: 'El plazo fijado por el Congreso en 2019 se cumplió durante la presidencia de Milei. ARCA informó el fin de su vigencia el 22/12/2024 inclusive.',
    impact: 'Cesó el impuesto PAIS. ARCA mantuvo entonces el régimen de percepción a cuenta de Ganancias y Bienes Personales para las operaciones alcanzadas.',
    term: 'Venció en la fecha informada por ARCA. El fin del impuesto y la continuidad de las percepciones son hechos documentados por separado.',
    sources: [{
      label: 'ARCA · Fin de vigencia y percepciones',
      url: 'https://www.argentina.gob.ar/noticias/se-adecua-el-regimen-de-percepciones-por-la-finalizacion-del-impuesto-pais',
    }, infoleg('Ley 27.541, art. 35', 'ley-27541-333564/actualizacion')],
  },
  {
    id: 'tish-3f-2025', tax: 'Tasa de Seguridad e Higiene · Bancos', year: 2024, level: 'Municipio', jurisdiction: 'Tres de Febrero, Buenos Aires',
    action: 'Baja', administration: 'Diego Valenzuela',
    decision: 'El municipio comunicó la reducción en el paquete fiscal e impositivo para 2025 durante la intendencia de Valenzuela. El municipio publicó las ordenanzas y decretos de promulgación en enero de 2025.',
    impact: 'Según el comunicado municipal, la alícuota para bancos bajó de 0,65 % a 0,55 %, una diferencia de 0,10 puntos porcentuales.',
    sources: [{
      label: 'Municipalidad de Tres de Febrero · Anuncio y alícuotas',
      url: 'https://www.tresdefebrero.gov.ar/2025ordenanzafiscaleimpositiva/',
    }, {
      label: 'Municipalidad de Tres de Febrero · Ordenanzas 2025',
      url: 'https://www.tresdefebrero.gov.ar/ordenanzafiscaleimpositiva2025/',
    }],
  },
  {
    id: 'puertos-2026', tax: 'Ingresos Brutos · Terminales portuarias', year: 2025, level: 'Provincia', jurisdiction: 'Buenos Aires',
    action: 'Suba', administration: 'Axel Kicillof',
    decision: 'La Legislatura bonaerense aprobó la Ley Impositiva 15.558, promulgada el 15/12/2025. ARBA reglamentó su artículo 163.',
    impact: 'Para el ejercicio 2026, fijó un adicional al impuesto liquidado por determinadas actividades de explotación de terminales portuarias. El adicional se calcula con los importes mensuales previstos para las operaciones del artículo.',
    term: 'La disposición se aplica al ejercicio fiscal 2026. Esta ficha acredita el adicional sobre la liquidación ordinaria, sin cuantificar una variación frente al ejercicio anterior.',
    sources: [{
      label: 'Ley bonaerense 15.558, art. 163',
      url: 'https://www.scba.gov.ar/SERVICIOS/2026/Ley%20impositiva%2015.558%20%28Ejercicio%20fiscal%202026%29.pdf#page=224',
    }, {
      label: 'ARBA · Resolución Normativa 35/2025',
      url: 'https://www.arba.gov.ar/intranet/legislacion/Normas/Resoluciones/2025/Res035-25.pdf',
    }],
  },
];
