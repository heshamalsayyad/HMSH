// Common functions for local-store demo
const STORAGE_PRODUCTS = 'hisham_products_v1';
const STORAGE_ORDERS = 'hisham_orders_v1';
const STORAGE_CART = 'hisham_cart_v1';
const STORAGE_USERS = 'hisham_users_v1';
const STORAGE_SESSION = 'hisham_session_v1';

function loadProducts(){ const raw = localStorage.getItem(STORAGE_PRODUCTS); if(!raw){ const d = [ {id:'p1',name:'هاتف سامسونج جالكسي S22',desc:'هاتف مميز - 256 جيجا',price:2499,stock:5, imgs:['https://picsum.photos/id/1011/800/800','https://picsum.photos/id/1012/800/800'] , reviews:[{name:'أحمد',text:'منتج ممتاز',rate:5}]}, {id:'p2',name:'لابتوب ديل XPS 15',desc:'قوي للأعمال',price:5299,stock:3, imgs:['https://picsum.photos/id/1005/800/800'], reviews:[{name:'سارة',text:'جودة عالية',rate:4}]}, {id:'p3',name:'سماعات ايربودز برو',desc:'نقاء صوت عالي',price:1199,stock:10, imgs:['https://picsum.photos/id/1003/800/800'], reviews:[]}, {id:'p4',name:'ساعة ابل الذكية',desc:'مراقبة صحية ومزايا ذكية',price:1899,stock:6, imgs:['https://picsum.photos/id/1001/800/800'], reviews:[]} ]; localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(d)); return d; } try{ return JSON.parse(raw);}catch(e){ localStorage.removeItem(STORAGE_PRODUCTS); return loadProducts(); } }
function saveProducts(arr){ localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(arr)); }
function loadCart(){ try{ return JSON.parse(localStorage.getItem(STORAGE_CART)||'[]'); }catch(e){ return []; } }
function saveCart(c){ localStorage.setItem(STORAGE_CART, JSON.stringify(c)); }
function loadOrders(){ try{ return JSON.parse(localStorage.getItem(STORAGE_ORDERS)||'[]'); }catch(e){ return []; } }
function saveOrders(o){ localStorage.setItem(STORAGE_ORDERS, JSON.stringify(o)); }
function loadUsers(){ try{ return JSON.parse(localStorage.getItem(STORAGE_USERS)||'[]'); }catch(e){ return []; } }
function saveUsers(u){ localStorage.setItem(STORAGE_USERS, JSON.stringify(u)); }
function currentSession(){ try{ return JSON.parse(localStorage.getItem(STORAGE_SESSION)||'null'); }catch(e){ return null; } }
function setSession(user){ localStorage.setItem(STORAGE_SESSION, JSON.stringify(user)); }
function clearSession(){ localStorage.removeItem(STORAGE_SESSION); }

function findProductById(id){ const p = loadProducts().find(x=>x.id===id); return p; }

function formatPrice(n){ return n.toLocaleString('en-US') + ' ر.س'; }

// Simple simulated payments
function simulatePayment(method, details){ // method: 'apple','card','bank'
    return new Promise((res)=>{
        console.log('simulate', method, details);
        setTimeout(()=> res({ok:true, tx:'TX'+Date.now()}), 1200);
    });
}
