// Titles and dates taken from bader.org.tr. Items with hasBody have a page on this site (text in locales newsPage.bodies); the others link to the original article.
const B = 'https://www.bader.org.tr/index.php/gundem/haberler';
export const NEWS = [
  { id: 'deprem', type: 'news', date: '2023-04-08', precision: 'day', scene: 'tents', url: `${B}/40-deprem-gida-yardimi`, key: 'deprem', hasBody: true },
  { id: 'malatya', type: 'news', date: '2022-03-10', precision: 'day', scene: 'globe', url: `${B}/35-banglades-arakan-uluslararasi-egitim-ve-i-nsani-yardim-dernegi-kardeslik-bulusmasi-malatya`, key: 'malatya', hasBody: true },
  { id: 'adana', type: 'news', date: '2021-12-09', precision: 'day', scene: 'hands', url: `${B}/27-banglades-arakan-yardimlasma-dernegi-kardeslik-bulusmasi`, key: 'adana', hasBody: true },
  { id: 'konya', type: 'news', date: '2021-08-14', precision: 'day', scene: 'mosque', url: `${B}/36-bi-ri-nci-kardeslik-bulusmasi-konya-da`, key: 'konya', hasBody: true },
  { id: 'sponsor', type: 'announcement', date: '2024-01-06', precision: 'day', scene: 'sponsor', url: `${B}/23-duyurular/41-yetim-hamiligi`, key: 'sponsor' },
  { id: 'su', type: 'announcement', date: '2023-01-04', precision: 'day', scene: 'water', url: `${B}/23-duyurular/39-su-hayatin-kaynagidir`, key: 'su' },
  { id: 'usumesin', type: 'announcement', date: '2022-12-25', precision: 'day', scene: 'children', url: `${B}/23-duyurular/38-ummetin-cocuklari-usumesin-2`, key: 'usumesin' },
  { id: 'projeler', type: 'announcement', date: '2022-03-10', precision: 'day', scene: 'food', url: `${B}/23-duyurular/34-2022-ramazan`, key: 'projeler' },
];
