/* ============ xlsx.js — كاتب Excel بلا مكتبة ============
   الجزء السفلي (CRC-32 + ZIP بمدخلات مخزَّنة + xlEsc + xlCol) مأخوذ من موقع المالك (93-xlsx.js)؛ زِيد على xlEsc حذف U+FFFE/FFFF.
   فوقه كاتب مصنّف مبسَّط بهويّتنا: رأس كحلي، صفوف متناوبة، اتجاه RTL للعربية، رأس مجمَّد، فلتر، أرقام حقيقية. */
const XL_CRC = (() => { const tb = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; tb[n] = c >>> 0; } return tb; })();
const xlCrc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = XL_CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
/** [[name, bytes]] → a ZIP, every entry stored (no compression: the browser has no deflate we may use synchronously) */
function xlZip(files) {
  const enc = new TextEncoder(), out = [], cd = [], d = new Date();
  const tm = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dt = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  let off = 0;
  for (const [name, data] of files) {
    const nm = enc.encode(name), crc = xlCrc(data), h = new DataView(new ArrayBuffer(30)), c = new DataView(new ArrayBuffer(46));
    [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, tm, 2], [12, dt, 2], [14, crc, 4], [18, data.length, 4], [22, data.length, 4], [26, nm.length, 2], [28, 0, 2]]
      .forEach(([o, v, n]) => (n === 4 ? h.setUint32(o, v, true) : h.setUint16(o, v, true)));
    [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, tm, 2], [14, dt, 2], [16, crc, 4], [20, data.length, 4], [24, data.length, 4], [28, nm.length, 2], [42, off, 4]]
      .forEach(([o, v, n]) => (n === 4 ? c.setUint32(o, v, true) : c.setUint16(o, v, true)));
    out.push(new Uint8Array(h.buffer), nm, data); cd.push(new Uint8Array(c.buffer), nm); off += 30 + nm.length + data.length;
  }
  const cdLen = cd.reduce((a, b) => a + b.length, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cdLen, true); e.setUint32(16, off, true);
  const all = out.concat(cd, [new Uint8Array(e.buffer)]), buf = new Uint8Array(off + cdLen + 22); let p = 0;
  for (const a of all) { buf.set(a, p); p += a.length; }
  return buf;
}
const xlEsc = s => String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const xlCol = i => (i >= 26 ? xlCol(Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + (i % 26));
const XL_NS = 'http://schemas.openxmlformats.org/', XL_REL = XL_NS + 'officeDocument/2006/relationships';
/** sheets: [{ name, title?, head: [..], rows: [[..]] }] → Uint8Array (xlsx). الأرقام تُكتب أرقاماً، وما عداها نصّاً. */
function xlsxOf(sheets) {
  const rtl = ar(), enc = new TextEncoder(), M = XL_NS + 'spreadsheetml/2006/main', XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  const al = `<alignment vertical="center"${rtl ? ' readingOrder="2"' : ''}/>`;
  const xf = (font, fill, nf = 0) => `<xf numFmtId="${nf}" fontId="${font}" fillId="${fill}" borderId="1" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">${al}</xf>`;
  const solid = rgb => `<fill><patternFill patternType="solid"><fgColor rgb="FF${rgb}"/></patternFill></fill>`;
  const side = n => `<${n} style="thin"><color rgb="FFD9E0F2"/></${n}>`;
  // الأنماط: 0 افتراضي · 1 رأس · 2/3 نصّ (سطر / سطر متناوب) · 4/5 رقم · 6 عنوان · 7 حقوق
  const styles = `${XML}<styleSheet xmlns="${M}"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0"/></numFmts>` +
    `<fonts count="4"><font><sz val="11"/><color rgb="FF14193A"/><name val="Arial"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font><font><b/><sz val="16"/><color rgb="FF14193A"/><name val="Arial"/></font><font><sz val="9"/><color rgb="FF5B6180"/><name val="Arial"/></font></fonts>` +
    `<fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${solid('14193A')}${solid('F4F6FC')}${solid('FFE9B0')}</fills>` +
    `<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border>${side('left')}${side('right')}${side('top')}${side('bottom')}<diagonal/></border></borders>` +
    `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>` +
    `<cellXfs count="8"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>${xf(1, 2)}${xf(0, 0)}${xf(0, 3)}${xf(0, 0, 164)}${xf(0, 3, 164)}<xf numFmtId="0" fontId="2" fillId="4" borderId="0" applyFont="1" applyFill="1" applyAlignment="1">${al}</xf><xf numFmtId="0" fontId="3" fillId="0" borderId="0" applyFont="1"/></cellXfs></styleSheet>`;
  const str = (r, c, v, s) => `<c r="${xlCol(c)}${r}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${xlEsc(v ?? '')}</t></is></c>`;
  const cell = (r, c, v, s) => (typeof v === 'number' && isFinite(v) ? `<c r="${xlCol(c)}${r}" s="${s + 2}"><v>${v}</v></c>` : str(r, c, v, s));
  const sheet = sh => {
    const n = sh.head.length, top = 3, widths = sh.head.map((h, c) => Math.min(60, Math.max(10, String(h).length + 4, ...sh.rows.slice(0, 200).map(r => String(r[c] ?? '').length + 2))));
    const rows = [`<row r="1" ht="30" customHeight="1">${str(1, 0, sh.title || sh.name, 6)}${Array.from({ length: n - 1 }, (_, c) => `<c r="${xlCol(c + 1)}1" s="6"/>`).join('')}</row>`,
      `<row r="2">${str(2, 0, `${t('brand')} · ${dDay(NOW)} · © GOOGA`, 7)}</row>`,
      `<row r="${top}" ht="22" customHeight="1">${sh.head.map((h, c) => str(top, c, String(h), 1)).join('')}</row>`,
      ...sh.rows.map((r, i) => `<row r="${top + 1 + i}">${r.map((v, c) => cell(top + 1 + i, c, v, 2 + (i % 2))).join('')}</row>`)];
    return `${XML}<worksheet xmlns="${M}"><sheetViews><sheetView workbookViewId="0"${rtl ? ' rightToLeft="1"' : ''}><pane ySplit="${top}" topLeftCell="A${top + 1}" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/><cols>${widths.map((w, c) => `<col min="${c + 1}" max="${c + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.join('')}</sheetData>${sh.rows.length ? `<autoFilter ref="A${top}:${xlCol(n - 1)}${top + sh.rows.length}"/>` : ''}${n > 1 ? `<mergeCells count="1"><mergeCell ref="A1:${xlCol(n - 1)}1"/></mergeCells>` : ''}<pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`;
  };
  const names = sheets.map((s, i) => xlEsc(String(s.name).replace(/[\\/?*[\]:]/g, ' ').slice(0, 31) || 'Sheet' + (i + 1)));
  const CT = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
  const files = [
    ['[Content_Types].xml', `${XML}<Types xmlns="${XL_NS}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${CT}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${CT}styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="${CT}worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels', `${XML}<Relationships xmlns="${XL_NS}package/2006/relationships"><Relationship Id="rId1" Type="${XL_REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', `${XML}<workbook xmlns="${M}" xmlns:r="${XL_REL}"><sheets>${names.map((n, i) => `<sheet name="${n}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', `${XML}<Relationships xmlns="${XL_NS}package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${XL_REL}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="${XL_REL}/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', styles],
    ...sheets.map((s, i) => [`xl/worksheets/sheet${i + 1}.xml`, sheet(s)]),
  ];
  return xlZip(files.map(([n, x]) => [n, enc.encode(x)]));
}
