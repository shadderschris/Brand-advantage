/** Browser code that gives the client the storage, AI and download hooks it expects, backed by this server.
 *  It mirrors the small part of the interface the client already uses, so the client runs unchanged. */
export const SHIM = String.raw`
(function () {
  var B = window.BA_BOOT || {};
  function api(method, path, body, signal) {
    return fetch(path, { method: method, credentials: 'same-origin', signal: signal, headers: { 'content-type': 'application/json', 'x-ba-request': '1' }, body: body === undefined ? undefined : JSON.stringify(body) })
      .then(function (r) { return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) { if (r.status === 401) location.href = '/login'; throw { code: (j && j.code) || 'http_' + r.status, reason: j && j.reason, message: (j && j.message) || '' }; }
        return j;
      }); }, function (e) { throw { code: e && e.name === 'AbortError' ? 'cancelled' : 'network', message: '' }; });
  }
  var enc = encodeURIComponent;
  function snap(list) { var docs = (list || []).map(function (d) { return { id: d.id, exists: true, data: function () { return d.data; } }; }); return { docs: docs, size: docs.length, empty: !docs.length, metadata: { fromCache: false } }; }
  function col(path, inv) {
    var cases = /\/investigations$/.test(path);
    return {
      path: path,
      where: function (f, op, v) { return col(path, f === 'inv' ? v : inv); },
      get: function () { return cases ? api('GET', '/api/cases').then(snap) : inv ? api('GET', '/api/cases/' + enc(inv) + '/sources').then(snap) : Promise.resolve(snap([])); },
      doc: function (id) {
        var k = id.lastIndexOf('_'), url = cases ? '/api/cases/' + enc(id) : '/api/cases/' + enc(id.slice(0, k)) + '/sources/' + enc(id.slice(k + 1));
        return { id: id, set: function (d) { return api('PUT', url, d); }, delete: function () { return api('DELETE', url); } };
      }
    };
  }
  function b64(blob) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res({ mediaType: blob.type, data: String(r.result).split(',')[1] || '' }); }; r.onerror = rej; r.readAsDataURL(blob); }); }
  function ai(input, o, wantJson) {
    o = o || {};
    var text = typeof input === 'string' ? input : (input || []).map(function (m) { return m.content; }).join('\n\n');
    return Promise.all((o.images || []).map(b64)).then(function (imgs) { return api('POST', '/api/ai', { input: text, json: wantJson, images: imgs }, o.signal); });
  }
  var sample = function (input, o) { return ai(input, o, false); };
  sample.json = function (input, o) { return ai(input, o, true).then(function (r) { return r.value; }); };
  sample.limits = function () { return Promise.resolve({ maxPromptBytes: 262144, images: true }); };
  var downloads = { save: function (r) {
    var blob = r.data instanceof Blob ? r.data : new Blob([r.data], { type: r.type || 'application/octet-stream' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = r.filename || 'download'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    return Promise.resolve({ status: 'saved' });
  } };
  var caps = { db: { collection: function (p) { return col(p); } }, user: { id: function () { return Promise.resolve(B.uid); } }, sample: B.ai ? sample : null, downloads: downloads };
  window.BA_HOSTED = true;
  window.claude = { use: function (n) { return Promise.resolve(caps[n] || null); } };
  document.addEventListener('DOMContentLoaded', function () {
    var foot = document.querySelector('.foot .wrap'); if (!foot || !B.email || B.dev) return;
    var p = document.createElement('p'), b = document.createElement('button');
    p.className = 'small'; p.textContent = 'Signed in as ' + B.email + '. ';
    b.type = 'button'; b.className = 'link'; b.id = 'sign-out'; b.textContent = 'Sign out';
    b.addEventListener('click', function () { api('POST', '/api/auth/logout').then(function () { location.href = '/login'; }, function () { location.href = '/login'; }); });
    p.appendChild(b); foot.appendChild(p);
  });
})();
`;
