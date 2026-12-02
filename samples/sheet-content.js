/* SheetContent: lets a site read its menu, hours and notices from a spreadsheet the owner edits.
   In Google Sheets: File > Share > Publish to web > pick the tab > "Comma-separated values (.csv)".
   That gives a URL like https://docs.google.com/spreadsheets/d/e/XXXX/pub?gid=0&single=true&output=csv
   Usage: SheetContent.load(url).then(function (rows) { ... });
   rows = [{ section, item, details, price, status }, ...] (header names lowercased).
   The last good copy is cached in the browser, so the site still works if the sheet can't be reached. */
(function () {
  function parse(text) {
    var rows = [], row = [], cell = '', q = false, i, c;
    text = String(text).replace(/^﻿/, '');
    for (i = 0; i < text.length; i++) {
      c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    var head = (rows.shift() || []).map(function (h) { return h.trim().toLowerCase(); });
    return rows.filter(function (r) { return r.some(function (v) { return v.trim(); }); }).map(function (r) {
      var o = {};
      head.forEach(function (h, j) { if (h) o[h] = (r[j] || '').trim(); });
      return o;
    });
  }

  function toCSV(rows, head) {
    var esc = function (v) { v = v == null ? '' : String(v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    return [head.map(esc).join(',')].concat(rows.map(function (r) { return head.map(function (h) { return esc(r[h.toLowerCase()]); }).join(','); })).join('\n');
  }

  function load(url) {
    var key = 'sheet-cache:' + url;
    return fetch(url, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) {
        var rows = parse(t);
        if (!rows.length) throw new Error('empty sheet');
        try { localStorage.setItem(key, t); } catch (e) {}
        return rows;
      })
      .catch(function (err) {
        var t = null;
        try { t = localStorage.getItem(key); } catch (e) {}
        if (t) return parse(t);
        throw err;
      });
  }

  /* "6:30am – 3pm", "7-3", "8:00 AM to 2:00 PM", "Closed" -> [openMinutes, closeMinutes] or null */
  function hours(text) {
    var s = String(text || '').toLowerCase();
    if (!s || /closed/.test(s)) return null;
    var m = s.match(/(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?\s*(?:-|–|—|to)\s*(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?/);
    if (!m) return null;
    var t = function (h, mi, ap, isClose) {
      h = +h; mi = +(mi || 0);
      if (ap) { if (ap[0] === 'p' && h < 12) h += 12; if (ap[0] === 'a' && h === 12) h = 0; }
      else if (isClose && h < 12) h += 12;
      return h * 60 + mi;
    };
    var o = t(m[1], m[2], m[3], false), c = t(m[4], m[5], m[6], true);
    return c > o ? [o, c] : null;
  }

  window.SheetContent = { parse: parse, toCSV: toCSV, load: load, hours: hours };
})();
