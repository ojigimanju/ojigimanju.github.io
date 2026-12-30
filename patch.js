window.HG_PATCH=function(s){var R=[
["ただし、実績を出すために、1レース100円ずつ賭けています。",""],
["賭ける先は、回収期待値がいちばん高い買い目です（","それでも買うなら、回収期待値がいちばん高いのは、この買い目です（"],
["var prev=days[0],prevSec='';","var prev=days.filter(isLiveDay)[0],prevSec='';"],
["head+='<p class=\"fine\">当サイトの公開は2026年12月31日です。それより前の成績は、現在の計算モデルを使って算出した机上値です。</p>';","head+='<p class=\"fine\">上は、公開（2026年12月31日）からの実績です。それより前の机上の成績は、いちばん下の【参考】に分けています。</p>';"],
["var LIVE_FROM='2025-07-01',LIVE_LAB='2025年7月',LIVE_SHORT='2025年7月';","var LIVE_FROM='2026-12-31',LIVE_LAB='2026年12月31日',LIVE_SHORT='2026/12/31';"],
["+today+total+money+prevSec+recSec+monSec;","+today+total+money+prevSec+recSec+monSec+HG_DESKBOX(sp,pl);"],
["function vDaily(){","function HG_DESKBOX(sp,pl){var ds=pastDaysOf(sp).filter(function(pd){return !isLiveDay(pd)});if(!ds.length)return '';var T={S:{n:0,win:0,stake:0,ret:0},A:{n:0,win:0,stake:0,ret:0}};ds.forEach(function(pd){var k=dayStats(sp,pd[0],pl);['S','A'].forEach(function(b){['n','win','stake','ret'].forEach(function(f){T[b][f]+=k[b][f]})})});var all={n:T.S.n+T.A.n,win:T.S.win+T.A.win,stake:T.S.stake+T.A.stake,ret:T.S.ret+T.A.ret};if(!all.n)return '';var rw=function(lab,o){return '<tr><td>'+lab+'</td><td>'+o.n+'</td><td>'+o.win+'</td><td><b>'+(o.stake?Math.floor(o.ret/o.stake*100):'―')+'</b>'+(o.stake?'%':'')+'</td></tr>'};var a=ds[ds.length-1][1].replace(/（.*/,''),z=ds[0][1].replace(/（.*/,'');return '<section class=\"sec\"><h2 class=\"sec-h\">【参考】机上理論値<small>'+(ds[ds.length-1][3]||'').slice(0,4)+'年'+a+'〜'+(ds[0][3]||'').slice(0,4)+'年'+z+(pl?'・'+pl:'')+'</small></h2><p class=\"fine\">本AIモデルを、公開の前のレースで使った場合の机上の結果です。上の実績と収支には入れていません。</p><table class=\"tbl\"><thead><tr><th>評価</th><th>レース</th><th>的中</th><th>回収率</th></tr></thead><tbody>'+rw('S評価',T.S)+rw('A評価',T.A)+'<tr class=\"sum\">'+rw('合計',all).slice(4)+'</tbody></table></section>'}\nfunction vDaily(){"],
["<span class=\"go\" aria-hidden=\"true\"></span></button>'+''+'</td><td>'+k.n","<span class=\"go\" aria-hidden=\"true\"></span></button>'+(lv?'':'<small>（机上）</small>')+'</td><td>'+k.n"],
["'\" aria-label=\"'+pd[1]+'\"><b>'+d+'</b><small>'+(ds.rate===null?'―':ds.rate+'%')+'</small></button>'","'\" aria-label=\"'+pd[1]+'\"><b>'+d+'</b><small>'+(ds.rate===null?'―':ds.rate+'%')+'</small>'+(isLiveDay(pd)?'':'<small class=\"dk\">机上</small>')+'</button>'"],
["return '<div class=\"cal\"><div class=\"cal-nav\">","return '<p class=\"fine\">「机上」の印がある日は、公開（2026年12月31日）の前の机上理論値です。</p><div class=\"cal\"><div class=\"cal-nav\">"],
["if(s&&!s.late)return","if(s&&(!s.late||(window.HG_PRAC&&window.HG_PRAC.date<'2026-12-31')))return"],
["算出した机上値です。","算出した机上値（公開の前の日について、机上で出した理論の結果）です。"],
["'<a class=\"btn wide rowbtn\" href=\"#race-'+id+'\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:none\"><span>このレースを、新しいタブでも開く</span><span class=\"go\" aria-hidden=\"true\"></span></a></section>'","'</section>'"],
["'<label class=\"pk-new\"><input type=\"checkbox\" data-act=\"pk-new\"'+(state.pk.newtab?' checked':'')+'>新しいタブで開く（窓を並べたい時）</label>'","''"],
[",['記録した日',pdays.length+'日']",""],
["X円をY円にしたい時（目標の額から、買い方を計算する）","持っている額を、目標の額にしたい時（買い方を計算する）"],
["いまの額（X円）から目標の額（Y円）へ、この1レースで届かせる時の計算です。いちばん届きやすい買い方を出します。","いま持っている額と、目標の額を入れると、この1レースでいちばん届きやすい買い方を出します。"]
];var n=0;R.forEach(function(r){if(s.indexOf(r[0])>=0){n++;s=s.split(r[0]).join(r[1])}});window.HG_PATCH_N=n;return s};
window.HG_AFTER=function(){var st=document.createElement('style');st.textContent='.goal>label{display:none}.cal-d .dk{font-size:9px;opacity:.75;line-height:1.1}';document.head.appendChild(st)};
