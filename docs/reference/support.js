// Minimal standalone renderer for the design prototype (reference only).
(function(){
  window.DCLogic = class { constructor(p){ this.props = p || {}; this.state = {}; }
    setState(u){ const prev = Object.assign({}, this.props); this.state = Object.assign({}, this.state, typeof u === 'function' ? u(this.state) : u); window.__dcRender(); } forceUpdate(){ window.__dcRender(); } };
  const look = (scope, path) => { path = path.trim(); if (path === 'true') return true; if (path === 'false') return false;
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope); };
  const whole = /^\s*\{\{([^}]+)\}\}\s*$/;
  const interp = (s, scope) => s.replace(/\{\{([^}]+)\}\}/g, (_, p) => { const v = look(scope, p); return v == null ? '' : String(v); });
  function proc(node, scope, out){
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(interp(node.textContent, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'sc-for') { const list = look(scope, node.getAttribute('list').match(whole)[1]) || []; const as = node.getAttribute('as');
      list.forEach((it, i) => node.childNodes.forEach(c => proc(c, Object.assign({}, scope, { [as]: it, $index: i }), out))); return; }
    if (tag === 'sc-if') { if (look(scope, node.getAttribute('value').match(whole)[1])) node.childNodes.forEach(c => proc(c, scope, out)); return; }
    const el = document.createElementNS(node.namespaceURI, node.localName);
    for (const a of node.attributes) { if (a.name.startsWith('hint-')) continue; const m = a.value.match(whole);
      if (a.name.startsWith('on') && m) { const fn = look(scope, m[1]); if (typeof fn === 'function') el.addEventListener(a.name.slice(2), fn); continue; }
      el.setAttribute(a.name, m ? String(look(scope, m[1]) ?? '') : interp(a.value, scope)); }
    node.childNodes.forEach(c => proc(c, scope, el)); out.appendChild(el);
  }
  document.addEventListener('DOMContentLoaded', () => {
    const x = document.querySelector('x-dc'); const helmet = x.querySelector('helmet');
    if (helmet) { [...helmet.children].forEach(c => document.head.appendChild(c)); helmet.remove(); }
    const tpl = document.createElement('template'); tpl.innerHTML = x.innerHTML; x.innerHTML = '';
    const src = document.querySelector('script[type="text/x-dc"]');
    const Component = new Function('DCLogic', src.textContent + '\nreturn Component;')(window.DCLogic);
    const props = {}; const q = new URLSearchParams(location.search); if (q.get('tab')) props.startTab = q.get('tab');
    const inst = new Component(props);
    window.__dcRender = () => { const frag = document.createDocumentFragment(); const vals = inst.renderVals();
      tpl.content.childNodes.forEach(c => proc(c, vals, frag)); x.replaceChildren(frag); };
    window.__dcRender();
  });
})();
