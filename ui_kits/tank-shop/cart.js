(function(){
  var WHATSAPP_NUMBER = '27826706724';
  var STORAGE_KEY = 'tt_quote_cart';

  function readCart(){ try{ return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }catch(e){ return []; } }
  function writeCart(list){ localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }

  var css = ''
    + '.ttc-icon{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;width:44px;height:44px;padding:0;border-radius:999px;background:var(--surface-container-low,#F0F4F3);border:1px solid var(--card-border,#E2E8F0);cursor:pointer;flex-shrink:0;}'
    + '.ttc-icon svg{width:20px;height:20px;flex-shrink:0;}'
    + '.ttc-label{display:none;font-size:13px;font-weight:700;color:inherit;white-space:nowrap;}'
    + '@media(min-width:900px){.ttc-icon{width:auto;padding:0 16px 0 14px;}.ttc-label{display:inline;}}'
    + '.ttc-badge{position:absolute;top:-4px;right:-4px;background:var(--tubby-blue,#1F6FEB);color:#fff;font-size:11px;font-weight:700;min-width:18px;height:18px;border-radius:999px;display:flex;align-items:center;justify-content:center;padding:0 4px;font-family:inherit;}'
    + '.ttc-overlay{position:fixed;inset:0;background:rgba(10,20,40,.5);z-index:200;opacity:0;visibility:hidden;transition:opacity .25s ease,visibility 0s linear .25s;}'
    + '.ttc-overlay.open{opacity:1;visibility:visible;transition:opacity .25s ease;}'
    + '.ttc-panel{position:fixed;top:0;right:0;height:100%;width:100%;max-width:380px;background:#fff;box-shadow:-16px 0 50px rgba(0,0,0,.25);transform:translateX(100%);transition:transform .3s cubic-bezier(.4,0,.2,1);display:flex;flex-direction:column;font-family:var(--font-body,inherit);}'
    + '.ttc-overlay.open .ttc-panel{transform:translateX(0);}'
    + '.ttc-panel-head{padding:20px 20px 16px;border-bottom:1px solid var(--card-border,#E2E8F0);display:flex;align-items:center;justify-content:space-between;}'
    + '.ttc-panel-head h3{font-family:var(--font-display,inherit);font-size:18px;margin:0;}'
    + '.ttc-close{width:32px;height:32px;border-radius:50%;border:none;background:var(--surface-container-low,#F0F4F3);cursor:pointer;font-size:18px;line-height:1;display:flex;align-items:center;justify-content:center;}'
    + '.ttc-go{margin:0 20px 16px;padding:13px;border:none;border-radius:999px;background:var(--sun-yellow,#FFC93C);color:var(--ink,#0D1B2E);font-weight:700;font-size:14px;cursor:pointer;}'
    + '.ttc-go:disabled{opacity:.5;cursor:not-allowed;}'
    + '.ttc-list{flex:1;overflow-y:auto;padding:4px 20px 20px;}'
    + '.ttc-empty{padding:40px 0;text-align:center;color:var(--on-surface-variant,#5B6472);font-size:14px;}'
    + '.ttc-item{display:flex;gap:12px;padding:14px 0;border-bottom:1px solid var(--card-border,#E2E8F0);}'
    + '.ttc-item img{width:64px;height:64px;object-fit:contain;background:var(--surface-container-low,#F0F4F3);border-radius:8px;mix-blend-mode:multiply;}'
    + '.ttc-item-info{flex:1;min-width:0;}'
    + '.ttc-item-info h4{font-size:13.5px;margin:0 0 4px;line-height:1.3;}'
    + '.ttc-item-price-removed{display:none}'
    + '.ttc-qty{display:flex;align-items:center;gap:8px;margin-top:8px;}'
    + '.ttc-qty button{width:24px;height:24px;border-radius:50%;border:1px solid var(--card-border,#E2E8F0);background:#fff;cursor:pointer;font-size:14px;line-height:1;display:flex;align-items:center;justify-content:center;}'
    + '.ttc-qty span{font-size:13px;min-width:16px;text-align:center;}'
    + '.ttc-remove{background:none;border:none;color:var(--on-surface-variant,#5B6472);cursor:pointer;font-size:12px;text-decoration:underline;padding:0;margin-top:6px;}'
    + '.ttc-modal-overlay{position:fixed;inset:0;background:rgba(10,20,40,.55);z-index:210;opacity:0;visibility:hidden;transition:opacity .25s ease,visibility 0s linear .25s;display:flex;align-items:center;justify-content:center;padding:20px;}'
    + '.ttc-modal-overlay.open{opacity:1;visibility:visible;transition:opacity .25s ease;}'
    + '.ttc-modal{background:#fff;border-radius:16px;max-width:440px;width:100%;max-height:88vh;overflow-y:auto;padding:26px;}'
    + '.ttc-modal h3{font-family:var(--font-display,inherit);font-size:20px;margin:0 0 6px;}'
    + '.ttc-modal .sub{color:var(--on-surface-variant,#5B6472);font-size:13.5px;margin-bottom:18px;line-height:1.5;}'
    + '.ttc-modal-items{background:var(--surface-container-low,#F0F4F3);border-radius:10px;padding:12px 14px;margin-bottom:18px;font-size:13px;}'
    + '.ttc-modal-items div{display:flex;justify-content:space-between;padding:4px 0;}'
    + '.ttc-fg{margin-bottom:14px;}'
    + '.ttc-fg label{display:block;font-size:12px;font-weight:700;margin-bottom:6px;}'
    + '.ttc-fg input,.ttc-fg select,.ttc-fg textarea{width:100%;border:1px solid var(--card-border,#E2E8F0);border-radius:10px;padding:11px 12px;font-family:inherit;font-size:14px;background:var(--surface-container-low,#F0F4F3);}'
    + '@media(max-width:640px){.ttc-fg input,.ttc-fg select,.ttc-fg textarea{font-size:16px;}}'
    + '.ttc-fg textarea{resize:vertical;min-height:60px;}'
    + '.ttc-radios{display:flex;gap:8px;}'
    + '.ttc-radios label{flex:1;text-align:center;border:1px solid var(--card-border,#E2E8F0);border-radius:10px;padding:9px 6px;font-size:13px;font-weight:700;cursor:pointer;background:var(--surface-container-low,#F0F4F3);}'
    + '.ttc-radios input{display:none;}'
    + '.ttc-radios label.active{background:var(--tubby-blue,#1F6FEB);border-color:var(--tubby-blue,#1F6FEB);color:#fff;}'
    + '.ttc-submit{width:100%;padding:13px;border:none;border-radius:999px;background:var(--sun-yellow,#FFC93C);color:var(--ink,#0D1B2E);font-weight:700;font-size:14px;cursor:pointer;margin-top:4px;}'
    + '.ttc-note{font-size:11.5px;color:var(--on-surface-variant,#5B6472);text-align:center;margin-top:10px;}';

  var svgCart = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>';

  function fmt(n){ return 'R' + Number(n).toLocaleString('en-ZA', {minimumFractionDigits:2, maximumFractionDigits:2}); }

  function ensureUI(){
    if (document.getElementById('ttcStyle')) return;
    var style = document.createElement('style');
    style.id = 'ttcStyle';
    style.textContent = css;
    document.head.appendChild(style);

    var overlay = document.createElement('div');
    overlay.className = 'ttc-overlay';
    overlay.id = 'ttcOverlay';
    overlay.innerHTML = '<div class="ttc-panel">'
      + '<div class="ttc-panel-head"><h3>Your quote list</h3><button type="button" class="ttc-close" id="ttcClose" aria-label="Close">&times;</button></div>'
      + '<button type="button" class="ttc-go" id="ttcGo">Send for quote via WhatsApp</button>'
      + '<div class="ttc-list" id="ttcList"></div>'
      + '</div>';
    document.body.appendChild(overlay);

    var modalOverlay = document.createElement('div');
    modalOverlay.className = 'ttc-modal-overlay';
    modalOverlay.id = 'ttcModalOverlay';
    modalOverlay.innerHTML = '<div class="ttc-modal">'
      + '<h3>Get your quote</h3>'
      + '<p class="sub">Confirm your details and we\'ll open WhatsApp with your items ready to send to Cor.</p>'
      + '<div class="ttc-modal-items" id="ttcModalItems"></div>'
      + '<form id="ttcForm">'
      + '<div class="ttc-fg"><label for="ttcName">Name</label><input type="text" id="ttcName" required placeholder="Your name"></div>'
      + '<div class="ttc-fg"><label for="ttcPhone">Phone (optional)</label><input type="tel" id="ttcPhone" placeholder="082 000 0000"></div>'
      + '<div class="ttc-fg"><label for="ttcCity">City/town for delivery</label><input type="text" id="ttcCity" required placeholder="e.g. George, Mossel Bay"></div>'
      + '<div class="ttc-fg"><label for="ttcDetails">Any details? (optional)</label><textarea id="ttcDetails" placeholder="Delivery area, timing, etc."></textarea></div>'
      + '<button type="submit" class="ttc-submit">Send via WhatsApp</button>'
      + '<div class="ttc-note">Opens WhatsApp with your quote request pre-filled, you just hit send.</div>'
      + '</form></div>';
    document.body.appendChild(modalOverlay);

    document.getElementById('ttcClose').addEventListener('click', closePanel);
    overlay.addEventListener('click', function(e){ if(e.target===overlay) closePanel(); });
    document.getElementById('ttcGo').addEventListener('click', openQuoteModal);
    modalOverlay.addEventListener('click', function(e){ if(e.target===modalOverlay) closeQuoteModal(); });
    document.addEventListener('keydown', function(e){
      if (e.key==='Escape'){ closeQuoteModal(); closePanel(); }
    });
    document.getElementById('ttcForm').addEventListener('submit', function(e){
      e.preventDefault();
      var cart = readCart();
      var name = document.getElementById('ttcName').value.trim();
      var phone = document.getElementById('ttcPhone').value.trim();
      var city = document.getElementById('ttcCity').value.trim();
      var details = document.getElementById('ttcDetails').value.trim();
      var lines = ["Hi, I'd like a quote:", 'Name: ' + name];
      if (phone) lines.push('Phone: ' + phone);
      lines.push('Items:');
      cart.forEach(function(it){ lines.push('- ' + it.qty + ' x ' + it.title); });
      lines.push('Delivery to: ' + city);
      if (details) lines.push('Details: ' + details);
      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank');
      writeCart([]);
      renderAll();
      closeQuoteModal();
      closePanel();
      document.getElementById('ttcForm').reset();
    });
  }

  function subtotal(cart){ return cart.reduce(function(s,it){ return s + it.price*it.qty; }, 0); }

  function renderAll(){
    var cart = readCart();
    var count = cart.reduce(function(s,it){ return s+it.qty; }, 0);
    document.querySelectorAll('.ttc-badge').forEach(function(b){ b.textContent = count; b.style.display = count>0 ? 'flex' : 'none'; });
    var goBtn = document.getElementById('ttcGo');
    if (goBtn) goBtn.disabled = cart.length===0;
    var listEl = document.getElementById('ttcList');
    if (listEl){
      if (cart.length===0){
        listEl.innerHTML = '<div class="ttc-empty">Your quote list is empty.<br>Add products to get started.</div>';
      } else {
        listEl.innerHTML = cart.map(function(it, idx){
          return '<div class="ttc-item">'
            + '<img src="'+it.img+'" alt="'+it.title+'">'
            + '<div class="ttc-item-info">'
            + '<h4>'+it.title+'</h4>'
            + '<div class="ttc-qty"><button type="button" data-act="dec" data-idx="'+idx+'">−</button><span>'+it.qty+'</span><button type="button" data-act="inc" data-idx="'+idx+'">+</button></div>'
            + '<button type="button" class="ttc-remove" data-act="rm" data-idx="'+idx+'">Remove</button>'
            + '</div></div>';
        }).join('');
      }
    }
  }

  document.addEventListener('click', function(e){
    var t = e.target;
    if (t.dataset && t.dataset.act){
      var cart = readCart();
      var idx = Number(t.dataset.idx);
      if (t.dataset.act==='inc') cart[idx].qty++;
      else if (t.dataset.act==='dec'){ cart[idx].qty--; if (cart[idx].qty<=0) cart.splice(idx,1); }
      else if (t.dataset.act==='rm') cart.splice(idx,1);
      writeCart(cart);
      renderAll();
    }
  });

  function openPanel(){ ensureUI(); renderAll(); document.getElementById('ttcOverlay').classList.add('open'); document.body.style.overflow='hidden'; }
  function closePanel(){ var o=document.getElementById('ttcOverlay'); if(o){ o.classList.remove('open'); document.body.style.overflow=''; } }
  function openQuoteModal(){
    var cart = readCart();
    if (cart.length===0) return;
    document.getElementById('ttcModalItems').innerHTML = cart.map(function(it){
      return '<div><span>'+it.qty+' &times; '+it.title+'</span></div>';
    }).join('');
    document.getElementById('ttcModalOverlay').classList.add('open');
  }
  function closeQuoteModal(){ var o=document.getElementById('ttcModalOverlay'); if(o) o.classList.remove('open'); }

  function add(product){
    ensureUI();
    var cart = readCart();
    var existing = cart.find(function(it){ return it.slug===product.slug; });
    if (existing) existing.qty++;
    else cart.push({ slug:product.slug, title:product.title, price:Number(String(product.price).replace(/,/g,'')), img:product.img, qty:1 });
    writeCart(cart);
    openPanel();
  }

  window.TTCart = { add: add, open: openPanel, init: function(){ ensureUI(); renderAll(); } };
  document.addEventListener('DOMContentLoaded', function(){ window.TTCart.init(); });
})();
