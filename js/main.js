document.addEventListener('DOMContentLoaded', function(){
  var t=document.querySelector('.nav-toggle');
  if(t){t.addEventListener('click',function(){document.querySelector('.nav-links').classList.toggle('open');});}
  var nav=document.querySelectorAll('.nav-links a');
  var path=location.pathname.split('/').pop();
  nav.forEach(function(a){if(a.getAttribute('href')===path)a.classList.add('active');});
});
function calcDuration(){
  var pv=parseFloat(document.getElementById('pv')?.value)||0;
  var n=parseFloat(document.getElementById('years')?.value)||0;
  var r=parseFloat(document.getElementById('rate')?.value)||0;
  if(n<=0){document.getElementById('durResult').innerHTML='请输入有效年期';return;}
  var num=0,den=0;
  for(var t=1;t<=n;t++){
    var cf=pv/n;
    var d=cf/Math.pow(1+r,t);
    num+=t*d;den+=d;
  }
  var mac=den>0?num/den:0;
  var mod=mac/(1+r);
  document.getElementById('durResult').innerHTML='Macaulay久期 ≈ <b>'+mac.toFixed(2)+'</b> 年　|　修正久期 ≈ <b>'+mod.toFixed(2)+'</b> 年';
}
function calcGap(){
  var a=parseFloat(document.getElementById('durA')?.value)||0;
  var l=parseFloat(document.getElementById('durL')?.value)||0;
  var gap=a-l;
  var el=document.getElementById('gapResult');
  var status=Math.abs(gap)<=5?'<span style="color:#2b9c76;font-weight:700">✅ 达标（|缺口|≤5年）</span>':'<span style="color:#cd7b4a;font-weight:700">⚠ 超红线（|缺口|&gt;5年）</span>';
  el.innerHTML='久期缺口 = '+a+' - ('+l+') = <b>'+gap.toFixed(2)+'</b> 年　'+status;
}
function calcCoverage(){
  var inv=parseFloat(document.getElementById('inv')?.value)||0;
  var cost=parseFloat(document.getElementById('cost')?.value)||0;
  var ratio=cost>0?(inv/cost*100):0;
  var el=document.getElementById('covResult');
  var status=ratio>=100?'<span style="color:#2b9c76;font-weight:700">✅ 达标（≥100%）</span>':'<span style="color:#cd7b4a;font-weight:700">⚠ 未达标（&lt;100%）</span>';
  el.innerHTML='综合投资收益覆盖率 = '+inv+' ÷ '+cost+' = <b>'+ratio.toFixed(1)+'%</b>　'+status;
}
function calcLMR(){
  var dOut=parseFloat(document.getElementById('dOut')?.value)||0;
  var pvOut=parseFloat(document.getElementById('pvOut')?.value)||0;
  var dA=parseFloat(document.getElementById('dA')?.value)||0;
  var pvA=parseFloat(document.getElementById('pvA')?.value)||0;
  var dIn=parseFloat(document.getElementById('dIn')?.value)||0;
  var pvIn=parseFloat(document.getElementById('pvIn')?.value)||0;
  var lti=parseFloat(document.getElementById('lti')?.value)||0;
  var re=parseFloat(document.getElementById('re')?.value)||0;
  var num=dOut*pvOut;
  var den=dA*pvA+dIn*pvIn+12*lti+25*re;
  var lmr=den>0?(num/den):0;
  document.getElementById('lmrResult').innerHTML='流动性匹配率 = '+num.toFixed(0)+' ÷ '+den.toFixed(0)+' = <b>'+lmr.toFixed(3)+'</b>';
}
function calcHedge(){
  var num=parseFloat(document.getElementById('hedgeNum')?.value)||0;
  var pv=parseFloat(document.getElementById('hedgePV')?.value)||0;
  var dur=parseFloat(document.getElementById('hedgeDur')?.value)||0;
  var el=document.getElementById('hedgeResult');
  if(pv<=0||dur<=0){el.innerHTML='请输入有效数值';return;}
  var inflow=num*0.01/pv;
  var outflow=dur*0.01;
  var ratio=outflow>0?(inflow/outflow*100):0;
  var status='';
  if(ratio>=50&&ratio<=150){
    status='<span style="color:#2b9c76;font-weight:700">✅ 达标（50%-150%区间内）</span>';
  }else if(ratio<50){
    var add=inflow>=0.05?'（流入敏感度≥5%，附加条件满足）':'（⚠ 流入敏感度&lt;5%，附加条件不满足）';
    status='<span style="color:#cd7b4a;font-weight:700">⚠ 对冲不足（&lt;50%）</span>'+add;
  }else{
    status='<span style="color:#cd7b4a;font-weight:700">⚠ 过度对冲（&gt;150%）</span>';
  }
  el.innerHTML='流入敏感度 = '+num+'×1%÷'+pv+' = '+(inflow*100).toFixed(2)+'%　|　流出敏感度 = '+dur+'×1% = '+(outflow*100).toFixed(2)+'%<br>利率风险对冲率 = <b>'+ratio.toFixed(1)+'%</b>　'+status;
}
