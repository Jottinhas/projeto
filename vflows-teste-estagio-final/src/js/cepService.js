// cepService.js - consulta o ViaCEP e retorna um objeto de endereço
const CepService = (function(){
  async function buscar(cep) {
    cep = (''+cep).replace(/\D/g,'');
    if (cep.length !== 8) return null;
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await res.json();
      if (data.erro) return null;
      return {
        logradouro: data.logradouro || '',
        bairro: data.bairro || '',
        localidade: data.localidade || '',
        uf: data.uf || '',
        complemento: data.complemento || ''
      };
    } catch (e) {
      console.error('CEP lookup failed', e);
      return null;
    }
  }
  return { buscar };
})();
