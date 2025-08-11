// anexosManager.js - gerencia anexos em memória via sessionStorage
const AnexosManager = (function(){
  const KEY = 'anexos_temp';
  function _load(){ const raw = sessionStorage.getItem(KEY); return raw ? JSON.parse(raw) : []; }
  function _save(arr){ sessionStorage.setItem(KEY, JSON.stringify(arr)); }
  function add(file){ // file: File object
    const reader = new FileReader();
    return new Promise((resolve,reject)=>{
      reader.onload = ()=>{
        const arr = _load();
        const id = Date.now() + Math.floor(Math.random()*1000);
        arr.push({ id, name: file.name, size: file.size, type: file.type, dataUrl: reader.result });
        _save(arr);
        resolve(arr);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
  function list(){ return _load(); }
  function remove(id){ let arr=_load(); arr = arr.filter(a=> a.id !== id); _save(arr); return arr; }
  function clear(){ sessionStorage.removeItem(KEY); }
  return { add, list, remove, clear };
})();
