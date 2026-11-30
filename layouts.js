(function layoutLibrary() {
  'use strict';
  const sectors = [
    ['Executive','Executive Performance','LEADERSHIP INTELLIGENCE','Net Revenue|$8.45M','Goal Attainment|94.6%','Operating Margin|24.8%','YoY Growth|+18.4%','Strategic KPIs|32','Active Regions|12','Division Performance','Executive Trend','Strategy Mix','Board Scorecard'],
    ['Sales','Sales Command Center','COMMERCIAL INTELLIGENCE','Gross Sales|$4.82M','Units Sold|242K','Sales Growth|+14.2%','Active Accounts|1,840','Conversion Rate|21.3%','Average Deal|$12.8K','Monthly Revenue','Sales Momentum','Product Mix','Top Customers'],
    ['Finance','Financial Intelligence','FINANCE & PROFITABILITY','Net Profit|$2.15M','Operating Costs|$1.28M','Profit Margin|29.2%','Cash Flow|$840K','Budget Used|76%','Variance|-4.2%','P&L Breakdown','Cash Flow Trend','Cost Distribution','Budget vs Actual'],
    ['HR','People Analytics','TALENT & PERFORMANCE','Headcount|2,480','Retention Rate|94.2%','Engagement|87.5%','New Hires|214','Avg. Score|4.36','Training Hours|8.4K','Headcount by Team','Performance Trend','Workforce Mix','Talent Pipeline'],
    ['Operations','Operations Command','OPERATIONAL EXCELLENCE','Orders Processed|18.4K','On-Time Rate|97.1%','Efficiency|91.8%','Open Tickets|246','Cycle Time|4.2d','Quality Score|98.4%','Throughput by Site','Process Trend','Issue Distribution','Workflow Detail'],
    ['Marketing','Marketing Performance','GROWTH & ACQUISITION','Campaign Spend|$425K','ROAS|4.8×','Leads Generated|8,240','Conversion|6.9%','Reach|1.2M','CAC|$41','Channel Performance','Campaign Trend','Channel Mix','Lead Funnel'],
    ['Healthcare','Healthcare Insights','CLINICAL & MEDICAL DATA','Patients Served|42.8K','Service Quality|96.3%','Appointments|8,420','Response Rate|89.4%','Avg. Wait|12 min','Active Clinics|32','Care by Facility','Visit Trend','Service Mix','Care Quality'],
    ['Retail','Retail Intelligence','RETAIL & CATEGORY DATA','Store Revenue|$6.14M','Transactions|94.2K','Basket Size|$65.2','Same-Store Growth|+9.1%','Active Stores|84','Inventory Turns|6.4×','Revenue by Store','Daily Trend','Category Share','Store Ranking'],
    ['Customers','Customer 360','CUSTOMER EXPERIENCE','Active Customers|28.4K','Satisfaction|92%','Lifetime Value|$3.2K','Churn Rate|2.8%','NPS Score|+68','New Customers|1.9K','Segment Value','Customer Trend','Segment Mix','Accounts Detail'],
    ['Projects','Portfolio Intelligence','PROJECTS & DELIVERY','Active Projects|48','On Track|86%','Total Budget|$12.5M','Milestones|254','At Risk|6','Completion|72.8%','Projects by Stage','Delivery Trend','Portfolio Mix','Milestone Status']
  ].map((data,index)=>({id:data[0],index,subject:data[1],tagline:data[2],kpis:data.slice(3,9).map(v=>v.split('|')),charts:data.slice(9,13)}));
  const forms=[
    ['overview','Classic Overview','Balanced','Three KPIs, two focused charts'],
    ['navigation','Sidebar Command','Balanced','A navigation rail and a trend'],
    ['scorecard','KPI Scorecard','Detailed','Six metrics in a smart grid'],
    ['spotlight','Hero Spotlight','Simple','A statement metric and insights'],
    ['analytics','Analytics Deep Dive','Balanced','Trends and supporting visuals'],
    ['matrix','Insight Matrix','Detailed','An analytical four-panel canvas'],
    ['ribbon','Performance Ribbon','Balanced','Visuals above a ribbon of KPI cards'],
    ['threecol','Three-Column Studio','Detailed','Metrics, trends and tabular detail'],
    ['compare','Comparison Board','Balanced','Side-by-side trends with summary KPIs'],
    ['pulse','Signal Monitor','Balanced','One big trend, four performance signals'],
    ['control','Control Room','Detailed','A side rail with strong visual panels'],
    ['minimal','Editorial Focus','Simple','Minimal framing, maximum focus']
  ];
  const layoutCategories=["Executive","Analytical","Operational","KPI Scorecards","Comparison","Table-Centric","Financial","Modern & Creative"];
  const legacyForms=[["overview","Executive",0,"arctic"],["navigation","Operational",4,"midnight"],["scorecard","KPI Scorecards",0,"arctic"],["spotlight","Executive",0,"midnight"],["analytics","Analytical",1,"arctic"],["matrix","Analytical",1,"ocean"],["ribbon","KPI Scorecards",1,"ocean"],["threecol","Table-Centric",8,"arctic"],["compare","Comparison",1,"midnight"],["pulse","KPI Scorecards",4,"arctic"],["control","Operational",4,"ocean"],["minimal","Modern & Creative",0,"arctic"]];
  const compositions=[["executive-brief","Executive Brief","Executive",0,"arctic","Two headline metrics, trend, mix and scorecard","k 0 0 6 3;k 6 0 6 3;l 0 3 8 5;d 8 3 4 5;t 0 8 12 4"],["strategy-cascade","Strategy Cascade","Executive",0,"navy","Lead KPI with cascading strategic indicators","k 0 0 5 6;k 5 0 7 3;k 5 3 7 3;b 0 6 4 6;l 4 6 8 6"],["board-pulse","Board Pulse","Executive",0,"graphite","Four metrics, a central trend and supporting evidence","k 0 0 3 3;k 3 0 3 3;k 6 0 3 3;k 9 0 3 3;l 0 3 12 4;b 0 7 5 5;t 5 7 7 5"],["trend-lab","Trend Lab","Analytical",1,"arctic","Wide time-series with three diagnostic panels","l 0 0 12 7;b 0 7 4 5;l 4 7 4 5;d 8 7 4 5"],["driver-tree","Driver Analysis","Analytical",1,"midnight","Large driver chart with a ranked breakdown","k 0 0 4 3;k 4 0 4 3;k 8 0 4 3;b 0 3 7 9;t 7 3 5 5;d 7 8 5 4"],["detail-lens","Detail Lens","Analytical",8,"slate","Filters, overview and a detailed evidence table","s 0 0 3 3;s 0 3 3 3;s 0 6 3 6;l 3 0 9 5;b 3 5 4 7;t 7 5 5 7"],["small-multiples","Small Multiples","Analytical",1,"plum","Six evenly sized analytical panels","l 0 0 4 6;l 4 0 4 6;l 8 0 4 6;b 0 6 4 6;b 4 6 4 6;b 8 6 4 6"],["distribution-lab","Distribution Lab","Analytical",8,"sage","Large distribution plus two segment views","d 0 0 6 8;b 6 0 6 4;b 6 4 6 4;t 0 8 12 4"],["drilldown-workbench","Drilldown Workbench","Analytical",1,"midnight","Summary trend with layered breakdowns and detail","l 0 0 7 5;k 7 0 5 3;k 7 3 5 2;b 0 5 5 7;t 5 5 7 7"],["shift-monitor","Shift Monitor","Operational",4,"ocean","Status metrics on the left, queue and throughput on the right","k 0 0 3 3;k 0 3 3 3;k 0 6 3 3;k 0 9 3 3;t 3 0 9 7;l 3 7 9 5"],["service-queue","Service Queue","Operational",6,"linen","Dominant work queue with service metrics","k 0 0 6 3;k 6 0 6 3;t 0 3 8 9;b 8 3 4 5;d 8 8 4 4"],["capacity-planner","Capacity Planner","Operational",4,"forest","Capacity and utilization with a planning table","b 0 0 8 6;k 8 0 4 3;k 8 3 4 3;t 0 6 12 6"],["incident-board","Incident Board","Operational",4,"ocean","Incident queue, severity and trend with right-hand filters","t 0 0 8 8;s 8 0 4 2;k 8 2 4 3;d 8 5 4 7;l 0 8 8 4"],["metric-wall","Metric Wall","KPI Scorecards",0,"graphite","Twelve equal KPI cards for a dense scorecard","k 0 0 3 4;k 3 0 3 4;k 6 0 3 4;k 9 0 3 4;k 0 4 3 4;k 3 4 3 4;k 6 4 3 4;k 9 4 3 4;k 0 8 3 4;k 3 8 3 4;k 6 8 3 4;k 9 8 3 4"],["north-star","North Star Metrics","KPI Scorecards",0,"rose","Central headline KPI with supporting metric columns","k 0 0 3 4;k 0 4 3 4;k 3 0 6 8;k 9 0 3 4;k 9 4 3 4;l 0 8 12 4"],["period-duel","Period Duel","Comparison",1,"arctic","Two equivalent columns with independent period filters","s 0 0 6 2;s 6 0 6 2;k 0 2 6 3;k 6 2 6 3;l 0 5 6 7;l 6 5 6 7"],["segment-faceoff","Segment Faceoff","Comparison",8,"midnight","Three segment columns with matched KPI and chart","k 0 0 4 3;k 4 0 4 3;k 8 0 4 3;b 0 3 4 9;b 4 3 4 9;b 8 3 4 9"],["actual-vs-target","Actual vs Target","Comparison",1,"ocean","Target and actual metrics with variance and detail","k 0 0 4 3;k 4 0 4 3;k 8 0 4 3;b 0 3 12 5;t 0 8 12 4"],["benchmark-panel","Benchmark Panel","Comparison",4,"slate","Two tall benchmark charts flanking a scorecard","b 0 0 4 12;k 4 0 4 3;k 4 3 4 3;t 4 6 4 6;b 8 0 4 12"],["transaction-ledger","Transaction Ledger","Table-Centric",2,"arctic","Full-width detailed ledger with compact filters","s 0 0 4 2;s 4 0 4 2;s 8 0 4 2;t 0 2 12 10"],["account-explorer","Account Explorer","Table-Centric",8,"navy","Wide account list with right-side insights","t 0 0 8 12;k 8 0 4 4;l 8 4 4 4;d 8 8 4 4"],["master-detail","Master & Detail","Table-Centric",9,"ocean","Two linked tables with a focused detail panel","t 0 0 5 8;t 5 0 7 8;k 0 8 4 4;b 4 8 8 4"],["ranking-desk","Ranking Desk","Table-Centric",1,"sand","Leaderboard and ranked chart beneath metric strip","k 0 0 3 3;k 3 0 3 3;k 6 0 3 3;k 9 0 3 3;t 0 3 7 9;b 7 3 5 9"],["profit-bridge","Profit Bridge","Financial",2,"linen","Profit KPIs and a bridge-sized financial analysis panel","k 0 0 4 3;k 4 0 4 3;k 8 0 4 3;b 0 3 8 6;t 8 3 4 9;l 0 9 8 3"],["cashflow-desk","Cash Flow Desk","Financial",2,"midnight","Cash trend, liquidity metrics and cash movement detail","l 0 0 12 5;k 0 5 3 3;k 3 5 3 3;t 6 5 6 7;b 0 8 6 4"],["budget-control","Budget Control","Financial",2,"ocean","Budget filters, utilization and variance detail","s 0 0 3 2;k 0 2 3 5;k 0 7 3 5;b 3 0 9 6;t 3 6 9 6"],["balance-sheet","Balance Sheet","Financial",2,"arctic","Balanced financial statement columns and summary","t 0 0 6 9;t 6 0 6 9;k 0 9 6 3;k 6 9 6 3"],["expense-anatomy","Expense Anatomy","Financial",2,"forest","Expense breakdown and supporting category detail","d 0 0 5 7;b 5 0 7 7;k 0 7 5 5;t 5 7 7 5"],["asymmetric-bento","Asymmetric Bento","Modern & Creative",5,"rose","Editorial bento grid with varied panel sizes","k 0 0 4 5;l 4 0 8 5;d 0 5 4 7;k 4 5 4 3;b 8 5 4 7;t 4 8 4 4"],["cinematic-strip","Cinematic Strip","Modern & Creative",5,"plum","Panoramic trend framed by a vertical metric stack","l 0 0 9 8;k 9 0 3 4;k 9 4 3 4;d 0 8 4 4;b 4 8 8 4"],["editorial-columns","Editorial Columns","Modern & Creative",0,"linen","Hero chart with an editorial side column","b 0 0 7 12;k 7 0 5 4;d 7 4 5 4;l 7 8 5 4"],["gallery-grid","Gallery Grid","Modern & Creative",5,"sage","Large lead panel and two stacked smaller columns","d 0 0 6 12;l 6 0 3 6;b 9 0 3 6;k 6 6 6 3;t 6 9 6 3"],["filter-command","Filter Command Center","Analytical",1,"arctic","Full-width filter ribbon, large trend and detailed comparison","s 0 0 4 2;s 4 0 4 2;s 8 0 4 2;l 0 2 8 6;b 8 2 4 6;t 0 8 12 4"],["territory-portfolio","Territory Portfolio","Operational",1,"ocean","Territory performance with a wide ranking and four summary signals","b 0 0 7 12;k 7 0 5 3;k 7 3 5 3;k 7 6 5 3;k 7 9 5 3"],["metric-pyramid","Metric Pyramid","KPI Scorecards",0,"arctic","Single headline metric above three indicators and four supporting metrics","k 0 0 12 4;k 0 4 4 4;k 4 4 4 4;k 8 4 4 4;k 0 8 3 4;k 3 8 3 4;k 6 8 3 4;k 9 8 3 4"],["dual-ledger","Dual Ledger","Financial",2,"midnight","Central financial trend with independent left and right statements","t 0 0 3 12;k 3 0 6 3;l 3 3 6 6;k 3 9 6 3;t 9 0 3 12"],["panorama","Panorama","Modern & Creative",5,"sand","Panoramic insight with asymmetric metric and chart band","l 0 0 12 6;k 0 6 2 6;d 2 6 4 6;b 6 6 6 6"]];
  const catalog=legacyForms.map(([form,category,sectorIndex,theme])=>{
    const f=forms.find(x=>x[0]===form);
    return {id:form,name:f[1],shortName:f[1],description:f[3],category,sectorIndex,form,density:f[2],theme,featured:form==='overview'||form==='analytics'};
  });
  catalog.unshift({id:'retail-executive-overview',name:'Retail Executive Overview',shortName:'Retail Executive Overview',description:'Six KPIs, left filters, five analytical panels',category:'Executive',sectorIndex:7,form:'retail-executive',density:'Detailed',theme:'arctic',featured:true});
  for(const [id,name,category,sectorIndex,theme,description,raw] of compositions){
    const cells=raw.split(';').map(cell=>{const [type,...bounds]=cell.split(' ');return [type,...bounds.map(Number)];});
    catalog.push({id,name,shortName:name,description,category,sectorIndex,form:id,density:cells.length>7?'Detailed':cells.length<5?'Simple':'Balanced',theme,cells,featured:['asymmetric-bento','trend-lab','filter-command'].includes(id)});
  }
  const resolveRecord=(record,sector,theme)=>({...record,sectorIndex:sectors.find(s=>s.id===sector)?.index??record.sectorIndex,theme:Object.prototype.hasOwnProperty.call(palettes,theme)?theme:record.theme});
  const migrateId=id=>catalog.some(r=>r.id===id)?id:legacyForms.find(([form])=>sectors.some(s=>id===s.id.toLowerCase()+'-'+form))?.[0]||id;
  const palettes={
  "midnight": {
    "name": "Midnight Teal",
    "desc": "Executive · Premium",
    "bg": "#0b1426",
    "card": "#15263d",
    "border": "#29405a",
    "text": "#f1f9ff",
    "muted": "#92adc0",
    "accent": "#099999",
    "glow": "#087c8c",
    "series": [
      "#3f8bc1",
      "#8a6fd7",
      "#e7aa5f",
      "#36aa8a",
      "#e57d89",
      "#6f9fbc",
      "#c5a4e7"
    ]
  },
  "ocean": {
    "name": "Ocean Intelligence",
    "desc": "Deep teal · Editorial",
    "bg": "#08252c",
    "card": "#103b43",
    "border": "#28575e",
    "text": "#f2ffff",
    "muted": "#9ac3c8",
    "accent": "#27bfae",
    "glow": "#17b9a3",
    "series": [
      "#76b8d4",
      "#e4b87d",
      "#8f9ec7",
      "#6dbb9c",
      "#dc929c",
      "#a2c9bd",
      "#c6b2df"
    ]
  },
  "arctic": {
    "name": "Arctic Canvas",
    "desc": "Light · Minimal",
    "bg": "#f0f5f9",
    "card": "#ffffff",
    "border": "#d5e3e9",
    "text": "#1b3444",
    "muted": "#637f8d",
    "accent": "#099999",
    "glow": "#a4ddd8",
    "series": [
      "#4679aa",
      "#866ab0",
      "#be8946",
      "#548d69",
      "#bf6876",
      "#7491a7",
      "#a49bca"
    ]
  },
  "linen": {
    "name": "Warm Linen",
    "desc": "Light · Editorial",
    "bg": "#f3efe7",
    "card": "#fffdf8",
    "border": "#ded4c4",
    "text": "#39332a",
    "muted": "#766858",
    "accent": "#9b7346",
    "glow": "#d5bb97",
    "series": [
      "#527e79",
      "#a66a61",
      "#777fa2",
      "#7f9064",
      "#b39159",
      "#85827b",
      "#a285aa"
    ]
  },
  "graphite": {
    "name": "Graphite",
    "desc": "Dark · Monochrome",
    "bg": "#16191e",
    "card": "#22272e",
    "border": "#3a414b",
    "text": "#f4f5f6",
    "muted": "#aab1bc",
    "accent": "#a0adbd",
    "glow": "#697889",
    "series": [
      "#d1b28a",
      "#77a9a6",
      "#8b9fcb",
      "#bb8fa4",
      "#a4b58c",
      "#d69a80",
      "#b6b9bd"
    ]
  },
  "sage": {
    "name": "Sage Studio",
    "desc": "Light · Organic",
    "bg": "#edf1eb",
    "card": "#fbfdf9",
    "border": "#d5dfd2",
    "text": "#293d35",
    "muted": "#61756a",
    "accent": "#527d65",
    "glow": "#b4ccae",
    "series": [
      "#698c9e",
      "#a77e56",
      "#9180a5",
      "#ad706f",
      "#849d53",
      "#647d77",
      "#c0a06f"
    ]
  },
  "navy": {
    "name": "Cobalt Executive",
    "desc": "Dark · Corporate",
    "bg": "#101c35",
    "card": "#1b2c49",
    "border": "#33476a",
    "text": "#edf3ff",
    "muted": "#a1b2d0",
    "accent": "#7a9cf2",
    "glow": "#4569bd",
    "series": [
      "#68c6b2",
      "#d2ae72",
      "#a993df",
      "#df95a7",
      "#93b9e2",
      "#b4c88c",
      "#b6a8cc"
    ]
  },
  "plum": {
    "name": "Plum Atelier",
    "desc": "Dark · Refined",
    "bg": "#251d2d",
    "card": "#35283e",
    "border": "#51405b",
    "text": "#f6edf8",
    "muted": "#c1a9c6",
    "accent": "#bf9ad7",
    "glow": "#80519c",
    "series": [
      "#79bdb4",
      "#e0b284",
      "#9baee2",
      "#d58fa0",
      "#a7bd90",
      "#c4b6a6",
      "#9b9ebc"
    ]
  },
  "sand": {
    "name": "Desert Sand",
    "desc": "Light · Warm",
    "bg": "#f5eee5",
    "card": "#fffaf3",
    "border": "#e5d4c0",
    "text": "#41352c",
    "muted": "#806e60",
    "accent": "#b06f4b",
    "glow": "#dbad8d",
    "series": [
      "#5d8c87",
      "#9b824c",
      "#7d83a7",
      "#ae707b",
      "#839361",
      "#718b9c",
      "#a48b9e"
    ]
  },
  "slate": {
    "name": "Slate Blue",
    "desc": "Light · Corporate",
    "bg": "#e9eef5",
    "card": "#fbfdff",
    "border": "#cfd9e6",
    "text": "#26364c",
    "muted": "#5d7087",
    "accent": "#52749e",
    "glow": "#aec3db",
    "series": [
      "#369388",
      "#a77f50",
      "#8672a8",
      "#bb6875",
      "#779259",
      "#8394ac",
      "#ad8cba"
    ]
  },
  "forest": {
    "name": "Forest Reserve",
    "desc": "Dark · Natural",
    "bg": "#14251f",
    "card": "#21382e",
    "border": "#385346",
    "text": "#eff6ed",
    "muted": "#a4bcae",
    "accent": "#85b397",
    "glow": "#4d8166",
    "series": [
      "#d2b17e",
      "#83b5c5",
      "#b8a5d6",
      "#d2908a",
      "#b9c98b",
      "#8d9fba",
      "#b1b7a4"
    ]
  },
  "rose": {
    "name": "Dusty Rose",
    "desc": "Light · Soft",
    "bg": "#f4edf0",
    "card": "#fffafd",
    "border": "#e5d4de",
    "text": "#493644",
    "muted": "#806879",
    "accent": "#a66686",
    "glow": "#d8acc4",
    "series": [
      "#668d8d",
      "#a98856",
      "#798bb6",
      "#a87868",
      "#829a74",
      "#a997b4",
      "#768c9b"
    ]
  }
};
  function build(record) {
    const data=sectors[record.sectorIndex]||sectors[0],out=[];
    const add=(type,x,y,w,h,title='',value='',note='')=>out.push({type,x,y,w,h,title,value,note});
    const header=(x=44,w=760)=>{add('title',x,35,w,57,data.subject);add('label',x+6,98,w,25,data.tagline+'  /  FY 2026');};
    const kpi=(n,x,y,w,h)=>{const [title,value]=data.kpis[n%6];add('kpi',x,y,w,h,title,value,['+12.8%','+8.4%','+3.2%','+5.6%','+11.7%','+2.5%'][n%6]);};
    const chart=(type,n,x,y,w,h)=>add(type,x,y,w,h,data.charts[n%4]);
    const footer=(x=44,w=1190)=>{add('divider',x,679,w,4);add('label',x,688,Math.min(700,w),18,'X ACADEMY  /  BUSINESS INTELLIGENCE');};
    if(record.cells){
      const W=1280,H=720,columns=12;
      const margin=32,gap=12,top=116,bottom=688;
      const dx=(W-2*margin+gap)/columns,dy=(bottom-top+gap)/12;
      add('title',margin,20,W-2*margin,55,data.subject);
      add('label',margin+5,82,W-2*margin-5,23,data.tagline+' / '+record.name.toUpperCase());
      const types={k:'kpi',l:'line',b:'bar',d:'donut',t:'table',s:'slicer'};
      let ki=0,ci=0,si=0;
      for(const [code,col,row,span,rows] of record.cells){
        const x=Math.round(margin+col*dx),y=Math.round(top+row*dy);
        const w=Math.round(margin+(col+span)*dx-gap)-x,h=Math.round(top+(row+rows)*dy-gap)-y;
        if(code==='k'){
          const metric=data.kpis[ki%6],extra=['Prior Period','Target','Variance','YTD Progress','Forecast','Remaining'][ki-6];
          add('kpi',x,y,w,h,ki<6?metric[0]:extra,ki<6?metric[1]:['$3.54M','$5M','+8.2%','76%','$5.4M','24%'][ki-6],ki<6?'+12.8%':'Illustrative');ki++;
        }else if(code==='s')add('slicer',x,y,w,h,['Period','Region','Category','Segment'][si++%4]);
        else {const name=data.charts[ci%4]+(ci>=4?' / '+(ci+1):'');add(types[code],x,y,w,h,name);ci++;}
      }
      return out;
    }
    switch(record.form){
      case 'retail-executive': {
        add('label',18,10,690,22,data.id.toUpperCase()+' / EXECUTIVE OVERVIEW');
        add('title',18,34,720,48,data.subject);
        add('label',23,83,720,23,data.id==='Retail'?'Sales, margin and stock at a glance':data.tagline);
        add('nav',1000,38,260,38,'Report controls');
        add('label',18,119,164,27,'Refine the view');
        add('slicer',18,151,164,105,'Year');
        add('slicer',18,268,164,150,'Region');
        add('slicer',18,430,164,230,'Category');
        const metrics=data.id==='Retail'?[['Revenue','$4.2M'],['Revenue YoY %','19.5%'],['Gross Margin %','33.6%'],['Orders','32.7K'],['Average Order Value','$127.98'],['Online Share %','29.0%']]:data.kpis;
        metrics.forEach(([title,value],i)=>add('kpi',202+i*177,119,165,130,title,value,''));
        add('line',202,266,666,216,data.id==='Retail'?'Revenue performance':data.charts[1]);
        add('donut',884,266,368,216,data.id==='Retail'?'Revenue by Category':data.charts[2]);
        add('bar',202,500,340,194,data.id==='Retail'?'Revenue by Region':data.charts[0]);
        add('bar',558,500,340,194,data.id==='Retail'?'Revenue by Channel':data.charts[1]);
        add('bar',914,500,338,194,data.id==='Retail'?'Stock Cover Weeks':data.charts[3]);
        break;
      }
      case 'overview':
        header();add('nav',845,46,388,46);
        for(let i=0;i<3;i++)kpi(i,44+i*407,146,378,131);
        chart('bar',0,44,307,749,339);chart('donut',2,822,307,412,339);footer();break;
      case 'navigation':
        add('nav',42,35,192,610);header(266,730);
        for(let i=0;i<4;i++)kpi(i,266+(i%2)*487,152+Math.floor(i/2)*147,457,124);
        chart('line',1,266,464,946,181);footer(266,946);break;
      case 'scorecard':
        header();add('slicer',852,45,380,79,'Period Filters');
        for(let i=0;i<6;i++)kpi(i,44+(i%3)*407,148+Math.floor(i/3)*136,378,111);
        chart('line',1,44,443,757,204);chart('donut',2,829,443,404,204);footer();break;
      case 'spotlight':
        header(44,840);add('slicer',902,42,332,86,'Reporting Period');
        kpi(0,44,155,393,339);kpi(1,44,520,393,126);
        chart('line',1,463,155,771,247);chart('bar',0,463,426,771,220);footer();break;
      case 'analytics':
        header();add('nav',841,47,393,45);
        chart('line',1,44,148,805,316);kpi(0,876,148,358,149);kpi(2,876,316,358,148);
        chart('bar',0,44,485,572,163);chart('donut',2,642,485,592,163);footer();break;
      case 'matrix':
        header();add('slicer',859,39,375,94,'Reporting Period');
        for(let i=0;i<4;i++)kpi(i,44+i*307,153,282,118);
        chart('bar',0,44,298,573,161);chart('line',1,644,298,590,161);
        chart('table',3,44,485,573,160);chart('donut',2,644,485,590,160);footer();break;
      case 'ribbon':
        header();add('nav',845,46,388,46);
        chart('bar',0,44,145,722,306);chart('donut',2,791,145,443,306);
        for(let i=0;i<4;i++)kpi(i,44+i*307,479,283,166);
        footer();break;
      case 'threecol':
        header();add('slicer',908,42,326,87,'Period / Region');
        kpi(0,44,151,279,145);kpi(1,44,322,279,145);kpi(2,44,493,279,152);
        chart('line',1,348,151,557,494);chart('table',3,930,151,304,494);
        footer();break;
      case 'compare':
        header();add('nav',846,46,388,46);
        kpi(0,44,147,574,131);kpi(1,641,147,593,131);
        chart('bar',0,44,310,574,337);chart('line',1,641,310,593,337);
        footer();break;
      case 'pulse':
        header();add('slicer',873,43,360,86,'Slicer / Period');
        chart('line',1,44,146,1190,270);
        for(let i=0;i<4;i++)kpi(i,44+i*307,442,282,204);
        footer();break;
      case 'control':
        add('nav',44,38,181,606);header(251,725);
        chart('bar',0,251,152,459,294);chart('donut',2,731,152,479,294);
        for(let i=0;i<3;i++)kpi(i,251+i*329,471,306,173);
        footer(251,959);break;
      case 'minimal':
        header(44,800);add('nav',858,46,376,46);
        kpi(0,44,168,554,479);
        chart('donut',2,625,168,609,220);
        chart('bar',0,625,413,609,234);
        footer();break;
    }
    return out;
  }
  function scale(nodes,width=1280,height=720,prefix='lib',baseW=1280,baseH=720) {
    const sx=width/baseW,sy=height/baseH;
    return nodes.map((n,index)=>({id:`${prefix}-${index}-${Math.random().toString(36).slice(2,8)}`,type:n.type,
      x:Math.round(n.x*sx),y:Math.round(n.y*sy),w:Math.max(24,Math.round(n.w*sx)),h:Math.max(5,Math.round(n.h*sy)),
      title:n.title,value:n.value,note:n.note}));
  }
  function createLayout(record,width,height){if(!record)throw Error('Unknown layout');return scale(build(record),width??1280,height??720,record.id,1280,720);}
  function quickBuild(options={}) {
    const data=sectors.find(s=>s.id===options.category)||sectors[1];
    const kpis=[2,3,4,6].includes(+options.kpis)?+options.kpis:3,charts=[1,2,3].includes(+options.charts)?+options.charts:2;
    const side=options.navigation==='side',left=side?253:44,right=1234,span=right-left,gap=18,items=[];
    const add=(type,x,y,w,h,title='',value='',note='')=>items.push({type,x,y,w,h,title,value,note});
    add('title',left,35,side?710:770,57,data.subject);add('label',left+5,98,660,24,data.tagline+'  /  CUSTOM LAYOUT');
    if(side)add('nav',44,35,185,608);else add('nav',845,46,389,46);
    const perRow=kpis===6?3:kpis,rows=kpis===6?2:1,kpiH=rows===2?105:137,cardW=(span-gap*(perRow-1))/perRow;
    for(let i=0;i<kpis;i++){const metric=data.kpis[i%6];add('kpi',left+(i%perRow)*(cardW+gap),145+Math.floor(i/perRow)*(kpiH+14),cardW,kpiH,metric[0],metric[1],'+12.8%');}
    const chartY=145+rows*kpiH+(rows-1)*14+24,chartH=648-chartY;
    if(charts===1)add('bar',left,chartY,span,chartH,data.charts[0]);
    if(charts===2){const w1=Math.round(span*.63);add('bar',left,chartY,w1,chartH,data.charts[0]);add('donut',left+w1+gap,chartY,span-w1-gap,chartH,data.charts[2]);}
    if(charts===3){const w=(span-2*gap)/3;['bar','line','donut'].forEach((type,i)=>add(type,left+i*(w+gap),chartY,w,chartH,data.charts[i]));}
    add('divider',left,679,span,4);add('label',left,690,Math.min(700,span),18,'X ACADEMY / LAYOUT STUDIO');
    return scale(items,options.width||1280,options.height||720,'quick');
  }
  // Sizes are canvas pixels, not viewport units. Every row has an explicit height budget.
  // Pure geometry: guides operate in canvas pixels, with a screen-pixel tolerance supplied by the editor.
  function smartGuides(rect,others,options={}){
    const width=Number(options.width)||1280,height=Number(options.height)||720;
    const tolerance=Math.max(.5,Number(options.tolerance)||6),resize=!!options.resize,grid=!!options.grid;
    const result={...rect},lines=[],distances=[],matches=[];
    const refs=others.filter(b=>b&&[b.x,b.y,b.w,b.h].every(Number.isFinite)&&b.w>0&&b.h>0);
    const limit=(v,min,max)=>Math.min(Math.max(v,min),max);
    const range=(b,axis)=>axis==='x'?[b.x,b.x+b.w]:[b.y,b.y+b.h];
    const overlap=(a,b,axis)=>{const [s,e]=range(a,axis),[u,v]=range(b,axis);return Math.min(e,v)-Math.max(s,u);};
    const orthDistance=(a,b,axis)=>Math.max(0,-overlap(a,b,axis==='x'?'y':'x'));
    const guide=(axis,pos,start,end)=>({axis,pos,start,end});
    const candidatesFor=(axis)=>{
      const dim=axis==='x'?'w':'h',cross=axis==='x'?'y':'x',bound=axis==='x'?width:height;
      const minSize=axis==='x'?(options.minW??24):(options.minH??5);
      const start=result[axis],size=result[dim],end=start+size;
      const min=resize?Math.min(minSize,Math.max(1,bound-start)):0,max=resize?Math.max(1,bound-start):Math.max(0,bound-size);
      const current=resize?size:start,candidates=[];
      const add=(value,kind,ref,extra={},priority=0)=>{
        value=Math.round(value);
        if(value<min||value>max||Math.abs(value-current)>tolerance)return;
        const distance=ref?orthDistance(result,ref,axis):0;
        candidates.push({value,kind,ref,...extra,score:Math.abs(value-current)+priority+Math.min(.45,distance*.001)});
      };
      {
        const anchors=resize?[{offset:0,kind:'edge'}]:[{offset:0,kind:'edge'},{offset:size/2,kind:'center'},{offset:size,kind:'edge'}];
        const targets=[{pos:0,kind:'edge',ref:null},{pos:bound/2,kind:'center',ref:null},{pos:bound,kind:'edge',ref:null}];
        for(const b of refs){const [s,e]=range(b,axis);targets.push({pos:s,kind:'edge',ref:b},{pos:(s+e)/2,kind:'center',ref:b},{pos:e,kind:'edge',ref:b});}
        for(const target of targets)for(const anchor of anchors){
          if(target.kind==='center'&&anchor.kind!=='center'&&!resize)continue;
          if(target.kind!=='center'&&anchor.kind==='center')continue;
          add(resize?target.pos-start:target.pos-anchor.offset,'align',target.ref,{pos:target.pos,offset:anchor.offset},target.kind==='center'?.1:0);
        }
        if(resize)for(const b of refs)add(b[dim],'size',b,{size:b[dim]},.18);
        else {
          // Equal space between adjacent boxes in a common row/column.
          const relevant=refs.filter(b=>overlap(result,b,cross)>0);
          const left=relevant.filter(b=>b[axis]+b[dim]<=start+tolerance).sort((a,b)=>(b[axis]+b[dim])-(a[axis]+a[dim]))[0];
          const right=relevant.filter(b=>b[axis]>=end-tolerance).sort((a,b)=>a[axis]-b[axis])[0];
          if(left&&right){
            const gap=(right[axis]-left[axis]-left[dim]-size)/2;
            if(gap>=0)add(left[axis]+left[dim]+gap,'gap',left,{pair:[left,right],gap},-.12);
          }
          // Repeat an existing adjacent gap on either side of a neighboring pair.
          if(left){
            const prior=relevant.filter(b=>b!==left&&b[axis]+b[dim]<=left[axis]&&overlap(b,left,cross)>0).sort((a,b)=>(b[axis]+b[dim])-(a[axis]+a[dim]))[0];
            if(prior){const gap=left[axis]-prior[axis]-prior[dim];if(gap>=0)add(left[axis]+left[dim]+gap,'repeat',left,{pair:[prior,left],gap,side:'after'},.12);}
          }
          if(right){
            const next=relevant.filter(b=>b!==right&&b[axis]>=right[axis]+right[dim]&&overlap(b,right,cross)>0).sort((a,b)=>a[axis]-b[axis])[0];
            if(next){const gap=next[axis]-right[axis]-right[dim];if(gap>=0)add(right[axis]-gap-size,'repeat',right,{pair:[right,next],gap,side:'before'},.12);}
          }
        }
      }
      candidates.sort((a,b)=>a.score-b.score);
      const best=candidates[0];
      const chosen=limit(best?best.value:(grid?Math.round(current/8)*8:Math.round(current)),min,max);
      if(resize)result[dim]=chosen;else result[axis]=chosen;
      return best;
    };
    const bx=candidatesFor('x'),by=candidatesFor('y');
    const measure=(a,b,axis)=>{
      const dim=axis==='x'?'w':'h',cross=axis==='x'?'y':'x';
      const from=a[axis]+a[dim],to=b[axis],lo=Math.max(a[cross],b[cross]),hi=Math.min(a[cross]+a[cross==='x'?'w':'h'],b[cross]+b[cross==='x'?'w':'h']);
      if(to>=from&&hi>=lo)distances.push({axis,from,to,at:(lo+hi)/2,value:Math.round(to-from)});
    };
    for(const [axis,best] of [['x',bx],['y',by]]){
      const dim=axis==='x'?'w':'h',cross=axis==='x'?'y':'x',crossDim=axis==='x'?'h':'w',bound=axis==='x'?height:width;
      if(!best)continue;
      if(best.kind==='size'&&Math.abs(result[dim]-best.size)<=.51)matches.push({axis,ref:best.ref,value:Math.round(result[dim])});
      else if(best.kind==='gap'){measure(best.pair[0],result,axis);measure(result,best.pair[1],axis);}
      else if(best.kind==='repeat'){measure(best.pair[0],best.pair[1],axis);if(best.side==='after')measure(best.pair[1],result,axis);else measure(result,best.pair[0],axis);}
    }
    // Snapping selects one correction per axis; rendering is independent.
    // Inspect the final rectangle and draw EVERY coincident edge, not just the winning snap.
    for(const [axis,best] of [['x',bx],['y',by]]){
      const dim=axis==='x'?'w':'h',cross=axis==='x'?'y':'x',crossDim=axis==='x'?'h':'w';
      const extent=axis==='x'?width:height,bound=axis==='x'?height:width;
      const s=result[axis],e=s+result[dim],center=(s+e)/2;
      const candidates=[{pos:s,kind:'edge'},{pos:e,kind:'edge'},{pos:center,kind:'center'}];
      const found=[];
      for(const anchor of candidates){
        const same=p=>Math.abs(p-anchor.pos)<=.51;
        const aligned=refs.filter(b=>{
          if(b!==best?.ref&&orthDistance(result,b,axis)>Math.max(180,bound*.35))return false;
          const [bs,be]=range(b,axis);
          return anchor.kind==='center'?same((bs+be)/2):same(bs)||same(be);
        });
        const canvas=anchor.kind==='center'?same(extent/2):same(0)||same(extent);
        // Preserve the exact snapped edge-to-center guide during a resize.
        const winner=best?.kind==='align'&&same(best.pos);
        if(!aligned.length&&!canvas&&!winner)continue;
        if(winner&&best.ref&&!aligned.includes(best.ref))aligned.push(best.ref);
        found.push({anchor,aligned,canvas:canvas||(winner&&!best.ref)});
      }
      const edges=found.filter(g=>g.anchor.kind==='edge');
      for(const entry of found){
        // Two coincident outer edges already imply an aligned center. Avoid a redundant third line.
        if(entry.anchor.kind==='center'&&edges.length===2&&!entry.canvas&&entry.aligned.every(b=>edges.every(edge=>edge.aligned.includes(b))))continue;
        const spans=[result,...entry.aligned];
        const pos=entry.anchor.pos;
        const start=entry.canvas?0:Math.max(0,Math.min(...spans.map(b=>b[cross]))-8);
        const end=entry.canvas?bound:Math.min(bound,Math.max(...spans.map(b=>b[cross]+b[crossDim]))+8);
        if(!lines.some(g=>g.axis===axis&&Math.abs(g.pos-pos)<=.51))lines.push(guide(axis,pos,start,end));
      }
    }
    return {rect:result,lines,distances,matches};
  }
  function navSettings(item){
    const orientation=['horizontal','vertical'].includes(item.orientation)?item.orientation:(item.h>item.w?'vertical':'horizontal');
    const count=Math.max(1,Math.min(12,Math.round(Number(item.buttonCount)||3)));
    return {orientation,buttonCount:count};
  }
  function navGeometry(item){
    const {orientation,buttonCount}=navSettings(item),vertical=orientation==='vertical';
    const w=Math.max(1,Number(item.w)||1),h=Math.max(1,Number(item.h)||1);
    const pad=vertical?Math.min(12,w*.06,h*.025):0;
    const gap=Math.min(9,(vertical?h-2*pad:w)/(buttonCount*5));
    const span=Math.max(0.1,((vertical?h:w)-2*pad-(buttonCount-1)*gap)/buttonCount);
    const labels=['Overview','Analysis','Details','Performance','Trends','Reports','Summary','Insights','Targets','Regions','Products','More'];
    const buttons=Array.from({length:buttonCount},(_,j)=>({
      x:vertical?pad:j*(span+gap),y:vertical?pad+j*(span+gap):0,
      w:vertical?w-2*pad:span,h:vertical?span:h,label:labels[j]
    }));
    return {orientation,buttonCount,gap,pad,buttons};
  }
  function cardMetrics(item){
    const w=Math.max(1,Number(item.w)||1),h=Math.max(1,Number(item.h)||1);
    const pad=Math.min(18,Math.max(2,Math.floor(Math.min(w*.065,h*.09))));
    const gap=Math.min(8,Math.max(2,Math.floor(h*.045)));
    const innerW=Math.max(1,w-2*pad-2),innerH=Math.max(1,h-2*pad-2);
    const title=Math.max(1,Math.min(15,Math.floor(innerH*.19),Math.floor(innerW*.12)));
    const titleH=Math.ceil(title*1.2);
    const note=Math.max(1,Math.min(11,Math.floor(innerH*.15)));
    const noteH=Math.ceil(note*1.2)+4;
    const hasNote=Boolean(item.note)&&innerH>=titleH+noteH+2*gap+18;
    const valueSpace=Math.max(1,innerH-titleH-gap-(hasNote?noteH+gap:0));
    const valueText=String(item.value||'$4.82M');
    const value=Math.max(1,Math.min(43,Math.floor(valueSpace/1.12),Math.floor(innerW/Math.max(1,valueText.length)*1.55)));
    const valueH=Math.ceil(value*1.1);
    const pillH=Math.max(1,Math.min(30,innerH-titleH-gap));
    const pillFont=Math.max(1,Math.min(12,Math.floor(pillH*.55),Math.floor(innerW/17)));
    return {pad,gap,innerW,innerH,title,titleH,note,noteH,hasNote,value,valueH,pillH,pillFont,showCaption:innerW>=175};
  }
  function thumbnail(record){
    const nodes=build(record),p=palettes[record.theme],W=1280,H=720;
    const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    let s=`<svg class="layout-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe(record.name)}"><rect width="${W}" height="${H}" fill="${p.bg}"/><ellipse cx="${W*.86}" cy="0" rx="440" ry="290" fill="${p.accent}" opacity=".07"/>`;
    for(const n of nodes){
      const {x,y,w,h,type}=n;
      if(['kpi','bar','line','donut','slicer','table'].includes(type)){
        s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${p.card}" stroke="${p.border}" stroke-width="2"/>`;
        const m=cardMetrics(n);s+=`<text x="${x+m.pad+1}" y="${y+m.pad+1+m.title}" font-size="${Math.max(1,Math.min(m.title,(m.innerW)/Math.max(5,n.title.length)*1.7))}" font-family="sans-serif" fill="${p.muted}">${safe(n.title.slice(0,40))}</text>`;
        if(type==='kpi'){const m=cardMetrics(n);s+=`<text x="${x+m.pad+1}" y="${y+m.pad+1+m.titleH+m.gap+m.value}" font-family="sans-serif" font-weight="800" font-size="${m.value}" fill="${p.text}">${safe(n.value)}</text>`;if(m.hasNote)s+=`<text x="${x+m.pad+1}" y="${y+h-m.pad-3}" font-family="sans-serif" font-size="${m.note}" fill="${p.accent}">${safe(n.note)}</text>`;}
        if(type==='bar'||type==='line'){
          const base=y+h-22,space=base-y-50,values=[.3,.51,.43,.7,.6,.78,.66,.91,.82];
          if(type==='bar'){values.forEach((v,i)=>{const q=(w-42)/values.length,hh=Math.max(3,v*space);s+=`<rect x="${x+21+i*q}" y="${base-hh}" width="${q*.57}" height="${hh}" rx="5" fill="${p.accent}" opacity="${i%3===0?.7:.94}"/>`;});}
          else{s+=`<polyline fill="none" stroke="${p.accent}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" points="${values.map((v,i)=>`${x+24+i*(w-48)/8},${base-v*space}`).join(' ')}"/>`;}
        }
        if(type==='donut'){const rr=Math.min(w*.17,h*.25),cx=x+w*.45,cy=y+h*.57;s+=`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${p.accent}" stroke-width="${rr*.57}" stroke-dasharray="${rr*3.3} ${rr*6.4}" transform="rotate(-90 ${cx} ${cy})"/><circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${p.series[0]}" stroke-width="${rr*.57}" stroke-dasharray="${rr*2.1} ${rr*6.4}" stroke-dashoffset="${-rr*3.4}" transform="rotate(-90 ${cx} ${cy})"/>`;}
        if(type==='table')for(let j=0;j<Math.min(10,Math.floor((h-55)/30));j++)s+=`<rect x="${x+18}" y="${y+56+j*30}" width="${w-36}" height="9" rx="4" fill="${p.muted}" opacity="${.25+j*.05}"/>`;
        if(type==='slicer'&&m.pillH>=8)for(let j=0;j<3;j++)s+=`<rect x="${x+m.pad+1+j*m.innerW/3}" y="${y+m.pad+1+m.titleH+m.gap}" width="${Math.max(1,Math.min(85,m.innerW/3-4))}" height="${m.pillH}" rx="5" fill="${j===0?p.accent:p.border}"/>`;
      }else if(type==='title')s+=`<rect x="${x}" y="${y+11}" width="7" height="${h-19}" rx="3" fill="${p.accent}"/><text x="${x+20}" y="${y+43}" font-family="sans-serif" font-weight="800" font-size="38" fill="${p.text}">${safe(n.title.slice(0,25))}</text>`;
      else if(type==='label')s+=`<text x="${x}" y="${y+h*.65}" font-family="sans-serif" letter-spacing="3" font-size="14" fill="${p.muted}">${safe(n.title.slice(0,50))}</text>`;
      else if(type==='divider')s+=`<rect x="${x}" y="${y}" width="${w}" height="2" rx="1" fill="${p.accent}" opacity=".5"/>`;
      else if(type==='nav'){
        const g=navGeometry(n);
        if(g.orientation==='vertical')s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${p.card}" stroke="${p.border}"/>`;
        g.buttons.forEach((b,j)=>{s+=`<rect x="${x+b.x}" y="${y+b.y}" width="${b.w}" height="${b.h}" rx="${Math.min(8,b.h/3,b.w/3)}" fill="${j===0?p.accent:p.border}"/>`;});
      }
    }
    return s+'</svg>';
  }
  window.LayoutStudioLibrary={catalog,categories:sectors,layoutCategories,forms,palettes,createLayout,quickBuild,thumbnail,resolveRecord,migrateId,cardMetrics,navSettings,navGeometry,smartGuides};
})();
