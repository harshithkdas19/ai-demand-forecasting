const $=id=>document.getElementById(id);
const mode='forecast';
$('source').href='https://github.com/harshithkdas19/ai-demand-forecasting';
function setup(name,desc,controls,note){
  document.title=name+' · Harshith K Das';
  $('title').textContent=name;
  $('tag').textContent=mode==='retrieval'?'SEARCH QUALITY   /   12 SYNTHETIC CASES':'CAPITAL BIKESHARE   /   WASHINGTON, DC';
  $('intro').textContent=desc;
  $('filters').innerHTML=controls;
  $('notes').innerHTML=note;
}
function select(id,label,opts){
  return '<label>'+label+'<select id="'+id+'">'+opts.map(o=>'<option>'+o+'</option>').join('')+'</select></label>';
}
function metrics(items){
  $('metrics').innerHTML=items.map(([k,v])=>'<article>'+k+'<strong>'+v+'</strong></article>').join('');
}
const sum=a=>a.reduce((s,v)=>s+v,0), avg=a=>sum(a)/a.length;
function chart(title,labels,series){
  const colors=['#007c71','#dc762d','#5262ba'];
  const top=Math.ceil(Math.max(...series.flatMap(s=>s[1]))/40)*40;
  let svg='<svg viewBox="0 0 940 290" role="img" aria-label="'+title+'">';
  for(let i=0;i<=4;i++){
    const y=250-i*58;
    svg+='<path stroke="#dce7e5" d="M48 '+y+'H925"/><text x="4" y="'+(y+5)+'">'+top*i/4+'</text>';
  }
  const x=i=>52+865*i/(labels.length-1);
  labels.forEach((l,i)=>{if(i%Math.ceil(labels.length/12)===0)svg+='<text text-anchor="middle" x="'+x(i)+'" y="277">'+l+'</text>'});
  series.forEach(([name,values],j)=>{
    const points=values.map((v,i)=>x(i)+','+(250-232*v/top));
    svg+='<polyline fill="none" stroke="'+colors[j]+'" stroke-width="3" points="'+points.join(' ')+'"/>';
    values.forEach((v,i)=>{svg+='<circle cx="'+x(i)+'" cy="'+(250-232*v/top)+'" r="3" fill="'+colors[j]+'"><title>'+name+' · '+labels[i]+' · '+v.toFixed(1)+'</title></circle>'});
  });
  $('plot').innerHTML='<h2>'+title+'</h2>'+series.map(([n],j)=>'<b style="color:'+colors[j]+'">● '+n+'</b>').join(' &nbsp; ')+svg+'</svg>';
}
function forecast(){
  const m=$('period').selectedIndex;
  const rows=lab.pred.filter(r=>!m||+r[0].slice(0,2)===9+m);
  const error=i=>avg(rows.map(r=>Math.abs(r[1]-r[i])));
  metrics([['Last week · MAE',error(2).toFixed(2)],['Model · MAE',error(3).toFixed(2)],['Error reduction',(100*(1-error(3)/error(2))).toFixed(1)+'%']]);
  const days=[...new Set(rows.map(r=>r[0].slice(0,5)))];
  chart('Hourly rentals averaged by day · '+rows.length+' test hours',days,['Actual','Model','Last week'].map((name,i)=>[name,days.map(d=>avg(rows.filter(r=>r[0].startsWith(d)).map(r=>r[[1,3,2][i]])))]));
}
const credit=' · <a href="https://doi.org/10.24432/C5W894">UCI Bike Sharing, H. Fanaee-T</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>';
if(mode==='forecast')setup('Can we beat last week?','Compare a 24-hour gradient boosting forecast with rentals at the same hour one week earlier.',select('period','Test window',['Q4 2012','October','November','December']),'Mean absolute error (MAE) is measured in rentals per hour. Predictions were computed offline with monthly refits. Only hours with a weekly baseline are included.'+credit);
$('filters').oninput=forecast;
forecast();
