const JsonBuilder = (function(){
  function build(formData){
    const out = {
      fornecedor: {
        razaoSocial: formData.razaoSocial || '',
        nomeFantasia: formData.nomeFantasia || '',
        cnpj: formData.cnpj || '',
        inscricaoEstadual: formData.inscricaoEstadual || '',
        inscricaoMunicipal: formData.inscricaoMunicipal || '',
        endereco: {
          cep: formData.cep || '',
          logradouro: formData.logradouro || '',
          numero: formData.numero || '',
          complemento: formData.complemento || '',
          bairro: formData.bairro || '',
          municipio: formData.municipio || '',
          estado: formData.estado || ''
        },
        contato: {
          nome: formData.nomeContato || '',
          telefone: formData.telefone || '',
          email: formData.email || ''
        }
      },
      produtos: (formData.produtos || []).map(p=>({ descricao: p.descricao, unidade: p.unidade, quantidade: Number(p.quantidade)||0, valorUnitario: Number(p.valorUnitario)||0, valorTotal: (Number(p.quantidade)||0)*(Number(p.valorUnitario)||0) })),
      anexos: (formData.anexos || []).map(a=>({ name: a.name, size: a.size, type: a.type })),
      meta: { geradoEm: new Date().toISOString(), totalGeral: (formData.produtos||[]).reduce((s,p)=> s + ((Number(p.quantidade)||0)*(Number(p.valorUnitario)||0)),0) }
    };
    return out;
  }
  return { build };
})();
