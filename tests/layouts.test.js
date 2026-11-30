(function testRunner(){
  'use strict';
  const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
  const scope={window:{}};
  vm.runInNewContext(fs.readFileSync('layouts.js','utf8'),scope,{filename:'layouts.js'});
  const lib=scope.window.LayoutStudioLibrary;
  assert.ok(lib);
  assert.equal(lib.categories.length,10);
  assert.equal(lib.forms.length,12);
  assert.equal(lib.catalog.length,50);
  assert.equal(new Set(lib.catalog.map(x=>x.id)).size,50);
  let checks=0;
  function check(items,w,h,description){
    assert.ok(items.length>0,description+' is empty');
    assert.equal(new Set(items.map(x=>x.id)).size,items.length,description+' IDs repeat');
    for(let a=0;a<items.length;a++){
      const x=items[a];
      assert.ok([x.x,x.y,x.w,x.h].every(Number.isInteger),description+' has non-integer bounds');
      assert.ok(x.x>=0&&x.y>=0&&x.w>0&&x.h>0&&x.x+x.w<=w&&x.y+x.h<=h,description+' has out-of-bounds element');
      for(let b=a+1;b<items.length;b++){
        const y=items[b],ow=Math.min(x.x+x.w,y.x+y.w)-Math.max(x.x,y.x),oh=Math.min(x.y+x.h,y.y+y.h)-Math.max(x.y,y.y);
        assert.ok(ow<=4||oh<=4,description+' overlapping '+x.type+' and '+y.type);
      }
    }
    checks++;
  }
  for(const orientation of ['horizontal','vertical'])for(let buttonCount=1;buttonCount<=12;buttonCount++){
    const item={w:orientation==='horizontal'?398:180,h:orientation==='horizontal'?48:480,orientation,buttonCount};
    const g=lib.navGeometry(item);assert.equal(g.buttons.length,buttonCount);assert.equal(g.orientation,orientation);
    for(const b of g.buttons)assert.ok(b.x>=0&&b.y>=0&&b.w>0&&b.h>0&&b.x+b.w<=item.w+1e-6&&b.y+b.h<=item.h+1e-6,'navigation exceeds bounds');
  }
  assert.equal(lib.navSettings({w:100,h:500}).orientation,'vertical');
  assert.equal(lib.navSettings({w:500,h:100,buttonCount:99}).buttonCount,12);
  const snap=(rect,refs,opts={})=>lib.smartGuides(rect,refs,{width:1280,height:720,tolerance:7,...opts});
  let g=snap({x:103,y:153,w:100,h:80},[{x:100,y:150,w:100,h:80}]);assert.equal(g.rect.x,100);assert.equal(g.rect.y,150);assert.ok(g.lines.length>=2);
  g=snap({x:303,y:203,w:100,h:80},[{x:290,y:200,w:120,h:90}]);assert.equal(g.rect.x,300);assert.equal(g.rect.y,205);
  g=snap({x:202,y:100,w:80,h:60},[{x:100,y:100,w:80,h:60},{x:300,y:100,w:80,h:60}]);assert.equal(g.rect.x,200);assert.equal(g.distances.length,2);assert.ok(g.distances.every(d=>d.value===20));
  g=snap({x:301,y:100,w:80,h:60},[{x:100,y:100,w:80,h:60},{x:200,y:100,w:80,h:60}]);assert.equal(g.rect.x,300);assert.equal(g.distances.length,2);
  g=snap({x:200,y:200,w:123,h:77},[{x:400,y:100,w:120,h:80}],{resize:true});assert.equal(g.rect.w,120);assert.equal(g.rect.h,80);assert.equal(g.matches.length,2);
  g=snap({x:317,y:211,w:100,h:80},[],{grid:true});assert.equal(g.rect.x,320);assert.equal(g.rect.y,208);
  g=snap({x:103,y:153,w:100,h:80},[{x:100,y:150,w:100,h:80}],{enabled:false,grid:false});assert.equal(g.rect.x,100);assert.ok(g.lines.length>=4,'Guides cannot be disabled');
  g=snap({x:1179,y:640,w:100,h:80},[],{grid:true});assert.ok(g.rect.x+g.rect.w<=1280&&g.rect.y+g.rect.h<=720);
  g=snap({x:250,y:103,w:120,h:80},[{x:100,y:100,w:120,h:80}]);
  assert.equal(g.rect.y,100);assert.ok(g.lines.some(l=>l.axis==='y'&&l.pos===100));assert.ok(g.lines.some(l=>l.axis==='y'&&l.pos===180),'Missing bottom guide');
  g=snap({x:103,y:250,w:120,h:80},[{x:100,y:100,w:120,h:80}]);
  assert.equal(g.rect.x,100);assert.ok(g.lines.some(l=>l.axis==='x'&&l.pos===100));assert.ok(g.lines.some(l=>l.axis==='x'&&l.pos===220),'Missing right guide');
  g=snap({x:250,y:100,w:120,h:77},[{x:100,y:100,w:120,h:80}],{resize:true});
  assert.equal(g.rect.h,80);assert.ok(g.lines.some(l=>l.axis==='y'&&l.pos===100));assert.ok(g.lines.some(l=>l.axis==='y'&&l.pos===180),'Missing bottom guide on resize');
  const signatures=new Set();
  assert.equal(lib.layoutCategories.length,8);
  assert.equal(Object.keys(lib.palettes).length,12);
  assert.equal(new Set(Object.values(lib.palettes).map(p=>p.bg+'|'+p.card+'|'+p.accent)).size,12);
  for(const [id,p] of Object.entries(lib.palettes)){assert.equal(p.series.length,7,id+' series count');assert.ok([p.bg,p.card,p.border,p.text,p.muted,p.accent,p.glow,...p.series].every(v=>/^#[0-9a-f]{6}$/i.test(v)),id+' invalid palette');}
  assert.equal(lib.catalog.filter(x=>x.mobile||x.category==='Mobile').length,0);
  assert.ok(lib.catalog.some(x=>x.id==='retail-executive-overview'));
  for(const entry of lib.catalog){
    const w=1280,h=720;
    const items=lib.createLayout(entry,w,h);
    check(items,w,h,entry.id);
    for(const i of items.filter(i=>i.type==='kpi'||i.type==='slicer')){const m=lib.cardMetrics(i);if(i.type==='kpi'){assert.ok(m.titleH+m.gap+m.valueH+(m.hasNote?m.gap+m.noteH:0)<=m.innerH,entry.id+' KPI content exceeds card height');}else{assert.ok(m.titleH+m.gap+m.pillH<=m.innerH,entry.id+' slicer content exceeds card height');}}
    const sig=[w,h,items.filter(i=>!['title','label','divider'].includes(i.type)).map(i=>[i.x,i.y,i.w,i.h].join(':')).sort().join('|')].join('/');
    assert.ok(!signatures.has(sig),entry.id+' repeats another composition (ignoring colors, content and visual type)');signatures.add(sig);
    for(const sector of lib.categories){const variant=lib.resolveRecord(entry,sector.id,'arctic');const variantItems=lib.createLayout(variant,w,h);assert.equal(variantItems.map(i=>[i.type,i.x,i.y,i.w,i.h].join(':')).join('|'),items.map(i=>[i.type,i.x,i.y,i.w,i.h].join(':')).join('|'),entry.id+' sector changed geometry');}
    assert.ok(lib.thumbnail(entry).includes('<svg'),entry.id+' missing thumbnail');
    for(const [theme,p] of Object.entries(lib.palettes)){const themed=lib.resolveRecord(entry,'default',theme);assert.equal(themed.theme,theme);assert.ok(lib.thumbnail(themed).includes(p.bg));}
    check(lib.createLayout(entry,1920,1080),1920,1080,entry.id+' FHD');
  }
  assert.equal(signatures.size,50,'Exactly 50 distinct geometries required');
  for(const category of lib.categories)for(const kpis of [2,3,4,6])for(const charts of [1,2,3])for(const navigation of ['top','side']){
    const name=category.id+' K'+kpis+' C'+charts+' '+navigation;
    const items=lib.quickBuild({category:category.id,kpis,charts,navigation,width:1280,height:720});
    assert.equal(items.filter(i=>i.type==='kpi').length,kpis,name+' KPI count');
    assert.equal(items.filter(i=>['bar','line','donut'].includes(i.type)).length,charts,name+' chart count');
    check(items,1280,720,name);
  }
  const index=fs.readFileSync('index.html','utf8');
  for(const file of ['app.js','layouts.js','styles.css','gallery.css']){
    assert.ok(index.includes('./'+file),file+' missing HTML reference');
    assert.ok(fs.existsSync(file),file+' missing on disk');
  }
  for(const id of ['layoutBackdrop','galleryGrid','galleryCategories','gallerySearch','quickGenerateBtn','galleryOpenBtn','sidebarGalleryBtn','gallerySector','galleryTheme','fullscreenBtn','fitBtn']){
    assert.ok(index.includes('id="'+id+'"'),id+' missing from UI');
  }
  console.log('PASS: 50 layouts, 50 unique compositions, 8 layout categories, 10 business sectors, '+checks+' layout/overlap checks, quick-builder combinations and UI assets');
})();
