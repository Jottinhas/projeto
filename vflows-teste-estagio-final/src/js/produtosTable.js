const ProdutosTable = (function(){
  let produtos = [];
  let containerSelector = '#products-area';

  function init(containerSel){ produtos = []; containerSelector = containerSel || '#products-area'; render(); }

  function add(prod = {descricao:'', unidade:'', quantidade:0, valorUnitario:0}) {
    produtos.push(Object.assign({}, prod));
    render();
  }

  function update(index, newObj, options = {}){
    produtos[index] = Object.assign({}, produtos[index], newObj);
    if (options.renderTotals) {
      updateTotals();
    }
  }

  function remove(index){
    produtos.splice(index,1);
    render();
  }

  function getAll(){ return produtos.map(p=>Object.assign({},p)); }

  function total(){ return produtos.reduce((s,p)=> s + ((Number(p.quantidade)||0) * (Number(p.valorUnitario)||0)), 0); }

  function updateTotals(){
    const container = $(containerSelector);
    produtos.forEach((p, idx)=>{
      const totalVal = ((Number(p.quantidade)||0) * (Number(p.valorUnitario)||0)).toFixed(2);
      const card = container.find(`.product-card[data-idx="${idx}"]`);
      if (card.length) card.find('.prod-total-input').val(totalVal);
    });
  }

  function render(containerSel = containerSelector){
    const container = $(containerSel);
    let html = `
      <div class="products-block">
        <div class="section-header">Produtos</div>
        <div id="productsList" class="products-list"></div>
        <button id="addProduct" type="button" class="btn btn-primary btn-full"><i class=\"fluigicon fluigicon-plus\"></i> Adicionar Produto</button>
      </div>
    `;
    container.html(html);
    const list = container.find('#productsList');
    produtos.forEach((p, idx)=>{
      const total = ((Number(p.quantidade)||0) * (Number(p.valorUnitario)||0)).toFixed(2);
      const card = $(`
        <div class="product-card" data-idx="${idx}">
          <div class="product-title">Produto - ${idx+1}</div>
          <div class="product-body">
            <div class="product-avatar" title="Produto">${Icons.archive()}</div>
            <button type="button" class="product-remove" title="Excluir produto">${Icons.trash()}</button>
            <div class="product-fields">
              <label>Produto</label>
              <input class="prod-desc" data-idx="${idx}" value="${escapeHtml(p.descricao)}" />
              <div class="row">
                <div class="col">
                  <label>UND. Medida</label>
                  <select class="prod-und" data-idx="${idx}">${renderUndOptions(p.unidade)}</select>
                </div>
                <div class="col">
                  <label>QTDDE. em Estoque</label>
                  <input class="prod-qtd" data-idx="${idx}" type="number" min="0" value="${p.quantidade}"/>
                </div>
                <div class="col">
                  <label>Valor Unitário</label>
                  <input class="prod-valor" data-idx="${idx}" type="number" min="0" step="0.01" value="${p.valorUnitario}"/>
                </div>
                <div class="col">
                  <label>Valor Total</label>
                  <input class="prod-total-input" value="${total}" disabled />
                </div>
              </div>
            </div>
          </div>
        </div>`);
      list.append(card);
    });

    container.find('#addProduct').off('click').on('click', ()=>{ add({descricao:'',unidade:'UN',quantidade:1,valorUnitario:0}); });

    container.find('.prod-desc').off('input').on('input', function(){
      const idx = Number($(this).data('idx'));
      update(idx, { descricao: $(this).val() }, { renderTotals: false, partial: true });
    });
    container.find('.prod-und').off('change').on('change', function(){
      const idx = Number($(this).data('idx'));
      update(idx, { unidade: $(this).val() }, { renderTotals: false, partial: true });
    });
    container.find('.prod-qtd').off('input').on('input', function(){
      const idx = Number($(this).data('idx'));
      update(idx, { quantidade: Number($(this).val())||0 }, { renderTotals: true });
    });
    container.find('.prod-valor').off('input').on('input', function(){
      const idx = Number($(this).data('idx'));
      update(idx, { valorUnitario: Number($(this).val())||0 }, { renderTotals: true });
    });
    container.find('.product-remove').off('click').on('click', function(){ const idx = $(this).closest('.product-card').data('idx'); remove(idx); });
  }

  function renderUndOptions(selected){
    const options = ['UN','CX','KG','LT','PC'];
    return options.map(opt=>`<option value="${opt}" ${opt===selected?'selected':''}>${opt}</option>`).join('');
  }

  function escapeHtml(text){
    if (!text && text !== 0) return '';
    return (''+text).replace(/[&<>"]/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]; });
  }

  return { init, add, update, remove, getAll, total, render };
})();
