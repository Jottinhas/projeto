$(function(){
  // Fallback para quando FLUIGC não estiver disponível
  const FLUIGC = window.FLUIGC || {
    toast: function(options) {
      console.log(`${options.title} ${options.message}`);
      alert(`${options.title} ${options.message}`);
    },
    loading: function(window, options) {
      return {
        show: function() {
          console.log('Loading:', options.text);
          document.body.style.cursor = 'wait';
        },
        hide: function() {
          console.log('Loading finished');
          document.body.style.cursor = 'default';
        }
      };
    }
  };

  const formHtml = `
    <div id="supplier-form" class="supplier-card">
      <div class="page-title">CADASTRO FORNECEDOR/PRODUTO</div>
      <section class="section-card">
        <div class="section-header">Dados do Fornecedor</div>
        <div class="row">
          <div class="col"><label>Razão Social *</label><input id="razaoSocial" type="text" required /></div>
          <div class="col"><label>Nome Fantasia *</label><input id="nomeFantasia" type="text" required /></div>
          <div class="col"><label>CNPJ *</label><input id="cnpj" type="text" maxlength="18" placeholder="00.000.000/0000-00" required /></div>
        </div>
        <div class="row">
          <div class="col"><label>CEP *</label><input id="cep" type="text" maxlength="9" placeholder="00000-000" required /></div>
          <div class="col"><label>Logradouro *</label><input id="logradouro" type="text" required /></div>
          <div class="col"><label>Número *</label><input id="numero" type="text" required /></div>
        </div>
        <div class="row">
          <div class="col"><label>Complemento</label><input id="complemento" type="text" /></div>
          <div class="col"><label>Bairro *</label><input id="bairro" type="text" required /></div>
          <div class="col"><label>Município *</label><input id="municipio" type="text" required /></div>
        </div>
        <div class="row">
          <div class="col"><label>Estado *</label><input id="estado" type="text" maxlength="2" required /></div>
          <div class="col"><label>Inscrição Estadual</label><input id="inscricaoEstadual" type="text" /></div>
          <div class="col"><label>Inscrição Municipal</label><input id="inscricaoMunicipal" type="text" /></div>
        </div>
        <div class="row">
          <div class="col"><label>Nome da Pessoa de Contato *</label><input id="nomeContato" type="text" required /></div>
          <div class="col"><label>Telefone *</label><input id="telefone" type="text" placeholder="(00) 00000-0000" required /></div>
          <div class="col"><label>E-mail *</label><input id="email" type="email" placeholder="exemplo@email.com" required /></div>
        </div>
      </section>

      <section id="products-area" class="section-card"></section>

      <section class="section-card">
        <div class="section-header">Anexos</div>
        <div style="display:flex; gap:8px; align-items:center;">
         <input id="fileInput" type="file" />
          <button id="incluirAnexo" type="button" class="btn btn-primary">${Icons.paperclip()} Incluir Anexo</button>
        </div>
          <div id="attachments" class="attachments-list"></div>
       </section>
  
       <div class="actions">
         <button id="saveBtn" class="btn btn-primary">${Icons.paperclip()} Salvar Fornecedor</button>
         <a id="downloadJson" class="btn btn-default" style="display:none;" download="fornecedor.json" target="_blank">Download JSON</a>
       </div>
     </div>
   `;
   $('#form-area').html(formHtml);

   ProdutosTable.init('#products-area');
   ProdutosTable.add({descricao:'Produto - 1', unidade:'UN', quantidade:1, valorUnitario:0});

   function refreshAttachments() {
     const list = AnexosManager.list();
     const el = $('#attachments').empty();
     if (list.length) {
       el.append('<div class="attachments-title"><span>Itens</span></div>');
     }
     list.forEach(a => {
       const item = $(`
         <div class="attachment-item" data-id="${a.id}">
           <div class="attachment-actions">
             <button type="button" class="att-btn att-del" title="Remover">${Icons.trash()}</button>
             <a class="att-btn att-view" title="Visualizar / Baixar" download="${a.name}" href="${a.dataUrl}">${Icons.eye()}</a>
           </div>
           ${isPreviewable(a.type) ? `<img class="attachment-thumb" src="${a.dataUrl}" alt="thumb"/>` : ''}
           <div class="attachment-name">${a.name} (${Math.round(a.size / 1024)} KB)</div>
         </div>`);
       el.append(item);
     });
   }

   // torna inclusão reutilizável
    async function addAttachmentFile(file){
     try {
       await AnexosManager.add(file);
       refreshAttachments();
       $('#fileInput').val('');
       FLUIGC.toast({ title: 'Anexo: ', message: 'Arquivo incluído com sucesso.', type: 'success' });
     } catch(e){
       console.error('Erro ao anexar', e);
       FLUIGC.toast({ title: 'Erro: ', message: 'Não foi possível anexar o arquivo.', type: 'danger' });
     }
   }

   function isPreviewable(mime){
     return /^image\//.test(mime);
   }

   // delegação para remover
   $(document).off('click', '.attachment-item .att-del').on('click', '.attachment-item .att-del', function(){
     const id = Number($(this).closest('.attachment-item').data('id'));
     AnexosManager.remove(id);
     refreshAttachments();
   });

   // garante binding mesmo após re-render
   $(document).off('click', '#incluirAnexo').on('click', '#incluirAnexo', function () {
     const f = $('#fileInput')[0].files[0];
     if (!f) { 
       FLUIGC.toast({ title: 'Atenção: ', message: 'Selecione um arquivo antes de incluir.', type: 'warning' }); 
       return; 
     }
     addAttachmentFile(f);
   });

   // inclusão também via mudança do input
   $(document).off('change', '#fileInput').on('change', function(){
     const f = this.files && this.files[0];
     if (f) { addAttachmentFile(f); }
   });

  // Máscaras
  $('#cnpj').on('input', function(){
    let v = $(this).val().replace(/\D/g,'');
    if (v.length > 14) v = v.slice(0,14);
    v = v.replace(/(\d{2})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1/$2');
    v = v.replace(/(\d{4})(\d)/, '$1-$2');
    $(this).val(v);
  });

  $('#cep').on('input', function(){
    let v = $(this).val().replace(/\D/g,'');
    if (v.length > 8) v = v.slice(0,8);
    v = v.replace(/(\d{5})(\d)/, '$1-$2');
    $(this).val(v);
  });

  $('#telefone').on('input', function(){
    let v = $(this).val().replace(/\D/g,'');
    if (v.length > 11) v = v.slice(0,11);
    if (v.length <= 10) {
      v = v.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else {
      v = v.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    }
    $(this).val(v);
  });

  $('#cep').on('blur', async function(){
    const cep = $(this).val().replace(/\D/g,'');
    if (cep.length === 8) {
      const addr = await CepService.buscar(cep);
      if (addr) {
        $('#logradouro').val(addr.logradouro);
        $('#bairro').val(addr.bairro);
        $('#municipio').val(addr.localidade);
        $('#estado').val(addr.uf);
      }
    }
  });

  function validarEmail(email){
    const re = /^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
  }

  function validarCNPJ(cnpj){
    cnpj = cnpj.replace(/\D/g,'');
    if (cnpj.length !== 14) return false;
    if (/^(\d)\1+$/.test(cnpj)) return false;
    const calc = t => {
      let n = 0, p = 2;
      for (let i = t-1; i >= 0; i--) {
        n += cnpj[i] * p;
        p = (p === 9) ? 2 : p+1;
      }
      const r = n % 11;
      return r < 2 ? 0 : 11 - r;
    };
    return calc(12) === +cnpj[12] && calc(13) === +cnpj[13];
  }

  function validateForm(){
    let ok = true;
    $('input[required]').each(function(){
      if (!$(this).val().trim()) {
        $(this).addClass('invalid-field');
        ok = false;
      } else {
        $(this).removeClass('invalid-field');
      }
    });
    if (!validarCNPJ($('#cnpj').val())) { $('#cnpj').addClass('invalid-field'); ok = false; }
    if (!validarEmail($('#email').val())) { $('#email').addClass('invalid-field'); ok = false; }
    
    // Validação de produtos: pelo menos 1 com descrição preenchida
    const produtos = ProdutosTable.getAll();
    if (produtos.length === 0 || produtos.every(p => !p.descricao || !p.descricao.trim())) {
      FLUIGC.toast({ title: 'Atenção: ', message: 'Adicione pelo menos um produto com descrição.', type: 'warning' });
      ok = false;
    }
    
    // Validação de anexos: pelo menos 1
    if (!AnexosManager.list().length) {
      FLUIGC.toast({ title: 'Atenção: ', message: 'Adicione pelo menos um anexo.', type: 'warning' });
      ok = false;
    }

    return ok;
  }

  // carrega anexos já persistidos (se houver)
  refreshAttachments();

  $('#saveBtn').on('click', function(){
    if (!validateForm()) return;

    // Modal de loading conforme requisito
    var loading = FLUIGC.loading(window, {
      text: 'Enviando dados...'
    });
    loading.show();

    // Simula processamento (conforme requisito)
    setTimeout(function(){
      console.log('Iniciando geração do JSON...');
      const form = {
        razaoSocial: $('#razaoSocial').val(),
        nomeFantasia: $('#nomeFantasia').val(),
        cnpj: $('#cnpj').val(),
        cep: $('#cep').val(),
        logradouro: $('#logradouro').val(),
        numero: $('#numero').val(),
        complemento: $('#complemento').val(),
        bairro: $('#bairro').val(),
        municipio: $('#municipio').val(),
        estado: $('#estado').val(),
        inscricaoEstadual: $('#inscricaoEstadual').val(),
        inscricaoMunicipal: $('#inscricaoMunicipal').val(),
        nomeContato: $('#nomeContato').val(),
        telefone: $('#telefone').val(),
        email: $('#email').val(),
        produtos: ProdutosTable.getAll(),
        anexos: AnexosManager.list()
      };
      
      // Gera JSON conforme exemplo do desafio
      const json = JsonBuilder.build(form);
      
      // Exibe no console (conforme requisito)
      console.log('JSON do Fornecedor:', json);
      console.log('Tentando mostrar botão download...');
      
      // Disponibiliza para download (conforme requisito)
      const blob = new Blob([JSON.stringify(json,null,2)], {type:'application/json'});
      const downloadLink = $('#downloadJson');
      downloadLink.attr('href', URL.createObjectURL(blob));
      downloadLink.css('display', 'inline-block');
      console.log('Botão Download JSON deve estar visível agora');
      console.log('Elemento encontrado:', downloadLink.length > 0);
      
      // Alternativa: criar botão dinamicamente se não existir
      if (downloadLink.length === 0) {
        const newDownloadBtn = $(`<a href="${URL.createObjectURL(blob)}" class="btn btn-default" download="fornecedor.json" target="_blank">Download JSON</a>`);
        $('.actions').append(newDownloadBtn);
        console.log('Botão Download JSON criado dinamicamente');
      }
      
      // Fecha modal de loading
      loading.hide();
      
      // Toast de sucesso
      FLUIGC.toast({ 
        title: 'Sucesso: ', 
        message: 'Cadastro concluído! JSON no console e botão download disponível.', 
        type: 'success' 
      });
      
      // Força re-render do botão e garante acesso ao JSON
      setTimeout(function() {
        $('#downloadJson').css('display', 'inline-block');
        console.log('Botão forçado a aparecer');
        
        // Garante que o JSON esteja sempre acessível
        window.fornecedorJSON = json;
        console.log('JSON também disponível em window.fornecedorJSON');
      }, 100);
    }, 1500); // Simula tempo de processamento
  });
});