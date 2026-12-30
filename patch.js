window.HG_PATCH=function(s){var R=[
["if(s&&!s.late)return","if(s&&(!s.late||(window.HG_PRAC&&window.HG_PRAC.date<'2026-12-31')))return"],
["算出した机上値です。","算出した机上値（公開の前の日について、机上で出した理論の結果）です。"],
["'<a class=\"btn wide rowbtn\" href=\"#race-'+id+'\" target=\"_blank\" rel=\"noopener\" style=\"text-decoration:none\"><span>このレースを、新しいタブでも開く</span><span class=\"go\" aria-hidden=\"true\"></span></a></section>'","'</section>'"],
["'<label class=\"pk-new\"><input type=\"checkbox\" data-act=\"pk-new\"'+(state.pk.newtab?' checked':'')+'>新しいタブで開く（窓を並べたい時）</label>'","''"],
[",['記録した日',pdays.length+'日']",""],
["X円をY円にしたい時（目標の額から、買い方を計算する）","持っている額を、目標の額にしたい時（買い方を計算する）"],
["いまの額（X円）から目標の額（Y円）へ、この1レースで届かせる時の計算です。いちばん届きやすい買い方を出します。","いま持っている額と、目標の額を入れると、この1レースでいちばん届きやすい買い方を出します。"]
];var n=0;R.forEach(function(r){if(s.indexOf(r[0])>=0){n++;s=s.split(r[0]).join(r[1])}});window.HG_PATCH_N=n;return s};
window.HG_AFTER=function(){var st=document.createElement('style');st.textContent='.goal>label{display:none}';document.head.appendChild(st)};
