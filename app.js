(()=>{var mm=Object.defineProperty;var xm=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var gm=(i,e)=>{for(var t in e)mm(i,t,{get:e[t],enumerable:!0})};var Ap={};gm(Ap,{AsyncCompress:()=>$y,AsyncDecompress:()=>t1,AsyncDeflate:()=>dp,AsyncGunzip:()=>mp,AsyncGzip:()=>$y,AsyncInflate:()=>Vc,AsyncUnzipInflate:()=>h1,AsyncUnzlib:()=>gp,AsyncZipDeflate:()=>o1,AsyncZlib:()=>Qy,Compress:()=>Ec,DecodeUTF8:()=>r1,Decompress:()=>Ic,Deflate:()=>Tn,EncodeUTF8:()=>s1,FlateErrorCode:()=>Jy,Gunzip:()=>Cl,Gzip:()=>Ec,Inflate:()=>rn,Unzip:()=>d1,UnzipInflate:()=>u1,UnzipPassThrough:()=>Tp,Unzlib:()=>Pl,Zip:()=>l1,ZipDeflate:()=>a1,ZipPassThrough:()=>aa,Zlib:()=>Rc,compress:()=>jy,compressSync:()=>Cc,decompress:()=>n1,decompressSync:()=>i1,deflate:()=>pp,deflateSync:()=>ca,gunzip:()=>xp,gunzipSync:()=>Rl,gzip:()=>jy,gzipSync:()=>Cc,inflate:()=>Hc,inflateSync:()=>ts,strFromU8:()=>Wc,strToU8:()=>Di,unzip:()=>p1,unzipSync:()=>m1,unzlib:()=>vp,unzlibSync:()=>Il,zip:()=>f1,zipSync:()=>c1,zlib:()=>e1,zlibSync:()=>Pc});function ur(i,e){return typeof i=="function"&&(e=i,i={}),this.ondata=e,i}function pp(i,e,t){return t||(t=e,e={}),typeof t!="function"&&De(7),Qr(i,e,[jr],function(n){return Ui(ca(n.data[0],n.data[1]))},0,t)}function ca(i,e){return cr(i,e||{},0,0)}function Hc(i,e,t){return t||(t=e,e={}),typeof t!="function"&&De(7),Qr(i,e,[$r],function(n){return Ui(ts(n.data[0],Fc(n.data[1])))},1,t)}function ts(i,e){return la(i,{i:2},e&&e.out,e&&e.dictionary)}function jy(i,e,t){return t||(t=e,e={}),typeof t!="function"&&De(7),Qr(i,e,[jr,lp,function(){return[Cc]}],function(n){return Ui(Cc(n.data[0],n.data[1]))},2,t)}function Cc(i,e){e||(e={});var t=Kr(),n=i.length;t.p(i);var r=cr(i,e,Oc(e),8),s=r.length;return Nc(r,e),it(r,s-8,t.d()),it(r,s-4,n),r}function xp(i,e,t){return t||(t=e,e={}),typeof t!="function"&&De(7),Qr(i,e,[$r,fp,function(){return[Rl]}],function(n){return Ui(Rl(n.data[0],n.data[1]))},3,t)}function Rl(i,e){var t=Bc(i);return t+8>i.length&&De(6,"invalid gzip data"),la(i.subarray(t,-8),{i:2},e&&e.out||new qe(hp(i)),e&&e.dictionary)}function e1(i,e,t){return t||(t=e,e={}),typeof t!="function"&&De(7),Qr(i,e,[jr,cp,function(){return[Pc]}],function(n){return Ui(Pc(n.data[0],n.data[1]))},4,t)}function Pc(i,e){e||(e={});var t=Dl();t.p(i);var n=cr(i,e,e.dictionary?6:2,4);return kc(n,e),it(n,n.length-4,t.d()),n}function vp(i,e,t){return t||(t=e,e={}),typeof t!="function"&&De(7),Qr(i,e,[$r,up,function(){return[Il]}],function(n){return Ui(Il(n.data[0],Fc(n.data[1])))},5,t)}function Il(i,e){return la(i.subarray(zc(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}function n1(i,e,t){return t||(t=e,e={}),typeof t!="function"&&De(7),i[0]==31&&i[1]==139&&i[2]==8?xp(i,e,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?Hc(i,e,t):vp(i,e,t)}function i1(i,e){return i[0]==31&&i[1]==139&&i[2]==8?Rl(i,e):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?ts(i,e):Il(i,e)}function Di(i,e){if(e){for(var t=new qe(i.length),n=0;n<i.length;++n)t[n]=i.charCodeAt(n);return t}if(Zd)return Zd.encode(i);for(var r=i.length,s=new qe(i.length+(i.length>>1)),a=0,o=function(c){s[a++]=c},n=0;n<r;++n){if(a+5>s.length){var l=new qe(a+8+(r-n<<1));l.set(s),s=l}var f=i.charCodeAt(n);f<128||e?o(f):f<2048?(o(192|f>>6),o(128|f&63)):f>55295&&f<57344?(f=65536+(f&1047552)|i.charCodeAt(++n)&1023,o(240|f>>18),o(128|f>>12&63),o(128|f>>6&63),o(128|f&63)):(o(224|f>>12),o(128|f>>6&63),o(128|f&63))}return wn(s,0,a)}function Wc(i,e){if(e){for(var t="",n=0;n<i.length;n+=16384)t+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return t}else{if(Lc)return Lc.decode(i);var r=_p(i),s=r.s,t=r.r;return t.length&&De(8),s}}function f1(i,e,t){t||(t=e,e={}),typeof t!="function"&&De(7);var n={};Gc(i,"",n,e);var r=Object.keys(n),s=r.length,a=0,o=0,l=s,f=new Array(s),c=[],u=function(){for(var h=0;h<c.length;++h)c[h]()},d=function(h,p){Ll(function(){t(h,p)})};Ll(function(){d=t});var m=function(){var h=new qe(o+22),p=a,M=o-a;o=0;for(var S=0;S<l;++S){var v=f[S];try{var A=v.c.length;Xr(h,o,v,v.f,v.u,A);var w=30+v.f.length+Li(v.extra),b=o+w;h.set(v.c,b),Xr(h,a,v,v.f,v.u,A,o,v.m),a+=16+w+(v.m?v.m.length:0),o=b+A}catch(E){return d(E,null)}}qc(h,a,f.length,M,p),d(null,h)};s||m();for(var x=function(h){var p=r[h],M=n[p],S=M[0],v=M[1],A=Kr(),w=S.length;A.p(S);var b=Di(p),E=b.length,g=v.comment,_=g&&Di(g),T=_&&_.length,L=Li(v.extra),P=v.level==0?0:8,D=function(O,B){if(O)u(),d(O,null);else{var V=B.length;f[h]=fa(v,{size:w,crc:A.d(),c:B,f:b,m:_,u:E!=p.length||_&&g.length!=T,compression:P}),a+=30+E+L+V,o+=76+2*(E+L)+(T||0)+V,--s||m()}};if(E>65535&&D(De(11,0,1),null),!P)D(null,S);else if(w<16e4)try{D(null,ca(S,v))}catch(O){D(O,null)}else c.push(pp(S,v,D))},y=0;y<l;++y)x(y);return u}function c1(i,e){e||(e={});var t={},n=[];Gc(i,"",t,e);var r=0,s=0;for(var a in t){var o=t[a],l=o[0],f=o[1],c=f.level==0?0:8,u=Di(a),d=u.length,m=f.comment,x=m&&Di(m),y=x&&x.length,h=Li(f.extra);d>65535&&De(11);var p=c?ca(l,f):l,M=p.length,S=Kr();S.p(l),n.push(fa(f,{size:l.length,crc:S.d(),c:p,f:u,m:x,u:d!=a.length||x&&m.length!=y,o:r,compression:c})),r+=30+d+h+M,s+=76+2*(d+h)+(y||0)+M}for(var v=new qe(s+22),A=r,w=s-r,b=0;b<n.length;++b){var u=n[b];Xr(v,u.o,u,u.f,u.u,u.c.length);var E=30+u.f.length+Li(u.extra);v.set(u.c,u.o+E),Xr(v,r,u,u.f,u.u,u.c.length,u.o,u.m),r+=16+E+(u.m?u.m.length:0)}return qc(v,r,n.length,w,A),v}function p1(i,e,t){t||(t=e,e={}),typeof t!="function"&&De(7);var n=[],r=function(){for(var h=0;h<n.length;++h)n[h]()},s={},a=function(h,p){Ll(function(){t(h,p)})};Ll(function(){a=t});for(var o=i.length-22;Et(i,o)!=101010256;--o)if(!o||i.length-o>65558)return a(De(13,0,1),null),r;var l=Jt(i,o+8);if(l){var f=l,c=Et(i,o+16),u=c==4294967295||f==65535;if(u){var d=Et(i,o-12);u=Et(i,d)==101075792,u&&(f=l=Et(i,d+32),c=Et(i,d+48))}for(var m=e&&e.filter,x=function(h){var p=bp(i,c,u),M=p[0],S=p[1],v=p[2],A=p[3],w=p[4],b=p[5],E=Sp(i,b);c=w;var g=function(T,L){T?(r(),a(T,null)):(L&&(s[A]=L),--l||a(null,s))};if(!m||m({name:A,size:S,originalSize:v,compression:M}))if(!M)g(null,wn(i,E,E+S));else if(M==8){var _=i.subarray(E,E+S);if(v<524288||S>.8*v)try{g(null,ts(_,{out:new qe(v)}))}catch(T){g(T,null)}else n.push(Hc(_,{size:v},g))}else g(De(14,"unknown compression type "+M,1),null);else g(null,null)},y=0;y<f;++y)x(y)}else a(null,{});return r}function m1(i,e){for(var t={},n=i.length-22;Et(i,n)!=101010256;--n)(!n||i.length-n>65558)&&De(13);var r=Jt(i,n+8);if(!r)return{};var s=Et(i,n+16),a=s==4294967295||r==65535;if(a){var o=Et(i,n-12);a=Et(i,o)==101075792,a&&(r=Et(i,o+32),s=Et(i,o+48))}for(var l=e&&e.filter,f=0;f<r;++f){var c=bp(i,s,a),u=c[0],d=c[1],m=c[2],x=c[3],y=c[4],h=c[5],p=Sp(i,h);s=y,(!l||l({name:x,size:d,originalSize:m,compression:u}))&&(u?u==8?t[x]=ts(i.subarray(p,p+d),{out:new qe(m)}):De(14,"unknown compression type "+u):t[x]=wn(i,p,p+d))}return t}var Xd,Zy,qe,Kt,oa,Yr,Zr,ra,Jd,Kd,Dc,Al,$d,jd,wc,sa,di,rt,bn,pi,rt,rt,rt,rt,qr,rt,Qd,ep,tp,np,bl,Sn,wl,Jr,wn,Jy,ip,De,la,Zn,Gr,Tl,El,Tc,Wr,Uc,Ac,rp,Ii,sp,ap,Kr,Dl,cr,fa,Yd,Sl,Ky,op,$r,jr,lp,fp,cp,up,Ui,Fc,Qr,An,es,Jt,Et,bc,it,Nc,Bc,hp,Oc,kc,zc,Tn,dp,rn,Vc,Ec,$y,Cl,mp,Rc,Qy,Pl,gp,Ic,t1,Gc,Zd,Lc,yp,_p,r1,s1,Mp,Sp,bp,wp,Li,Xr,qc,aa,a1,o1,l1,Tp,u1,h1,d1,Ll,Ep=xm(()=>{/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/Xd={},Zy=(function(i,e,t,n,r){var s=new Worker(Xd[e]||(Xd[e]=URL.createObjectURL(new Blob([i+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return s.onmessage=function(a){var o=a.data,l=o.$e$;if(l){var f=new Error(l[0]);f.code=l[1],f.stack=l[2],r(f,null)}else r(null,o)},s.postMessage(t,n),s}),qe=Uint8Array,Kt=Uint16Array,oa=Int32Array,Yr=new qe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Zr=new qe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ra=new qe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Jd=function(i,e){for(var t=new Kt(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new oa(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Kd=Jd(Yr,2),Dc=Kd.b,Al=Kd.r;Dc[28]=258,Al[258]=28;$d=Jd(Zr,0),jd=$d.b,wc=$d.r,sa=new Kt(32768);for(rt=0;rt<32768;++rt)di=(rt&43690)>>1|(rt&21845)<<1,di=(di&52428)>>2|(di&13107)<<2,di=(di&61680)>>4|(di&3855)<<4,sa[rt]=((di&65280)>>8|(di&255)<<8)>>1;bn=(function(i,e,t){for(var n=i.length,r=0,s=new Kt(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new Kt(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Kt(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var f=r<<4|i[r],c=e-i[r],u=a[i[r]-1]++<<c,d=u|(1<<c)-1;u<=d;++u)o[sa[u]>>l]=f}else for(o=new Kt(n),r=0;r<n;++r)i[r]&&(o[r]=sa[a[i[r]-1]++]>>15-i[r]);return o}),pi=new qe(288);for(rt=0;rt<144;++rt)pi[rt]=8;for(rt=144;rt<256;++rt)pi[rt]=9;for(rt=256;rt<280;++rt)pi[rt]=7;for(rt=280;rt<288;++rt)pi[rt]=8;qr=new qe(32);for(rt=0;rt<32;++rt)qr[rt]=5;Qd=bn(pi,9,0),ep=bn(pi,9,1),tp=bn(qr,5,0),np=bn(qr,5,1),bl=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Sn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},wl=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Jr=function(i){return(i+7)/8|0},wn=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new qe(i.subarray(e,t))},Jy={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14},ip=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],De=function(i,e,t){var n=new Error(e||ip[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,De),!t)throw n;return n},la=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new qe(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new qe(r*3));var f=function(te){var K=t.length;if(te>K){var j=new qe(Math.max(K*2,te));j.set(t),t=j}},c=e.f||0,u=e.p||0,d=e.b||0,m=e.l,x=e.d,y=e.m,h=e.n,p=r*8;do{if(!m){c=Sn(i,u,1);var M=Sn(i,u+1,3);if(u+=3,M)if(M==1)m=ep,x=np,y=9,h=5;else if(M==2){var w=Sn(i,u,31)+257,b=Sn(i,u+10,15)+4,E=w+Sn(i,u+5,31)+1;u+=14;for(var g=new qe(E),_=new qe(19),T=0;T<b;++T)_[ra[T]]=Sn(i,u+T*3,7);u+=b*3;for(var L=bl(_),P=(1<<L)-1,D=bn(_,L,1),T=0;T<E;){var O=D[Sn(i,u,P)];u+=O&15;var S=O>>4;if(S<16)g[T++]=S;else{var B=0,V=0;for(S==16?(V=3+Sn(i,u,3),u+=2,B=g[T-1]):S==17?(V=3+Sn(i,u,7),u+=3):S==18&&(V=11+Sn(i,u,127),u+=7);V--;)g[T++]=B}}var N=g.subarray(0,w),q=g.subarray(w);y=bl(N),h=bl(q),m=bn(N,y,1),x=bn(q,h,1)}else De(1);else{var S=Jr(u)+4,v=i[S-4]|i[S-3]<<8,A=S+v;if(A>r){l&&De(0);break}o&&f(d+v),t.set(i.subarray(S,A),d),e.b=d+=v,e.p=u=A*8,e.f=c;continue}if(u>p){l&&De(0);break}}o&&f(d+131072);for(var ae=(1<<y)-1,ne=(1<<h)-1,le=u;;le=u){var B=m[wl(i,u)&ae],me=B>>4;if(u+=B&15,u>p){l&&De(0);break}if(B||De(2),me<256)t[d++]=me;else if(me==256){le=u,m=null;break}else{var Z=me-254;if(me>264){var T=me-257,H=Yr[T];Z=Sn(i,u,(1<<H)-1)+Dc[T],u+=H}var ue=x[wl(i,u)&ne],F=ue>>4;ue||De(3),u+=ue&15;var q=jd[F];if(F>3){var H=Zr[F];q+=wl(i,u)&(1<<H)-1,u+=H}if(u>p){l&&De(0);break}o&&f(d+131072);var Y=d+Z;if(d<q){var fe=s-q,he=Math.min(q,Y);for(fe+d<0&&De(3);d<he;++d)t[d]=n[fe+d]}for(;d<Y;++d)t[d]=t[d-q]}}e.l=m,e.p=le,e.b=d,e.f=c,m&&(c=1,e.m=y,e.d=x,e.n=h)}while(!c);return d!=t.length&&a?wn(t,0,d):t.subarray(0,d)},Zn=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8},Gr=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8,i[n+2]|=t>>16},Tl=function(i,e){for(var t=[],n=0;n<i.length;++n)i[n]&&t.push({s:n,f:i[n]});var r=t.length,s=t.slice();if(!r)return{t:Ii,l:0};if(r==1){var a=new qe(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(A,w){return A.f-w.f}),t.push({s:-1,f:25001});var o=t[0],l=t[1],f=0,c=1,u=2;for(t[0]={s:-1,f:o.f+l.f,l:o,r:l};c!=r-1;)o=t[t[f].f<t[u].f?f++:u++],l=t[f!=c&&t[f].f<t[u].f?f++:u++],t[c++]={s:-1,f:o.f+l.f,l:o,r:l};for(var d=s[0].s,n=1;n<r;++n)s[n].s>d&&(d=s[n].s);var m=new Kt(d+1),x=El(t[c-1],m,0);if(x>e){var n=0,y=0,h=x-e,p=1<<h;for(s.sort(function(w,b){return m[b.s]-m[w.s]||w.f-b.f});n<r;++n){var M=s[n].s;if(m[M]>e)y+=p-(1<<x-m[M]),m[M]=e;else break}for(y>>=h;y>0;){var S=s[n].s;m[S]<e?y-=1<<e-m[S]++-1:++n}for(;n>=0&&y;--n){var v=s[n].s;m[v]==e&&(--m[v],++y)}x=e}return{t:new qe(m),l:x}},El=function(i,e,t){return i.s==-1?Math.max(El(i.l,e,t+1),El(i.r,e,t+1)):e[i.s]=t},Tc=function(i){for(var e=i.length;e&&!i[--e];);for(var t=new Kt(++e),n=0,r=i[0],s=1,a=function(l){t[n++]=l},o=1;o<=e;++o)if(i[o]==r&&o!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(r),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(r);s=1,r=i[o]}return{c:t.subarray(0,n),n:e}},Wr=function(i,e){for(var t=0,n=0;n<e.length;++n)t+=i[n]*e[n];return t},Uc=function(i,e,t){var n=t.length,r=Jr(e+2);i[r]=n&255,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=t[s];return(r+4+n)*8},Ac=function(i,e,t,n,r,s,a,o,l,f,c){Zn(e,c++,t),++r[256];for(var u=Tl(r,15),d=u.t,m=u.l,x=Tl(s,15),y=x.t,h=x.l,p=Tc(d),M=p.c,S=p.n,v=Tc(y),A=v.c,w=v.n,b=new Kt(19),E=0;E<M.length;++E)++b[M[E]&31];for(var E=0;E<A.length;++E)++b[A[E]&31];for(var g=Tl(b,7),_=g.t,T=g.l,L=19;L>4&&!_[ra[L-1]];--L);var P=f+5<<3,D=Wr(r,pi)+Wr(s,qr)+a,O=Wr(r,d)+Wr(s,y)+a+14+3*L+Wr(b,_)+2*b[16]+3*b[17]+7*b[18];if(l>=0&&P<=D&&P<=O)return Uc(e,c,i.subarray(l,l+f));var B,V,N,q;if(Zn(e,c,1+(O<D)),c+=2,O<D){B=bn(d,m,0),V=d,N=bn(y,h,0),q=y;var ae=bn(_,T,0);Zn(e,c,S-257),Zn(e,c+5,w-1),Zn(e,c+10,L-4),c+=14;for(var E=0;E<L;++E)Zn(e,c+3*E,_[ra[E]]);c+=3*L;for(var ne=[M,A],le=0;le<2;++le)for(var me=ne[le],E=0;E<me.length;++E){var Z=me[E]&31;Zn(e,c,ae[Z]),c+=_[Z],Z>15&&(Zn(e,c,me[E]>>5&127),c+=me[E]>>12)}}else B=Qd,V=pi,N=tp,q=qr;for(var E=0;E<o;++E){var H=n[E];if(H>255){var Z=H>>18&31;Gr(e,c,B[Z+257]),c+=V[Z+257],Z>7&&(Zn(e,c,H>>23&31),c+=Yr[Z]);var ue=H&31;Gr(e,c,N[ue]),c+=q[ue],ue>3&&(Gr(e,c,H>>5&8191),c+=Zr[ue])}else Gr(e,c,B[H]),c+=V[H]}return Gr(e,c,B[256]),c+V[256]},rp=new oa([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ii=new qe(0),sp=function(i,e,t,n,r,s){var a=s.z||i.length,o=new qe(n+a+5*(1+Math.ceil(a/7e3))+r),l=o.subarray(n,o.length-r),f=s.l,c=(s.r||0)&7;if(e){c&&(l[0]=s.r>>3);for(var u=rp[e-1],d=u>>13,m=u&8191,x=(1<<t)-1,y=s.p||new Kt(32768),h=s.h||new Kt(x+1),p=Math.ceil(t/3),M=2*p,S=function(U){return(i[U]^i[U+1]<<p^i[U+2]<<M)&x},v=new oa(25e3),A=new Kt(288),w=new Kt(32),b=0,E=0,g=s.i||0,_=0,T=s.w||0,L=0;g+2<a;++g){var P=S(g),D=g&32767,O=h[P];if(y[D]=O,h[P]=D,T<=g){var B=a-g;if((b>7e3||_>24576)&&(B>423||!f)){c=Ac(i,l,0,v,A,w,E,_,L,g-L,c),_=b=E=0,L=g;for(var V=0;V<286;++V)A[V]=0;for(var V=0;V<30;++V)w[V]=0}var N=2,q=0,ae=m,ne=D-O&32767;if(B>2&&P==S(g-ne))for(var le=Math.min(d,B)-1,me=Math.min(32767,g),Z=Math.min(258,B);ne<=me&&--ae&&D!=O;){if(i[g+N]==i[g+N-ne]){for(var H=0;H<Z&&i[g+H]==i[g+H-ne];++H);if(H>N){if(N=H,q=ne,H>le)break;for(var ue=Math.min(ne,H-2),F=0,V=0;V<ue;++V){var Y=g-ne+V&32767,fe=y[Y],he=Y-fe&32767;he>F&&(F=he,O=Y)}}}D=O,O=y[D],ne+=D-O&32767}if(q){v[_++]=268435456|Al[N]<<18|wc[q];var te=Al[N]&31,K=wc[q]&31;E+=Yr[te]+Zr[K],++A[257+te],++w[K],T=g+N,++b}else v[_++]=i[g],++A[i[g]]}}for(g=Math.max(g,T);g<a;++g)v[_++]=i[g],++A[i[g]];c=Ac(i,l,f,v,A,w,E,_,L,g-L,c),f||(s.r=c&7|l[c/8|0]<<3,c-=7,s.h=h,s.p=y,s.i=g,s.w=T)}else{for(var g=s.w||0;g<a+f;g+=65535){var j=g+65535;j>=a&&(l[c/8|0]=f,j=a),c=Uc(l,c+1,i.subarray(g,j))}s.i=a}return wn(o,0,n+Jr(c)+r)},ap=(function(){for(var i=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;i[e]=t}return i})(),Kr=function(){var i=-1;return{p:function(e){for(var t=i,n=0;n<e.length;++n)t=ap[t&255^e[n]]^t>>>8;i=t},d:function(){return~i}}},Dl=function(){var i=1,e=0;return{p:function(t){for(var n=i,r=e,s=t.length|0,a=0;a!=s;){for(var o=Math.min(a+2655,s);a<o;++a)r+=n+=t[a];n=(n&65535)+15*(n>>16),r=(r&65535)+15*(r>>16)}i=n,e=r},d:function(){return i%=65521,e%=65521,(i&255)<<24|(i&65280)<<8|(e&255)<<8|e>>8}}},cr=function(i,e,t,n,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),a=new qe(s.length+i.length);a.set(s),a.set(i,s.length),i=a,r.w=s.length}return sp(i,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+e.mem,t,n,r)},fa=function(i,e){var t={};for(var n in i)t[n]=i[n];for(var n in e)t[n]=e[n];return t},Yd=function(i,e,t){for(var n=i(),r=i.toString(),s=r.slice(r.indexOf("[")+1,r.lastIndexOf("]")).replace(/\s+/g,"").split(","),a=0;a<n.length;++a){var o=n[a],l=s[a];if(typeof o=="function"){e+=";"+l+"=";var f=o.toString();if(o.prototype)if(f.indexOf("[native code]")!=-1){var c=f.indexOf(" ",8)+1;e+=f.slice(c,f.indexOf("(",c))}else{e+=f;for(var u in o.prototype)e+=";"+l+".prototype."+u+"="+o.prototype[u].toString()}else e+=f}else t[l]=o}return e},Sl=[],Ky=function(i){var e=[];for(var t in i)i[t].buffer&&e.push((i[t]=new i[t].constructor(i[t])).buffer);return e},op=function(i,e,t,n){if(!Sl[t]){for(var r="",s={},a=i.length-1,o=0;o<a;++o)r=Yd(i[o],r,s);Sl[t]={c:Yd(i[a],r,s),e:s}}var l=fa({},Sl[t].e);return Zy(Sl[t].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+e.toString()+"}",t,l,Ky(l),n)},$r=function(){return[qe,Kt,oa,Yr,Zr,ra,Dc,jd,ep,np,sa,ip,bn,bl,Sn,wl,Jr,wn,De,la,ts,Ui,Fc]},jr=function(){return[qe,Kt,oa,Yr,Zr,ra,Al,wc,Qd,pi,tp,qr,sa,rp,Ii,bn,Zn,Gr,Tl,El,Tc,Wr,Uc,Ac,Jr,wn,sp,cr,ca,Ui]},lp=function(){return[Nc,Oc,it,Kr,ap]},fp=function(){return[Bc,hp]},cp=function(){return[kc,it,Dl]},up=function(){return[zc]},Ui=function(i){return postMessage(i,[i.buffer])},Fc=function(i){return i&&{out:i.size&&new qe(i.size),dictionary:i.dictionary}},Qr=function(i,e,t,n,r,s){var a=op(t,n,r,function(o,l){a.terminate(),s(o,l)});return a.postMessage([i,e],e.consume?[i.buffer]:[]),function(){a.terminate()}},An=function(i){return i.ondata=function(e,t){return postMessage([e,t],[e.buffer])},function(e){e.data.length?(i.push(e.data[0],e.data[1]),postMessage([e.data[0].length])):i.flush()}},es=function(i,e,t,n,r,s,a){var o,l=op(i,n,r,function(f,c){f?(l.terminate(),e.ondata.call(e,f)):Array.isArray(c)?c.length==1?(e.queuedSize-=c[0],e.ondrain&&e.ondrain(c[0])):(c[1]&&l.terminate(),e.ondata.call(e,f,c[0],c[1])):a(c)});l.postMessage(t),e.queuedSize=0,e.push=function(f,c){e.ondata||De(5),o&&e.ondata(De(4,0,1),null,!!c),e.queuedSize+=f.length,l.postMessage([f,o=c],[f.buffer])},e.terminate=function(){l.terminate()},s&&(e.flush=function(){l.postMessage([])})},Jt=function(i,e){return i[e]|i[e+1]<<8},Et=function(i,e){return(i[e]|i[e+1]<<8|i[e+2]<<16|i[e+3]<<24)>>>0},bc=function(i,e){return Et(i,e)+Et(i,e+4)*4294967296},it=function(i,e,t){for(;t;++e)i[e]=t,t>>>=8},Nc=function(i,e){var t=e.filename;if(i[0]=31,i[1]=139,i[2]=8,i[8]=e.level<2?4:e.level==9?2:0,i[9]=3,e.mtime!=0&&it(i,4,Math.floor(new Date(e.mtime||Date.now())/1e3)),t){i[3]=8;for(var n=0;n<=t.length;++n)i[n+10]=t.charCodeAt(n)}},Bc=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&De(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},hp=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0},Oc=function(i){return 10+(i.filename?i.filename.length+1:0)},kc=function(i,e){var t=e.level,n=t==0?0:t<6?1:t==9?3:2;if(i[0]=120,i[1]=n<<6|(e.dictionary&&32),i[1]|=31-(i[0]<<8|i[1])%31,e.dictionary){var r=Dl();r.p(e.dictionary),it(i,2,r.d())}},zc=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&De(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&De(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};Tn=(function(){function i(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new qe(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n,32768-n.length),this.s.i=32768-n.length}}return i.prototype.p=function(e,t){this.ondata(cr(e,this.o,0,0,this.s),t)},i.prototype.push=function(e,t){this.ondata||De(5),this.s.l&&De(4);var n=e.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var r=new qe(n&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},i.prototype.flush=function(){this.ondata||De(5),this.s.l&&De(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},i})(),dp=(function(){function i(e,t){es([jr,function(){return[An,Tn]}],this,ur.call(this,e,t),function(n){var r=new Tn(n.data);onmessage=An(r)},6,1)}return i})();rn=(function(){function i(e,t){typeof e=="function"&&(t=e,e={}),this.ondata=t;var n=e&&e.dictionary&&e.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new qe(32768),this.p=new qe(0),n&&this.o.set(n)}return i.prototype.e=function(e){if(this.ondata||De(5),this.d&&De(4),!this.p.length)this.p=e;else if(e.length){var t=new qe(this.p.length+e.length);t.set(this.p),t.set(e,this.p.length),this.p=t}},i.prototype.c=function(e){this.s.i=+(this.d=e||!1);var t=this.s.b,n=la(this.p,this.s,this.o);this.ondata(wn(n,t,this.s.b),this.d),this.o=wn(n,this.s.b-32768),this.s.b=this.o.length,this.p=wn(this.p,this.s.p/8|0),this.s.p&=7},i.prototype.push=function(e,t){this.e(e),this.c(t)},i})(),Vc=(function(){function i(e,t){es([$r,function(){return[An,rn]}],this,ur.call(this,e,t),function(n){var r=new rn(n.data);onmessage=An(r)},7,0)}return i})();Ec=(function(){function i(e,t){this.c=Kr(),this.l=0,this.v=1,Tn.call(this,e,t)}return i.prototype.push=function(e,t){this.c.p(e),this.l+=e.length,Tn.prototype.push.call(this,e,t)},i.prototype.p=function(e,t){var n=cr(e,this.o,this.v&&Oc(this.o),t&&8,this.s);this.v&&(Nc(n,this.o),this.v=0),t&&(it(n,n.length-8,this.c.d()),it(n,n.length-4,this.l)),this.ondata(n,t)},i.prototype.flush=function(){Tn.prototype.flush.call(this)},i})(),$y=(function(){function i(e,t){es([jr,lp,function(){return[An,Tn,Ec]}],this,ur.call(this,e,t),function(n){var r=new Ec(n.data);onmessage=An(r)},8,1)}return i})();Cl=(function(){function i(e,t){this.v=1,this.r=0,rn.call(this,e,t)}return i.prototype.push=function(e,t){if(rn.prototype.e.call(this,e),this.r+=e.length,this.v){var n=this.p.subarray(this.v-1),r=n.length>3?Bc(n):4;if(r>n.length){if(!t)return}else this.v>1&&this.onmember&&this.onmember(this.r-n.length);this.p=n.subarray(r),this.v=0}rn.prototype.c.call(this,t),this.s.f&&!this.s.l&&!t&&(this.v=Jr(this.s.p)+9,this.s={i:0},this.o=new qe(0),this.push(new qe(0),t))},i})(),mp=(function(){function i(e,t){var n=this;es([$r,fp,function(){return[An,rn,Cl]}],this,ur.call(this,e,t),function(r){var s=new Cl(r.data);s.onmember=function(a){return postMessage(a)},onmessage=An(s)},9,0,function(r){return n.onmember&&n.onmember(r)})}return i})();Rc=(function(){function i(e,t){this.c=Dl(),this.v=1,Tn.call(this,e,t)}return i.prototype.push=function(e,t){this.c.p(e),Tn.prototype.push.call(this,e,t)},i.prototype.p=function(e,t){var n=cr(e,this.o,this.v&&(this.o.dictionary?6:2),t&&4,this.s);this.v&&(kc(n,this.o),this.v=0),t&&it(n,n.length-4,this.c.d()),this.ondata(n,t)},i.prototype.flush=function(){Tn.prototype.flush.call(this)},i})(),Qy=(function(){function i(e,t){es([jr,cp,function(){return[An,Tn,Rc]}],this,ur.call(this,e,t),function(n){var r=new Rc(n.data);onmessage=An(r)},10,1)}return i})();Pl=(function(){function i(e,t){rn.call(this,e,t),this.v=e&&e.dictionary?2:1}return i.prototype.push=function(e,t){if(rn.prototype.e.call(this,e),this.v){if(this.p.length<6&&!t)return;this.p=this.p.subarray(zc(this.p,this.v-1)),this.v=0}t&&(this.p.length<4&&De(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),rn.prototype.c.call(this,t)},i})(),gp=(function(){function i(e,t){es([$r,up,function(){return[An,rn,Pl]}],this,ur.call(this,e,t),function(n){var r=new Pl(n.data);onmessage=An(r)},11,0)}return i})();Ic=(function(){function i(e,t){this.o=ur.call(this,e,t)||{},this.G=Cl,this.I=rn,this.Z=Pl}return i.prototype.i=function(){var e=this;this.s.ondata=function(t,n){e.ondata(t,n)}},i.prototype.push=function(e,t){if(this.ondata||De(5),this.s)this.s.push(e,t);else{if(this.p&&this.p.length){var n=new qe(this.p.length+e.length);n.set(this.p),n.set(e,this.p.length)}else this.p=e;this.p.length>2&&(this.s=this.p[0]==31&&this.p[1]==139&&this.p[2]==8?new this.G(this.o):(this.p[0]&15)!=8||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,t),this.p=null)}},i})(),t1=(function(){function i(e,t){Ic.call(this,e,t),this.queuedSize=0,this.G=mp,this.I=Vc,this.Z=gp}return i.prototype.i=function(){var e=this;this.s.ondata=function(t,n,r){e.ondata(t,n,r)},this.s.ondrain=function(t){e.queuedSize-=t,e.ondrain&&e.ondrain(t)}},i.prototype.push=function(e,t){this.queuedSize+=e.length,Ic.prototype.push.call(this,e,t)},i})();Gc=function(i,e,t,n){for(var r in i){var s=i[r],a=e+r,o=n;Array.isArray(s)&&(o=fa(n,s[1]),s=s[0]),s instanceof qe?t[a]=[s,o]:(t[a+="/"]=[new qe(0),o],Gc(s,a,t,n))}},Zd=typeof TextEncoder<"u"&&new TextEncoder,Lc=typeof TextDecoder<"u"&&new TextDecoder,yp=0;try{Lc.decode(Ii,{stream:!0}),yp=1}catch{}_p=function(i){for(var e="",t=0;;){var n=i[t++],r=(n>127)+(n>223)+(n>239);if(t+r>i.length)return{s:e,r:wn(i,t-1)};r?r==3?(n=((n&15)<<18|(i[t++]&63)<<12|(i[t++]&63)<<6|i[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?e+=String.fromCharCode((n&31)<<6|i[t++]&63):e+=String.fromCharCode((n&15)<<12|(i[t++]&63)<<6|i[t++]&63):e+=String.fromCharCode(n)}},r1=(function(){function i(e){this.ondata=e,yp?this.t=new TextDecoder:this.p=Ii}return i.prototype.push=function(e,t){if(this.ondata||De(5),t=!!t,this.t){this.ondata(this.t.decode(e,{stream:!0}),t),t&&(this.t.decode().length&&De(8),this.t=null);return}this.p||De(4);var n=new qe(this.p.length+e.length);n.set(this.p),n.set(e,this.p.length);var r=_p(n),s=r.s,a=r.r;t?(a.length&&De(8),this.p=null):this.p=a,this.ondata(s,t)},i})(),s1=(function(){function i(e){this.ondata=e}return i.prototype.push=function(e,t){this.ondata||De(5),this.d&&De(4),this.ondata(Di(e),this.d=t||!1)},i})();Mp=function(i){return i==1?3:i<6?2:i==9?1:0},Sp=function(i,e){return e+30+Jt(i,e+26)+Jt(i,e+28)},bp=function(i,e,t){var n=Jt(i,e+28),r=Wc(i.subarray(e+46,e+46+n),!(Jt(i,e+8)&2048)),s=e+46+n,a=Et(i,e+20),o=t&&a==4294967295?wp(i,s):[a,Et(i,e+24),Et(i,e+42)],l=o[0],f=o[1],c=o[2];return[Jt(i,e+10),l,f,r,s+Jt(i,e+30)+Jt(i,e+32),c]},wp=function(i,e){for(;Jt(i,e)!=1;e+=4+Jt(i,e+2));return[bc(i,e+12),bc(i,e+4),bc(i,e+20)]},Li=function(i){var e=0;if(i)for(var t in i){var n=i[t].length;n>65535&&De(9),e+=n+4}return e},Xr=function(i,e,t,n,r,s,a,o){var l=n.length,f=t.extra,c=o&&o.length,u=Li(f);it(i,e,a!=null?33639248:67324752),e+=4,a!=null&&(i[e++]=20,i[e++]=t.os),i[e]=20,e+=2,i[e++]=t.flag<<1|(s<0&&8),i[e++]=r&&8,i[e++]=t.compression&255,i[e++]=t.compression>>8;var d=new Date(t.mtime==null?Date.now():t.mtime),m=d.getFullYear()-1980;if((m<0||m>119)&&De(10),it(i,e,m<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),e+=4,s!=-1&&(it(i,e,t.crc),it(i,e+4,s<0?-s-2:s),it(i,e+8,t.size)),it(i,e+12,l),it(i,e+14,u),e+=16,a!=null&&(it(i,e,c),it(i,e+6,t.attrs),it(i,e+10,a),e+=14),i.set(n,e),e+=l,u)for(var x in f){var y=f[x],h=y.length;it(i,e,+x),it(i,e+2,h),i.set(y,e+4),e+=4+h}return c&&(i.set(o,e),e+=c),e},qc=function(i,e,t,n,r){it(i,e,101010256),it(i,e+8,t),it(i,e+10,t),it(i,e+12,n),it(i,e+16,r)},aa=(function(){function i(e){this.filename=e,this.c=Kr(),this.size=0,this.compression=0}return i.prototype.process=function(e,t){this.ondata(null,e,t)},i.prototype.push=function(e,t){this.ondata||De(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},i})(),a1=(function(){function i(e,t){var n=this;t||(t={}),aa.call(this,e),this.d=new Tn(t,function(r,s){n.ondata(null,r,s)}),this.compression=8,this.flag=Mp(t.level)}return i.prototype.process=function(e,t){try{this.d.push(e,t)}catch(n){this.ondata(n,null,t)}},i.prototype.push=function(e,t){aa.prototype.push.call(this,e,t)},i})(),o1=(function(){function i(e,t){var n=this;t||(t={}),aa.call(this,e),this.d=new dp(t,function(r,s,a){n.ondata(r,s,a)}),this.compression=8,this.flag=Mp(t.level),this.terminate=this.d.terminate}return i.prototype.process=function(e,t){this.d.push(e,t)},i.prototype.push=function(e,t){aa.prototype.push.call(this,e,t)},i})(),l1=(function(){function i(e){this.ondata=e,this.u=[],this.d=1}return i.prototype.add=function(e){var t=this;if(this.ondata||De(5),this.d&2)this.ondata(De(4+(this.d&1)*8,0,1),null,!1);else{var n=Di(e.filename),r=n.length,s=e.comment,a=s&&Di(s),o=r!=e.filename.length||a&&s.length!=a.length,l=r+Li(e.extra)+30;r>65535&&this.ondata(De(11,0,1),null,!1);var f=new qe(l);Xr(f,0,e,n,o,-1);var c=[f],u=function(){for(var h=0,p=c;h<p.length;h++){var M=p[h];t.ondata(null,M,!1)}c=[]},d=this.d;this.d=0;var m=this.u.length,x=fa(e,{f:n,u:o,o:a,t:function(){e.terminate&&e.terminate()},r:function(){if(u(),d){var h=t.u[m+1];h?h.r():t.d=1}d=1}}),y=0;e.ondata=function(h,p,M){if(h)t.ondata(h,p,M),t.terminate();else if(y+=p.length,c.push(p),M){var S=new qe(16);it(S,0,134695760),it(S,4,e.crc),it(S,8,y),it(S,12,e.size),c.push(S),x.c=y,x.b=l+y+16,x.crc=e.crc,x.size=e.size,d&&x.r(),d=1}else d&&u()},this.u.push(x)}},i.prototype.end=function(){var e=this;if(this.d&2){this.ondata(De(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},i.prototype.e=function(){for(var e=0,t=0,n=0,r=0,s=this.u;r<s.length;r++){var a=s[r];n+=46+a.f.length+Li(a.extra)+(a.o?a.o.length:0)}for(var o=new qe(n+22),l=0,f=this.u;l<f.length;l++){var a=f[l];Xr(o,e,a,a.f,a.u,-a.c-2,t,a.o),e+=46+a.f.length+Li(a.extra)+(a.o?a.o.length:0),t+=a.b}qc(o,e,this.u.length,n,t),this.ondata(null,o,!0),this.d=2},i.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var n=t[e];n.t()}this.d=2},i})();Tp=(function(){function i(){}return i.prototype.push=function(e,t){this.ondata(null,e,t)},i.compression=0,i})(),u1=(function(){function i(){var e=this;this.i=new rn(function(t,n){e.ondata(null,t,n)})}return i.prototype.push=function(e,t){try{this.i.push(e,t)}catch(n){this.ondata(n,null,t)}},i.compression=8,i})(),h1=(function(){function i(e,t){var n=this;t<32e4?this.i=new rn(function(r,s){n.ondata(null,r,s)}):(this.i=new Vc(function(r,s,a){n.ondata(r,s,a)}),this.terminate=this.i.terminate)}return i.prototype.push=function(e,t){this.i.terminate&&(e=wn(e,0)),this.i.push(e,t)},i.compression=8,i})(),d1=(function(){function i(e){this.onfile=e,this.k=[],this.o={0:Tp},this.p=Ii}return i.prototype.push=function(e,t){var n=this;if(this.onfile||De(5),this.p||De(4),this.c>0){var r=Math.min(this.c,e.length),s=e.subarray(0,r);if(this.c-=r,this.d?this.d.push(s,!this.c):this.k[0].push(s),e=e.subarray(r),e.length)return this.push(e,t)}else{var a=0,o=0,l=void 0,f=void 0;this.p.length?e.length?(f=new qe(this.p.length+e.length),f.set(this.p),f.set(e,this.p.length)):f=this.p:f=e;for(var c=f.length,u=this.c,d=u&&this.d,m=function(){var p,M=Et(f,o);if(M==67324752){a=1,l=o,x.d=null,x.c=0;var S=Jt(f,o+6),v=Jt(f,o+8),A=S&2048,w=S&8,b=Jt(f,o+26),E=Jt(f,o+28);if(c>o+30+b+E){var g=[];x.k.unshift(g),a=2;var _=Et(f,o+18),T=Et(f,o+22),L=Wc(f.subarray(o+30,o+=30+b),!A);_==4294967295?(p=w?[-2]:wp(f,o),_=p[0],T=p[1]):w&&(_=-1),o+=E,x.c=_;var P,D={name:L,compression:v,start:function(){if(D.ondata||De(5),!_)D.ondata(null,Ii,!0);else{var O=n.o[v];O||D.ondata(De(14,"unknown compression type "+v,1),null,!1),P=_<0?new O(L):new O(L,_,T),P.ondata=function(q,ae,ne){D.ondata(q,ae,ne)};for(var B=0,V=g;B<V.length;B++){var N=V[B];P.push(N,!1)}n.k[0]==g&&n.c?n.d=P:P.push(Ii,!0)}},terminate:function(){P&&P.terminate&&P.terminate()}};_>=0&&(D.size=_,D.originalSize=T),x.onfile(D)}return"break"}else if(u){if(M==134695760)return l=o+=12+(u==-2&&8),a=3,x.c=0,"break";if(M==33639248)return l=o-=4,a=3,x.c=0,"break"}},x=this;o<c-4;++o){var y=m();if(y==="break")break}if(this.p=Ii,u<0){var h=a?f.subarray(0,l-12-(u==-2&&8)-(Et(f,l-16)==134695760&&4)):f.subarray(0,o);d?d.push(h,!!a):this.k[+(a==2)].push(h)}if(a&2)return this.push(f.subarray(o),t);this.p=f.subarray(o)}t&&(this.c&&De(13),this.p=null)},i.prototype.register=function(e){this.o[e.compression]=e},i})(),Ll=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(i){i()}});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Mh=0,kf=1,Sh=2;var zf=1,bh=2,Wn=3,Fn=0,Nt=1,lt=2,ci=0,Wi=1,Vf=2,Hf=3,Gf=4,wh=5,Ai=100,Th=101,Ah=102,Eh=103,Ch=104,Rh=200,Ph=201,Ih=202,Lh=203,Za=204,Ja=205,Dh=206,Uh=207,Fh=208,Nh=209,Bh=210,Oh=211,kh=212,zh=213,Vh=214,To=0,Ao=1,Eo=2,qi=3,Co=4,Ro=5,Po=6,Io=7,Lo=0,Hh=1,Gh=2,ui=0,Wh=1,qh=2,Xh=3,Yh=4,Zh=5,Jh=6,Kh=7;var Wf=300,tr=301,nr=302,Do=303,Uo=304,Js=306,Lr=1e3,Ti=1001,Ka=1002,Vt=1003,$h=1004;var Ks=1005;var Yt=1006,Fo=1007;var qn=1008;var Xn=1009,qf=1010,Xf=1011,Fr=1012,No=1013,Pi=1014,Bn=1015,Nr=1016,Bo=1017,Oo=1018,ir=1020,Yf=35902,Zf=1021,Jf=1022,Mn=1023,Kf=1024,$f=1025,Gi=1026,Xi=1027,hi=1028,ko=1029,jf=1030,zo=1031;var Vo=1033,$s=33776,js=33777,Qs=33778,ea=33779,Ho=35840,Go=35841,Wo=35842,qo=35843,Xo=36196,Yo=37492,Zo=37496,Jo=37808,Ko=37809,$o=37810,jo=37811,Qo=37812,el=37813,tl=37814,nl=37815,il=37816,rl=37817,sl=37818,al=37819,ol=37820,ll=37821,ta=36492,fl=36494,cl=36495,Qf=36283,ul=36284,hl=36285,dl=36286;var Ms=2300,$a=2301,Ya=2302,Rf=2400,Pf=2401,If=2402;var jh=3200,Qh=3201;var pl=0,ed=1,On="",Ft="srgb",Yi="srgb-linear",Ss="linear",ut="srgb";var Hi=7680;var Lf=519,td=512,nd=513,id=514,ec=515,rd=516,sd=517,ad=518,od=519,Df=35044,Br=35048;var tc="300 es",Hn=2e3,bs=2001,si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nf=Math.PI/180,ja=180/Math.PI;function Or(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function vm(i,e){return(i%e+e)%e}function rf(i,e,t){return(1-t)*i+t*e}function hs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class i{constructor(e,t,n,r,s,a,o,l,f){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f)}set(e,t,n,r,s,a,o,l,f){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=n,c[7]=a,c[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],f=n[1],c=n[4],u=n[7],d=n[2],m=n[5],x=n[8],y=r[0],h=r[3],p=r[6],M=r[1],S=r[4],v=r[7],A=r[2],w=r[5],b=r[8];return s[0]=a*y+o*M+l*A,s[3]=a*h+o*S+l*w,s[6]=a*p+o*v+l*b,s[1]=f*y+c*M+u*A,s[4]=f*h+c*S+u*w,s[7]=f*p+c*v+u*b,s[2]=d*y+m*M+x*A,s[5]=d*h+m*S+x*w,s[8]=d*p+m*v+x*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],c=e[8];return t*a*c-t*o*f-n*s*c+n*o*l+r*s*f-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],c=e[8],u=c*a-o*f,d=o*l-c*s,m=f*s-a*l,x=t*u+n*d+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=u*y,e[1]=(r*f-c*n)*y,e[2]=(o*n-r*a)*y,e[3]=d*y,e[4]=(c*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=m*y,e[7]=(n*l-f*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),f=Math.sin(s);return this.set(n*l,n*f,-n*(l*a+f*o)+a+e,-r*f,r*l,-r*(-f*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sf.makeScale(e,t)),this}rotate(e){return this.premultiply(sf.makeRotation(-e)),this}translate(e,t){return this.premultiply(sf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sf=new We;function nc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=ws("canvas");return i.style.display="block",i}var Ju={};function rr(i){i in Ju||(Ju[i]=!0,console.warn(i))}function fd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function cd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ud(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ku=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ut&&(r.r=ri(r.r),r.g=ri(r.g),r.b=ri(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===On?Ss:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:e,whitePoint:n,transfer:Ss,toXYZ:Ku,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Ku,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var tt=ym();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,Qa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xr===void 0&&(xr=ws("canvas")),xr.width=e.width,xr.height=e.height;let n=xr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ri(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_m=0,Ts=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(af(r[a].image)):s.push(af(r[a]))}else s=af(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function af(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mm=0,Zt=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ti,r=Ti,s=Yt,a=qn,o=Mn,l=Xn,f=i.DEFAULT_ANISOTROPY,c=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Or(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Wf;Zt.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,f=l[0],c=l[4],u=l[8],d=l[1],m=l[5],x=l[9],y=l[2],h=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-h)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+h)<.1&&Math.abs(f+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(f+1)/2,v=(m+1)/2,A=(p+1)/2,w=(c+d)/4,b=(u+y)/4,E=(x+h)/4;return S>v&&S>A?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=w/n,s=b/n):v>A?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=w/r,s=E/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=b/s,r=E/s),this.set(n,r,s,t),this}let M=Math.sqrt((h-x)*(h-x)+(u-y)*(u-y)+(d-c)*(d-c));return Math.abs(M)<.001&&(M=1),this.x=(h-x)/M,this.y=(u-y)/M,this.z=(d-c)/M,this.w=Math.acos((f+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends si{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Zt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Ts(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},As=class extends Zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends Zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],f=n[r+1],c=n[r+2],u=n[r+3],d=s[a+0],m=s[a+1],x=s[a+2],y=s[a+3];if(o===0){e[t+0]=l,e[t+1]=f,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=x,e[t+3]=y;return}if(u!==y||l!==d||f!==m||c!==x){let h=1-o,p=l*d+f*m+c*x+u*y,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let A=Math.sqrt(S),w=Math.atan2(A,p*M);h=Math.sin(h*w)/A,o=Math.sin(o*w)/A}let v=o*M;if(l=l*h+d*v,f=f*h+m*v,c=c*h+x*v,u=u*h+y*v,h===1-o){let A=1/Math.sqrt(l*l+f*f+c*c+u*u);l*=A,f*=A,c*=A,u*=A}}e[t]=l,e[t+1]=f,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],f=n[r+2],c=n[r+3],u=s[a],d=s[a+1],m=s[a+2],x=s[a+3];return e[t]=o*x+c*u+l*m-f*d,e[t+1]=l*x+c*d+f*u-o*m,e[t+2]=f*x+c*m+o*d-l*u,e[t+3]=c*x-o*u-l*d-f*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,f=o(n/2),c=o(r/2),u=o(s/2),d=l(n/2),m=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=d*c*u+f*m*x,this._y=f*m*u-d*c*x,this._z=f*c*x+d*m*u,this._w=f*c*u-d*m*x;break;case"YXZ":this._x=d*c*u+f*m*x,this._y=f*m*u-d*c*x,this._z=f*c*x-d*m*u,this._w=f*c*u+d*m*x;break;case"ZXY":this._x=d*c*u-f*m*x,this._y=f*m*u+d*c*x,this._z=f*c*x+d*m*u,this._w=f*c*u-d*m*x;break;case"ZYX":this._x=d*c*u-f*m*x,this._y=f*m*u+d*c*x,this._z=f*c*x-d*m*u,this._w=f*c*u+d*m*x;break;case"YZX":this._x=d*c*u+f*m*x,this._y=f*m*u+d*c*x,this._z=f*c*x-d*m*u,this._w=f*c*u-d*m*x;break;case"XZY":this._x=d*c*u-f*m*x,this._y=f*m*u-d*c*x,this._z=f*c*x+d*m*u,this._w=f*c*u+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],f=t[2],c=t[6],u=t[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(c-l)*m,this._y=(s-f)*m,this._z=(a-r)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(c-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+f)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-f)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+c)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-r)/m,this._x=(s+f)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,f=t._z,c=t._w;return this._x=n*c+a*o+r*f-s*l,this._y=r*c+a*l+s*o-n*f,this._z=s*c+a*f+n*l-r*o,this._w=a*c-n*o-r*l-s*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let f=Math.sqrt(l),c=Math.atan2(f,o),u=Math.sin((1-t)*c)/f,d=Math.sin(t*c)/f;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,f=2*(a*r-o*n),c=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*f+a*u-o*c,this.y=n+l*c+o*f-s*u,this.z=r+l*u+s*c-a*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return of.copy(this).projectOnVector(e),this.sub(of)}reflect(e){return this.sub(of.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},of=new k,ju=new ai,Ht=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(s,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),Aa.subVectors(this.max,ds),gr.subVectors(e.a,ds),vr.subVectors(e.b,ds),yr.subVectors(e.c,ds),vi.subVectors(vr,gr),yi.subVectors(yr,vr),Oi.subVectors(gr,yr);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Oi.z,Oi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Oi.z,0,-Oi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Oi.y,Oi.x,0];return!lf(t,gr,vr,yr,Aa)||(t=[1,0,0,0,1,0,0,0,1],!lf(t,gr,vr,yr,Aa))?!1:(Ea.crossVectors(vi,yi),t=[Ea.x,Ea.y,Ea.z],lf(t,gr,vr,yr,Aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qn=[new k,new k,new k,new k,new k,new k,new k,new k],Ln=new k,Ta=new Ht,gr=new k,vr=new k,yr=new k,vi=new k,yi=new k,Oi=new k,ds=new k,Aa=new k,Ea=new k,ki=new k;function lf(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ki.fromArray(i,s);let o=r.x*Math.abs(ki.x)+r.y*Math.abs(ki.y)+r.z*Math.abs(ki.z),l=e.dot(ki),f=t.dot(ki),c=n.dot(ki);if(Math.max(-Math.max(l,f,c),Math.min(l,f,c))>o)return!1}return!0}var Sm=new Ht,ps=new k,ff=new k,tn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ps,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(ff)),this.expandByPoint(ps.copy(e.center).sub(ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new k,cf=new k,Ca=new k,_i=new k,uf=new k,Ra=new k,hf=new k,no=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cf.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(cf);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ca),o=_i.dot(this.direction),l=-_i.dot(Ca),f=_i.lengthSq(),c=Math.abs(1-a*a),u,d,m,x;if(c>0)if(u=a*l-o,d=a*o-l,x=s*c,u>=0)if(d>=-x)if(d<=x){let y=1/c;u*=y,d*=y,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+f}else d=s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+f;else d=-s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+f;else d<=-x?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+f):d<=x?(u=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+f):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+f);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cf).addScaledVector(Ca,d),m}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),r=ei.dot(ei)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,f=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return f>=0?(n=(e.min.x-d.x)*f,r=(e.max.x-d.x)*f):(n=(e.max.x-d.x)*f,r=(e.min.x-d.x)*f),c>=0?(s=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,r,s){uf.subVectors(t,e),Ra.subVectors(n,e),hf.crossVectors(uf,Ra);let a=this.direction.dot(hf),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_i.subVectors(this.origin,e);let l=o*this.direction.dot(Ra.crossVectors(_i,Ra));if(l<0)return null;let f=o*this.direction.dot(uf.cross(_i));if(f<0||l+f>a)return null;let c=-o*_i.dot(hf);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class i{constructor(e,t,n,r,s,a,o,l,f,c,u,d,m,x,y,h){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f,c,u,d,m,x,y,h)}set(e,t,n,r,s,a,o,l,f,c,u,d,m,x,y,h){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=f,p[6]=c,p[10]=u,p[14]=d,p[3]=m,p[7]=x,p[11]=y,p[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),s=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),f=Math.sin(r),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*c,m=a*u,x=o*c,y=o*u;t[0]=l*c,t[4]=-l*u,t[8]=f,t[1]=m+x*f,t[5]=d-y*f,t[9]=-o*l,t[2]=y-d*f,t[6]=x+m*f,t[10]=a*l}else if(e.order==="YXZ"){let d=l*c,m=l*u,x=f*c,y=f*u;t[0]=d+y*o,t[4]=x*o-m,t[8]=a*f,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=m*o-x,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*c,m=l*u,x=f*c,y=f*u;t[0]=d-y*o,t[4]=-a*u,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*c,t[9]=y-d*o,t[2]=-a*f,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*c,m=a*u,x=o*c,y=o*u;t[0]=l*c,t[4]=x*f-m,t[8]=d*f+y,t[1]=l*u,t[5]=y*f+d,t[9]=m*f-x,t[2]=-f,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*f,x=o*l,y=o*f;t[0]=l*c,t[4]=y-d*u,t[8]=x*u+m,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-f*c,t[6]=m*u+x,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,m=a*f,x=o*l,y=o*f;t[0]=l*c,t[4]=-u,t[8]=f*c,t[1]=d*u+y,t[5]=a*c,t[9]=m*u-x,t[2]=x*u-m,t[6]=o*c,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,wm)}lookAt(e,t,n){let r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Mi.crossVectors(n,ln),Mi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Mi.crossVectors(n,ln)),Mi.normalize(),Pa.crossVectors(ln,Mi),r[0]=Mi.x,r[4]=Pa.x,r[8]=ln.x,r[1]=Mi.y,r[5]=Pa.y,r[9]=ln.y,r[2]=Mi.z,r[6]=Pa.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],f=n[12],c=n[1],u=n[5],d=n[9],m=n[13],x=n[2],y=n[6],h=n[10],p=n[14],M=n[3],S=n[7],v=n[11],A=n[15],w=r[0],b=r[4],E=r[8],g=r[12],_=r[1],T=r[5],L=r[9],P=r[13],D=r[2],O=r[6],B=r[10],V=r[14],N=r[3],q=r[7],ae=r[11],ne=r[15];return s[0]=a*w+o*_+l*D+f*N,s[4]=a*b+o*T+l*O+f*q,s[8]=a*E+o*L+l*B+f*ae,s[12]=a*g+o*P+l*V+f*ne,s[1]=c*w+u*_+d*D+m*N,s[5]=c*b+u*T+d*O+m*q,s[9]=c*E+u*L+d*B+m*ae,s[13]=c*g+u*P+d*V+m*ne,s[2]=x*w+y*_+h*D+p*N,s[6]=x*b+y*T+h*O+p*q,s[10]=x*E+y*L+h*B+p*ae,s[14]=x*g+y*P+h*V+p*ne,s[3]=M*w+S*_+v*D+A*N,s[7]=M*b+S*T+v*O+A*q,s[11]=M*E+S*L+v*B+A*ae,s[15]=M*g+S*P+v*V+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],f=e[13],c=e[2],u=e[6],d=e[10],m=e[14],x=e[3],y=e[7],h=e[11],p=e[15];return x*(+s*l*u-r*f*u-s*o*d+n*f*d+r*o*m-n*l*m)+y*(+t*l*m-t*f*d+s*a*d-r*a*m+r*f*c-s*l*c)+h*(+t*f*u-t*o*m-s*a*u+n*a*m+s*o*c-n*f*c)+p*(-r*o*c-t*l*u+t*o*d+r*a*u-n*a*d+n*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],c=e[8],u=e[9],d=e[10],m=e[11],x=e[12],y=e[13],h=e[14],p=e[15],M=u*h*f-y*d*f+y*l*m-o*h*m-u*l*p+o*d*p,S=x*d*f-c*h*f-x*l*m+a*h*m+c*l*p-a*d*p,v=c*y*f-x*u*f+x*o*m-a*y*m-c*o*p+a*u*p,A=x*u*l-c*y*l-x*o*d+a*y*d+c*o*h-a*u*h,w=t*M+n*S+r*v+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return e[0]=M*b,e[1]=(y*d*s-u*h*s-y*r*m+n*h*m+u*r*p-n*d*p)*b,e[2]=(o*h*s-y*l*s+y*r*f-n*h*f-o*r*p+n*l*p)*b,e[3]=(u*l*s-o*d*s-u*r*f+n*d*f+o*r*m-n*l*m)*b,e[4]=S*b,e[5]=(c*h*s-x*d*s+x*r*m-t*h*m-c*r*p+t*d*p)*b,e[6]=(x*l*s-a*h*s-x*r*f+t*h*f+a*r*p-t*l*p)*b,e[7]=(a*d*s-c*l*s+c*r*f-t*d*f-a*r*m+t*l*m)*b,e[8]=v*b,e[9]=(x*u*s-c*y*s-x*n*m+t*y*m+c*n*p-t*u*p)*b,e[10]=(a*y*s-x*o*s+x*n*f-t*y*f-a*n*p+t*o*p)*b,e[11]=(c*o*s-a*u*s-c*n*f+t*u*f+a*n*m-t*o*m)*b,e[12]=A*b,e[13]=(c*y*r-x*u*r+x*n*d-t*y*d-c*n*h+t*u*h)*b,e[14]=(x*o*r-a*y*r-x*n*l+t*y*l+a*n*h-t*o*h)*b,e[15]=(a*u*r-c*o*r+c*n*l-t*u*l-a*n*d+t*o*d)*b,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,f=s*a,c=s*o;return this.set(f*a+n,f*o-r*l,f*l+r*o,0,f*o+r*l,c*o+n,c*l-r*a,0,f*l-r*o,c*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,f=s+s,c=a+a,u=o+o,d=s*f,m=s*c,x=s*u,y=a*c,h=a*u,p=o*u,M=l*f,S=l*c,v=l*u,A=n.x,w=n.y,b=n.z;return r[0]=(1-(y+p))*A,r[1]=(m+v)*A,r[2]=(x-S)*A,r[3]=0,r[4]=(m-v)*w,r[5]=(1-(d+p))*w,r[6]=(h+M)*w,r[7]=0,r[8]=(x+S)*b,r[9]=(h-M)*b,r[10]=(1-(d+y))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=_r.set(r[0],r[1],r[2]).length(),a=_r.set(r[4],r[5],r[6]).length(),o=_r.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Dn.copy(this);let f=1/s,c=1/a,u=1/o;return Dn.elements[0]*=f,Dn.elements[1]*=f,Dn.elements[2]*=f,Dn.elements[4]*=c,Dn.elements[5]*=c,Dn.elements[6]*=c,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,t.setFromRotationMatrix(Dn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Hn){let l=this.elements,f=2*s/(t-e),c=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),m,x;if(o===Hn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===bs)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Hn){let l=this.elements,f=1/(t-e),c=1/(n-r),u=1/(a-s),d=(t+e)*f,m=(n+r)*c,x,y;if(o===Hn)x=(a+s)*u,y=-2*u;else if(o===bs)x=s*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*f,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new k,Dn=new mt,bm=new k(0,0,0),wm=new k(1,1,1),Mi=new k,Pa=new k,ln=new k,Qu=new mt,eh=new ai,xn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],f=r[5],c=r[9],u=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,f),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eh.setFromEuler(this),this.setFromQuaternion(eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tm=0,th=new k,Mr=new ai,ti=new mt,Ia=new k,ms=new k,Am=new k,Em=new ai,nh=new k(1,0,0),ih=new k(0,1,0),rh=new k(0,0,1),sh={type:"added"},Cm={type:"removed"},Sr={type:"childadded",child:null},df={type:"childremoved",child:null},Pt=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new xn,n=new ai,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new We}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(nh,e)}rotateY(e){return this.rotateOnAxis(ih,e)}rotateZ(e){return this.rotateOnAxis(rh,e)}translateOnAxis(e,t){return th.copy(e).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nh,e)}translateY(e){return this.translateOnAxis(ih,e)}translateZ(e){return this.translateOnAxis(rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ia.copy(e):Ia.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ms,Ia,this.up):ti.lookAt(Ia,ms,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),Mr.setFromRotationMatrix(ti),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cm),df.child=e,this.dispatchEvent(df),df.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,Am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,c=l.length;f<c;f++){let u=l[f];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),f=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),f.length>0&&(n.textures=f),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){let l=[];for(let f in o){let c=o[f];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Pt.DEFAULT_UP=new k(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new k,ni=new k,pf=new k,ii=new k,br=new k,wr=new k,ah=new k,mf=new k,xf=new k,gf=new k,vf=new St,yf=new St,_f=new St,wi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Un.subVectors(e,t),r.cross(Un);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Un.subVectors(r,t),ni.subVectors(n,t),pf.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(ni),l=Un.dot(pf),f=ni.dot(ni),c=ni.dot(pf),u=a*f-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(f*l-o*c)*d,x=(a*c-o*l)*d;return s.set(1-m-x,x,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return vf.setScalar(0),yf.setScalar(0),_f.setScalar(0),vf.fromBufferAttribute(e,t),yf.fromBufferAttribute(e,n),_f.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(vf,s.x),a.addScaledVector(yf,s.y),a.addScaledVector(_f,s.z),a}static isFrontFacing(e,t,n,r){return Un.subVectors(n,t),ni.subVectors(e,t),Un.cross(ni).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Un.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;br.subVectors(r,n),wr.subVectors(s,n),mf.subVectors(e,n);let l=br.dot(mf),f=wr.dot(mf);if(l<=0&&f<=0)return t.copy(n);xf.subVectors(e,r);let c=br.dot(xf),u=wr.dot(xf);if(c>=0&&u<=c)return t.copy(r);let d=l*u-c*f;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(n).addScaledVector(br,a);gf.subVectors(e,s);let m=br.dot(gf),x=wr.dot(gf);if(x>=0&&m<=x)return t.copy(s);let y=m*f-l*x;if(y<=0&&f>=0&&x<=0)return o=f/(f-x),t.copy(n).addScaledVector(wr,o);let h=c*x-m*u;if(h<=0&&u-c>=0&&m-x>=0)return ah.subVectors(s,r),o=(u-c)/(u-c+(m-x)),t.copy(r).addScaledVector(ah,o);let p=1/(h+y+d);return a=y*p,o=d*p,t.copy(n).addScaledVector(br,a).addScaledVector(wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},La={h:0,s:0,l:0};function Mf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=vm(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Mf(a,s,e+1/3),this.g=Mf(a,s,e),this.b=Mf(a,s,e-1/3)}return tt.toWorkingColorSpace(this,r),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return tt.fromWorkingColorSpace(kt.copy(this),e),Math.round(Ke(kt.r*255,0,255))*65536+Math.round(Ke(kt.g*255,0,255))*256+Math.round(Ke(kt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(kt.copy(this),t);let n=kt.r,r=kt.g,s=kt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,f,c=(o+a)/2;if(o===a)l=0,f=0;else{let u=a-o;switch(f=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=f,e.l=c,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Ft){tt.fromWorkingColorSpace(kt.copy(this),e);let t=kt.r,n=kt.g,r=kt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(La);let n=rf(Si.h,La.h,t),r=rf(Si.s,La.s,t),s=rf(Si.l,La.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Ge;Ge.NAMES=hd;var Rm=0,oi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Wi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gt=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new k,Da=new Ae,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Df,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Df&&(e.usage=this.usage),e}};var Cs=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rs=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pm=0,mn=new mt,Sf=new Pt,Tr=new k,fn=new Ht,xs=new Ht,Dt=new k,dt=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nc(e)?Rs:Cs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Sf.lookAt(e),Sf.updateMatrix(),this.applyMatrix4(Sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(fn.min,xs.min),fn.expandByPoint(Dt),Dt.addVectors(fn.max,xs.max),fn.expandByPoint(Dt)):(fn.expandByPoint(xs.min),fn.expandByPoint(xs.max))}fn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Dt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Dt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let f=0,c=o.count;f<c;f++)Dt.fromBufferAttribute(o,f),l&&(Tr.fromBufferAttribute(e,f),Dt.add(Tr)),r=Math.max(r,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new k,l[E]=new k;let f=new k,c=new k,u=new k,d=new Ae,m=new Ae,x=new Ae,y=new k,h=new k;function p(E,g,_){f.fromBufferAttribute(n,E),c.fromBufferAttribute(n,g),u.fromBufferAttribute(n,_),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,g),x.fromBufferAttribute(s,_),c.sub(f),u.sub(f),m.sub(d),x.sub(d);let T=1/(m.x*x.y-x.x*m.y);isFinite(T)&&(y.copy(c).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(T),h.copy(u).multiplyScalar(m.x).addScaledVector(c,-x.x).multiplyScalar(T),o[E].add(y),o[g].add(y),o[_].add(y),l[E].add(h),l[g].add(h),l[_].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,g=M.length;E<g;++E){let _=M[E],T=_.start,L=_.count;for(let P=T,D=T+L;P<D;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new k,v=new k,A=new k,w=new k;function b(E){A.fromBufferAttribute(r,E),w.copy(A);let g=o[E];S.copy(g),S.sub(A.multiplyScalar(A.dot(g))).normalize(),v.crossVectors(w,g);let T=v.dot(l[E])<0?-1:1;a.setXYZW(E,S.x,S.y,S.z,T)}for(let E=0,g=M.length;E<g;++E){let _=M[E],T=_.start,L=_.count;for(let P=T,D=T+L;P<D;P+=3)b(e.getX(P+0)),b(e.getX(P+1)),b(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new k,s=new k,a=new k,o=new k,l=new k,f=new k,c=new k,u=new k;if(e)for(let d=0,m=e.count;d<m;d+=3){let x=e.getX(d+0),y=e.getX(d+1),h=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,h),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),f.fromBufferAttribute(n,h),o.add(c),l.add(c),f.add(c),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(h,f.x,f.y,f.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){let f=o.array,c=o.itemSize,u=o.normalized,d=new f.constructor(l.length*c),m=0,x=0;for(let y=0,h=l.length;y<h;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*c;for(let p=0;p<c;p++)d[x++]=f[m++]}return new At(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],f=e(l,n);t.setAttribute(o,f)}let s=this.morphAttributes;for(let o in s){let l=[],f=s[o];for(let c=0,u=f.length;c<u;c++){let d=f[c],m=e(d,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(e[f]=l[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let f=n[l];e.data.attributes[l]=f.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],c=[];for(let u=0,d=f.length;u<d;u++){let m=f[u];c.push(m.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let f in r){let c=r[f];this.setAttribute(f,c.clone(t))}let s=e.morphAttributes;for(let f in s){let c=[],u=s[f];for(let d=0,m=u.length;d<m;d++)c.push(u[d].clone(t));this.morphAttributes[f]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let f=0,c=a.length;f<c;f++){let u=a[f];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oh=new mt,zi=new no,Ua=new tn,lh=new k,Fa=new k,Na=new k,Ba=new k,bf=new k,Oa=new k,fh=new k,ka=new k,Je=class extends Pt{constructor(e=new dt,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Oa.set(0,0,0);for(let l=0,f=s.length;l<f;l++){let c=o[l],u=s[l];c!==0&&(bf.fromBufferAttribute(u,e),a?Oa.addScaledVector(bf,c):Oa.addScaledVector(bf.sub(t),c))}t.add(Oa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),zi.copy(e.ray).recast(e.near),!(Ua.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Ua,lh)===null||zi.origin.distanceToSquared(lh)>(e.far-e.near)**2))&&(oh.copy(s).invert(),zi.copy(e.ray).applyMatrix4(oh),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,f=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let h=d[x],p=a[h.materialIndex],M=Math.max(h.start,m.start),S=Math.min(o.count,Math.min(h.start+h.count,m.start+m.count));for(let v=M,A=S;v<A;v+=3){let w=o.getX(v),b=o.getX(v+1),E=o.getX(v+2);r=za(this,p,e,n,f,c,u,w,b,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{let x=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let h=x,p=y;h<p;h+=3){let M=o.getX(h),S=o.getX(h+1),v=o.getX(h+2);r=za(this,a,e,n,f,c,u,M,S,v),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let h=d[x],p=a[h.materialIndex],M=Math.max(h.start,m.start),S=Math.min(l.count,Math.min(h.start+h.count,m.start+m.count));for(let v=M,A=S;v<A;v+=3){let w=v,b=v+1,E=v+2;r=za(this,p,e,n,f,c,u,w,b,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{let x=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let h=x,p=y;h<p;h+=3){let M=h,S=h+1,v=h+2;r=za(this,a,e,n,f,c,u,M,S,v),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}}};function Im(i,e,t,n,r,s,a,o){let l;if(e.side===Nt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Fn,o),l===null)return null;ka.copy(o),ka.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(ka);return f<t.near||f>t.far?null:{distance:f,point:ka.clone(),object:i}}function za(i,e,t,n,r,s,a,o,l,f){i.getVertexPosition(o,Fa),i.getVertexPosition(l,Na),i.getVertexPosition(f,Ba);let c=Im(i,e,t,n,Fa,Na,Ba,fh);if(c){let u=new k;wi.getBarycoord(fh,Fa,Na,Ba,u),r&&(c.uv=wi.getInterpolatedAttribute(r,o,l,f,u,new Ae)),s&&(c.uv1=wi.getInterpolatedAttribute(s,o,l,f,u,new Ae)),a&&(c.normal=wi.getInterpolatedAttribute(a,o,l,f,u,new k),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:f,normal:new k,materialIndex:0};wi.getNormal(Fa,Na,Ba,d.normal),c.face=d,c.barycoord=u}return c}var gn=class i extends dt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],f=[],c=[],u=[],d=0,m=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(u,2));function x(y,h,p,M,S,v,A,w,b,E,g){let _=v/b,T=A/E,L=v/2,P=A/2,D=w/2,O=b+1,B=E+1,V=0,N=0,q=new k;for(let ae=0;ae<B;ae++){let ne=ae*T-P;for(let le=0;le<O;le++){let me=le*_-L;q[y]=me*M,q[h]=ne*S,q[p]=D,f.push(q.x,q.y,q.z),q[y]=0,q[h]=0,q[p]=w>0?1:-1,c.push(q.x,q.y,q.z),u.push(le/b),u.push(1-ae/E),V+=1}}for(let ae=0;ae<E;ae++)for(let ne=0;ne<b;ne++){let le=d+ne+O*ae,me=d+ne+O*(ae+1),Z=d+(ne+1)+O*(ae+1),H=d+(ne+1)+O*ae;l.push(le,me,H),l.push(me,Z,H),N+=6}o.addGroup(m,N,g),m+=N,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let r in n)e[r]=n[r]}return e}function Lm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ic(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var dd={clone:sr,merge:qt},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=Lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ps=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Hn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new k,ch=new Ae,uh=new Ae,zt=class extends Ps{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(nf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,ch,uh),t.subVectors(uh,ch)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/f,r*=a.width/l,n*=a.height/f}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ar=-90,Er=1,io=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zt(Ar,Er,e,t);r.layers=this.layers,this.add(r);let s=new zt(Ar,Er,e,t);s.layers=this.layers,this.add(s);let a=new zt(Ar,Er,e,t);a.layers=this.layers,this.add(a);let o=new zt(Ar,Er,e,t);o.layers=this.layers,this.add(o);let l=new zt(Ar,Er,e,t);l.layers=this.layers,this.add(l);let f=new zt(Ar,Er,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let f of t)this.remove(f);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,f,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,f),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(u,d,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Is=class extends Zt{constructor(e,t,n,r,s,a,o,l,f,c){e=e!==void 0?e:[],t=t!==void 0?t:tr,super(e,t,n,r,s,a,o,l,f,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ro=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Is(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new gn(5,5,5),s=new Tt({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:ci});s.uniforms.tEquirect.value=t;let a=new Je(r,s),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=Yt),new io(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var Ls=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var li=class extends Zt{constructor(e=null,t=1,n=1,r,s,a,o,l,f=Vt,c=Vt,u,d){super(null,a,o,l,f,c,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class extends At{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new mt,hh=new mt,Va=[],dh=new Ht,Fm=new mt,gs=new Je,vs=new tn,yn=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ht),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),dh.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),vs.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),e.ray.intersectsSphere(vs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Cr),hh.multiplyMatrices(n,Cr),gs.matrixWorld=hh,gs.raycast(e,Va);for(let a=0,o=Va.length;a<o;a++){let l=Va[a];l.instanceId=s,l.object=this,t.push(l)}Va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(r*this.count),r,this.count,hi,Bn));let s=this.morphTexture.source.data.data,a=0;for(let f=0;f<n.length;f++)a+=n[f];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},wf=new k,Nm=new k,Bm=new We,Vn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wf.subVectors(n,t).cross(Nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bm.getNormalMatrix(e),r=this.coplanarPoint(wf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new tn,Ha=new k,Dr=class{constructor(e=new Vn,t=new Vn,n=new Vn,r=new Vn,s=new Vn,a=new Vn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],f=r[4],c=r[5],u=r[6],d=r[7],m=r[8],x=r[9],y=r[10],h=r[11],p=r[12],M=r[13],S=r[14],v=r[15];if(n[0].setComponents(l-s,d-f,h-m,v-p).normalize(),n[1].setComponents(l+s,d+f,h+m,v+p).normalize(),n[2].setComponents(l+a,d+c,h+x,v+M).normalize(),n[3].setComponents(l-a,d-c,h-x,v-M).normalize(),n[4].setComponents(l-o,d-u,h-y,v-S).normalize(),t===Hn)n[5].setComponents(l+o,d+u,h+y,v+S).normalize();else if(t===bs)n[5].setComponents(o,u,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ha.x=r.normal.x>0?e.max.x:e.min.x,Ha.y=r.normal.y>0?e.max.y:e.min.y,Ha.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Zi=class extends Zt{constructor(e,t,n,r,s,a,o,l,f){super(e,t,n,r,s,a,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ds=class extends Zt{constructor(e,t,n,r,s,a,o,l,f,c=Gi){if(c!==Gi&&c!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Gi&&(n=Pi),n===void 0&&c===Xi&&(n=ir),super(null,r,s,a,o,l,c,n,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,f;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),f=n[r]-a,f<0)o=r+1;else if(f>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let c=n[r],d=n[r+1]-c,m=(a-c)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ae:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new k,r=[],s=[],a=[],o=new k,l=new mt;for(let m=0;m<=e;m++){let x=m/e;r[m]=this.getTangentAt(x,new k)}s[0]=new k,a[0]=new k;let f=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=f&&(f=c,n.set(1,0,0)),u<=f&&(f=u,n.set(0,1,0)),d<=f&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Ke(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(Ke(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],m*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends cn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),f=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=f-this.aY;l=d*c-m*u+this.aX,f=d*u+m*c+this.aY}return n.set(l,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},so=class extends Ur{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rc(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,f){r(a,o,f*(o-s),f*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,f,c,u){let d=(a-s)/f-(o-s)/(f+c)+(o-a)/c,m=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,m*=c,r(a,o,d,m)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Ga=new k,Tf=new rc,Af=new rc,Ef=new rc,ao=class extends cn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let f,c;this.closed||o>0?f=r[(o-1)%s]:(Ga.subVectors(r[0],r[1]).add(r[0]),f=Ga);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?c=r[(o+2)%s]:(Ga.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(f.distanceToSquared(u),m),y=Math.pow(u.distanceToSquared(d),m),h=Math.pow(d.distanceToSquared(c),m);y<1e-4&&(y=1),x<1e-4&&(x=y),h<1e-4&&(h=y),Tf.initNonuniformCatmullRom(f.x,u.x,d.x,c.x,x,y,h),Af.initNonuniformCatmullRom(f.y,u.y,d.y,c.y,x,y,h),Ef.initNonuniformCatmullRom(f.z,u.z,d.z,c.z,x,y,h)}else this.curveType==="catmullrom"&&(Tf.initCatmullRom(f.x,u.x,d.x,c.x,this.tension),Af.initCatmullRom(f.y,u.y,d.y,c.y,this.tension),Ef.initCatmullRom(f.z,u.z,d.z,c.z,this.tension));return n.set(Tf.calc(l),Af.calc(l),Ef.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ph(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Om(i,e){let t=1-i;return t*t*e}function km(i,e){return 2*(1-i)*i*e}function zm(i,e){return i*i*e}function ys(i,e,t,n){return Om(i,e)+km(i,t)+zm(i,n)}function Vm(i,e){let t=1-i;return t*t*t*e}function Hm(i,e){let t=1-i;return 3*t*t*i*e}function Gm(i,e){return 3*(1-i)*i*i*e}function Wm(i,e){return i*i*i*e}function _s(i,e,t,n,r){return Vm(i,e)+Hm(i,t)+Gm(i,n)+Wm(i,r)}var Us=class extends cn{constructor(e=new Ae,t=new Ae,n=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ae){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,r.x,s.x,a.x,o.x),_s(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends cn{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,r.x,s.x,a.x,o.x),_s(e,r.y,s.y,a.y,o.y),_s(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fs=class extends cn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends cn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends cn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ys(e,r.x,s.x,a.x),ys(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends cn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ys(e,r.x,s.x,a.x),ys(e,r.y,s.y,a.y),ys(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],f=r[a],c=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ph(o,l.x,f.x,c.x,u.x),ph(o,l.y,f.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}},mh=Object.freeze({__proto__:null,ArcCurve:so,CatmullRomCurve3:ao,CubicBezierCurve:Us,CubicBezierCurve3:oo,EllipseCurve:Ur,LineCurve:Fs,LineCurve3:lo,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:fo,SplineCurve:Bs}),co=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),f=l===0?0:1-a/l;return o.getPointAt(f,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let f=0;f<l.length;f++){let c=l[f];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new mh[r.type]().fromJSON(r))}return this}},Ji=class extends co{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fs(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ns(this.currentPoint.clone(),new Ae(e,t),new Ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Us(this.currentPoint.clone(),new Ae(e,t),new Ae(n,r),new Ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let f=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+f,t+c,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let f=new Ur(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=f.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(f);let c=f.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Os=class i extends dt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let f=this;r=Math.floor(r),s=Math.floor(s);let c=[],u=[],d=[],m=[],x=0,y=[],h=n/2,p=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(m,2));function M(){let v=new k,A=new k,w=0,b=(t-e)/n;for(let E=0;E<=s;E++){let g=[],_=E/s,T=_*(t-e)+e;for(let L=0;L<=r;L++){let P=L/r,D=P*l+o,O=Math.sin(D),B=Math.cos(D);A.x=T*O,A.y=-_*n+h,A.z=T*B,u.push(A.x,A.y,A.z),v.set(O,b,B).normalize(),d.push(v.x,v.y,v.z),m.push(P,1-_),g.push(x++)}y.push(g)}for(let E=0;E<r;E++)for(let g=0;g<s;g++){let _=y[g][E],T=y[g+1][E],L=y[g+1][E+1],P=y[g][E+1];(e>0||g!==0)&&(c.push(_,T,P),w+=3),(t>0||g!==s-1)&&(c.push(T,L,P),w+=3)}f.addGroup(p,w,0),p+=w}function S(v){let A=x,w=new Ae,b=new k,E=0,g=v===!0?e:t,_=v===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,h*_,0),d.push(0,_,0),m.push(.5,.5),x++;let T=x;for(let L=0;L<=r;L++){let D=L/r*l+o,O=Math.cos(D),B=Math.sin(D);b.x=g*B,b.y=h*_,b.z=g*O,u.push(b.x,b.y,b.z),d.push(0,_,0),w.x=O*.5+.5,w.y=B*.5*_+.5,m.push(w.x,w.y),x++}for(let L=0;L<r;L++){let P=A+L,D=T+L;v===!0?c.push(D,D+1,P):c.push(D+1,D,P),E+=3}f.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var uo=class i extends dt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),f(n),c(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let S=new k,v=new k,A=new k;for(let w=0;w<t.length;w+=3)m(t[w+0],S),m(t[w+1],v),m(t[w+2],A),l(S,v,A,M)}function l(M,S,v,A){let w=A+1,b=[];for(let E=0;E<=w;E++){b[E]=[];let g=M.clone().lerp(v,E/w),_=S.clone().lerp(v,E/w),T=w-E;for(let L=0;L<=T;L++)L===0&&E===w?b[E][L]=g:b[E][L]=g.clone().lerp(_,L/T)}for(let E=0;E<w;E++)for(let g=0;g<2*(w-E)-1;g++){let _=Math.floor(g/2);g%2===0?(d(b[E][_+1]),d(b[E+1][_]),d(b[E][_])):(d(b[E][_+1]),d(b[E+1][_+1]),d(b[E+1][_]))}}function f(M){let S=new k;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(M),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function c(){let M=new k;for(let S=0;S<s.length;S+=3){M.x=s[S+0],M.y=s[S+1],M.z=s[S+2];let v=h(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;a.push(v,1-A)}x(),u()}function u(){for(let M=0;M<a.length;M+=6){let S=a[M+0],v=a[M+2],A=a[M+4],w=Math.max(S,v,A),b=Math.min(S,v,A);w>.9&&b<.1&&(S<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function m(M,S){let v=M*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function x(){let M=new k,S=new k,v=new k,A=new k,w=new Ae,b=new Ae,E=new Ae;for(let g=0,_=0;g<s.length;g+=9,_+=6){M.set(s[g+0],s[g+1],s[g+2]),S.set(s[g+3],s[g+4],s[g+5]),v.set(s[g+6],s[g+7],s[g+8]),w.set(a[_+0],a[_+1]),b.set(a[_+2],a[_+3]),E.set(a[_+4],a[_+5]),A.copy(M).add(S).add(v).divideScalar(3);let T=h(A);y(w,_+0,M,T),y(b,_+2,S,T),y(E,_+4,v,T)}}function y(M,S,v,A){A<0&&M.x===1&&(a[S]=M.x-1),v.x===0&&v.z===0&&(a[S]=A/2/Math.PI+.5)}function h(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ei=class extends Ji{constructor(e){super(e),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ji().fromJSON(r))}return this}},qm={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=pd(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,f,c,u,d,m;if(n&&(s=Km(i,e,s,t)),i.length>80*t){o=f=i[0],l=c=i[1];for(let x=t;x<r;x+=t)u=i[x],d=i[x+1],u<o&&(o=u),d<l&&(l=d),u>f&&(f=u),d>c&&(c=d);m=Math.max(f-o,c-l),m=m!==0?32767/m:0}return ks(s,a,t,o,l,m,0),a}};function pd(i,e,t,n,r){let s,a;if(r===ox(i,e,t,n)>0)for(s=e;s<t;s+=n)a=xh(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=xh(s,i[s],i[s+1],a);return a&&ml(a,a.next)&&(Vs(a),a=a.next),a}function Ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ml(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Vs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ks(i,e,t,n,r,s,a){if(!i)return;!a&&s&&tx(i,n,r,s);let o=i,l,f;for(;i.prev!==i.next;){if(l=i.prev,f=i.next,s?Ym(i,n,r,s):Xm(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(f.i/t|0),Vs(i),i=f.next,o=f.next;continue}if(i=f,i===o){a?a===1?(i=Zm(Ki(i),e,t),ks(i,e,t,n,r,s,2)):a===2&&Jm(i,e,t,n,r,s):ks(Ki(i),e,t,n,r,s,1);break}}}function Xm(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,f=n.y,c=r<s?r<a?r:a:s<a?s:a,u=o<l?o<f?o:f:l<f?l:f,d=r>s?r>a?r:a:s>a?s:a,m=o>l?o>f?o:f:l>f?l:f,x=n.next;for(;x!==e;){if(x.x>=c&&x.x<=d&&x.y>=u&&x.y<=m&&Rr(r,o,s,l,a,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Ym(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Mt(r,s,a)>=0)return!1;let o=r.x,l=s.x,f=a.x,c=r.y,u=s.y,d=a.y,m=o<l?o<f?o:f:l<f?l:f,x=c<u?c<d?c:d:u<d?u:d,y=o>l?o>f?o:f:l>f?l:f,h=c>u?c>d?c:d:u>d?u:d,p=Uf(m,x,e,t,n),M=Uf(y,h,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=p&&v&&v.z<=M;){if(S.x>=m&&S.x<=y&&S.y>=x&&S.y<=h&&S!==r&&S!==a&&Rr(o,c,l,u,f,d,S.x,S.y)&&Mt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=m&&v.x<=y&&v.y>=x&&v.y<=h&&v!==r&&v!==a&&Rr(o,c,l,u,f,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=m&&S.x<=y&&S.y>=x&&S.y<=h&&S!==r&&S!==a&&Rr(o,c,l,u,f,d,S.x,S.y)&&Mt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=m&&v.x<=y&&v.y>=x&&v.y<=h&&v!==r&&v!==a&&Rr(o,c,l,u,f,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Zm(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!ml(r,s)&&md(r,n,n.next,s)&&zs(r,s)&&zs(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Vs(n),Vs(n.next),n=i=s),n=n.next}while(n!==i);return Ki(n)}function Jm(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rx(a,o)){let l=xd(a,o);a=Ki(a,a.next),l=Ki(l,l.next),ks(a,e,t,n,r,s,0),ks(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Km(i,e,t,n){let r=[],s,a,o,l,f;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,f=pd(i,o,l,n,!1),f===f.next&&(f.steiner=!0),r.push(ix(f));for(r.sort($m),s=0;s<r.length;s++)t=jm(r[s],t);return t}function $m(i,e){return i.x-e.x}function jm(i,e){let t=Qm(i,e);if(!t)return e;let n=xd(t,i);return Ki(n,n.next),Ki(t,t.next)}function Qm(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,r=t.x<t.next.x?t:t.next,d===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,f=r.y,c=1/0,u;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Rr(a<f?s:n,a,l,f,a<f?n:s,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(s-t.x),zs(t,i)&&(u<c||u===c&&(t.x>r.x||t.x===r.x&&ex(r,t)))&&(r=t,c=u)),t=t.next;while(t!==o);return r}function ex(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function tx(i,e,t,n){let r=i;do r.z===0&&(r.z=Uf(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,nx(r)}function nx(i){let e,t,n,r,s,a,o,l,f=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<f&&(o++,n=n.nextZ,!!n);e++);for(l=f;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,f*=2}while(a>1);return i}function Uf(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ix(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rr(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function rx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sx(i,e)&&(zs(i,e)&&zs(e,i)&&ax(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||ml(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ml(i,e){return i.x===e.x&&i.y===e.y}function md(i,e,t,n){let r=qa(Mt(i,e,t)),s=qa(Mt(i,e,n)),a=qa(Mt(t,n,i)),o=qa(Mt(t,n,e));return!!(r!==s&&a!==o||r===0&&Wa(i,t,e)||s===0&&Wa(i,n,e)||a===0&&Wa(t,i,n)||o===0&&Wa(t,e,n))}function Wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qa(i){return i>0?1:i<0?-1:0}function sx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&md(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zs(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function ax(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xd(i,e){let t=new Ff(i.i,i.x,i.y),n=new Ff(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function xh(i,e,t,n){let r=new Ff(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ff(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ox(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Ir=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];gh(e),vh(n,e);let a=e.length;t.forEach(gh);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,vh(n,t[l]);let o=qm.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function gh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hs=class i extends uo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Nn=class i extends dt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),f=o+1,c=l+1,u=e/o,d=t/l,m=[],x=[],y=[],h=[];for(let p=0;p<c;p++){let M=p*d-a;for(let S=0;S<f;S++){let v=S*u-s;x.push(v,-M,0),y.push(0,0,1),h.push(S/o),h.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let S=M+f*p,v=M+f*(p+1),A=M+1+f*(p+1),w=M+1+f*p;m.push(S,v,w),m.push(v,A,w)}this.setIndex(m),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var $i=class i extends dt{constructor(e=new Ei([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)f(e);else for(let c=0;c<e.length;c++)f(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(s,3)),this.setAttribute("uv",new ot(a,2));function f(c){let u=r.length/3,d=c.extractPoints(t),m=d.shape,x=d.holes;Ir.isClockWise(m)===!1&&(m=m.reverse());for(let h=0,p=x.length;h<p;h++){let M=x[h];Ir.isClockWise(M)===!0&&(x[h]=M.reverse())}let y=Ir.triangulateShape(m,x);for(let h=0,p=x.length;h<p;h++){let M=x[h];m=m.concat(M)}for(let h=0,p=m.length;h<p;h++){let M=m[h];r.push(M.x,M.y,0),s.push(0,0,1),a.push(M.x,M.y)}for(let h=0,p=y.length;h<p;h++){let M=y[h],S=M[0]+u,v=M[1]+u,A=M[2]+u;n.push(S,v,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return lx(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function lx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var ji=class i extends dt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),f=0,c=[],u=new k,d=new k,m=[],x=[],y=[],h=[];for(let p=0;p<=n;p++){let M=[],S=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(r+w*s)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(r+w*s)*Math.sin(a+S*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),h.push(w+v,1-S),M.push(f++)}c.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let S=c[p][M+1],v=c[p][M],A=c[p+1][M],w=c[p+1][M+1];(p!==0||a>0)&&m.push(S,v,w),(p!==n-1||l<Math.PI)&&m.push(v,A,w)}this.setIndex(m),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qi=class i extends dt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],f=[],c=new k,u=new k,d=new k;for(let m=0;m<=n;m++)for(let x=0;x<=r;x++){let y=x/r*s,h=m/n*Math.PI*2;u.x=(e+t*Math.cos(h))*Math.cos(y),u.y=(e+t*Math.cos(h))*Math.sin(y),u.z=t*Math.sin(h),o.push(u.x,u.y,u.z),c.x=e*Math.cos(y),c.y=e*Math.sin(y),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),f.push(x/r),f.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=r;x++){let y=(r+1)*m+x-1,h=(r+1)*(m-1)+x-1,p=(r+1)*(m-1)+x,M=(r+1)*m+x;a.push(y,h,M),a.push(h,p,M)}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gs=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nn=class extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ho=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},po=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mo=class extends er{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rf,endingEnd:Rf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pf:s=e,o=2*t-n;break;case If:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pf:a=e,l=2*n-t;break;case If:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let f=(n-t)*.5,c=this.valueSize;this._weightPrev=f/(t-o),this._weightNext=f/(l-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-t)/(r-t),y=x*x,h=y*x,p=-d*h+2*d*y-d*x,M=(1+d)*h+(-1.5-2*d)*y+(-.5+d)*x+1,S=(-1-m)*h+(1.5+m)*y+.5*x,v=m*h-m*y;for(let A=0;A!==o;++A)s[A]=p*a[c+A]+M*a[f+A]+S*a[l+A]+v*a[u+A];return s}},xo=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,c=(n-t)/(r-t),u=1-c;for(let d=0;d!==o;++d)s[d]=a[f+d]*u+a[l+d]*c;return s}},go=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xa(t,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xa(e.times,Array),values:Xa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&fx(r))for(let o=0,l=r.length;o!==l;++o){let f=r[o];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ya,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,f=e[o],c=e[o+1];if(f!==c&&(o!==1||f!==e[0]))if(r)l=!0;else{let u=o*n,d=u-n,m=u+n;for(let x=0;x!==n;++x){let y=t[u+x];if(y!==t[d+x]||y!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,f=0;f!==n;++f)t[l+f]=t[o+f];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=$a;var Ci=class extends _n{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ms;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends _n{};vo.prototype.ValueTypeName="color";var yo=class extends _n{};yo.prototype.ValueTypeName="number";var _o=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),f=e*o;for(let c=f+o;f!==c;f+=4)ai.slerpFlat(s,0,a,f-o,a,f,l);return s}},Ws=class extends _n{InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends _n{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ms;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends _n{};Mo.prototype.ValueTypeName="vector";var So=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return f.push(c,u),this},this.removeHandler=function(c){let u=f.indexOf(c);return u!==-1&&f.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=f.length;u<d;u+=2){let m=f[u],x=f[u+1];if(m.global&&(m.lastIndex=0),m.test(c))return x}return null}}},gd=new So,bo=class{constructor(e){this.manager=e!==void 0?e:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xs=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cf=new mt,yh=new k,_h=new k,Nf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(yh),_h.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_h),t.updateMatrixWorld(),Cf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ys=class extends Ps{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,a=s+f*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bf=class extends Nf{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Bf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fi=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var wo=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var sc="\\[\\]\\.:\\/",cx=new RegExp("["+sc+"]","g"),ac="[^"+sc+"]",ux="[^"+sc.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",ac),dx=/(WCOD+)?/.source.replace("WCOD",ux),px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),xx=new RegExp("^"+hx+dx+px+mx+"$"),gx=["material","materials","bones","map"],Of=class{constructor(e,t,n){let r=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){let t=xx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);gx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===f){f=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let a=e[r];if(a===void 0){let f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Of;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);function oc(i,e,t,n){let r=vx(n);switch(t){case Zf:return i*e;case Kf:return i*e;case $f:return i*e*2;case hi:return i*e/r.components*r.byteLength;case ko:return i*e/r.components*r.byteLength;case jf:return i*e*2/r.components*r.byteLength;case zo:return i*e*2/r.components*r.byteLength;case Jf:return i*e*3/r.components*r.byteLength;case Mn:return i*e*4/r.components*r.byteLength;case Vo:return i*e*4/r.components*r.byteLength;case $s:case js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qs:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:case qo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case Wo:return Math.max(i,8)*Math.max(e,8)/2;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ta:case fl:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qf:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vx(i){switch(i){case Xn:case qf:return{byteLength:1,components:1};case Fr:case Xf:case Nr:return{byteLength:2,components:1};case Bo:case Oo:return{byteLength:2,components:4};case Pi:case No:case Bn:return{byteLength:4,components:1};case Yf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function _x(i){let e=new WeakMap;function t(o,l){let f=o.array,c=o.usage,u=f.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,f,c),o.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(f instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,f){let c=l.array,u=l.updateRanges;if(i.bindBuffer(f,o),u.length===0)i.bufferSubData(f,0,c);else{u.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<u.length;m++){let x=u[d],y=u[m];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,u[d]=y)}u.length=d+1;for(let m=0,x=u.length;m<x;m++){let y=u[m];i.bufferSubData(f,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let f=e.get(o);if(f===void 0)e.set(o,t(o,l));else if(f.version<o.version){if(f.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,o,l),f.version=o.version}}return{get:r,remove:s,update:a}}var Mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ex=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ux=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Fx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,qx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Xx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,dg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_g=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Pg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,s0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,c0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,E0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,C0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,R0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,F0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,k0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,V0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,G0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,q0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,J0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,j0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Mx,alphahash_pars_fragment:Sx,alphamap_fragment:bx,alphamap_pars_fragment:wx,alphatest_fragment:Tx,alphatest_pars_fragment:Ax,aomap_fragment:Ex,aomap_pars_fragment:Cx,batching_pars_vertex:Rx,batching_vertex:Px,begin_vertex:Ix,beginnormal_vertex:Lx,bsdfs:Dx,iridescence_fragment:Ux,bumpmap_pars_fragment:Fx,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Bx,clipping_planes_pars_vertex:Ox,clipping_planes_vertex:kx,color_fragment:zx,color_pars_fragment:Vx,color_pars_vertex:Hx,color_vertex:Gx,common:Wx,cube_uv_reflection_fragment:qx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:Yx,displacementmap_vertex:Zx,emissivemap_fragment:Jx,emissivemap_pars_fragment:Kx,colorspace_fragment:$x,colorspace_pars_fragment:jx,envmap_fragment:Qx,envmap_common_pars_fragment:eg,envmap_pars_fragment:tg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:dg,envmap_vertex:ig,fog_vertex:rg,fog_pars_vertex:sg,fog_fragment:ag,fog_pars_fragment:og,gradientmap_pars_fragment:lg,lightmap_pars_fragment:fg,lights_lambert_fragment:cg,lights_lambert_pars_fragment:ug,lights_pars_begin:hg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:xg,lights_phong_pars_fragment:gg,lights_physical_fragment:vg,lights_physical_pars_fragment:yg,lights_fragment_begin:_g,lights_fragment_maps:Mg,lights_fragment_end:Sg,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Ag,map_fragment:Eg,map_pars_fragment:Cg,map_particle_fragment:Rg,map_particle_pars_fragment:Pg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Dg,morphcolor_vertex:Ug,morphnormal_vertex:Fg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Bg,normal_fragment_begin:Og,normal_fragment_maps:kg,normal_pars_fragment:zg,normal_pars_vertex:Vg,normal_vertex:Hg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:Yg,opaque_fragment:Zg,packing:Jg,premultiplied_alpha_fragment:Kg,project_vertex:$g,dithering_fragment:jg,dithering_pars_fragment:Qg,roughnessmap_fragment:e0,roughnessmap_pars_fragment:t0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:r0,shadowmask_pars_fragment:s0,skinbase_vertex:a0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:f0,specularmap_fragment:c0,specularmap_pars_fragment:u0,tonemapping_fragment:h0,tonemapping_pars_fragment:d0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:x0,uv_pars_vertex:g0,uv_vertex:v0,worldpos_vertex:y0,background_vert:_0,background_frag:M0,backgroundCube_vert:S0,backgroundCube_frag:b0,cube_vert:w0,cube_frag:T0,depth_vert:A0,depth_frag:E0,distanceRGBA_vert:C0,distanceRGBA_frag:R0,equirect_vert:P0,equirect_frag:I0,linedashed_vert:L0,linedashed_frag:D0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:N0,meshlambert_frag:B0,meshmatcap_vert:O0,meshmatcap_frag:k0,meshnormal_vert:z0,meshnormal_frag:V0,meshphong_vert:H0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:q0,meshtoon_vert:X0,meshtoon_frag:Y0,points_vert:Z0,points_frag:J0,shadow_vert:K0,shadow_frag:$0,sprite_vert:j0,sprite_frag:Q0},ve={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Yn={basic:{uniforms:qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:qt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:qt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:qt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:qt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:qt([ve.points,ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:qt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:qt([ve.common,ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:qt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:qt([ve.sprite,ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:qt([ve.common,ve.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:qt([ve.lights,ve.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Yn.physical={uniforms:qt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var xl={r:0,b:0,g:0},ar=new xn,ev=new mt;function tv(i,e,t,n,r,s,a){let o=new Ge(0),l=s===!0?0:1,f,c,u=null,d=0,m=null;function x(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function y(S){let v=!1,A=x(S);A===null?p(o,l):A&&A.isColor&&(p(A,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(S,v){let A=x(v);A&&(A.isCubeTexture||A.mapping===Js)?(c===void 0&&(c=new Je(new gn(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:sr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ar.copy(v.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),c.material.uniforms.envMap.value=A,c.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ev.makeRotationFromEuler(ar)),c.material.toneMapped=tt.getTransfer(A.colorSpace)!==ut,(u!==A||d!==A.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,m=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(f===void 0&&(f=new Je(new Nn(2,2),new Tt({name:"BackgroundMaterial",uniforms:sr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=A,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.toneMapped=tt.getTransfer(A.colorSpace)!==ut,A.matrixAutoUpdate===!0&&A.updateMatrix(),f.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,u=A,d=A.version,m=i.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null))}function p(S,v){S.getRGB(xl,ic(i)),n.buffers.color.setClear(xl.r,xl.g,xl.b,v,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),f!==void 0&&(f.geometry.dispose(),f.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:y,addToRenderList:h,dispose:M}}function nv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(_,T,L,P,D){let O=!1,B=u(P,L,T);s!==B&&(s=B,f(s.object)),O=m(_,P,L,D),O&&x(_,P,L,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(_,T,L,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function f(_){return i.bindVertexArray(_)}function c(_){return i.deleteVertexArray(_)}function u(_,T,L){let P=L.wireframe===!0,D=n[_.id];D===void 0&&(D={},n[_.id]=D);let O=D[T.id];O===void 0&&(O={},D[T.id]=O);let B=O[P];return B===void 0&&(B=d(l()),O[P]=B),B}function d(_){let T=[],L=[],P=[];for(let D=0;D<t;D++)T[D]=0,L[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:P,object:_,attributes:{},index:null}}function m(_,T,L,P){let D=s.attributes,O=T.attributes,B=0,V=L.getAttributes();for(let N in V)if(V[N].location>=0){let ae=D[N],ne=O[N];if(ne===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),ae===void 0||ae.attribute!==ne||ne&&ae.data!==ne.data)return!0;B++}return s.attributesNum!==B||s.index!==P}function x(_,T,L,P){let D={},O=T.attributes,B=0,V=L.getAttributes();for(let N in V)if(V[N].location>=0){let ae=O[N];ae===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor));let ne={};ne.attribute=ae,ae&&ae.data&&(ne.data=ae.data),D[N]=ne,B++}s.attributes=D,s.attributesNum=B,s.index=P}function y(){let _=s.newAttributes;for(let T=0,L=_.length;T<L;T++)_[T]=0}function h(_){p(_,0)}function p(_,T){let L=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;L[_]=1,P[_]===0&&(i.enableVertexAttribArray(_),P[_]=1),D[_]!==T&&(i.vertexAttribDivisor(_,T),D[_]=T)}function M(){let _=s.newAttributes,T=s.enabledAttributes;for(let L=0,P=T.length;L<P;L++)T[L]!==_[L]&&(i.disableVertexAttribArray(L),T[L]=0)}function S(_,T,L,P,D,O,B){B===!0?i.vertexAttribIPointer(_,T,L,D,O):i.vertexAttribPointer(_,T,L,P,D,O)}function v(_,T,L,P){y();let D=P.attributes,O=L.getAttributes(),B=T.defaultAttributeValues;for(let V in O){let N=O[V];if(N.location>=0){let q=D[V];if(q===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(q=_.instanceColor)),q!==void 0){let ae=q.normalized,ne=q.itemSize,le=e.get(q);if(le===void 0)continue;let me=le.buffer,Z=le.type,H=le.bytesPerElement,ue=Z===i.INT||Z===i.UNSIGNED_INT||q.gpuType===No;if(q.isInterleavedBufferAttribute){let F=q.data,Y=F.stride,fe=q.offset;if(F.isInstancedInterleavedBuffer){for(let he=0;he<N.locationSize;he++)p(N.location+he,F.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let he=0;he<N.locationSize;he++)h(N.location+he);i.bindBuffer(i.ARRAY_BUFFER,me);for(let he=0;he<N.locationSize;he++)S(N.location+he,ne/N.locationSize,Z,ae,Y*H,(fe+ne/N.locationSize*he)*H,ue)}else{if(q.isInstancedBufferAttribute){for(let F=0;F<N.locationSize;F++)p(N.location+F,q.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let F=0;F<N.locationSize;F++)h(N.location+F);i.bindBuffer(i.ARRAY_BUFFER,me);for(let F=0;F<N.locationSize;F++)S(N.location+F,ne/N.locationSize,Z,ae,ne*H,ne/N.locationSize*F*H,ue)}}else if(B!==void 0){let ae=B[V];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(N.location,ae);break;case 3:i.vertexAttrib3fv(N.location,ae);break;case 4:i.vertexAttrib4fv(N.location,ae);break;default:i.vertexAttrib1fv(N.location,ae)}}}}M()}function A(){E();for(let _ in n){let T=n[_];for(let L in T){let P=T[L];for(let D in P)c(P[D].object),delete P[D];delete T[L]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let L in T){let P=T[L];for(let D in P)c(P[D].object),delete P[D];delete T[L]}delete n[_.id]}function b(_){for(let T in n){let L=n[T];if(L[_.id]===void 0)continue;let P=L[_.id];for(let D in P)c(P[D].object),delete P[D];delete L[_.id]}}function E(){g(),a=!0,s!==r&&(s=r,f(s.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:g,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:h,disableUnusedAttributes:M}}function iv(i,e,t){let n;function r(f){n=f}function s(f,c){i.drawArrays(n,f,c),t.update(c,n,1)}function a(f,c,u){u!==0&&(i.drawArraysInstanced(n,f,c,u),t.update(c,n,u))}function o(f,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,c,0,u);let m=0;for(let x=0;x<u;x++)m+=c[x];t.update(m,n,1)}function l(f,c,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f.length;x++)a(f[x],c[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(n,f,0,c,0,d,0,u);let x=0;for(let y=0;y<u;y++)x+=c[y]*d[y];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function rv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==Mn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let E=b===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Xn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Bn&&!E)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",c=l(f);c!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",c,"instead."),f=c);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:h,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:A,maxSamples:w}}function sv(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Vn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||r;return r=d,n=u.length,m},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,m){let x=u.clippingPlanes,y=u.clipIntersection,h=u.clipShadows,p=i.get(u);if(!r||x===null||x.length===0||s&&!h)s?c(null):f();else{let M=s?0:n,S=M*4,v=p.clippingState||null;l.value=v,v=c(x,d,S,m);for(let A=0;A!==S;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function f(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,m,x){let y=u!==null?u.length:0,h=null;if(y!==0){if(h=l.value,x!==!0||h===null){let p=m+y*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(h===null||h.length<p)&&(h=new Float32Array(p));for(let S=0,v=m;S!==y;++S,v+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(h,v),h[v+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,h}}function av(i){let e=new WeakMap;function t(a,o){return o===Do?a.mapping=tr:o===Uo&&(a.mapping=nr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Do||o===Uo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let f=new ro(l.height);return f.fromEquirectangularTexture(i,a),e.set(a,f),a.addEventListener("dispose",r),t(f.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var zr=4,vd=[.125,.215,.35,.446,.526,.582],fr=20,lc=new Ys,yd=new Ge,fc=null,cc=0,uc=0,hc=!1,lr=(1+Math.sqrt(5))/2,kr=1/lr,_d=[new k(-lr,kr,0),new k(lr,kr,0),new k(-kr,0,lr),new k(kr,0,lr),new k(0,lr,-kr),new k(0,lr,kr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],yl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){fc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fc,cc,uc),this._renderer.xr.enabled=hc,e.scissorTest=!1,gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Nr,format:Mn,colorSpace:Yi,depthBuffer:!1},r=Md(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ov(s)),this._blurMaterial=lv(s,e,t)}return r}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,lc)}_sceneToCubeUV(e,t,n,r){let o=new zt(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(yd),c.toneMapping=ui,c.autoClear=!1;let m=new Gt({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),x=new Je(new gn,m),y=!1,h=e.background;h?h.isColor&&(m.color.copy(h),e.background=null,y=!0):(m.color.copy(yd),y=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(f[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,f[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,f[p]));let S=this._cubeSize;gl(r,M*S,p>2?S:0,S,S),c.setRenderTarget(r),y&&c.render(x,o),c.render(e,o)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=d,c.autoClear=u,e.background=h}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===tr||e.mapping===nr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;gl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,lc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=_d[(r-s-1)%_d.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Je(this._lodPlanes[r],f),d=f.uniforms,m=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*fr-1),y=s/x,h=isFinite(s)?1+Math.floor(c*y):fr;h>fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${fr}`);let p=[],M=0;for(let b=0;b<fr;++b){let E=b/y,g=Math.exp(-E*E/2);p.push(g),b===0?M+=g:b<h&&(M+=2*g)}for(let b=0;b<p.length;b++)p[b]=p[b]/M;d.envMap.value=e.texture,d.samples.value=h,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=x,d.mipInt.value=S-n;let v=this._sizeLods[r],A=3*v*(r>S-zr?r-S+zr:0),w=4*(this._cubeSize-v);gl(t,A,w,3*v,2*v),l.setRenderTarget(t),l.render(u,lc)}};function ov(i){let e=[],t=[],n=[],r=i,s=i-zr+1+vd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-zr?l=vd[a-i+zr-1]:a===0&&(l=0),n.push(l);let f=1/(o-2),c=-f,u=1+f,d=[c,c,u,c,u,u,c,c,u,u,c,u],m=6,x=6,y=3,h=2,p=1,M=new Float32Array(y*x*m),S=new Float32Array(h*x*m),v=new Float32Array(p*x*m);for(let w=0;w<m;w++){let b=w%3*2/3-1,E=w>2?0:-1,g=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];M.set(g,y*x*w),S.set(d,h*x*w);let _=[w,w,w,w,w,w];v.set(_,p*x*w)}let A=new dt;A.setAttribute("position",new At(M,y)),A.setAttribute("uv",new At(S,h)),A.setAttribute("faceIndex",new At(v,p)),e.push(A),r>zr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Md(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=Js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function lv(i,e,t){let n=new Float32Array(fr),r=new k(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Sd(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function bd(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Sc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function fv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,f=l===Do||l===Uo,c=l===tr||l===nr;if(f||c){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new yl(i)),u=f?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return f&&m&&m.height>0||c&&m&&r(m)?(t===null&&(t=new yl(i)),u=f?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,f=6;for(let c=0;c<f;c++)o[c]!==void 0&&l++;return l===f}function s(o){let l=o.target;l.removeEventListener("dispose",s);let f=e.get(l);f!==void 0&&(e.delete(l),f.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function cv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function uv(i,e,t,n){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER)}function f(u){let d=[],m=u.index,x=u.attributes.position,y=0;if(m!==null){let M=m.array;y=m.version;for(let S=0,v=M.length;S<v;S+=3){let A=M[S+0],w=M[S+1],b=M[S+2];d.push(A,w,w,b,b,A)}}else if(x!==void 0){let M=x.array;y=x.version;for(let S=0,v=M.length/3-1;S<v;S+=3){let A=S+0,w=S+1,b=S+2;d.push(A,w,w,b,b,A)}}else return;let h=new(nc(d)?Rs:Cs)(d,1);h.version=y;let p=s.get(u);p&&e.remove(p),s.set(u,h)}function c(u){let d=s.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&f(u)}else f(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function hv(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*a),t.update(m,n,1)}function f(d,m,x){x!==0&&(i.drawElementsInstanced(n,m,s,d*a,x),t.update(m,n,x))}function c(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,x);let h=0;for(let p=0;p<x;p++)h+=m[p];t.update(h,n,1)}function u(d,m,x,y){if(x===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<d.length;p++)f(d[p]/a,m[p],y[p]);else{h.multiDrawElementsInstancedWEBGL(n,m,0,s,d,0,y,0,x);let p=0;for(let M=0;M<x;M++)p+=m[M]*y[M];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function dv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function pv(i,e,t){let n=new WeakMap,r=new St;function s(a,o,l){let f=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let g=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",g)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;m===!0&&(S=1),x===!0&&(S=2),y===!0&&(S=3);let v=o.attributes.position.count*S,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*A*4*u),b=new As(w,v,A,u);b.type=Bn,b.needsUpdate=!0;let E=S*4;for(let _=0;_<u;_++){let T=h[_],L=p[_],P=M[_],D=v*A*4*_;for(let O=0;O<T.count;O++){let B=O*E;m===!0&&(r.fromBufferAttribute(T,O),w[D+B+0]=r.x,w[D+B+1]=r.y,w[D+B+2]=r.z,w[D+B+3]=0),x===!0&&(r.fromBufferAttribute(L,O),w[D+B+4]=r.x,w[D+B+5]=r.y,w[D+B+6]=r.z,w[D+B+7]=0),y===!0&&(r.fromBufferAttribute(P,O),w[D+B+8]=r.x,w[D+B+9]=r.y,w[D+B+10]=r.z,w[D+B+11]=P.itemSize===4?r.w:1)}}d={count:u,texture:b,size:new Ae(v,A)},n.set(o,d),o.addEventListener("dispose",g)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<f.length;y++)m+=f[y];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",f)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function mv(i,e,t,n){let r=new WeakMap;function s(l){let f=n.render.frame,c=l.geometry,u=e.get(l,c);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function a(){r=new WeakMap}function o(l){let f=l.target;f.removeEventListener("dispose",o),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:s,dispose:a}}var Hd=new Zt,wd=new Ds(1,1),Gd=new As,Wd=new to,qd=new Is,Td=[],Ad=[],Ed=new Float32Array(16),Cd=new Float32Array(9),Rd=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Td[r];if(s===void 0&&(s=new Float32Array(r),Td[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ml(i,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function _v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Rd.set(n),i.uniformMatrix2fv(this.addr,!1,Rd),Lt(t,n)}}function Mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),Lt(t,n)}}function Sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),Lt(t,n)}}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Iv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(wd.compareFunction=ec,s=wd):s=Hd,t.setTexture2D(e||s,r)}function Lv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Wd,r)}function Dv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||qd,r)}function Uv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Gd,r)}function Fv(i){switch(i){case 5126:return xv;case 35664:return gv;case 35665:return vv;case 35666:return yv;case 35674:return _v;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return bv;case 35667:case 35671:return wv;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Ev;case 36294:return Cv;case 36295:return Rv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Uv}}function Nv(i,e){i.uniform1fv(this.addr,e)}function Bv(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ov(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function kv(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function zv(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vv(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hv(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gv(i,e){i.uniform1iv(this.addr,e)}function Wv(i,e){i.uniform2iv(this.addr,e)}function qv(i,e){i.uniform3iv(this.addr,e)}function Xv(i,e){i.uniform4iv(this.addr,e)}function Yv(i,e){i.uniform1uiv(this.addr,e)}function Zv(i,e){i.uniform2uiv(this.addr,e)}function Jv(i,e){i.uniform3uiv(this.addr,e)}function Kv(i,e){i.uniform4uiv(this.addr,e)}function $v(i,e,t){let n=this.cache,r=e.length,s=Ml(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Hd,s[a])}function jv(i,e,t){let n=this.cache,r=e.length,s=Ml(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Wd,s[a])}function Qv(i,e,t){let n=this.cache,r=e.length,s=Ml(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||qd,s[a])}function ey(i,e,t){let n=this.cache,r=e.length,s=Ml(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Gd,s[a])}function ty(i){switch(i){case 5126:return Nv;case 35664:return Bv;case 35665:return Ov;case 35666:return kv;case 35674:return zv;case 35675:return Vv;case 35676:return Hv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return qv;case 35669:case 35673:return Xv;case 5125:return Yv;case 36294:return Zv;case 36295:return Jv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return ey}}var pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fv(t.type)}},mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ty(t.type)}},xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},dc=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function ny(i,e,t){let n=i.name,r=n.length;for(dc.lastIndex=0;;){let s=dc.exec(n),a=dc.lastIndex,o=s[1],l=s[2]==="]",f=s[3];if(l&&(o=o|0),f===void 0||f==="["&&a+2===r){Pd(t,f===void 0?new pc(o,i,e):new mc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new xc(o),Pd(t,u)),t=u}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ny(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Id(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var iy=37297,ry=0;function sy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ld=new We;function ay(i){tt._getMatrix(Ld,tt.workingColorSpace,i);let e=`mat3( ${Ld.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Ss:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+sy(i.getShaderSource(e),a)}else return r}function oy(i,e){let t=ay(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ly(i,e){let t;switch(e){case Wh:t="Linear";break;case qh:t="Reinhard";break;case Xh:t="Cineon";break;case Yh:t="ACESFilmic";break;case Jh:t="AgX";break;case Kh:t="Neutral";break;case Zh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vl=new k;function fy(){tt.getLuminanceCoefficients(vl);let i=vl.x.toFixed(4),e=vl.y.toFixed(4),t=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function uy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function na(i){return i!==""}function Ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(dy,my)}var py=new Map;function my(i,e){let t=Ze[e];if(t===void 0){let n=py.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gc(t)}var xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(xy,gy)}function gy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(e="SHADOWMAP_TYPE_VSM"),e}function yy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tr:case nr:e="ENVMAP_TYPE_CUBE";break;case Js:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _y(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===nr&&(e="ENVMAP_MODE_REFRACTION"),e}function My(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lo:e="ENVMAP_BLENDING_MULTIPLY";break;case Hh:e="ENVMAP_BLENDING_MIX";break;case Gh:e="ENVMAP_BLENDING_ADD";break}return e}function Sy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function by(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=vy(t),f=yy(t),c=_y(t),u=My(t),d=Sy(t),m=cy(t),x=uy(s),y=r.createProgram(),h,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(na).join(`
`),h.length>0&&(h+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(na).join(`
`),p.length>0&&(p+=`
`)):(h=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),p=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ui?ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,oy("linearToOutputTexel",t.outputColorSpace),fy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=gc(a),a=Ud(a,t),a=Fd(a,t),o=gc(o),o=Ud(o,t),o=Fd(o,t),a=Nd(a),o=Nd(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,p=["#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+h+a,v=M+p+o,A=Id(r,r.VERTEX_SHADER,S),w=Id(r,r.FRAGMENT_SHADER,v);r.attachShader(y,A),r.attachShader(y,w),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function b(T){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(y).trim(),P=r.getShaderInfoLog(A).trim(),D=r.getShaderInfoLog(w).trim(),O=!0,B=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,A,w);else{let V=Dd(r,A,"vertex"),N=Dd(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+V+`
`+N)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||D==="")&&(B=!1);B&&(T.diagnostics={runnable:O,programLog:L,vertexShader:{log:P,prefix:h},fragmentShader:{log:D,prefix:p}})}r.deleteShader(A),r.deleteShader(w),E=new Vr(r,y),g=hy(r,y)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let g;this.getAttributes=function(){return g===void 0&&b(this),g};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,iy)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ry++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=w,this}var wy=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yc(e),t.set(e,n)),n}},yc=class{constructor(e){this.id=wy++,this.code=e,this.usedTimes=0}};function Ty(i,e,t,n,r,s,a){let o=new Es,l=new vc,f=new Set,c=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(g){return f.add(g),g===0?"uv":`uv${g}`}function h(g,_,T,L,P){let D=L.fog,O=P.geometry,B=g.isMeshStandardMaterial?L.environment:null,V=(g.isMeshStandardMaterial?t:e).get(g.envMap||B),N=V&&V.mapping===Js?V.image.height:null,q=x[g.type];g.precision!==null&&(m=r.getMaxPrecision(g.precision),m!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",m,"instead."));let ae=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ne=ae!==void 0?ae.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let me,Z,H,ue;if(q){let ct=Yn[q];me=ct.vertexShader,Z=ct.fragmentShader}else me=g.vertexShader,Z=g.fragmentShader,l.update(g),H=l.getVertexShaderID(g),ue=l.getFragmentShaderID(g);let F=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),fe=P.isInstancedMesh===!0,he=P.isBatchedMesh===!0,te=!!g.map,K=!!g.matcap,j=!!V,U=!!g.aoMap,Re=!!g.lightMap,ge=!!g.bumpMap,Me=!!g.normalMap,de=!!g.displacementMap,re=!!g.emissiveMap,ie=!!g.metalnessMap,I=!!g.roughnessMap,C=g.anisotropy>0,X=g.clearcoat>0,oe=g.dispersion>0,se=g.iridescence>0,ee=g.sheen>0,we=g.transmission>0,Se=C&&!!g.anisotropyMap,Ce=X&&!!g.clearcoatMap,Qe=X&&!!g.clearcoatNormalMap,xe=X&&!!g.clearcoatRoughnessMap,Pe=se&&!!g.iridescenceMap,Ne=se&&!!g.iridescenceThicknessMap,ze=ee&&!!g.sheenColorMap,Ie=ee&&!!g.sheenRoughnessMap,je=!!g.specularMap,Ye=!!g.specularColorMap,pt=!!g.specularIntensityMap,z=we&&!!g.transmissionMap,ye=we&&!!g.thicknessMap,Q=!!g.gradientMap,ce=!!g.alphaMap,Te=g.alphaTest>0,be=!!g.alphaHash,Xe=!!g.extensions,bt=ui;g.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(bt=i.toneMapping);let Bt={shaderID:q,shaderType:g.type,shaderName:g.name,vertexShader:me,fragmentShader:Z,defines:g.defines,customVertexShaderID:H,customFragmentShaderID:ue,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:m,batching:he,batchingColor:he&&P._colorsTexture!==null,instancing:fe,instancingColor:fe&&P.instanceColor!==null,instancingMorph:fe&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Yi,alphaToCoverage:!!g.alphaToCoverage,map:te,matcap:K,envMap:j,envMapMode:j&&V.mapping,envMapCubeUVHeight:N,aoMap:U,lightMap:Re,bumpMap:ge,normalMap:Me,displacementMap:d&&de,emissiveMap:re,normalMapObjectSpace:Me&&g.normalMapType===ed,normalMapTangentSpace:Me&&g.normalMapType===pl,metalnessMap:ie,roughnessMap:I,anisotropy:C,anisotropyMap:Se,clearcoat:X,clearcoatMap:Ce,clearcoatNormalMap:Qe,clearcoatRoughnessMap:xe,dispersion:oe,iridescence:se,iridescenceMap:Pe,iridescenceThicknessMap:Ne,sheen:ee,sheenColorMap:ze,sheenRoughnessMap:Ie,specularMap:je,specularColorMap:Ye,specularIntensityMap:pt,transmission:we,transmissionMap:z,thicknessMap:ye,gradientMap:Q,opaque:g.transparent===!1&&g.blending===Wi&&g.alphaToCoverage===!1,alphaMap:ce,alphaTest:Te,alphaHash:be,combine:g.combine,mapUv:te&&y(g.map.channel),aoMapUv:U&&y(g.aoMap.channel),lightMapUv:Re&&y(g.lightMap.channel),bumpMapUv:ge&&y(g.bumpMap.channel),normalMapUv:Me&&y(g.normalMap.channel),displacementMapUv:de&&y(g.displacementMap.channel),emissiveMapUv:re&&y(g.emissiveMap.channel),metalnessMapUv:ie&&y(g.metalnessMap.channel),roughnessMapUv:I&&y(g.roughnessMap.channel),anisotropyMapUv:Se&&y(g.anisotropyMap.channel),clearcoatMapUv:Ce&&y(g.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&y(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&y(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&y(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&y(g.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&y(g.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&y(g.sheenRoughnessMap.channel),specularMapUv:je&&y(g.specularMap.channel),specularColorMapUv:Ye&&y(g.specularColorMap.channel),specularIntensityMapUv:pt&&y(g.specularIntensityMap.channel),transmissionMapUv:z&&y(g.transmissionMap.channel),thicknessMapUv:ye&&y(g.thicknessMap.channel),alphaMapUv:ce&&y(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Me||C),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(te||ce),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Y,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:le,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:te&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===ut,decodeVideoTextureEmissive:re&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===ut,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===lt,flipSided:g.side===Nt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xe&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&g.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=f.has(1),Bt.vertexUv2s=f.has(2),Bt.vertexUv3s=f.has(3),f.clear(),Bt}function p(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let T in g.defines)_.push(T),_.push(g.defines[T]);return g.isRawShaderMaterial===!1&&(M(_,g),S(_,g),_.push(i.outputColorSpace)),_.push(g.customProgramCacheKey),_.join()}function M(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapCubeUVHeight),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.morphAttributeCount),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbes),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function S(g,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),g.push(o.mask)}function v(g){let _=x[g.type],T;if(_){let L=Yn[_];T=dd.clone(L.uniforms)}else T=g.uniforms;return T}function A(g,_){let T;for(let L=0,P=c.length;L<P;L++){let D=c[L];if(D.cacheKey===_){T=D,++T.usedTimes;break}}return T===void 0&&(T=new by(i,_,g,s),c.push(T)),T}function w(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),g.destroy()}}function b(g){l.remove(g)}function E(){l.dispose()}return{getParameters:h,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:E}}function Ay(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ey(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,m,x,y,h){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:x,renderOrder:u.renderOrder,z:y,group:h},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=y,p.group=h),e++,p}function o(u,d,m,x,y,h){let p=a(u,d,m,x,y,h);m.transmission>0?n.push(p):m.transparent===!0?r.push(p):t.push(p)}function l(u,d,m,x,y,h){let p=a(u,d,m,x,y,h);m.transmission>0?n.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function f(u,d){t.length>1&&t.sort(u||Ey),n.length>1&&n.sort(d||Od),r.length>1&&r.sort(d||Od)}function c(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:c,sort:f}}function Cy(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new kd,i.set(n,[a])):r>=s.length?(a=new kd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ry(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ge};break;case"SpotLight":t={position:new k,direction:new k,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Py(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Iy=0;function Ly(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dy(i){let e=new Ry,t=Py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new k);let r=new k,s=new mt,a=new mt;function o(f){let c=0,u=0,d=0;for(let g=0;g<9;g++)n.probe[g].set(0,0,0);let m=0,x=0,y=0,h=0,p=0,M=0,S=0,v=0,A=0,w=0,b=0;f.sort(Ly);for(let g=0,_=f.length;g<_;g++){let T=f[g],L=T.color,P=T.intensity,D=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)c+=L.r*P,u+=L.g*P,d+=L.b*P;else if(T.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(T.sh.coefficients[B],P);b++}else if(T.isDirectionalLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,N=t.get(T);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=T.shadow.matrix,M++}n.directional[m]=B,m++}else if(T.isSpotLight){let B=e.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(L).multiplyScalar(P),B.distance=D,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,n.spot[y]=B;let V=T.shadow;if(T.map&&(n.spotLightMap[A]=T.map,A++,V.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[y]=V.matrix,T.castShadow){let N=t.get(T);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.spotShadow[y]=N,n.spotShadowMap[y]=O,v++}y++}else if(T.isRectAreaLight){let B=e.get(T);B.color.copy(L).multiplyScalar(P),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),n.rectArea[h]=B,h++}else if(T.isPointLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){let V=T.shadow,N=t.get(T);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,n.pointShadow[x]=N,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=T.shadow.matrix,S++}n.point[x]=B,x++}else if(T.isHemisphereLight){let B=e.get(T);B.skyColor.copy(T.color).multiplyScalar(P),B.groundColor.copy(T.groundColor).multiplyScalar(P),n.hemi[p]=B,p++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==m||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==h||E.hemiLength!==p||E.numDirectionalShadows!==M||E.numPointShadows!==S||E.numSpotShadows!==v||E.numSpotMaps!==A||E.numLightProbes!==b)&&(n.directional.length=m,n.spot.length=y,n.rectArea.length=h,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=b,E.directionalLength=m,E.pointLength=x,E.spotLength=y,E.rectAreaLength=h,E.hemiLength=p,E.numDirectionalShadows=M,E.numPointShadows=S,E.numSpotShadows=v,E.numSpotMaps=A,E.numLightProbes=b,n.version=Iy++)}function l(f,c){let u=0,d=0,m=0,x=0,y=0,h=c.matrixWorldInverse;for(let p=0,M=f.length;p<M;p++){let S=f[p];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(h),u++}else if(S.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(h),v.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(h),m++}else if(S.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(h),a.identity(),s.copy(S.matrixWorld),s.premultiply(h),a.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(h),d++}else if(S.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(h),y++}}}return{setup:o,setupView:l,state:n}}function zd(i){let e=new Dy(i),t=[],n=[];function r(c){f.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let f={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Uy(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new zd(i),e.set(r,[o])):s>=a.length?(o=new zd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function By(i,e,t){let n=new Dr,r=new Ae,s=new Ae,a=new St,o=new ho({depthPacking:Qh}),l=new po,f={},c=t.maxTextureSize,u={[Fn]:Nt,[Nt]:Fn,[lt]:lt},d=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Fy,fragmentShader:Ny}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new dt;x.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Je(x,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zf;let p=this.type;this.render=function(w,b,E){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||w.length===0)return;let g=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ci),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=p!==Wn&&this.type===Wn,D=p===Wn&&this.type!==Wn;for(let O=0,B=w.length;O<B;O++){let V=w[O],N=V.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let q=N.getFrameExtents();if(r.multiply(q),s.copy(N.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/q.x),r.x=s.x*q.x,N.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/q.y),r.y=s.y*q.y,N.mapSize.y=s.y)),N.map===null||P===!0||D===!0){let ne=this.type!==Wn?{minFilter:Vt,magFilter:Vt}:{};N.map!==null&&N.map.dispose(),N.map=new Gn(r.x,r.y,ne),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let ae=N.getViewportCount();for(let ne=0;ne<ae;ne++){let le=N.getViewport(ne);a.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),L.viewport(a),N.updateMatrices(V,ne),n=N.getFrustum(),v(b,E,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===Wn&&M(N,E),N.needsUpdate=!1}p=this.type,h.needsUpdate=!1,i.setRenderTarget(g,_,T)};function M(w,b){let E=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Gn(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,E,d,y,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,E,m,y,null)}function S(w,b,E,g){let _=null,T=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)_=T;else if(_=E.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let L=_.uuid,P=b.uuid,D=f[L];D===void 0&&(D={},f[L]=D);let O=D[P];O===void 0&&(O=_.clone(),D[P]=O,b.addEventListener("dispose",A)),_=O}if(_.visible=b.visible,_.wireframe=b.wireframe,g===Wn?_.side=b.shadowSide!==null?b.shadowSide:b.side:_.side=b.shadowSide!==null?b.shadowSide:u[b.side],_.alphaMap=b.alphaMap,_.alphaTest=b.alphaTest,_.map=b.map,_.clipShadows=b.clipShadows,_.clippingPlanes=b.clippingPlanes,_.clipIntersection=b.clipIntersection,_.displacementMap=b.displacementMap,_.displacementScale=b.displacementScale,_.displacementBias=b.displacementBias,_.wireframeLinewidth=b.wireframeLinewidth,_.linewidth=b.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=E}return _}function v(w,b,E,g,_){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let P=e.update(w),D=w.material;if(Array.isArray(D)){let O=P.groups;for(let B=0,V=O.length;B<V;B++){let N=O[B],q=D[N.materialIndex];if(q&&q.visible){let ae=S(w,q,g,_);w.onBeforeShadow(i,w,b,E,P,ae,N),i.renderBufferDirect(E,null,P,ae,w,N),w.onAfterShadow(i,w,b,E,P,ae,N)}}}else if(D.visible){let O=S(w,D,g,_);w.onBeforeShadow(i,w,b,E,P,O,null),i.renderBufferDirect(E,null,P,O,w,null),w.onAfterShadow(i,w,b,E,P,O,null)}}let L=w.children;for(let P=0,D=L.length;P<D;P++)v(L[P],b,E,g,_)}function A(w){w.target.removeEventListener("dispose",A);for(let E in f){let g=f[E],_=w.target.uuid;_ in g&&(g[_].dispose(),delete g[_])}}}var Oy={[To]:Ao,[Eo]:Po,[Co]:Io,[qi]:Ro,[Ao]:To,[Po]:Eo,[Io]:Co,[Ro]:qi};function ky(i,e){function t(){let z=!1,ye=new St,Q=null,ce=new St(0,0,0,0);return{setMask:function(Te){Q!==Te&&!z&&(i.colorMask(Te,Te,Te,Te),Q=Te)},setLocked:function(Te){z=Te},setClear:function(Te,be,Xe,bt,Bt){Bt===!0&&(Te*=bt,be*=bt,Xe*=bt),ye.set(Te,be,Xe,bt),ce.equals(ye)===!1&&(i.clearColor(Te,be,Xe,bt),ce.copy(ye))},reset:function(){z=!1,Q=null,ce.set(-1,0,0,0)}}}function n(){let z=!1,ye=!1,Q=null,ce=null,Te=null;return{setReversed:function(be){if(ye!==be){let Xe=e.get("EXT_clip_control");ye?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let bt=Te;Te=null,this.setClear(bt)}ye=be},getReversed:function(){return ye},setTest:function(be){be?F(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(be){Q!==be&&!z&&(i.depthMask(be),Q=be)},setFunc:function(be){if(ye&&(be=Oy[be]),ce!==be){switch(be){case To:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=be}},setLocked:function(be){z=be},setClear:function(be){Te!==be&&(ye&&(be=1-be),i.clearDepth(be),Te=be)},reset:function(){z=!1,Q=null,ce=null,Te=null,ye=!1}}}function r(){let z=!1,ye=null,Q=null,ce=null,Te=null,be=null,Xe=null,bt=null,Bt=null;return{setTest:function(ct){z||(ct?F(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(ct){ye!==ct&&!z&&(i.stencilMask(ct),ye=ct)},setFunc:function(ct,Pn,jn){(Q!==ct||ce!==Pn||Te!==jn)&&(i.stencilFunc(ct,Pn,jn),Q=ct,ce=Pn,Te=jn)},setOp:function(ct,Pn,jn){(be!==ct||Xe!==Pn||bt!==jn)&&(i.stencilOp(ct,Pn,jn),be=ct,Xe=Pn,bt=jn)},setLocked:function(ct){z=ct},setClear:function(ct){Bt!==ct&&(i.clearStencil(ct),Bt=ct)},reset:function(){z=!1,ye=null,Q=null,ce=null,Te=null,be=null,Xe=null,bt=null,Bt=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,f=new WeakMap,c={},u={},d=new WeakMap,m=[],x=null,y=!1,h=null,p=null,M=null,S=null,v=null,A=null,w=null,b=new Ge(0,0,0),E=0,g=!1,_=null,T=null,L=null,P=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=V>=2);let q=null,ae={},ne=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),me=new St().fromArray(ne),Z=new St().fromArray(le);function H(z,ye,Q,ce){let Te=new Uint8Array(4),be=i.createTexture();i.bindTexture(z,be),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Q;Xe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ye+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return be}let ue={};ue[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(i.DEPTH_TEST),a.setFunc(qi),ge(!1),Me(kf),F(i.CULL_FACE),U(ci);function F(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function Y(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function fe(z,ye){return u[z]!==ye?(i.bindFramebuffer(z,ye),u[z]=ye,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function he(z,ye){let Q=m,ce=!1;if(z){Q=d.get(ye),Q===void 0&&(Q=[],d.set(ye,Q));let Te=z.textures;if(Q.length!==Te.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Xe=Te.length;be<Xe;be++)Q[be]=i.COLOR_ATTACHMENT0+be;Q.length=Te.length,ce=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ce=!0);ce&&i.drawBuffers(Q)}function te(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let K={[Ai]:i.FUNC_ADD,[Th]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};K[Eh]=i.MIN,K[Ch]=i.MAX;let j={[Rh]:i.ZERO,[Ph]:i.ONE,[Ih]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[Bh]:i.SRC_ALPHA_SATURATE,[Fh]:i.DST_COLOR,[Dh]:i.DST_ALPHA,[Lh]:i.ONE_MINUS_SRC_COLOR,[Ja]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Uh]:i.ONE_MINUS_DST_ALPHA,[Oh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[zh]:i.CONSTANT_ALPHA,[Vh]:i.ONE_MINUS_CONSTANT_ALPHA};function U(z,ye,Q,ce,Te,be,Xe,bt,Bt,ct){if(z===ci){y===!0&&(Y(i.BLEND),y=!1);return}if(y===!1&&(F(i.BLEND),y=!0),z!==wh){if(z!==h||ct!==g){if((p!==Ai||v!==Ai)&&(i.blendEquation(i.FUNC_ADD),p=Ai,v=Ai),ct)switch(z){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vf:i.blendFunc(i.ONE,i.ONE);break;case Hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,S=null,A=null,w=null,b.set(0,0,0),E=0,h=z,g=ct}return}Te=Te||ye,be=be||Q,Xe=Xe||ce,(ye!==p||Te!==v)&&(i.blendEquationSeparate(K[ye],K[Te]),p=ye,v=Te),(Q!==M||ce!==S||be!==A||Xe!==w)&&(i.blendFuncSeparate(j[Q],j[ce],j[be],j[Xe]),M=Q,S=ce,A=be,w=Xe),(bt.equals(b)===!1||Bt!==E)&&(i.blendColor(bt.r,bt.g,bt.b,Bt),b.copy(bt),E=Bt),h=z,g=!1}function Re(z,ye){z.side===lt?Y(i.CULL_FACE):F(i.CULL_FACE);let Q=z.side===Nt;ye&&(Q=!Q),ge(Q),z.blending===Wi&&z.transparent===!1?U(ci):U(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let ce=z.stencilWrite;o.setTest(ce),ce&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),re(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(z){_!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),_=z)}function Me(z){z!==Mh?(F(i.CULL_FACE),z!==T&&(z===kf?i.cullFace(i.BACK):z===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),T=z}function de(z){z!==L&&(B&&i.lineWidth(z),L=z)}function re(z,ye,Q){z?(F(i.POLYGON_OFFSET_FILL),(P!==ye||D!==Q)&&(i.polygonOffset(ye,Q),P=ye,D=Q)):Y(i.POLYGON_OFFSET_FILL)}function ie(z){z?F(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function I(z){z===void 0&&(z=i.TEXTURE0+O-1),q!==z&&(i.activeTexture(z),q=z)}function C(z,ye,Q){Q===void 0&&(q===null?Q=i.TEXTURE0+O-1:Q=q);let ce=ae[Q];ce===void 0&&(ce={type:void 0,texture:void 0},ae[Q]=ce),(ce.type!==z||ce.texture!==ye)&&(q!==Q&&(i.activeTexture(Q),q=Q),i.bindTexture(z,ye||ue[z]),ce.type=z,ce.texture=ye)}function X(){let z=ae[q];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function oe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(z){me.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),me.copy(z))}function Ie(z){Z.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function je(z,ye){let Q=f.get(ye);Q===void 0&&(Q=new WeakMap,f.set(ye,Q));let ce=Q.get(z);ce===void 0&&(ce=i.getUniformBlockIndex(ye,z.name),Q.set(z,ce))}function Ye(z,ye){let ce=f.get(ye).get(z);l.get(ye)!==ce&&(i.uniformBlockBinding(ye,ce,z.__bindingPointIndex),l.set(ye,ce))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},q=null,ae={},u={},d=new WeakMap,m=[],x=null,y=!1,h=null,p=null,M=null,S=null,v=null,A=null,w=null,b=new Ge(0,0,0),E=0,g=!1,_=null,T=null,L=null,P=null,D=null,me.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:F,disable:Y,bindFramebuffer:fe,drawBuffers:he,useProgram:te,setBlending:U,setMaterial:Re,setFlipSided:ge,setCullFace:Me,setLineWidth:de,setPolygonOffset:re,setScissorTest:ie,activeTexture:I,bindTexture:C,unbindTexture:X,compressedTexImage2D:oe,compressedTexImage3D:se,texImage2D:Pe,texImage3D:Ne,updateUBOMapping:je,uniformBlockBinding:Ye,texStorage2D:Qe,texStorage3D:xe,texSubImage2D:ee,texSubImage3D:we,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ce,scissor:ze,viewport:Ie,reset:pt}}function zy(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ae,c=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,C){return m?new OffscreenCanvas(I,C):ws("canvas")}function y(I,C,X){let oe=1,se=ie(I);if((se.width>X||se.height>X)&&(oe=X/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ee=Math.floor(oe*se.width),we=Math.floor(oe*se.height);u===void 0&&(u=x(ee,we));let Se=C?x(ee,we):u;return Se.width=ee,Se.height=we,Se.getContext("2d").drawImage(I,0,0,ee,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+we+")."),Se}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function h(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,C,X,oe,se=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=C;if(C===i.RED&&(X===i.FLOAT&&(ee=i.R32F),X===i.HALF_FLOAT&&(ee=i.R16F),X===i.UNSIGNED_BYTE&&(ee=i.R8)),C===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.R8UI),X===i.UNSIGNED_SHORT&&(ee=i.R16UI),X===i.UNSIGNED_INT&&(ee=i.R32UI),X===i.BYTE&&(ee=i.R8I),X===i.SHORT&&(ee=i.R16I),X===i.INT&&(ee=i.R32I)),C===i.RG&&(X===i.FLOAT&&(ee=i.RG32F),X===i.HALF_FLOAT&&(ee=i.RG16F),X===i.UNSIGNED_BYTE&&(ee=i.RG8)),C===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RG8UI),X===i.UNSIGNED_SHORT&&(ee=i.RG16UI),X===i.UNSIGNED_INT&&(ee=i.RG32UI),X===i.BYTE&&(ee=i.RG8I),X===i.SHORT&&(ee=i.RG16I),X===i.INT&&(ee=i.RG32I)),C===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),X===i.UNSIGNED_INT&&(ee=i.RGB32UI),X===i.BYTE&&(ee=i.RGB8I),X===i.SHORT&&(ee=i.RGB16I),X===i.INT&&(ee=i.RGB32I)),C===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),X===i.UNSIGNED_INT&&(ee=i.RGBA32UI),X===i.BYTE&&(ee=i.RGBA8I),X===i.SHORT&&(ee=i.RGBA16I),X===i.INT&&(ee=i.RGBA32I)),C===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),C===i.RGBA){let we=se?Ss:tt.getTransfer(oe);X===i.FLOAT&&(ee=i.RGBA32F),X===i.HALF_FLOAT&&(ee=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ee=we===ut?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(I,C){let X;return I?C===null||C===Pi||C===ir?X=i.DEPTH24_STENCIL8:C===Bn?X=i.DEPTH32F_STENCIL8:C===Fr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Pi||C===ir?X=i.DEPTH_COMPONENT24:C===Bn?X=i.DEPTH_COMPONENT32F:C===Fr&&(X=i.DEPTH_COMPONENT16),X}function A(I,C){return h(I)===!0||I.isFramebufferTexture&&I.minFilter!==Vt&&I.minFilter!==Yt?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function w(I){let C=I.target;C.removeEventListener("dispose",w),E(C),C.isVideoTexture&&c.delete(C)}function b(I){let C=I.target;C.removeEventListener("dispose",b),_(C)}function E(I){let C=n.get(I);if(C.__webglInit===void 0)return;let X=I.source,oe=d.get(X);if(oe){let se=oe[C.__cacheKey];se.usedTimes--,se.usedTimes===0&&g(I),Object.keys(oe).length===0&&d.delete(X)}n.remove(I)}function g(I){let C=n.get(I);i.deleteTexture(C.__webglTexture);let X=I.source,oe=d.get(X);delete oe[C.__cacheKey],a.memory.textures--}function _(I){let C=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(C.__webglFramebuffer[oe]))for(let se=0;se<C.__webglFramebuffer[oe].length;se++)i.deleteFramebuffer(C.__webglFramebuffer[oe][se]);else i.deleteFramebuffer(C.__webglFramebuffer[oe]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[oe])}else{if(Array.isArray(C.__webglFramebuffer))for(let oe=0;oe<C.__webglFramebuffer.length;oe++)i.deleteFramebuffer(C.__webglFramebuffer[oe]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let oe=0;oe<C.__webglColorRenderbuffer.length;oe++)C.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[oe]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let X=I.textures;for(let oe=0,se=X.length;oe<se;oe++){let ee=n.get(X[oe]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(X[oe])}n.remove(I)}let T=0;function L(){T=0}function P(){let I=T;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),T+=1,I}function D(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function O(I,C){let X=n.get(I);if(I.isVideoTexture&&de(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let oe=I.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,I,C);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+C)}function B(I,C){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Z(X,I,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+C)}function V(I,C){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Z(X,I,C);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+C)}function N(I,C){let X=n.get(I);if(I.version>0&&X.__version!==I.version){H(X,I,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+C)}let q={[Lr]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},ae={[Vt]:i.NEAREST,[$h]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},ne={[td]:i.NEVER,[od]:i.ALWAYS,[nd]:i.LESS,[ec]:i.LEQUAL,[id]:i.EQUAL,[ad]:i.GEQUAL,[rd]:i.GREATER,[sd]:i.NOTEQUAL};function le(I,C){if(C.type===Bn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Yt||C.magFilter===Fo||C.magFilter===Ks||C.magFilter===qn||C.minFilter===Yt||C.minFilter===Fo||C.minFilter===Ks||C.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,q[C.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,q[C.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,q[C.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ae[C.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ae[C.minFilter]),C.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ne[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Vt||C.minFilter!==Ks&&C.minFilter!==qn||C.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function me(I,C){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",w));let oe=C.source,se=d.get(oe);se===void 0&&(se={},d.set(oe,se));let ee=D(C);if(ee!==I.__cacheKey){se[ee]===void 0&&(se[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),se[ee].usedTimes++;let we=se[I.__cacheKey];we!==void 0&&(se[I.__cacheKey].usedTimes--,we.usedTimes===0&&g(C)),I.__cacheKey=ee,I.__webglTexture=se[ee].texture}return X}function Z(I,C,X){let oe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(oe=i.TEXTURE_3D);let se=me(I,C),ee=C.source;t.bindTexture(oe,I.__webglTexture,i.TEXTURE0+X);let we=n.get(ee);if(ee.version!==we.__version||se===!0){t.activeTexture(i.TEXTURE0+X);let Se=tt.getPrimaries(tt.workingColorSpace),Ce=C.colorSpace===On?null:tt.getPrimaries(C.colorSpace),Qe=C.colorSpace===On||Se===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let xe=y(C.image,!1,r.maxTextureSize);xe=re(C,xe);let Pe=s.convert(C.format,C.colorSpace),Ne=s.convert(C.type),ze=S(C.internalFormat,Pe,Ne,C.colorSpace,C.isVideoTexture);le(oe,C);let Ie,je=C.mipmaps,Ye=C.isVideoTexture!==!0,pt=we.__version===void 0||se===!0,z=ee.dataReady,ye=A(C,xe);if(C.isDepthTexture)ze=v(C.format===Xi,C.type),pt&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,ze,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Pe,Ne,null));else if(C.isDataTexture)if(je.length>0){Ye&&pt&&t.texStorage2D(i.TEXTURE_2D,ye,ze,je[0].width,je[0].height);for(let Q=0,ce=je.length;Q<ce;Q++)Ie=je[Q],Ye?z&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ie.width,Ie.height,Pe,Ne,Ie.data):t.texImage2D(i.TEXTURE_2D,Q,ze,Ie.width,Ie.height,0,Pe,Ne,Ie.data);C.generateMipmaps=!1}else Ye?(pt&&t.texStorage2D(i.TEXTURE_2D,ye,ze,xe.width,xe.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe.width,xe.height,Pe,Ne,xe.data)):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Pe,Ne,xe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ye&&pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,ze,je[0].width,je[0].height,xe.depth);for(let Q=0,ce=je.length;Q<ce;Q++)if(Ie=je[Q],C.format!==Mn)if(Pe!==null)if(Ye){if(z)if(C.layerUpdates.size>0){let Te=oc(Ie.width,Ie.height,C.format,C.type);for(let be of C.layerUpdates){let Xe=Ie.data.subarray(be*Te/Ie.data.BYTES_PER_ELEMENT,(be+1)*Te/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,be,Ie.width,Ie.height,1,Pe,Xe)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ie.width,Ie.height,xe.depth,Pe,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,ze,Ie.width,Ie.height,xe.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Ie.width,Ie.height,xe.depth,Pe,Ne,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,ze,Ie.width,Ie.height,xe.depth,0,Pe,Ne,Ie.data)}else{Ye&&pt&&t.texStorage2D(i.TEXTURE_2D,ye,ze,je[0].width,je[0].height);for(let Q=0,ce=je.length;Q<ce;Q++)Ie=je[Q],C.format!==Mn?Pe!==null?Ye?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Ie.width,Ie.height,Pe,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,ze,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?z&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Ie.width,Ie.height,Pe,Ne,Ie.data):t.texImage2D(i.TEXTURE_2D,Q,ze,Ie.width,Ie.height,0,Pe,Ne,Ie.data)}else if(C.isDataArrayTexture)if(Ye){if(pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,ze,xe.width,xe.height,xe.depth),z)if(C.layerUpdates.size>0){let Q=oc(xe.width,xe.height,C.format,C.type);for(let ce of C.layerUpdates){let Te=xe.data.subarray(ce*Q/xe.data.BYTES_PER_ELEMENT,(ce+1)*Q/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,xe.width,xe.height,1,Pe,Ne,Te)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Pe,Ne,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,xe.width,xe.height,xe.depth,0,Pe,Ne,xe.data);else if(C.isData3DTexture)Ye?(pt&&t.texStorage3D(i.TEXTURE_3D,ye,ze,xe.width,xe.height,xe.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Pe,Ne,xe.data)):t.texImage3D(i.TEXTURE_3D,0,ze,xe.width,xe.height,xe.depth,0,Pe,Ne,xe.data);else if(C.isFramebufferTexture){if(pt)if(Ye)t.texStorage2D(i.TEXTURE_2D,ye,ze,xe.width,xe.height);else{let Q=xe.width,ce=xe.height;for(let Te=0;Te<ye;Te++)t.texImage2D(i.TEXTURE_2D,Te,ze,Q,ce,0,Pe,Ne,null),Q>>=1,ce>>=1}}else if(je.length>0){if(Ye&&pt){let Q=ie(je[0]);t.texStorage2D(i.TEXTURE_2D,ye,ze,Q.width,Q.height)}for(let Q=0,ce=je.length;Q<ce;Q++)Ie=je[Q],Ye?z&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pe,Ne,Ie):t.texImage2D(i.TEXTURE_2D,Q,ze,Pe,Ne,Ie);C.generateMipmaps=!1}else if(Ye){if(pt){let Q=ie(xe);t.texStorage2D(i.TEXTURE_2D,ye,ze,Q.width,Q.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,Ne,xe)}else t.texImage2D(i.TEXTURE_2D,0,ze,Pe,Ne,xe);h(C)&&p(oe),we.__version=ee.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function H(I,C,X){if(C.image.length!==6)return;let oe=me(I,C),se=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let ee=n.get(se);if(se.version!==ee.__version||oe===!0){t.activeTexture(i.TEXTURE0+X);let we=tt.getPrimaries(tt.workingColorSpace),Se=C.colorSpace===On?null:tt.getPrimaries(C.colorSpace),Ce=C.colorSpace===On||we===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Qe=C.isCompressedTexture||C.image[0].isCompressedTexture,xe=C.image[0]&&C.image[0].isDataTexture,Pe=[];for(let ce=0;ce<6;ce++)!Qe&&!xe?Pe[ce]=y(C.image[ce],!0,r.maxCubemapSize):Pe[ce]=xe?C.image[ce].image:C.image[ce],Pe[ce]=re(C,Pe[ce]);let Ne=Pe[0],ze=s.convert(C.format,C.colorSpace),Ie=s.convert(C.type),je=S(C.internalFormat,ze,Ie,C.colorSpace),Ye=C.isVideoTexture!==!0,pt=ee.__version===void 0||oe===!0,z=se.dataReady,ye=A(C,Ne);le(i.TEXTURE_CUBE_MAP,C);let Q;if(Qe){Ye&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,je,Ne.width,Ne.height);for(let ce=0;ce<6;ce++){Q=Pe[ce].mipmaps;for(let Te=0;Te<Q.length;Te++){let be=Q[Te];C.format!==Mn?ze!==null?Ye?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te,0,0,be.width,be.height,ze,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te,je,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te,0,0,be.width,be.height,ze,Ie,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te,je,be.width,be.height,0,ze,Ie,be.data)}}}else{if(Q=C.mipmaps,Ye&&pt){Q.length>0&&ye++;let ce=ie(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,je,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(xe){Ye?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Pe[ce].width,Pe[ce].height,ze,Ie,Pe[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,je,Pe[ce].width,Pe[ce].height,0,ze,Ie,Pe[ce].data);for(let Te=0;Te<Q.length;Te++){let Xe=Q[Te].image[ce].image;Ye?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te+1,0,0,Xe.width,Xe.height,ze,Ie,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te+1,je,Xe.width,Xe.height,0,ze,Ie,Xe.data)}}else{Ye?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ze,Ie,Pe[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,je,ze,Ie,Pe[ce]);for(let Te=0;Te<Q.length;Te++){let be=Q[Te];Ye?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te+1,0,0,ze,Ie,be.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Te+1,je,ze,Ie,be.image[ce])}}}h(C)&&p(i.TEXTURE_CUBE_MAP),ee.__version=se.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function ue(I,C,X,oe,se,ee){let we=s.convert(X.format,X.colorSpace),Se=s.convert(X.type),Ce=S(X.internalFormat,we,Se,X.colorSpace),Qe=n.get(C),xe=n.get(X);if(xe.__renderTarget=C,!Qe.__hasExternalTextures){let Pe=Math.max(1,C.width>>ee),Ne=Math.max(1,C.height>>ee);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,Ce,Pe,Ne,C.depth,0,we,Se,null):t.texImage2D(se,ee,Ce,Pe,Ne,0,we,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Me(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,se,xe.__webglTexture,0,ge(C)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,se,xe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function F(I,C,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),C.depthBuffer){let oe=C.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,ee=v(C.stencilBuffer,se),we=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=ge(C);Me(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ee,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ee,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ee,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,I)}else{let oe=C.textures;for(let se=0;se<oe.length;se++){let ee=oe[se],we=s.convert(ee.format,ee.colorSpace),Se=s.convert(ee.type),Ce=S(ee.internalFormat,we,Se,ee.colorSpace),Qe=ge(C);X&&Me(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Ce,C.width,C.height):Me(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,Ce,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let oe=n.get(C.depthTexture);oe.__renderTarget=C,(!oe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),O(C.depthTexture,0);let se=oe.__webglTexture,ee=ge(C);if(C.depthTexture.format===Gi)Me(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(C.depthTexture.format===Xi)Me(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function fe(I){let C=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let oe=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),oe){let se=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),C.__depthDisposeCallback=se}C.__boundDepthTexture=oe}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Y(C.__webglFramebuffer,I)}else if(X){C.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[oe]),C.__webglDepthbuffer[oe]===void 0)C.__webglDepthbuffer[oe]=i.createRenderbuffer(),F(C.__webglDepthbuffer[oe],I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=C.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),F(C.__webglDepthbuffer,I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(I,C,X){let oe=n.get(I);C!==void 0&&ue(oe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&fe(I)}function te(I){let C=I.texture,X=n.get(I),oe=n.get(C);I.addEventListener("dispose",b);let se=I.textures,ee=I.isWebGLCubeRenderTarget===!0,we=se.length>1;if(we||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=C.version,a.memory.textures++),ee){X.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[Se]=[];for(let Ce=0;Ce<C.mipmaps.length;Ce++)X.__webglFramebuffer[Se][Ce]=i.createFramebuffer()}else X.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let Se=0;Se<C.mipmaps.length;Se++)X.__webglFramebuffer[Se]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(we)for(let Se=0,Ce=se.length;Se<Ce;Se++){let Qe=n.get(se[Se]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Me(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Se=0;Se<se.length;Se++){let Ce=se[Se];X.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Se]);let Qe=s.convert(Ce.format,Ce.colorSpace),xe=s.convert(Ce.type),Pe=S(Ce.internalFormat,Qe,xe,Ce.colorSpace,I.isXRRenderTarget===!0),Ne=ge(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Pe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,X.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),F(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),le(i.TEXTURE_CUBE_MAP,C);for(let Se=0;Se<6;Se++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ce=0;Ce<C.mipmaps.length;Ce++)ue(X.__webglFramebuffer[Se][Ce],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce);else ue(X.__webglFramebuffer[Se],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);h(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let Se=0,Ce=se.length;Se<Ce;Se++){let Qe=se[Se],xe=n.get(Qe);t.bindTexture(i.TEXTURE_2D,xe.__webglTexture),le(i.TEXTURE_2D,Qe),ue(X.__webglFramebuffer,I,Qe,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),h(Qe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,oe.__webglTexture),le(Se,C),C.mipmaps&&C.mipmaps.length>0)for(let Ce=0;Ce<C.mipmaps.length;Ce++)ue(X.__webglFramebuffer[Ce],I,C,i.COLOR_ATTACHMENT0,Se,Ce);else ue(X.__webglFramebuffer,I,C,i.COLOR_ATTACHMENT0,Se,0);h(C)&&p(Se),t.unbindTexture()}I.depthBuffer&&fe(I)}function K(I){let C=I.textures;for(let X=0,oe=C.length;X<oe;X++){let se=C[X];if(h(se)){let ee=M(I),we=n.get(se).__webglTexture;t.bindTexture(ee,we),p(ee),t.unbindTexture()}}}let j=[],U=[];function Re(I){if(I.samples>0){if(Me(I)===!1){let C=I.textures,X=I.width,oe=I.height,se=i.COLOR_BUFFER_BIT,ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(I),Se=C.length>1;if(Se)for(let Ce=0;Ce<C.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ce=0;Ce<C.length;Ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);let Qe=n.get(C[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,X,oe,0,0,X,oe,se,i.NEAREST),l===!0&&(j.length=0,U.length=0,j.push(i.COLOR_ATTACHMENT0+Ce),I.depthBuffer&&I.resolveDepthBuffer===!1&&(j.push(ee),U.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Ce=0;Ce<C.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);let Qe=n.get(C[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let C=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ge(I){return Math.min(r.maxSamples,I.samples)}function Me(I){let C=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function de(I){let C=a.render.frame;c.get(I)!==C&&(c.set(I,C),I.update())}function re(I,C){let X=I.colorSpace,oe=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Yi&&X!==On&&(tt.getTransfer(X)===ut?(oe!==Mn||se!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(f.width=I.naturalWidth||I.width,f.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(f.width=I.displayWidth,f.height=I.displayHeight):(f.width=I.width,f.height=I.height),f}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=he,this.setupRenderTarget=te,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Me}function Vy(i,e){function t(n,r=On){let s,a=tt.getTransfer(r);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qf)return i.BYTE;if(n===Xf)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===No)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Nr)return i.HALF_FLOAT;if(n===Zf)return i.ALPHA;if(n===Jf)return i.RGB;if(n===Mn)return i.RGBA;if(n===Kf)return i.LUMINANCE;if(n===$f)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===hi)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===jf)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===$s||n===js||n===Qs||n===ea)if(a===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$s)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$s)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Go||n===Wo||n===qo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===Yo||n===Zo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xo||n===Yo)return a===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===Ko||n===$o||n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Jo)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===fl||n===cl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ta)return a===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qf||n===ul||n===hl||n===dl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ta)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hy={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){a=!0;for(let y of e.hand.values()){let h=t.getJointPose(y,n),p=this._getHandJoint(f,y);h!==null&&(p.matrix.fromArray(h.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=h.radius),p.visible=h!==null}let c=f.joints["index-finger-tip"],u=f.joints["thumb-tip"],d=c.position.distanceTo(u.position),m=.02,x=.005;f.inputState.pinching&&d>m+x?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&d<=m-x&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hy)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Zt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:Gy,fragmentShader:Wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends si{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,f=null,c=null,u=null,d=null,m=null,x=null,y=new _c,h=t.getContextAttributes(),p=null,M=null,S=[],v=[],A=new Ae,w=null,b=new zt;b.viewport=new St;let E=new zt;E.viewport=new St;let g=[b,E],_=new wo,T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let H=S[Z];return H===void 0&&(H=new ia,S[Z]=H),H.getTargetRaySpace()},this.getControllerGrip=function(Z){let H=S[Z];return H===void 0&&(H=new ia,S[Z]=H),H.getGripSpace()},this.getHand=function(Z){let H=S[Z];return H===void 0&&(H=new ia,S[Z]=H),H.getHandSpace()};function P(Z){let H=v.indexOf(Z.inputSource);if(H===-1)return;let ue=S[H];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,f||a),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",O);for(let Z=0;Z<S.length;Z++){let H=v[Z];H!==null&&(v[Z]=null,S[Z].disconnect(H))}T=null,L=null,y.reset(),e.setRenderTarget(p),m=null,d=null,u=null,r=null,M=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",D),r.addEventListener("inputsourceschange",O),h.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let ue=null,F=null,Y=null;h.depth&&(Y=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=h.stencil?Xi:Gi,F=h.stencil?ir:Pi);let fe={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(fe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Gn(d.textureWidth,d.textureHeight,{format:Mn,type:Xn,depthTexture:new Ds(d.textureWidth,d.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Gn(m.framebufferWidth,m.framebufferHeight,{format:Mn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await r.requestReferenceSpace(o),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function O(Z){for(let H=0;H<Z.removed.length;H++){let ue=Z.removed[H],F=v.indexOf(ue);F>=0&&(v[F]=null,S[F].disconnect(ue))}for(let H=0;H<Z.added.length;H++){let ue=Z.added[H],F=v.indexOf(ue);if(F===-1){for(let fe=0;fe<S.length;fe++)if(fe>=v.length){v.push(ue),F=fe;break}else if(v[fe]===null){v[fe]=ue,F=fe;break}if(F===-1)break}let Y=S[F];Y&&Y.connect(ue)}}let B=new k,V=new k;function N(Z,H,ue){B.setFromMatrixPosition(H.matrixWorld),V.setFromMatrixPosition(ue.matrixWorld);let F=B.distanceTo(V),Y=H.projectionMatrix.elements,fe=ue.projectionMatrix.elements,he=Y[14]/(Y[10]-1),te=Y[14]/(Y[10]+1),K=(Y[9]+1)/Y[5],j=(Y[9]-1)/Y[5],U=(Y[8]-1)/Y[0],Re=(fe[8]+1)/fe[0],ge=he*U,Me=he*Re,de=F/(-U+Re),re=de*-U;if(H.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(re),Z.translateZ(de),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Y[10]===-1)Z.projectionMatrix.copy(H.projectionMatrix),Z.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let ie=he+de,I=te+de,C=ge-re,X=Me+(F-re),oe=K*te/I*ie,se=j*te/I*ie;Z.projectionMatrix.makePerspective(C,X,oe,se,ie,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function q(Z,H){H===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(H.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let H=Z.near,ue=Z.far;y.texture!==null&&(y.depthNear>0&&(H=y.depthNear),y.depthFar>0&&(ue=y.depthFar)),_.near=E.near=b.near=H,_.far=E.far=b.far=ue,(T!==_.near||L!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,L=_.far),b.layers.mask=Z.layers.mask|2,E.layers.mask=Z.layers.mask|4,_.layers.mask=b.layers.mask|E.layers.mask;let F=Z.parent,Y=_.cameras;q(_,F);for(let fe=0;fe<Y.length;fe++)q(Y[fe],F);Y.length===2?N(_,b,E):_.projectionMatrix.copy(b.projectionMatrix),ae(Z,_,F)};function ae(Z,H,ue){ue===null?Z.matrix.copy(H.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(H.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(H.projectionMatrix),Z.projectionMatrixInverse.copy(H.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ja*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let ne=null;function le(Z,H){if(c=H.getViewerPose(f||a),x=H,c!==null){let ue=c.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let F=!1;ue.length!==_.cameras.length&&(_.cameras.length=0,F=!0);for(let fe=0;fe<ue.length;fe++){let he=ue[fe],te=null;if(m!==null)te=m.getViewport(he);else{let j=u.getViewSubImage(d,he);te=j.viewport,fe===0&&(e.setRenderTargetTextures(M,j.colorTexture,d.ignoreDepthValues?void 0:j.depthStencilTexture),e.setRenderTarget(M))}let K=g[fe];K===void 0&&(K=new zt,K.layers.enable(fe),K.viewport=new St,g[fe]=K),K.matrix.fromArray(he.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(he.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(te.x,te.y,te.width,te.height),fe===0&&(_.matrix.copy(K.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),F===!0&&_.cameras.push(K)}let Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")){let fe=u.getDepthInformation(ue[0]);fe&&fe.isValid&&fe.texture&&y.init(e,fe,r.renderState)}}for(let ue=0;ue<S.length;ue++){let F=v[ue],Y=S[ue];F!==null&&Y!==void 0&&Y.update(F,H,f||a)}ne&&ne(Z,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),x=null}let me=new Vd;me.setAnimationLoop(le),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}},or=new xn,qy=new mt;function Xy(i,e){function t(h,p){h.matrixAutoUpdate===!0&&h.updateMatrix(),p.value.copy(h.matrix)}function n(h,p){p.color.getRGB(h.fogColor.value,ic(i)),p.isFog?(h.fogNear.value=p.near,h.fogFar.value=p.far):p.isFogExp2&&(h.fogDensity.value=p.density)}function r(h,p,M,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(h,p):p.isMeshToonMaterial?(s(h,p),u(h,p)):p.isMeshPhongMaterial?(s(h,p),c(h,p)):p.isMeshStandardMaterial?(s(h,p),d(h,p),p.isMeshPhysicalMaterial&&m(h,p,v)):p.isMeshMatcapMaterial?(s(h,p),x(h,p)):p.isMeshDepthMaterial?s(h,p):p.isMeshDistanceMaterial?(s(h,p),y(h,p)):p.isMeshNormalMaterial?s(h,p):p.isLineBasicMaterial?(a(h,p),p.isLineDashedMaterial&&o(h,p)):p.isPointsMaterial?l(h,p,M,S):p.isSpriteMaterial?f(h,p):p.isShadowMaterial?(h.color.value.copy(p.color),h.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(h,p){h.opacity.value=p.opacity,p.color&&h.diffuse.value.copy(p.color),p.emissive&&h.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.bumpMap&&(h.bumpMap.value=p.bumpMap,t(p.bumpMap,h.bumpMapTransform),h.bumpScale.value=p.bumpScale,p.side===Nt&&(h.bumpScale.value*=-1)),p.normalMap&&(h.normalMap.value=p.normalMap,t(p.normalMap,h.normalMapTransform),h.normalScale.value.copy(p.normalScale),p.side===Nt&&h.normalScale.value.negate()),p.displacementMap&&(h.displacementMap.value=p.displacementMap,t(p.displacementMap,h.displacementMapTransform),h.displacementScale.value=p.displacementScale,h.displacementBias.value=p.displacementBias),p.emissiveMap&&(h.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,h.emissiveMapTransform)),p.specularMap&&(h.specularMap.value=p.specularMap,t(p.specularMap,h.specularMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,v=M.envMapRotation;S&&(h.envMap.value=S,or.copy(v),or.x*=-1,or.y*=-1,or.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),h.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(or)),h.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=p.reflectivity,h.ior.value=p.ior,h.refractionRatio.value=p.refractionRatio),p.lightMap&&(h.lightMap.value=p.lightMap,h.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,h.lightMapTransform)),p.aoMap&&(h.aoMap.value=p.aoMap,h.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,h.aoMapTransform))}function a(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform))}function o(h,p){h.dashSize.value=p.dashSize,h.totalSize.value=p.dashSize+p.gapSize,h.scale.value=p.scale}function l(h,p,M,S){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.size.value=p.size*M,h.scale.value=S*.5,p.map&&(h.map.value=p.map,t(p.map,h.uvTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function f(h,p){h.diffuse.value.copy(p.color),h.opacity.value=p.opacity,h.rotation.value=p.rotation,p.map&&(h.map.value=p.map,t(p.map,h.mapTransform)),p.alphaMap&&(h.alphaMap.value=p.alphaMap,t(p.alphaMap,h.alphaMapTransform)),p.alphaTest>0&&(h.alphaTest.value=p.alphaTest)}function c(h,p){h.specular.value.copy(p.specular),h.shininess.value=Math.max(p.shininess,1e-4)}function u(h,p){p.gradientMap&&(h.gradientMap.value=p.gradientMap)}function d(h,p){h.metalness.value=p.metalness,p.metalnessMap&&(h.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,h.metalnessMapTransform)),h.roughness.value=p.roughness,p.roughnessMap&&(h.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,h.roughnessMapTransform)),p.envMap&&(h.envMapIntensity.value=p.envMapIntensity)}function m(h,p,M){h.ior.value=p.ior,p.sheen>0&&(h.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),h.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(h.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,h.sheenColorMapTransform)),p.sheenRoughnessMap&&(h.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,h.sheenRoughnessMapTransform))),p.clearcoat>0&&(h.clearcoat.value=p.clearcoat,h.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(h.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,h.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(h.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nt&&h.clearcoatNormalScale.value.negate())),p.dispersion>0&&(h.dispersion.value=p.dispersion),p.iridescence>0&&(h.iridescence.value=p.iridescence,h.iridescenceIOR.value=p.iridescenceIOR,h.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(h.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,h.iridescenceMapTransform)),p.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),p.transmission>0&&(h.transmission.value=p.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(h.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,h.transmissionMapTransform)),h.thickness.value=p.thickness,p.thicknessMap&&(h.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=p.attenuationDistance,h.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(h.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(h.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=p.specularIntensity,h.specularColor.value.copy(p.specularColor),p.specularColorMap&&(h.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,h.specularColorMapTransform)),p.specularIntensityMap&&(h.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,h.specularIntensityMapTransform))}function x(h,p){p.matcap&&(h.matcap.value=p.matcap)}function y(h,p){let M=e.get(p).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Yy(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let v=S.program;n.uniformBlockBinding(M,v)}function f(M,S){let v=r[M.id];v===void 0&&(x(M),v=c(M),r[M.id]=v,M.addEventListener("dispose",h));let A=S.program;n.updateUBOMapping(M,A);let w=e.render.frame;s[M.id]!==w&&(d(M),s[M.id]=w)}function c(M){let S=u();M.__bindingPointIndex=S;let v=i.createBuffer(),A=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=r[M.id],v=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,b=v.length;w<b;w++){let E=Array.isArray(v[w])?v[w]:[v[w]];for(let g=0,_=E.length;g<_;g++){let T=E[g];if(m(T,w,g,A)===!0){let L=T.__offset,P=Array.isArray(T.value)?T.value:[T.value],D=0;for(let O=0;O<P.length;O++){let B=P[O],V=y(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,L+D,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,S,v,A){let w=M.value,b=S+"_"+v;if(A[b]===void 0)return typeof w=="number"||typeof w=="boolean"?A[b]=w:A[b]=w.clone(),!0;{let E=A[b];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return A[b]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function x(M){let S=M.uniforms,v=0,A=16;for(let b=0,E=S.length;b<E;b++){let g=Array.isArray(S[b])?S[b]:[S[b]];for(let _=0,T=g.length;_<T;_++){let L=g[_],P=Array.isArray(L.value)?L.value:[L.value];for(let D=0,O=P.length;D<O;D++){let B=P[D],V=y(B),N=v%A,q=N%V.boundary,ae=N+q;v+=q,ae!==0&&A-ae<V.storage&&(v+=A-ae),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=V.storage}}}let w=v%A;return w>0&&(v+=A-w),M.__size=v,M.__cache={},this}function y(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function h(M){let S=M.target;S.removeEventListener("dispose",h);let v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:f,dispose:p}}var _l=class{constructor(e={}){let{canvas:t=ld(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=new Uint32Array(4),y=new Int32Array(4),h=null,p=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=ui,this.toneMappingExposure=1;let v=this,A=!1,w=0,b=0,E=null,g=-1,_=null,T=new St,L=new St,P=null,D=new Ge(0),O=0,B=t.width,V=t.height,N=1,q=null,ae=null,ne=new St(0,0,B,V),le=new St(0,0,B,V),me=!1,Z=new Dr,H=!1,ue=!1;this.transmissionResolutionScale=1;let F=new mt,Y=new mt,fe=new k,he=new St,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function j(){return E===null?N:1}let U=n;function Re(R,G){return t.getContext(R,G)}try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){let G="webgl2";if(U=Re(G,R),U===null)throw Re(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ge,Me,de,re,ie,I,C,X,oe,se,ee,we,Se,Ce,Qe,xe,Pe,Ne,ze,Ie,je,Ye,pt,z;function ye(){ge=new cv(U),ge.init(),Ye=new Vy(U,ge),Me=new rv(U,ge,e,Ye),de=new ky(U,ge),Me.reverseDepthBuffer&&d&&de.buffers.depth.setReversed(!0),re=new dv(U),ie=new Ay,I=new zy(U,ge,de,ie,Me,Ye,re),C=new av(v),X=new fv(v),oe=new _x(U),pt=new nv(U,oe),se=new uv(U,oe,re,pt),ee=new mv(U,se,oe,re),ze=new pv(U,Me,I),xe=new sv(ie),we=new Ty(v,C,X,ge,Me,pt,xe),Se=new Xy(v,ie),Ce=new Cy,Qe=new Uy(ge),Ne=new tv(v,C,X,de,ee,m,l),Pe=new By(v,ee,Me),z=new Yy(U,re,Me,de),Ie=new iv(U,ge,re),je=new hv(U,ge,re),re.programs=we.programs,v.capabilities=Me,v.extensions=ge,v.properties=ie,v.renderLists=Ce,v.shadowMap=Pe,v.state=de,v.info=re}ye();let Q=new Mc(v,U);this.xr=Q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(B,V,!1))},this.getSize=function(R){return R.set(B,V)},this.setSize=function(R,G,J=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,V=G,t.width=Math.floor(R*N),t.height=Math.floor(G*N),J===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(B*N,V*N).floor()},this.setDrawingBufferSize=function(R,G,J){B=R,V=G,N=J,t.width=Math.floor(R*J),t.height=Math.floor(G*J),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(ne)},this.setViewport=function(R,G,J,$){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,G,J,$),de.viewport(T.copy(ne).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,G,J,$){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,G,J,$),de.scissor(L.copy(le).multiplyScalar(N).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(R){de.setScissorTest(me=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){ae=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(R=!0,G=!0,J=!0){let $=0;if(R){let W=!1;if(E!==null){let pe=E.texture.format;W=pe===Vo||pe===zo||pe===ko}if(W){let pe=E.texture.type,_e=pe===Xn||pe===Pi||pe===Fr||pe===ir||pe===Bo||pe===Oo,Ee=Ne.getClearColor(),Le=Ne.getClearAlpha(),Ve=Ee.r,He=Ee.g,Ue=Ee.b;_e?(x[0]=Ve,x[1]=He,x[2]=Ue,x[3]=Le,U.clearBufferuiv(U.COLOR,0,x)):(y[0]=Ve,y[1]=He,y[2]=Ue,y[3]=Le,U.clearBufferiv(U.COLOR,0,y))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT),J&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ne.dispose(),Ce.dispose(),Qe.dispose(),ie.dispose(),C.dispose(),X.dispose(),ee.dispose(),pt.dispose(),z.dispose(),we.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Hu),Q.removeEventListener("sessionend",Gu),Ni.stop()};function ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=re.autoReset,G=Pe.enabled,J=Pe.autoUpdate,$=Pe.needsUpdate,W=Pe.type;ye(),re.autoReset=R,Pe.enabled=G,Pe.autoUpdate=J,Pe.needsUpdate=$,Pe.type=W}function be(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Xe(R){let G=R.target;G.removeEventListener("dispose",Xe),bt(G)}function bt(R){Bt(R),ie.remove(R)}function Bt(R){let G=ie.get(R).programs;G!==void 0&&(G.forEach(function(J){we.releaseProgram(J)}),R.isShaderMaterial&&we.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,J,$,W,pe){G===null&&(G=te);let _e=W.isMesh&&W.matrixWorld.determinant()<0,Ee=fm(R,G,J,$,W);de.setMaterial($,_e);let Le=J.index,Ve=1;if($.wireframe===!0){if(Le=se.getWireframeAttribute(J),Le===void 0)return;Ve=2}let He=J.drawRange,Ue=J.attributes.position,et=He.start*Ve,st=(He.start+He.count)*Ve;pe!==null&&(et=Math.max(et,pe.start*Ve),st=Math.min(st,(pe.start+pe.count)*Ve)),Le!==null?(et=Math.max(et,0),st=Math.min(st,Le.count)):Ue!=null&&(et=Math.max(et,0),st=Math.min(st,Ue.count));let Ct=st-et;if(Ct<0||Ct===1/0)return;pt.setup(W,$,Ee,J,Le);let wt,nt=Ie;if(Le!==null&&(wt=oe.get(Le),nt=je,nt.setIndex(wt)),W.isMesh)$.wireframe===!0?(de.setLineWidth($.wireframeLinewidth*j()),nt.setMode(U.LINES)):nt.setMode(U.TRIANGLES);else if(W.isLine){let Fe=$.linewidth;Fe===void 0&&(Fe=1),de.setLineWidth(Fe*j()),W.isLineSegments?nt.setMode(U.LINES):W.isLineLoop?nt.setMode(U.LINE_LOOP):nt.setMode(U.LINE_STRIP)}else W.isPoints?nt.setMode(U.POINTS):W.isSprite&&nt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)nt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))nt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Fe=W._multiDrawStarts,Ut=W._multiDrawCounts,at=W._multiDrawCount,In=Le?oe.get(Le).bytesPerElement:1,mr=ie.get($).currentProgram.getUniforms();for(let on=0;on<at;on++)mr.setValue(U,"_gl_DrawID",on),nt.render(Fe[on]/In,Ut[on])}else if(W.isInstancedMesh)nt.renderInstances(et,Ct,W.count);else if(J.isInstancedBufferGeometry){let Fe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,Fe);nt.renderInstances(et,Ct,Ut)}else nt.render(et,Ct)};function ct(R,G,J){R.transparent===!0&&R.side===lt&&R.forceSinglePass===!1?(R.side=Nt,R.needsUpdate=!0,wa(R,G,J),R.side=Fn,R.needsUpdate=!0,wa(R,G,J),R.side=lt):wa(R,G,J)}this.compile=function(R,G,J=null){J===null&&(J=R),p=Qe.get(J),p.init(G),S.push(p),J.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==J&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let $=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let _e=0;_e<pe.length;_e++){let Ee=pe[_e];ct(Ee,J,W),$.add(Ee)}else ct(pe,J,W),$.add(pe)}),S.pop(),p=null,$},this.compileAsync=function(R,G,J=null){let $=this.compile(R,G,J);return new Promise(W=>{function pe(){if($.forEach(function(_e){ie.get(_e).currentProgram.isReady()&&$.delete(_e)}),$.size===0){W(R);return}setTimeout(pe,10)}ge.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Pn=null;function jn(R){Pn&&Pn(R)}function Hu(){Ni.stop()}function Gu(){Ni.start()}let Ni=new Vd;Ni.setAnimationLoop(jn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(R){Pn=R,Q.setAnimationLoop(R),R===null?Ni.stop():Ni.start()},Q.addEventListener("sessionstart",Hu),Q.addEventListener("sessionend",Gu),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(G),G=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,G,E),p=Qe.get(R,S.length),p.init(G),S.push(p),Y.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Z.setFromProjectionMatrix(Y),ue=this.localClippingEnabled,H=xe.init(this.clippingPlanes,ue),h=Ce.get(R,M.length),h.init(),M.push(h),Q.enabled===!0&&Q.isPresenting===!0){let pe=v.xr.getDepthSensingMesh();pe!==null&&ef(pe,G,-1/0,v.sortObjects)}ef(R,G,0,v.sortObjects),h.finish(),v.sortObjects===!0&&h.sort(q,ae),K=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,K&&Ne.addToRenderList(h,R),this.info.render.frame++,H===!0&&xe.beginShadows();let J=p.state.shadowsArray;Pe.render(J,R,G),H===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=h.opaque,W=h.transmissive;if(p.setupLights(),G.isArrayCamera){let pe=G.cameras;if(W.length>0)for(let _e=0,Ee=pe.length;_e<Ee;_e++){let Le=pe[_e];qu($,W,R,Le)}K&&Ne.render(R);for(let _e=0,Ee=pe.length;_e<Ee;_e++){let Le=pe[_e];Wu(h,R,Le,Le.viewport)}}else W.length>0&&qu($,W,R,G),K&&Ne.render(R),Wu(h,R,G);E!==null&&b===0&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(v,R,G),pt.resetDefaultState(),g=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],H===!0&&xe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?h=M[M.length-1]:h=null};function ef(R,G,J,$){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){$&&he.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Y);let _e=ee.update(R),Ee=R.material;Ee.visible&&h.push(R,_e,Ee,J,he.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){let _e=ee.update(R),Ee=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),he.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),he.copy(_e.boundingSphere.center)),he.applyMatrix4(R.matrixWorld).applyMatrix4(Y)),Array.isArray(Ee)){let Le=_e.groups;for(let Ve=0,He=Le.length;Ve<He;Ve++){let Ue=Le[Ve],et=Ee[Ue.materialIndex];et&&et.visible&&h.push(R,_e,et,J,he.z,Ue)}}else Ee.visible&&h.push(R,_e,Ee,J,he.z,null)}}let pe=R.children;for(let _e=0,Ee=pe.length;_e<Ee;_e++)ef(pe[_e],G,J,$)}function Wu(R,G,J,$){let W=R.opaque,pe=R.transmissive,_e=R.transparent;p.setupLightsView(J),H===!0&&xe.setGlobalState(v.clippingPlanes,J),$&&de.viewport(T.copy($)),W.length>0&&ba(W,G,J),pe.length>0&&ba(pe,G,J),_e.length>0&&ba(_e,G,J),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function qu(R,G,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Gn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?Nr:Xn,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let pe=p.state.transmissionRenderTarget[$.id],_e=$.viewport||T;pe.setSize(_e.z*v.transmissionResolutionScale,_e.w*v.transmissionResolutionScale);let Ee=v.getRenderTarget();v.setRenderTarget(pe),v.getClearColor(D),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),K&&Ne.render(J);let Le=v.toneMapping;v.toneMapping=ui;let Ve=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),H===!0&&xe.setGlobalState(v.clippingPlanes,$),ba(R,J,$),I.updateMultisampleRenderTarget(pe),I.updateRenderTargetMipmap(pe),ge.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ue=0,et=G.length;Ue<et;Ue++){let st=G[Ue],Ct=st.object,wt=st.geometry,nt=st.material,Fe=st.group;if(nt.side===lt&&Ct.layers.test($.layers)){let Ut=nt.side;nt.side=Nt,nt.needsUpdate=!0,Xu(Ct,J,$,wt,nt,Fe),nt.side=Ut,nt.needsUpdate=!0,He=!0}}He===!0&&(I.updateMultisampleRenderTarget(pe),I.updateRenderTargetMipmap(pe))}v.setRenderTarget(Ee),v.setClearColor(D,O),Ve!==void 0&&($.viewport=Ve),v.toneMapping=Le}function ba(R,G,J){let $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,pe=R.length;W<pe;W++){let _e=R[W],Ee=_e.object,Le=_e.geometry,Ve=$===null?_e.material:$,He=_e.group;Ee.layers.test(J.layers)&&Xu(Ee,G,J,Le,Ve,He)}}function Xu(R,G,J,$,W,pe){R.onBeforeRender(v,G,J,$,W,pe),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(v,G,J,$,R,pe),W.transparent===!0&&W.side===lt&&W.forceSinglePass===!1?(W.side=Nt,W.needsUpdate=!0,v.renderBufferDirect(J,G,$,W,R,pe),W.side=Fn,W.needsUpdate=!0,v.renderBufferDirect(J,G,$,W,R,pe),W.side=lt):v.renderBufferDirect(J,G,$,W,R,pe),R.onAfterRender(v,G,J,$,W,pe)}function wa(R,G,J){G.isScene!==!0&&(G=te);let $=ie.get(R),W=p.state.lights,pe=p.state.shadowsArray,_e=W.state.version,Ee=we.getParameters(R,W.state,pe,G,J),Le=we.getProgramCacheKey(Ee),Ve=$.programs;$.environment=R.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(R.isMeshStandardMaterial?X:C).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",Xe),Ve=new Map,$.programs=Ve);let He=Ve.get(Le);if(He!==void 0){if($.currentProgram===He&&$.lightsStateVersion===_e)return Zu(R,Ee),He}else Ee.uniforms=we.getUniforms(R),R.onBeforeCompile(Ee,v),He=we.acquireProgram(Ee,Le),Ve.set(Le,He),$.uniforms=Ee.uniforms;let Ue=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ue.clippingPlanes=xe.uniform),Zu(R,Ee),$.needsLights=um(R),$.lightsStateVersion=_e,$.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.lightProbe.value=W.state.probe,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.directionalShadowMap.value=W.state.directionalShadowMap,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotShadowMap.value=W.state.spotShadowMap,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMap.value=W.state.pointShadowMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=He,$.uniformsList=null,He}function Yu(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Vr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Zu(R,G){let J=ie.get(R);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function fm(R,G,J,$,W){G.isScene!==!0&&(G=te),I.resetTextureUnits();let pe=G.fog,_e=$.isMeshStandardMaterial?G.environment:null,Ee=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Yi,Le=($.isMeshStandardMaterial?X:C).get($.envMap||_e),Ve=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,He=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ue=!!J.morphAttributes.position,et=!!J.morphAttributes.normal,st=!!J.morphAttributes.color,Ct=ui;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ct=v.toneMapping);let wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,nt=wt!==void 0?wt.length:0,Fe=ie.get($),Ut=p.state.lights;if(H===!0&&(ue===!0||R!==_)){let Xt=R===_&&$.id===g;xe.setState($,R,Xt)}let at=!1;$.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Ut.state.version||Fe.outputColorSpace!==Ee||W.isBatchedMesh&&Fe.batching===!1||!W.isBatchedMesh&&Fe.batching===!0||W.isBatchedMesh&&Fe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Fe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Fe.instancing===!1||!W.isInstancedMesh&&Fe.instancing===!0||W.isSkinnedMesh&&Fe.skinning===!1||!W.isSkinnedMesh&&Fe.skinning===!0||W.isInstancedMesh&&Fe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Fe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Fe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Fe.instancingMorph===!1&&W.morphTexture!==null||Fe.envMap!==Le||$.fog===!0&&Fe.fog!==pe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==xe.numPlanes||Fe.numIntersection!==xe.numIntersection)||Fe.vertexAlphas!==Ve||Fe.vertexTangents!==He||Fe.morphTargets!==Ue||Fe.morphNormals!==et||Fe.morphColors!==st||Fe.toneMapping!==Ct||Fe.morphTargetsCount!==nt)&&(at=!0):(at=!0,Fe.__version=$.version);let In=Fe.currentProgram;at===!0&&(In=wa($,G,W));let mr=!1,on=!1,us=!1,yt=In.getUniforms(),dn=Fe.uniforms;if(de.useProgram(In.program)&&(mr=!0,on=!0,us=!0),$.id!==g&&(g=$.id,on=!0),mr||_!==R){de.buffers.depth.getReversed()?(F.copy(R.projectionMatrix),cd(F),ud(F),yt.setValue(U,"projectionMatrix",F)):yt.setValue(U,"projectionMatrix",R.projectionMatrix),yt.setValue(U,"viewMatrix",R.matrixWorldInverse);let Qt=yt.map.cameraPosition;Qt!==void 0&&Qt.setValue(U,fe.setFromMatrixPosition(R.matrixWorld)),Me.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&yt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,on=!0,us=!0)}if(W.isSkinnedMesh){yt.setOptional(U,W,"bindMatrix"),yt.setOptional(U,W,"bindMatrixInverse");let Xt=W.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),yt.setValue(U,"boneTexture",Xt.boneTexture,I))}W.isBatchedMesh&&(yt.setOptional(U,W,"batchingTexture"),yt.setValue(U,"batchingTexture",W._matricesTexture,I),yt.setOptional(U,W,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",W._indirectTexture,I),yt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",W._colorsTexture,I));let pn=J.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ze.update(W,J,In),(on||Fe.receiveShadow!==W.receiveShadow)&&(Fe.receiveShadow=W.receiveShadow,yt.setValue(U,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(dn.envMap.value=Le,dn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(dn.envMapIntensity.value=G.environmentIntensity),on&&(yt.setValue(U,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&cm(dn,us),pe&&$.fog===!0&&Se.refreshFogUniforms(dn,pe),Se.refreshMaterialUniforms(dn,$,N,V,p.state.transmissionRenderTarget[R.id]),Vr.upload(U,Yu(Fe),dn,I)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Vr.upload(U,Yu(Fe),dn,I),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&yt.setValue(U,"center",W.center),yt.setValue(U,"modelViewMatrix",W.modelViewMatrix),yt.setValue(U,"normalMatrix",W.normalMatrix),yt.setValue(U,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Xt=$.uniformsGroups;for(let Qt=0,tf=Xt.length;Qt<tf;Qt++){let Bi=Xt[Qt];z.update(Bi,In),z.bind(Bi,In)}}return In}function cm(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function um(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,G,J){ie.get(R.texture).__webglTexture=G,ie.get(R.depthTexture).__webglTexture=J;let $=ie.get(R);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){let J=ie.get(R);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};let hm=U.createFramebuffer();this.setRenderTarget=function(R,G=0,J=0){E=R,w=G,b=J;let $=!0,W=null,pe=!1,_e=!1;if(R){let Le=ie.get(R);if(Le.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Le.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Le.__hasExternalTextures)I.rebindTextures(R,ie.get(R.texture).__webglTexture,ie.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ue=R.depthTexture;if(Le.__boundDepthTexture!==Ue){if(Ue!==null&&ie.has(Ue)&&(R.width!==Ue.image.width||R.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(_e=!0);let He=ie.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[G])?W=He[G][J]:W=He[G],pe=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?W=ie.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?W=He[J]:W=He,T.copy(R.viewport),L.copy(R.scissor),P=R.scissorTest}else T.copy(ne).multiplyScalar(N).floor(),L.copy(le).multiplyScalar(N).floor(),P=me;if(J!==0&&(W=hm),de.bindFramebuffer(U.FRAMEBUFFER,W)&&$&&de.drawBuffers(R,W),de.viewport(T),de.scissor(L),de.setScissorTest(P),pe){let Le=ie.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,J)}else if(_e){let Le=ie.get(R.texture),Ve=G;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.__webglTexture,J,Ve)}else if(R!==null&&J!==0){let Le=ie.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Le.__webglTexture,J)}g=-1},this.readRenderTargetPixels=function(R,G,J,$,W,pe,_e){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){de.bindFramebuffer(U.FRAMEBUFFER,Ee);try{let Le=R.texture,Ve=Le.format,He=Le.type;if(!Me.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-$&&J>=0&&J<=R.height-W&&U.readPixels(G,J,$,W,Ye.convert(Ve),Ye.convert(He),pe)}finally{let Le=E!==null?ie.get(E).__webglFramebuffer:null;de.bindFramebuffer(U.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(R,G,J,$,W,pe,_e){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ie.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Ee=Ee[_e]),Ee){let Le=R.texture,Ve=Le.format,He=Le.type;if(!Me.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-$&&J>=0&&J<=R.height-W){de.bindFramebuffer(U.FRAMEBUFFER,Ee);let Ue=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ue),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(G,J,$,W,Ye.convert(Ve),Ye.convert(He),0);let et=E!==null?ie.get(E).__webglFramebuffer:null;de.bindFramebuffer(U.FRAMEBUFFER,et);let st=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await fd(U,st,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ue),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.deleteBuffer(Ue),U.deleteSync(st),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,J=0){R.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);let $=Math.pow(2,-J),W=Math.floor(R.image.width*$),pe=Math.floor(R.image.height*$),_e=G!==null?G.x:0,Ee=G!==null?G.y:0;I.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,_e,Ee,W,pe),de.unbindTexture()};let dm=U.createFramebuffer(),pm=U.createFramebuffer();this.copyTextureToTexture=function(R,G,J=null,$=null,W=0,pe=null){R.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1],G=arguments[2],pe=arguments[3]||0,J=null),pe===null&&(W!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=W,W=0):pe=0);let _e,Ee,Le,Ve,He,Ue,et,st,Ct,wt=R.isCompressedTexture?R.mipmaps[pe]:R.image;if(J!==null)_e=J.max.x-J.min.x,Ee=J.max.y-J.min.y,Le=J.isBox3?J.max.z-J.min.z:1,Ve=J.min.x,He=J.min.y,Ue=J.isBox3?J.min.z:0;else{let pn=Math.pow(2,-W);_e=Math.floor(wt.width*pn),Ee=Math.floor(wt.height*pn),R.isDataArrayTexture?Le=wt.depth:R.isData3DTexture?Le=Math.floor(wt.depth*pn):Le=1,Ve=0,He=0,Ue=0}$!==null?(et=$.x,st=$.y,Ct=$.z):(et=0,st=0,Ct=0);let nt=Ye.convert(G.format),Fe=Ye.convert(G.type),Ut;G.isData3DTexture?(I.setTexture3D(G,0),Ut=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(I.setTexture2DArray(G,0),Ut=U.TEXTURE_2D_ARRAY):(I.setTexture2D(G,0),Ut=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let at=U.getParameter(U.UNPACK_ROW_LENGTH),In=U.getParameter(U.UNPACK_IMAGE_HEIGHT),mr=U.getParameter(U.UNPACK_SKIP_PIXELS),on=U.getParameter(U.UNPACK_SKIP_ROWS),us=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,wt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),U.pixelStorei(U.UNPACK_SKIP_ROWS,He),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ue);let yt=R.isDataArrayTexture||R.isData3DTexture,dn=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let pn=ie.get(R),Xt=ie.get(G),Qt=ie.get(pn.__renderTarget),tf=ie.get(Xt.__renderTarget);de.bindFramebuffer(U.READ_FRAMEBUFFER,Qt.__webglFramebuffer),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,tf.__webglFramebuffer);for(let Bi=0;Bi<Le;Bi++)yt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.get(R).__webglTexture,W,Ue+Bi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.get(G).__webglTexture,pe,Ct+Bi)),U.blitFramebuffer(Ve,He,_e,Ee,et,st,_e,Ee,U.DEPTH_BUFFER_BIT,U.NEAREST);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||ie.has(R)){let pn=ie.get(R),Xt=ie.get(G);de.bindFramebuffer(U.READ_FRAMEBUFFER,dm),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,pm);for(let Qt=0;Qt<Le;Qt++)yt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pn.__webglTexture,W,Ue+Qt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pn.__webglTexture,W),dn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.__webglTexture,pe,Ct+Qt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xt.__webglTexture,pe),W!==0?U.blitFramebuffer(Ve,He,_e,Ee,et,st,_e,Ee,U.COLOR_BUFFER_BIT,U.NEAREST):dn?U.copyTexSubImage3D(Ut,pe,et,st,Ct+Qt,Ve,He,_e,Ee):U.copyTexSubImage2D(Ut,pe,et,st,Ve,He,_e,Ee);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else dn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ut,pe,et,st,Ct,_e,Ee,Le,nt,Fe,wt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Ut,pe,et,st,Ct,_e,Ee,Le,nt,wt.data):U.texSubImage3D(Ut,pe,et,st,Ct,_e,Ee,Le,nt,Fe,wt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,et,st,_e,Ee,nt,Fe,wt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,et,st,wt.width,wt.height,nt,wt.data):U.texSubImage2D(U.TEXTURE_2D,pe,et,st,_e,Ee,nt,Fe,wt);U.pixelStorei(U.UNPACK_ROW_LENGTH,at),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,In),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mr),U.pixelStorei(U.UNPACK_SKIP_ROWS,on),U.pixelStorei(U.UNPACK_SKIP_IMAGES,us),pe===0&&G.generateMipmaps&&U.generateMipmap(Ut),de.unbindTexture()},this.copyTextureToTexture3D=function(R,G,J=null,$=null,W=0){return R.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,$=arguments[1]||null,R=arguments[2],G=arguments[3],W=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,J,$,W)},this.initRenderTarget=function(R){ie.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),de.unbindTexture()},this.resetState=function(){w=0,b=0,E=null,de.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Be=(...i)=>new k(...i);var ft=Math.PI,vt=2*ft,Oe=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),En=(i,e,t)=>i+(e-i)*t,mi=i=>Math.atan2(Math.sin(i),Math.cos(i));function ht(i,e,t){let n=Oe((t-i)/(e-i));return n*n*(3-2*n)}var sn=(i,e,t,n)=>En(i,e,1-Math.exp(-t*n));function un(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var Cp=.9130301886031071,ua=i=>(i-898)*Cp,ns=i=>(i-583)*Cp,hn=(i,e,t)=>Be(ua(i),t,ns(e)),Xc=matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&navigator.platform==="MacIntel",_t=Xc&&(Math.min(screen.height,screen.width)<820||/iPhone|Android|iPod/.test(navigator.userAgent)),zn=(i,e=0)=>Be(Math.cos(i)*Math.cos(e),Math.sin(e),Math.sin(i)*Math.cos(e));function xi(i,e){try{if(e===void 0)return JSON.parse(localStorage.getItem("sunny-letter."+i));localStorage.setItem("sunny-letter."+i,JSON.stringify(e))}catch{}}var $t=(i,e=1)=>new ot(i,e);function Rp(i){let e=un(i),t=256,n=new Uint8Array(t*t);for(let s=0;s<t*t;s++)n[s]=Math.floor(256*e());let r=new li(n,t,t,hi);return r.wrapS=r.wrapT=Lr,r.magFilter=Yt,r.minFilter=qn,r.generateMipmaps=!0,r.needsUpdate=!0,r}async function Yc(i){let e;if(window.__inbox){let n=window.__inbox[i];if(!n)throw new Error("missing "+i);let r=atob(n);e=new Uint8Array(r.length);for(let s=0;s<r.length;s++)e[s]=r.charCodeAt(s)}else{let n=await fetch(i);if(!n.ok)throw Error(i+" "+n.status);e=new Uint8Array(await n.arrayBuffer())}if(e[0]!==31||e[1]!==139)return e.buffer;if(window.DecompressionStream)return await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();let{gunzipSync:t}=await Promise.resolve().then(()=>(Ep(),Ap));return t(e).buffer}async function Zc(i){return JSON.parse(new TextDecoder().decode(await Yc(i)))}function is(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let r=n.getContext("2d");t(r);let s=new Zi(n);return s.colorSpace=Ft,s}function Ul(i,e,t,n){let r=new dt;return r.setAttribute("position",$t(i,3)),e&&r.setIndex(e),t&&r.setAttribute("color",$t(t,3)),n&&r.setAttribute("uv",$t(n,2)),r.computeVertexNormals(),r.computeBoundingSphere(),r}var{PI:x1,cos:da,sin:pa,hypot:Jc,min:ma,max:xa,atan2:cb,abs:ke,floor:ss,ceil:g1}=Math,as=.9130301886031071,Fl=i=>(i-898)*as,Nl=i=>(i-583)*as,jt=(i,e,t)=>ma(xa(i,e),t);function Jn(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let a=t[r],o=t[s];a[1]>e!=o[1]>e&&i<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n}function rs(i,e,t){let[n,r,s,a]=i.bb;return e<n||e>s||t<r||t>a?!1:i.floor.some(o=>Jn(e,t,o[0])&&!o.some((l,f)=>f>0&&Jn(e,t,l)))}function Pp(i){let e=1e6,t=-1e6,n=1e6,r=-1e6;for(let[s,a]of i)e=ma(e,s),n=ma(n,a),r=xa(r,s),t=xa(t,a);return[e,n,r,t]}function Ip(i,e,t){let n=i-t.x,r=e-t.z;return[n*t.c+r*t.s,-n*t.s+r*t.c]}function Kc(i,e,t){let n=i-t.x,r=e-t.z;return[n*t.s-r*t.c,n*t.c+r*t.s]}var jc=(i,e)=>ss(i*.25)*1e4+ss(e*.25);function v1(i){let e=new Map;for(let[t,n,r,s,a]of i.coll){let o=da(a),l=pa(a),f=r*.5+.18,c=s*.5+.18,u=f*ke(o)+c*ke(l),d=f*ke(l)+c*ke(o),m=[t,n,f,c,o,l];for(let x=ss((t-u)*.25);x<=ss((t+u)*.25);x++)for(let y=ss((n-d)*.25);y<=ss((n+d)*.25);y++){let h=x*1e4+y;e.has(h)||e.set(h,[]),e.get(h).push(m)}}i.occupancy=e}function ha(i,e,t){i.occupancy||v1(i);let n=i.occupancy.get(jc(e,t));if(!n)return!0;for(let[r,s,a,o,l,f]of n){let c=e-r,u=t-s;if(ke(c*l+u*f)<a&&ke(-c*f+u*l)<o)return!1}return!0}function $c(i,e,t){let n=0;for(let[r,s,a,o,l,f]of i.steps){let c=da(l),u=pa(l),d=e-r,m=t-s;ke(d*c+m*u)<a*.5+.015&&ke(-d*u+m*c)<o*.5+.015&&(n=xa(n,f))}return i.z+n}function y1(i){return!!(i&&!i.proposed)}var Bl=class{constructor(e,t){this.layout=e,this.B=e.buildings,this.mx=t,this.planes=[],this.doors=[],this.fl=null,this.rise=null,this.lake=t.lake,this.obstacles=t.exterior.filter(([n])=>!["WC","WEST","EAST","VC","EC","TC","TC2","A4"].includes(n)).map(([n,r])=>[n,r,Pp(r)]),this.treebins={};for(let[n,[r,s,a]]of t.trees.entries()){let o=jc(r,s);(this.treebins[o]||=[]).push([r,s,a,t.botany?.[n]?.[6]])}for(let[n,r]of Object.entries(this.B))r.k=n,r.floors.forEach((s,a)=>{s.k=n,s.idx=a,s.id=n+"/"+s.level,s.proposed=/^P[0-9]/.test(n),s.bb=Pp(s.floor.flatMap(o=>o[0])),s.up=r.floors[a+1],s.down=r.floors[a-1],s.thresholds=[],s.stairs=s.core.map(([o,l,f,c,u,d,m,x,y])=>({id:o,x:l,z:f,c:da(c),s:pa(c),a:c,w:u,l:d,end:d+m,lo:x,hi:y})),s.entry.slice(0,s.doors).forEach(([o,l,f],c)=>{let u={f:s,j:c,x:o,z:l,a:f,c:da(f),s:pa(f)};this.doors.push(u),s.thresholds.push(u)}),this.planes.push(s)});for(let n of this.planes)n.passages=(n.cross||[]).map(([r,s,a,o])=>({f:this.at(r,n.level),x:s,z:a,a:o,c:da(o),s:pa(o)}));this.x=Fl(898),this.z=Nl(661.8),this.y=.22,this.yaw=-x1/2,this.pitch=.255,this.walking=!0,this.falling=!1,this.vy=0,this.head=1.64,this.h=this.y+this.head,this.phase=!1,this.dist=0}active(e){return y1(e)||e&&this.phase}at(e,t){return this.B[e].floors.find(n=>n.level===t)}closestFloor(e,t,n){let r=null,s=-1e5;for(let a of this.planes)!this.active(a)||a.z>n+.2||a.z+a.h+.301<n||!rs(a,e,t)||a.z>s&&(r=a,s=a.z);return r}outdoors(e,t){let n=e/as+898,r=t/as+583;if(Math.abs(n-786)<1.53&&r>=727.39&&r<=734)return .185+2.325*jt((r-727.39)/6.25,0,1);if(Jc(n-786,r-738)<4.61)return 2.51;if(n>765&&n<835&&r>642.8&&r<654.2)return .193+.325*jt(ma(n-765,835-n)/10,0,1);if(n>=787.6&&n<798.9&&r>=567.55&&r<572.45)return .527;if(n>=802&&n<828&&r>622.5&&r<637.5&&(Jc(n-811,r-630)<6.7||ke(r-630)<1.31&&n>=811))return .53;if(n>748&&n<778&&r>726&&r<749&&this.mx.deck&&Jn(e,t,this.mx.deck)||n>808&&n<833&&r>681&&r<702&&this.mx.crescent&&Jn(e,t,this.mx.crescent))return .517;if(ke(n-754.9)<1.994&&r>747&&r<748.5)return .182+.328*jt(748.3-r,0,1);if(ke(n-828.1)<1.92&&r>699.7&&r<701.26)return .191+.309*jt(701-r,0,1);if(n>887&&n<910&&r>620&&r<632)return .28;if(r>516&&r<531&&n>862&&n<934){if(n<878&&r>517&&r<531)return .21+5.05*jt((n-863)/15,0,1);if(n>918&&r>517&&r<531)return .21+5.05*jt((933-n)/15,0,1);if(n>=878&&n<=918&&r>=517)return 5.26}if(n>=878&&n<=918&&r>=531&&r<536)return 5.26;if(n>1097.32&&n<1145.68){if((ke(r-580)<=1.54||ke(r-630)<=1.54)&&this.y>3.76)return 4.908+.267*jt((n-1098)/2.88,0,1)+.185*jt((n-1142.1)/2.9,0,1);if(ke(n-1139)<1.33&&r>=581.5&&r<=601.18)return .198+4.977*jt((601-r)/19,0,1);if(ke(n-1102)<1.33&&r>=608.82&&r<=628.5)return .198+4.977*jt((r-609)/19,0,1)}if(n>1110&&n<1138&&r>=428&&r<438)return .23;let s=e-(Fl(465)+55.4),a=t-Nl(568);return s>=-.4&&s<=24.76&&ke(a)<2.59?-3.91+4.09*jt(s/24.66,0,1):.198}moveLevel(e,t){let n=this.fl;for(let r of n.passages){if(ke(e-r.x)+ke(t-r.z)>1.6)continue;let[s,a]=Kc(e,t,r);if(ke(s)<.961&&a<0){let o=r.f;return!ha(o,e,t)||!rs(o,e,t)?!1:(this.fl=o,this.x=e,this.z=t,this.y=$c(o,e,t),!0)}}for(let r of n.thresholds){if(ke(e-r.x)+ke(t-r.z)>3)continue;let[s,a]=Kc(e,t,r);if(ke(s)<.94&&a<-.255)return this.fl=null,this.x=e,this.z=t,this.y=this.outdoors(e,t),!0}if(!rs(n,e,t)||!ha(n,e,t))return!1;for(let r of n.stairs){let[s,a]=Ip(e,t,r);if(s<0||a<0||s>r.w||a>r.end)continue;if(a>.34||s<.28||s>r.w-.28||ke(s-r.w*.5)<.247)return!1;let o=s<r.w/2;if(o&&n.level===r.hi||!o&&n.level===r.lo)return!1;let l=o?n:n.down,f=o?n.up:n;return this.rise={a:r,old:l,next:f},this.moveStair(e,t)}return this.x=e,this.z=t,this.y=$c(n,e,t),!0}moveStair(e,t){let{a:n,old:r,next:s}=this.rise,[a,o]=Ip(e,t,n),l=n.w*.5;if(o<0){let c=a<l?r:s;return!ha(c,e,t)||!rs(c,e,t)?!1:(this.fl=c,this.rise=null,this.x=e,this.z=t,this.y=$c(c,e,t),!0)}if(a<.255||a>n.w-.255||o>n.end-.255||o<n.l+.247&&ke(a-l)<.238)return!1;let f=jt(o/n.l,0,1)/2;return this.x=e,this.z=t,this.y=r.z+(s.z-r.z)*(a<l?f:1-f),this.fl=r,!0}freeOutside(e,t){if(e<Fl(127)||e>Fl(1433)||t<Nl(43)||t>Nl(959))return!1;let n=e/as+898,r=t/as+583;if(n>721&&n<848&&r>511&&r<757&&Jn(e,t,this.lake)&&!(r>643.25&&r<653.74||n>787.6&&n<798.9&&r>567.55&&r<572.45||this.outdoors(e,t)>.49))return!1;if(n>1098&&n<1145&&(ke(n-1139)<1.33&&r>=581.51&&r<=601.18||ke(n-1102)<1.33&&r>=608.82&&r<=628.5||this.y>3.76&&(ke(r-580)<=1.54||ke(r-630)<=1.54)))return!0;if(this.mx.runs){let a=this.mx.runs[Math.round(r*7)],o=Math.round(n*7);if(a){let l=0,f=a.length>>1;for(;l<f;){let c=l+f>>1;a[c*2+1]<o?l=c+1:f=c}if(o>=a[l*2]&&o<=a[l*2+1])return!1}}if((n-898)**2+(r-771)**2<3.78**2||ke(n-749)<5.8&&ke(r-496)<2.68)return!1;let s=this.treebins[jc(e,t)];if(s){for(let[a,o,l,f]of s)if(!(f&&this.phase)&&(e-a)**2+(t-o)**2<l*l)return!1}for(let[a,o,l]of this.obstacles)if(!(!this.phase&&/^P[0-9]/.test(a))&&!(e<l[0]||e>l[2]||t<l[1]||t>l[3])&&Jn(e,t,o))return!1;for(let a of this.planes)if(a.level===1&&this.active(a)&&rs(a,e,t))return!1;return!(r>884&&r<894&&ke(n-898)>11&&ke(n-898)<20||n>1243&&n<1251&&ke(r-496.5)>5.95&&ke(r-496.5)<9.8||ke(n-898)<4.9&&ke(r-914)<1.58||ke(n-388)<1.7&&ke(r-497)<5.3||ke(n-1216)<1.7&&ke(r-496)<6.5)}moveOut(e,t){let n=this.outdoors(e,t),r=!1;if(ke(n-this.y)>.43)return!1;for(let s of this.doors){if(!this.active(s.f)||ke(s.f.z-n)>.47||ke(e-s.x)+ke(t-s.z)>14)continue;let[a,o]=Kc(e,t,s);if(!(ke(a)>.932||o<-9.6||o>1)&&(r=!0,o>=-.245))return ha(s.f,e,t)?(this.x=e,this.z=t,this.y=s.f.z,this.fl=s.f,!0):!1}return!r&&!this.freeOutside(e,t)?!1:(this.x=e,this.z=t,this.y=n,!0)}tryMove(e,t){return this.rise?this.moveStair(e,t):this.fl?this.moveLevel(e,t):this.moveOut(e,t)}step(e,t){let n=g1(Jc(e,t)/.078);for(let r=0;r<n;r++){let s=this.x+e/n,a=this.z+t/n;this.tryMove(s,a)||(ke(e)>1e-7&&this.tryMove(s,this.z),ke(t)>1e-7&&this.tryMove(this.x,a))}}setFly(){this.walking=!1,this.falling=!1,this.rise=null,this.vy=0}drop(){this.setFly(),this.falling=!0}go(e,t,n,r){if(this.walking)this.step(e,t);else if(this.x=jt(this.x+e,-1120,906),this.z=jt(this.z+t,-1040,908),this.falling&&(this.vy=xa(-44,this.vy-26*r),n+=this.vy*r),this.y=jt(this.y+n,-10.7,1290),this.fl=this.closestFloor(this.x,this.z,this.y),this.falling||n<0){let o=this.outdoors(this.x,this.z),l=null;for(let f of this.planes)!this.active(f)||f.z>this.y-n+.18||!rs(f,this.x,this.z)||(f.z>o||this.y<-.32&&f.z<0&&(!l||f.z>l.z))&&(l=f,o=f.z);this.y<=o+.04&&this.y>=o-3.91&&(l&&ha(l,this.x,this.z)||!l&&this.freeOutside(this.x,this.z)?(this.y=o,this.fl=l,this.walking=!0):this.falling&&(this.y=o+.055),this.falling=!1,this.vy=0)}let s=this.y+this.head;this.h=this.walking?this.h+(s-this.h)*ma(1,r*18):s}};var{sin:Ol,cos:Lp,atan2:Dp,abs:os,min:ls,max:xt,hypot:vb,exp:ga,ceil:_1,sqrt:M1}=Math,kl=class{constructor(e){this.world=e,this.pos=Be(),this.prev=Be(),this.aim=Be(),this.reset()}reset(){this.pos.copy(hn(898,862,2.02)),this.prev.copy(this.pos),Object.assign(this,{yaw:-ft/2,bank:0,pitch:.01,vy:0,roll:0,speed:9,energy:.76,burst:0,brake:0,turn:0,horizon:0,travel:0,altitude:2.02,flip:0,spinT:0,spinCD:0,spinSide:1,trailTime:0,flightTime:0,border:!1,low:0,airlift:0,combo:0,spinCount:0,boostClock:0,motion:Be(),ready:!0,takeoff:0})}launch(e,t){this.pos.copy(e),this.pos.y+=1.4,this.prev.copy(this.pos),Object.assign(this,{yaw:t,bank:0,pitch:.33,vy:7,speed:6,burst:0,brake:0,turn:0,airlift:0,spinT:0,flip:0,spinCD:.6,takeoff:.73}),this.energy=xt(this.energy,.37)}stunt(){return this.spinCD>0||this.speed<3.5?!1:(this.spinCD=1.36,this.spinT=.847,this.spinSide=this.turn<-.12?1:-1,this.vy=xt(this.vy,2.24),!0)}fence(){let e=this.pos,t=this.world.data.site;if(Jn(e.x,e.z,t))return null;let n=t[t.length-1],r=1e8,s=0,a=0;for(let o of t){let l=o[0]-n[0],f=o[1]-n[1],c=Oe(((e.x-n[0])*l+(e.z-n[1])*f)/(l*l+f*f)),u=n[0]+l*c-e.x,d=o[1]-f*(1-c)-e.z,m=u*u+d*d;m<r&&(r=m,s=u,a=d),n=o}return{out:M1(r),yaw:Dp(a,s)}}step(e,t,n){this.prev.copy(this.pos);let r=_1(e*82);for(let s=0;s<r;s++)this.integrate(e/r,t,n);this.motion.subVectors(this.pos,this.prev).multiplyScalar(1/xt(.001,e))}integrate(e,t,n){let r=this.pos,s=this.world,a=t.x||0,o=t.y||0;if(this.flightTime+=e,this.takeoff=xt(0,this.takeoff-e),this.spinCD=xt(0,this.spinCD-e),this.spinT>0){this.spinT=xt(0,this.spinT-e);let V=1-this.spinT/.847;this.flip=this.spinT?this.spinSide*vt*ht(0,1,V):0,this.spinT||(this.energy=ls(1,this.energy+.039),this.spinCount++)}this.brake=sn(this.brake,t.brake?1:0,9.1,e);let l=t.boost&&this.energy>.006&&!t.brake;this.burst=sn(this.burst,l?1:0,l?5.2:4.6,e);let c=En(2.41,1.28,ht(5,46,this.speed))*a,u=this.fence();if(this.border=!!(u&&u.out>21),this.border){let V=ht(21,72,u.out),N=mi(u.yaw-this.yaw);c=En(c,Oe(N*2.84,-2.18,2.18),V),o=En(o,.144,V)}this.turn=sn(this.turn,c,8.14,e),this.yaw=mi(this.yaw+this.turn*e),this.bank=sn(this.bank,Oe(this.turn*.462,-.991,.991)*(1-.36*this.brake),6.68,e);let d=xt(0,-Ol(this.pitch)),m=os(this.bank)*1.85+xt(Ol(this.pitch),0)*4.62,x=xt(8.5,15.3+this.burst*21.3+d*11+this.low*2.08-m);this.border&&(x*=.76),x=En(x,.153,this.brake),this.speed=sn(this.speed,x,t.brake?5.28:1.65+this.burst*.78,e);let y=Lp(this.yaw),h=Ol(this.yaw),p=s.height(r.x,r.z),M=Oe(11+this.speed*1.093,13,54),S=p+.648,v=p,A=.924,w=!1;for(let V=.78;V<=M;V+=V<8?.91:2.17){let N=r.x+y*V,q=r.z+h*V,ae=s.height(N,q);if(V<4.2&&(ae=xt(ae,s.height(N-h*.89,q+y*.89),s.height(N+h*.89,q-y*.89))),V<2.62&&(v=xt(v,ae)),ae<.28)continue;let ne=ht(M+2,xt(1,M*.37),V),le=ae+1.07-xt(0,V-1.8)*A;S=xt(S,En(p+.61,le,ne))}this.altitude=r.y-p,this.low=ht(5.31,1.03,os(this.altitude))*ht(4.4,15.3,this.speed);let b=Math.max(.78,v+.65),E=this.speed*.926*o;if(this.takeoff>0&&(E+=this.takeoff*10.5),r.y>104&&(E=ls(E,(132-r.y)*.986)),n&&!this.border){let V=n.x-r.x,N=n.z-r.z,q=V*y+N*h,ae=os(V*h-N*y);if(q>0&&q<59&&ae<12.5){let ne=(1-ht(.085,.58,os(o)))*ht(59,20,q)*ht(12.5,4,ae),le=(n.y-r.y)*ls(2.84,this.speed*1.51/xt(q,4));E=En(E,Oe(le,-23,23),ne)}}let g=Oe((S-r.y)*3.18,-this.speed*1.28,27.6);t.brake&&this.speed<2.1&&b<=r.y&&(g=ls(g,0)),this.spinT>.41&&(E+=3.16);let _=xt(E,g);this.border&&(_=xt(_,Oe((39-r.y)*1.7,0,18))),this.vy=sn(this.vy,_,_>E+.022?11.8:6.56,e),r.y=Oe(r.y+this.vy*e,xt(.683,p+.671),134.5),r.y<=xt(.684,p+.672)&&(this.vy=xt(0,this.vy)),this.airlift=sn(this.airlift,Oe((g-E)/20),4.91,e);let T=Dp(this.vy,xt(4.9,this.speed));this.pitch=sn(this.pitch,Oe(T,-.948,.921),7.38,e);let L=this.speed*e*(.991-.297*os(Ol(this.pitch)));v>r.y-.41&&(L*=Oe(1-(v+.586-r.y)*.193,.069,.967));let P=r.x+y*L,D=r.z+h*L,O=xt(s.height(P,D),s.height(P+.46*y,D+.46*h));this.border&&u.out>81&&Lp(u.yaw-this.yaw)<0&&(P=r.x,D=r.z),O+.613>r.y&&(this.vy=xt(this.vy,ls(24,(O+1-r.y)*5)),this.speed*=ga(-e*.754),P=r.x,D=r.z,w=!0),r.x=P,r.z=D,this.travel+=w?0:L;let B=.046+.131*this.low;this.energy=Oe(this.energy+e*(l?-.204+this.low*.066:t.boost?0:B)),l&&(this.boostClock+=e)}},zl=class{constructor(e,t){this.camera=e,this.map=t,this.focus=Be(),this.follow=Be(),this.dir=Be(),this.point=Be(),this.reset()}reset(){this.snapped=!1,this.fov=55,this.mode=0,this.side=0,this.spring=0,this.blend=1}wallCheck(e,t){let n=t.clone().sub(e),r=n.length();if(r<.028)return t;for(let s=.18;s<r+.15;s+=.232){let a=ls(s/r,1),o=e.x+a*n.x,l=e.z+a*n.z,f=this.map.height(o,l)+.341;if(!(f<=e.y+a*n.y))if(f<e.y+3.46)t.y=xt(t.y,f+.24),n.y=t.y-e.y;else{t.copy(e).addScaledVector(n,xt(.049,(s-.44)/r));break}}return t}step(e,t,n=!1,r=null){let s=this.camera,a=s.aspect<.95;(!this.snapped||n)&&(this.ang=e.yaw,this.pitch=e.pitch,this.bank=e.bank,this.dist=0,this.snapped=!0,n=!0);let o=this.mode,l=n?1:1-ga(-t*(o===2?17.6:7.89));this.ang=mi(this.ang+l*mi(e.yaw-this.ang)),this.pitch=En(this.pitch,e.pitch,l),this.bank=En(this.bank,e.bank,l);let f=e.burst,c=Oe(e.speed/32),u=o===1?8.47:5.63;u=(u+1.09*f+.189*e.brake)*(a?1.166:1);let d=Oe(this.pitch*.635,-.617,.501),m=zn(this.ang,d),x=d>0?2.29+d*1.47:2.28,y=Be().copy(e.pos);y.y+=.833;let h=y.clone().addScaledVector(m,-u);h.y=xt(h.y+x-.823,.911);let p=y.clone().addScaledVector(m,3.46);if(p.y+=.344-.199*f,o===2&&(h.copy(y).addScaledVector(zn(e.yaw),.493),h.y+=.453,p.copy(h).addScaledVector(zn(e.yaw,this.pitch*.79-.103),7.4)),r){let S=r[0],v=r[1],A=r[2];h.lerp(S,A),p.lerp(v,A)}this.wallCheck(y,h),n?s.position.copy(h):s.position.lerp(h,1-ga(-t*(o===2?40:13.44))),this.wallCheck(y,s.position),n?this.focus.copy(p):this.focus.lerp(p,1-ga(-t*15.6)),s.up.set(0,1,0),s.lookAt(this.focus),s.rotateZ(-this.bank*(o===2?.436:.166));let M=o===2?82:o===1?64:53.7+c*4.86;a&&(M+=14),r&&(M=En(M,a?65:47,r[2])),this.fov=En(this.fov,M+f*9.14,n?1:1-ga(-t*4.72)),os(s.fov-this.fov)>.035&&(s.fov=this.fov,s.updateProjectionMatrix())}};var va=new k;function Cn(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;va.copy(e),va[n]=0,va.normalize();let f=.5*a/(a+o),c=1-va.angleTo(i)/l;return Math.sign(va[t])===1?c*f:o/(a+o)+f+f*(1-c)}var Vl=class extends gn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new k,l=new k,f=new k(e,t,n).divideScalar(2).subScalar(s),c=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=c.length/6,x=new k,y=.5/r;for(let h=0,p=0;h<c.length;h+=3,p+=2)switch(o.fromArray(c,h),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),c[h+0]=f.x*Math.sign(o.x)+l.x*s,c[h+1]=f.y*Math.sign(o.y)+l.y*s,c[h+2]=f.z*Math.sign(o.z)+l.z*s,u[h+0]=l.x,u[h+1]=l.y,u[h+2]=l.z,Math.floor(h/m)){case 0:x.set(1,0,0),d[p+0]=Cn(x,l,"z","y",s,n),d[p+1]=1-Cn(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),d[p+0]=1-Cn(x,l,"z","y",s,n),d[p+1]=1-Cn(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),d[p+0]=1-Cn(x,l,"x","z",s,e),d[p+1]=Cn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),d[p+0]=1-Cn(x,l,"x","z",s,e),d[p+1]=1-Cn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),d[p+0]=1-Cn(x,l,"x","y",s,e),d[p+1]=1-Cn(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),d[p+0]=Cn(x,l,"x","y",s,e),d[p+1]=1-Cn(x,l,"y","x",s,t);break}}};function Qc(){let m=Be(0,1,0),x=new Gs({vertexColors:!0,side:lt,roughness:.712,metalness:.046});function y(b,E=0,g=0,_=0){let T=new Wt;return T.position.set(E,g,_),b?.add(T),T}function h(b,E,g,_,T,L,P=null){let D=new Je(E,x);return D.position.set(_,T,L),P&&D.rotation.set(...P),D.userData.c=g,b.add(D),D}function p(b,E,g,_,T,L,P,D,O=null,B=16){let V=h(b,new ji(1,B,Math.ceil(B*.69)),E,g,_,T,O);return V.scale.set(L,P,D),V}function M(b,E,g,_,T,L,P,D,O=.018,B){return h(b,O?new Vl(L,P,D,2,O):new gn(L,P,D),E,g,_,T,B)}function S(b,E,g,_,T,L=T,P=12){let D=Be(...g),O=Be(..._),B=O.clone().sub(D),V=h(b,new Os(L,T,B.length(),P),E,...D.add(O).multiplyScalar(.5).toArray());return V.quaternion.setFromUnitVectors(m,B.normalize()),V}function v(b,E,g,_,T,L,P,D=[0,0,0],O=vt){return h(b,new Qi(L,P,7,32,O),E,g,_,T,D)}function A(b,E,g,_=[0,1,2]){return h(b,Ul(g.flat(),_),E,0,0,0)}function w(b){let E=[],g=[],_=[],T=[];for(let D of b.children.slice()){if(!D.isMesh)continue;D.updateMatrix();let O=D.geometry.applyMatrix4(D.matrix),{position:B,normal:V}=O.attributes,N=new Ge(D.userData.c),q=E.length/3;for(let ae=0;ae<B.count;ae++)E.push(B.getX(ae),B.getY(ae),B.getZ(ae)),_.push(V.getX(ae),V.getY(ae),V.getZ(ae)),g.push(N.r,N.g,N.b);if(O.index)for(let ae of O.index.array)T.push(ae+q);else for(let ae=0;ae<B.count;ae++)T.push(ae+q);b.remove(D),O.dispose()}if(!E.length)return;let L=new dt;L.setAttribute("position",$t(E,3)),L.setAttribute("color",$t(g,3)),L.setAttribute("normal",$t(_,3)),L.setIndex(T);let P=new Je(L,x);return b.add(P),P}return{chalk:16774616,white:16775920,denim:2443641,navy:1517892,rust:12732193,sun:16755233,red:16733233,blue:2383817,blue2:4360682,ink:1450809,strap:9193001,skin:15708030,hair:5386020,mat:x,set:y,shape:h,egg:p,box:M,link:S,ring:v,ply:A,bake:w}}function eu(i,e,t,n,r,s=1){let{egg:a,link:o,box:l,ply:f,white:c,navy:u,sun:d,red:m}=e,x=(y,h,p)=>[t+y*s,n+h*s,r+p*s];l(i,c,t,n,r,.408*s,.268*s,.042*s,.013*s);for(let y of[-1,1]){o(i,13596724,x(0,-.037,.026),x(.191*y,.113,.026),.008*s),o(i,14663566,x(.062*y,-.002,.024),x(.193*y,-.109,.024),.004*s);for(let h=0;h<3;h++)o(i,h===1?u:m,x(.193*y,.081-.077*h,.023),x(.193*y,.121-.077*h,.023),.006*s)}a(i,m,...x(0,-.031,.036),.045*s,.044*s,.015*s),a(i,d,...x(0,-.032,.051),.02*s,.02*s,.004*s)}function S1(i,e){let{bake:t,ply:n,link:r,white:s,blue:a,navy:o,red:l,sun:f,shape:c}=e,u=[],d=[0,.135,-2.23],m=[0,-.264,1.09],x=(h,p,M,S=0)=>h.map((v,A)=>v+(p[A]-v)*M+(A===1?S:0)),y=(h,p,M,S,v)=>n(i,h,[p,M,S,v],[0,1,2,0,2,3]);for(let h of[-1,1]){let p=[h*.105,.089,1.08],M=[h*1.382,.286,1.29],S=[h*1.409,.391,1.287],v=x(p,M,.294,.031),A=x(d,M,.186,-.015);n(i,11189210,[d,m,p]),n(i,16379606,[d,p,v]),n(i,16776437,[d,v,M]),n(i,15326137,[d,x(v,M,.2,-.021),A]),n(i,15922943,[d,x(v,M,.45,-.015),x(v,M,.2,-.021)]);let w=x(d,M,.66);n(i,15131607,[w,M,S]),n(i,l,[x(w,M,.62,.002),M,S]),n(i,a,[x(w,M,.18,.002),x(w,M,.52,.002),x(w,S,.54,.002)]);let b=(E,g)=>x(x(v,M,g),d,E,.003);for(let E=0;E<9;E++){let g=.057+.103*E;y(E%2?l:a,b(.011,g),b(.011,g+.065),b(.041,g+.113),b(.041,g+.048))}y(a,b(.078,.917),b(.078,.988),b(.675,.994),b(.517,.929)),n(i,f,[b(.081,.866),b(.08,.826),b(.4,.893)]);for(let E=0;E<6;E++){let g=E*.12+.05;y(12043482,b(g,.014),b(g,.022),b(g+.064,.022),b(g+.064,.014))}if(r(i,12826539,p,M,.006,.004,6),r(i,16776436,p,m,.009,.005,6),r(i,16578023,d,M,.001,.006,5),r(i,14997959,d,v,.002,.006,6),r(i,10136780,d,p,.002,.006,6),h===1){let E=(g,_)=>b(.172+.041*_,.51+.16*g);for(let g=0;g<32;g++){let _=g*vt/32,T=(g+1)*vt/32;y(a,E(Math.cos(_),Math.sin(_)),E(Math.cos(T),Math.sin(T)),E(.925*Math.cos(T),.925*Math.sin(T)),E(.925*Math.cos(_),.925*Math.sin(_)))}n(i,a,[E(-.61,-.34),E(.72,.37),E(-.15,.06)]),n(i,l,[E(.72,.37),E(.14,-.06),E(.02,-.78)]);for(let g=0;g<3;g++)for(let _=0;_<11;_++){let T=L=>E(.918+L*.177,.15*(g-1)+.067*Math.sin(L*.78));r(i,6063821,T(_),T(_+1),.00224,.00224,4)}}u.push(Be(...S))}return n(i,8227237,[d,[0,.056,1.01],m]),t(i),u}function Up(i){let e=Qc(),{chalk:t,white:n,denim:r,navy:s,rust:a,sun:o,red:l,blue:f,blue2:c,ink:u,strap:d,mat:m,set:x,shape:y,egg:h,box:p,link:M,ring:S,ply:v,bake:A}=e,w=x(i),b=x(w),E=x(b),g=x(b,0,.427,.08);w.name="小满 · 飞行邮差";let _=S1(E,e),T=[],L=[],P=[],D=16772309,O=16774888,B=14185789,V=6762272,N=16555661,q=16759875,ae=15655641,ne=x(b);for(let F of[-1,1]){let Y=[F*.154,.476,.105],fe=[F*.197,.326,-.057+.127*F],he=[.168*F,.214,.157+F*.231];M(ne,2443124,Y,fe,.148,.139),h(ne,f,...fe,.139,.134,.137),M(ne,O,fe,he,.113,.091),M(ne,s,[he[0],.204,he[2]],[he[0],.304,he[2]-.049],.109,.112),M(ne,q,[he[0],.265,he[2]-.035],[he[0],.287,he[2]-.037],.114,.114),h(ne,O,he[0],.191,he[2]-.072,.122,.098,.191,[.035,-F*.318,0],20);for(let te=-1;te<=1;te++)h(ne,ae,he[0]+F*.039+te*.059,.179,he[2]-.219+.014*Math.abs(te),.034,.036,.035,null,10)}h(ne,s,0,.431,.152,.226,.154,.212),h(ne,O,0,.428,.387,.126,.11,.127,null,22);for(let F=0;F<8;F++){let Y=F*vt/8;h(ne,F%2?D:O,.075*Math.cos(Y),.425+.063*Math.sin(Y),.415,.067,.067,.074,null,11)}A(ne);let le=x(g);h(le,f,0,.248,0,.286,.319,.226,null,28),h(le,1720943,0,.069,0,.269,.084,.218,null,24),h(le,16757051,0,.114,-.006,.273,.041,.23),h(le,f,0,.172,-.007,.278,.077,.231);for(let F of[-1,1]){let Y=[F*.184,.458,.035];M(le,9519906,Y,[F*.21,.211,.18],.033),M(le,9847070,Y,[F*.164,.35,-.18],.033),M(le,10703399,[F*.164,.35,-.18],[F*.212,.153,-.146],.025),p(le,q,F*.18,.279,-.178,.064,.058,.022,.008,[0,-F*.5,0]),v(le,t,[[F*.018,.387,-.232],[F*.182,.413,-.17],[F*.067,.256,-.218]]),v(le,c,[[F*.028,.379,-.236],[F*.137,.383,-.19],[F*.077,.299,-.221]])}for(let F=0;F<3;F++)h(le,q,.006,.17+.073*F,-.238,.019,.019,.012);p(le,7943966,0,.278,.263,.432,.375,.182,.072),p(le,13463602,0,.277,.282,.434,.363,.183,.061),p(le,15702847,0,.363,.348,.443,.164,.099,.044);for(let F of[-1,1]){p(le,d,F*.157,.269,.388,.037,.303,.021,.009),p(le,q,F*.157,.254,.407,.062,.061,.016,.009),p(le,d,F*.157,.255,.419,.035,.037,.016,.006),p(le,t,F*.157,.272,.425,.012,.041,.01,.004);for(let Y=0;Y<4;Y++)p(le,16763501,F*.193,.15+Y*.042,.373,.008,.022,.01,.002)}eu(le,e,0,.317,.405,.541);for(let F=0;F<2;F++)h(le,F?l:a,0,.489+F*.054,-.02,.302,.083,.258,[0,0,(F-.5)*.215],24);h(le,l,.213,.507,.141,.123,.085,.094),A(le);let me=x(g,0,.813,-.068);h(me,D,0,.025,.006,.434,.382,.382,null,36),h(me,O,0,-.075,-.041,.44,.289,.363,null,32);for(let F of[-1,1]){h(me,O,F*.178,-.107,-.152,.267,.189,.231,[0,-F*.39,0],26),h(me,N,F*.281,-.104,-.344,.075,.036,.012,[0,-F*.56,.03],16);for(let fe=-1;fe<=1;fe++)M(me,16761004,[F*.286+fe*.026,-.114,-.363+fe*F*.016],[F*.273+fe*.026,-.09,-.369+fe*F*.016],.0038,.0042,6);let Y=x(me,.173*F,-.016,-.374);P.push(Y),Y.rotation.y=-F*.366,h(Y,5647906,0,0,-.004,.055,.079,.022,null,24),h(Y,2824480,0,.014,-.006,.053,.062,.023,null,18),h(Y,13530155,0,-.043,-.023,.035,.021,.007),h(Y,n,.011,.031,-.028,.019,.019,.009),h(Y,n,-.024,-.016,-.028,.008,.009,.006),A(Y),h(me,9390376,F*.181,.099,-.348,.043,.012,.009,[0,-F*.61,F*.21]),h(me,O,F*.059,-.124,-.376,.091,.069,.054);for(let fe=0;fe<6;fe++){let he=te=>[F*.077*te,-.137-.029*Math.sin(te*ft),-.429+.012*te*te];M(me,7286304,he(fe/6),he((fe+1)/6),.006,.006,7)}}h(me,11292727,0,-.091,-.427,.038,.023,.015),h(me,16560780,.01,-.083,-.438,.012,.006,.003),M(me,7813676,[0,-.098,-.43],[0,-.14,-.43],.0055),h(me,6829350,0,.166,.05,.451,.326,.393,null,34),h(me,11753260,0,.22,.05,.449,.292,.399,null,32);for(let F of[-1,1]){let K=function(j){let U=[],Re=[];for(let ge=0;ge<=he;ge++){let Me=ge/he,de=j?.098+.809*Me:Me,re=(j?.066:.114)*Math.pow(Math.sin((.05+.949*Me)*ft),.435),ie=(F>0?.636:.705)*de,I=F*(.038*de+.106*de**2),C=(F>0?.201:.123)*de**2;for(let X=0;X<te;X++){let oe=X/te*vt;U.push(I+Math.sin(oe)*re,ie-de**6*(F>0?.073:.025),C+(j?-.064*Math.sin((.05+.949*de)*ft)**.435:0)+re*Math.cos(oe)*(j?.252:.616));let se=ge*te+X,ee=ge*te+(X+1)%te;ge&&Re.push(se-te,ee-te,se,se,ee-te,ee)}}y(fe,Ul(U,Re),j?16755607:F>0?14385486:O,0,0,0)};h(me,8798241,F*.164,.253,.023,.238,.254,.409,[0,0,.126*F],24),h(me,6697508,F*.434,.09,.061,.055,.209,.175,[-.082,0,0],22),M(me,13861428,[F*.432,.079,.04],[F*.484,.079,.04],.144,.14,24),M(me,6305836,[F*.484,.079,.04],[F*.503,.079,.04],.126,.121,24),M(me,q,[F*.503,.079,.04],[F*.513,.079,.04],.074,.072,18);for(let j=0;j<3;j++)M(me,t,[F*.516,.083-.012*j,-.011],[F*.516,.098+.036*j,.1-j*.022],.017,.007,7);let Y=x(me,F*.181,.249,-.312);Y.rotation.set(.32,-F*.34,0,"YXZ"),M(Y,4401954,[0,0,.041],[0,0,-.047],.159,.16,32),M(Y,q,[0,0,-.041],[0,0,-.079],.151,.148,32),S(Y,16765049,0,0,-.074,.133,.011),h(Y,1189702,0,0,-.069,.13,.128,.064,null,26),h(Y,4360382,0,.019,-.078,.122,.101,.059,null,22),h(Y,9225471,-.006,.047,-.086,.101,.063,.049,[0,0,.21],18),h(Y,16644826,.04,.057,-.133,.041,.014,.007,[.31,-.04,-.48],12),h(Y,16580095,-.018,.032,-.138,.012,.01,.007),A(Y);for(let j=0;j<12;j++){let U=.021+j*.115,Re=ge=>[F*(.216-.101*Math.cos(ge)),.214+.278*Math.sin(ge),.07+.384*Math.cos(ge)];M(me,16760940,Re(U),Re(U+.062),.004,.004,5)}let fe=x(me,F*.179,.391,.103);T.push(fe);let he=17,te=16;K(!1),K(!0),F<0&&h(fe,B,-.108,.581,.094,.096,.091,.058,[.27,-.47,.34],18),F>0&&(S(fe,q,.016,.139,.008,.098,.013,[ft/2,0,.078]).scale.y=.69),A(fe)}M(me,q,[-.064,.272,-.43],[.064,.272,-.43],.022,.022),p(me,4533028,0,.153,.432,.364,.098,.027,.011),p(me,q,0,.157,.455,.122,.092,.037,.018),v(me,s,[[-.048,.189,.478],[.008,.121,.478],[.046,.182,.478]]);for(let F=0;F<3;F++)h(me,n,(F-1)*.05,.083,.398,.012,.012,.006);A(me);for(let F of[-1,1]){let Y=x(g,F*.23,.383,0);L.push(Y);let fe=[F*.17,-.12,.081],he=[F*.33,-.18,.064],te=[F*.405,-.197,.049];h(Y,f,0,0,0,.113,.109,.117),M(Y,f,[0,0,0],fe,.116,.092),h(Y,f,...fe,.094,.096,.098),M(Y,f,fe,he,.095,.083),M(Y,q,[F*.223,-.139,.077],[F*.252,-.149,.074],.096,.093),M(Y,s,[F*.312,-.173,.065],[F*.36,-.187,.058],.091,.086),h(Y,O,...te,.129,.079,.096,[0,F*.35,.03],20),h(Y,D,F*.385,-.15,-.021,.058,.048,.048);for(let K=-1;K<=1;K++)h(Y,O,F*.497,-.191,.017+K*.04,.042,.039,.031);A(Y)}let Z=[];for(let F of[-1,1]){let Y=[],fe=[],he=[];for(let j=0;j<=22;j++){let U=new Ge([18,19].includes(j)?16764776:F>0?l:16283177);Y.push(0,0,0,0,0,0),he.push(U.r,U.g,U.b,U.r,U.g,U.b),j&&fe.push(j*2-2,j*2-1,j*2,j*2+1,j*2,j*2-1)}let te=Ul(Y,fe,he),K=new Je(te,new nn({vertexColors:!0,side:lt,emissive:3477509}));K.frustumCulled=!1,g.add(K),Z.push(K)}function H(F,Y,fe){let he=F.burst||0,te=F.bank||0;w.position.copy(F.pos),w.rotation.set(F.pitch,-F.yaw-ft/2,-te+(F.flip||0),"YXZ"),b.position.y=.032*Math.sin(Y*4.16)+.013*Math.sin(Y*7.13);let K=.194+he*.354+Oe((F.speed-6)/48)*.18;g.rotation.set(-K,.11-te*.18,-te*.277),me.rotation.set(K*.79+.032*Math.sin(Y*3.65),-.111-te*.48,-te*.051);for(let j=0;j<2;j++){let U=j?1:-1;L[j].rotation.set(-.1,-U*(.139+.51*he),.127*Math.sin(Y*2+j)-te*.45+.198*U),T[j].rotation.set(.123+.383*he+.16*Oe(F.speed/26)+.054*Math.sin(5.9*Y+j),-U*.12,-U*(.134+.081*Math.sin(Y*3.5+j))-te*.29),P[j].scale.y=.063+.937*Oe(Math.abs((Y+.43)%3.171-.164)*12);let Re=Z[j].geometry,ge=Re.attributes.position;for(let Me=0;Me<=22;Me++){let de=Me/22,re=de*(U>0?1.142:.829)*(.65+Oe(F.speed/19,.02,.85)*.68),ie=Math.sin(Y*9-8.6*de+j),I=.085*Math.sin(Y*5-de*6.2),C=.225+.033*de+(U*.195-te*.39+I)*re,X=.51+re*(.28-K*.87)+.072*de*ie+.078*Math.sin(de*ft),oe=.16+re,se=(1-.507*de)*.085;for(let ee=0;ee<2;ee++){let we=(ee?1:-1)*se;ge.setXYZ(Me*2+ee,C+we*(.782+.116*ie),X+we*ie*.77,oe+(Me===22?U*we:0))}}ge.needsUpdate=!0,Re.computeVertexNormals()}E.rotation.z=.024*Math.cos(4*Y),w.updateMatrixWorld()}function ue(F,Y,fe){return b.localToWorld(Be(F,Y,fe))}return{pivot:w,ship:b,pilot:g,update:H,wingTips:_,anchor:ue}}var{cos:ya,sin:an,max:tu,min:Hl,atan2:Fp,hypot:Ub,abs:b1}=Math,w1=[["智慧树",898,771,14.81],["图书馆",898,578,37.95],["西海",787,695,3.74],["文理楼",687,612,35.76],["西操场",455,671,5.51],["工学楼",617,396,32.24],["信息路",750,496,10.64],["东门",1245,496,17.31],["东操场",1276,765,5.11],["南门",898,872,8.74]],T1=[["月牙栈台",814,690,4.02],["廓然亭",786,738,14.69],["学三公寓",801,789,29.38],["智慧树",898,771,14.81],["学一公寓",1113,780,28.35],["东操场",1276,762,3.4],["体育馆",1185,606,29.11],["立德楼",1126,413,35.18],["科研楼",937,296,41.15],["信息楼",848,428,29.92],["图书馆",898,581,38.84]],Wl=[["弯月",813.8,689,4.45],["风铃",786,738,15],["蓝幕",628,594,11.24],["长风",396,498,9.65],["球场",520,563,4.5],["校门",703,130,10],["白羽",1193,611,29.6],["暮色",1083,867,29.83]],A1=[w1,T1];function ql(i){let e=Math.floor(i);return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function Np(i,e=!1){let t=Qc(),n=t.set(i),r=t.set(n),s=t.set(n),{sun:a,white:o,navy:l,red:f,link:c,ply:u,box:d,ring:m,egg:x}=t;if(e){m(s,a,0,0,0,1.34,.049);for(let y=0;y<10;y++){let h=y*ft/5,p=(y+1)*ft/5,M=y%2?.484:1.16,S=y%2?1.16:.484;u(r,y%2?16757278:16768889,[[0,0,.38],[M*an(h),M*ya(h),0],[S*an(p),S*ya(p),0]])}x(r,o,0,0,.35,.126,.126,.126)}else{for(let y=0;y<3;y++)m(s,y===1?16301126:16775380,0,0,0,3.79+.072*y,y===1?.071:.026);for(let y=0;y<18;y++){let h=vt*y/18;d(s,y%3===0?f:a,4.162*ya(h),4.162*an(h),0,.56,y%3?.084:.156,.159,.034,[0,0,h+ft/2])}eu(r,t,0,0,0,6.47);for(let y of[-1,1])for(let h=0;h<3;h++){let p=y*(1.33+.04*h),M=.445-.27*h;u(r,h===0?16763989:o,[[p,M-.22,0],[p+.61*y,M-.169,0],[p+y*(1.26-h*.253),M+.38,0],[p,M+.031,0]],[0,1,2,0,2,3])}}return t.bake(s),t.bake(r),{root:n,core:r,halo:s}}function E1(i,e,t){let n=[];for(let r=0;r<e.length;r++){let s=e[r].pos,a=r?e[r-1].pos:t,o=a.distanceTo(s),l=Math.max(1,Math.round((o-13)/22.65)),f=[];for(let c=0;c<l;c++){let u=(c+.744)/(l+.61),d=a.clone().lerp(s,u),m=zn(Fp(s.z-a.z,s.x-a.x)+ft/2);r>1&&d.addScaledVector(m,.89*an(u*Math.PI)*an(c*.493+r)),d.y+=.586*Math.sin(u*ft*2),f.push(d)}for(let c=0;c<f.length;c++){let u=f[c],d=zn(Fp(s.z-a.z,s.x-a.x));for(let m=-30;m<=30;m+=1.68){let x=u.x+d.x*m,y=u.z+d.z*m,h=i.height(x,y);u.y=tu(u.y,h+3.46-b1(m)*.73)}}n.push(f)}return n}function C1(i,e){let t=new Hs(1),n=new yn(t,new Gt({color:16765272}),e),r=new yn(t,new Gt({color:16774064,transparent:!0,opacity:.235,depthWrite:!1}),e),s=new yn(new Qi(.91,.035,6,20),new Gt({color:16774614}),e),a=new yn(t,new Gt({color:16776161}),e*3);for(let f of[n,r,s,a])i.add(f),f.frustumCulled=!1,f.instanceMatrix.setUsage(Br);let o=new Pt;function l(f,c,u){let d=0;for(let m of f){if(m.taken||m.pos.distanceToSquared(u.position)>13924||!m.active)continue;let x=c+m.index*4.3;o.position.copy(m.pos),o.position.y+=an(x*2.4)*.187,o.rotation.set(.19,x*2.64,.24),o.scale.set(.329,.679,.324),o.updateMatrix(),n.setMatrixAt(d,o.matrix),o.scale.multiplyScalar(2.16),o.updateMatrix(),r.setMatrixAt(d,o.matrix),o.quaternion.copy(u.quaternion),o.scale.setScalar(.763+.081*an(x*3.23)),o.updateMatrix(),s.setMatrixAt(d,o.matrix);for(let y=0;y<3;y++){let h=x*2+vt*y/3;o.position.copy(m.pos).add(Be(.628*ya(h),.72*an(h+y),.67*an(h))),o.scale.set(.069,.117,.069),o.updateMatrix(),a.setMatrixAt(d*3+y,o.matrix)}d++}for(let m of[n,r,s,a])m.count=m===a?d*3:d,m.instanceMatrix.needsUpdate=!0}return l}var Gl=class{constructor(e,t,n,r){this.notify=r,this.record=xi("records-2")||{stamps:0,route:0,personal:[0,0],post:0},this.routes=A1.map(s=>s.map(([a,o,l,f])=>({name:a,pos:hn(o,l,f)}))),this.paths=this.routes.map((s,a)=>E1(t,s,a===0?n:hn(898,872,8.74))),this.delivery=Np(e),this.hidden=Wl.map(([s,a,o,l],f)=>({name:s,pos:hn(a,o,l),g:Np(e,!0),i:f})),this.wind=[],this.paint=C1(e,240),this.begin(0)}begin(e=0){this.sequence=e,this.stops=this.routes[e%2],this.path=this.paths[e%2],this.time=0,this.index=0,this.combo=0,this.timer=0,this.windCount=0,this.points=0,this.peak=0,this.complete=!1,this.free=!1,this.arc=0,this.best=!1,this.wind=[];for(let[t,n]of this.path.entries())for(let r of n)this.wind.push({segment:t,pos:r,index:this.wind.length,taken:!1,active:!1});this.delivery.root.visible=!0}get goal(){return this.complete||this.free?null:this.stops[this.index]}get stamps(){return this.record.stamps.toString(2).split("1").length-1}save(){xi("records-2",this.record)}update(e,t){if(this.complete)return;this.time+=t,this.timer=tu(0,this.timer-t),this.timer===0&&(this.combo=0);let n=e.pos,r=this.goal;for(let s of this.wind)this.free?s.active=!0:s.active=s.segment===this.index,!(!s.active||s.taken)&&n.distanceToSquared(s.pos)<3.71**2&&(e.energy=Hl(1,e.energy+.233),s.taken=!0,this.windCount++,this.combo++,this.peak=tu(this.peak,this.combo),this.timer=3.47,this.points+=10*Hl(5,this.combo),this.notify("wind",s.pos,this.combo));for(let s of this.hidden)this.record.stamps&1<<s.i||n.distanceToSquared(s.pos)<5.49**2&&(this.record.stamps|=1<<s.i,this.save(),this.points+=150,e.energy=1,this.notify("seal",s.pos,s));if(r&&n.distanceTo(r.pos)<6.64){if(this.points+=125+Hl(50,5*this.combo),this.record.post++,this.index++,this.arc=1,this.notify("mail",r.pos,r),e.energy=Hl(1,e.energy+.472),!this.goal){this.complete=!0;let a=this.sequence%2,o=this.record.personal[a];this.best=!o||this.time<o,this.best&&(this.record.personal[a]=this.time),this.record.route++,this.notify("done",r.pos,this)}this.save()}}draw(e,t,n){let r=this.goal;if(this.delivery.root.visible=n&&!!r,r&&n){let s=this.delivery;s.root.position.copy(r.pos),s.root.position.y+=.25*an(2.4*t),s.root.quaternion.copy(e.quaternion),s.halo.rotation.z=t*.226,s.core.rotation.z=.125*an(t*2.8),s.core.rotation.y=.175*ya(t*2.7),s.root.scale.setScalar(1+.24*ht(80,240,e.position.distanceTo(r.pos)))}for(let s of this.hidden){let a=s.g;a.root.visible=!!n&&!(this.record.stamps&1<<s.i)&&e.position.distanceToSquared(s.pos)<148**2,a.root.visible&&(a.root.position.copy(s.pos),a.root.position.y+=.231*an(t*2.13+s.i),a.root.quaternion.copy(e.quaternion),a.core.rotation.y=.442*an(t*2.41+s.i),a.core.rotation.z=.27*an(t*1.46))}this.paint(n?this.wind:[],t,e)}};var Fi=`
uniform sampler2D uShade;
uniform sampler2D uNoise;
uniform vec3 uSun;
uniform vec2 uOrigin;
uniform vec2 uSpan;
uniform float uTime;
uniform vec3 uHero;
float field(vec2 p){return texture2D(uNoise,p/256.).r;}
float hash(vec2 x){vec3 p=fract(x.xyx*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float taps(vec2 uv,float h){
 return smoothstep(.0,.94,texture2D(uShade,uv).r*51.-h);
}
float shade(vec3 P,vec3 n){
 vec3 p=P+n*.17;
 vec2 st=(p.xz-uSun.xz*p.y-uOrigin)/uSpan;
 float h=p.y+.263;
 float r=(.163+.16*smoothstep(19.,173.,distance(P,cameraPosition)))/uSpan.y;
 vec2 d=vec2(r,.44*r);
 float v=taps(st,h)*1.5+taps(st+d,h)+taps(st-d,h)+taps(st+vec2(d.y,-d.x),h)+taps(st+vec2(-d.y,d.x),h);
 return 1.-v*(1./5.5);
}
vec3 atmosphere(vec3 col,vec3 p){
 vec3 eye=p-cameraPosition;
 float d=length(eye);
 float harsh=pow(max(.0,dot(normalize(eye),normalize(uSun))),5.);
 vec3 light=mix(vec3(.747,.842,.945),vec3(1.,.896,.755),harsh);
 float h=1.-exp(-d*.00118);
 h=clamp(h*.88+smoothstep(590.,1550.,d)*.49,0.,.99);
 return mix(col,light,h);
}
vec3 faceNormal(vec3 p){return normalize(cross(dFdx(p),dFdy(p)));}
`;function Bp(i,e){let t=_t?21300:44400,n=new Tt({uniforms:{...e.uniforms,course:{value:Be()},fogPower:{value:0}},side:lt,vertexShader:Fi.split("vec3 faceNormal")[0]+`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    attribute vec3 patchInfo;
    uniform sampler2D uGround;
    uniform vec3 course;
    uniform float fogPower;
    varying vec3 tint;
    varying vec2 uv1b;
    void main(){
       vec2 p=patchInfo.xy;
       p+=floor((cameraPosition.xz-p)/72.+.5)*72.;
       vec2 diff=p-cameraPosition.xz;
       float d=length(diff);
       float kind=texture2D(uGround,(p-uOrigin)/uSpan).x*255.;
       float f=patchInfo.z;
       float dense=smoothstep(.397,.712,field(p*.089)+field(p*.24)*.25);
       if(abs(kind-9.)>.25||d>35.||dense+.22<f){
          gl_Position=vec4(-4.,-4.,1.,1.);
          return;
       }
       float s=hash(p*.49);
       float y=.122+(.087+.224*s)*(.68+.34*dense);
       if(abs(p.x)<12.&&p.y>77.)y+=.145;
       vec2 relative=p-uHero.xz;
       vec2 right=vec2(-course.z,course.x);
       float a=dot(course.xz,relative),b=dot(right,relative);
       float power=(1.-smoothstep(.7,6.,abs(b)))*fogPower*smoothstep(-11.,-.26,a)*(1.-smoothstep(1.,4.,a));
       float wind=uTime*3.47+p.x*.824+.352*p.y+2.*f;
       float shift=.069*sin(wind)+.233*power;
       y+=power*(.73+.57*sin(11.*f+uTime*6.21));
       p+=vec2(shift,.48*shift)+power*(sign(b)*right*(.67+.68*s)+.52*course.xz);
       vec3 pos=vec3(p.x,y,p.y);
       float size=(.038+.045*f+.027*s)*(1.-smoothstep(29.,35.,d))*(1.+1.74*power);
       tint=mix(vec3(1.,.514,.648),vec3(1.,.927,.917),smoothstep(.12,.74,s));
       if(f<.125)tint=vec3(1.,.821,.304);
       tint*=.815+.261*shade(pos,vec3(0.,1.,0.));
       float spin=f*31.42+wind*.31+power*7.;
       vec2 q=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*position.xy;
       q.y*=.696+.232*sin(wind*1.91);
       uv1b=position.xy;
       vec4 view=viewMatrix*vec4(pos,1.);
       view.xy+=size*q;
       gl_Position=projectionMatrix*view;
       #include <logdepthbuf_vertex>
    }
   `,fragmentShader:`
    #include <common>
    #include <logdepthbuf_pars_fragment>
    varying vec3 tint;
    varying vec2 uv1b;
    void main(){
       #include <logdepthbuf_fragment>
       float a=atan(uv1b.y,uv1b.x);
       float radius=length(uv1b);
       if(radius>.824+.156*cos(a*5.))discard;
       gl_FragColor=vec4(mix(vec3(1.,.727,.19),tint,smoothstep(.162,.291,radius)),1.);
    }
   `}),r=new fi;r.setAttribute("position",$t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,2,3,0]);let s=new Float32Array(t*3),a=un(143);for(let l=0;l<t;l++)s.set([a()*72,a()*72,a()],l*3);r.setAttribute("patchInfo",new vn(s,3)),r.instanceCount=t;let o=new Je(r,n);return o.frustumCulled=!1,i.add(o),(l,f,c,u)=>{o.visible=!u&&l.position.y<48,o.visible&&(n.uniforms.course.value.copy(f),n.uniforms.fogPower.value=c)}}var{sin:Rn,cos:hr,abs:R1,max:Op,min:Xb,sqrt:P1,floor:dr,hypot:I1}=Math,L1=`
#include <common>
#include <logdepthbuf_pars_vertex>
uniform vec3 uHero;
uniform float uTime;
uniform float energy;
uniform vec3 direction;
attribute vec4 place;
attribute vec4 seed;
varying vec3 hue;
varying vec3 pt;
void main(){
  vec3 P=place.xyz;
  float angle=seed.w;
  float size=place.w;
  vec3 M=position;
  vec2 ofs=P.xz-uHero.xz;
  vec2 dir=direction.xz;
  vec2 side=vec2(-dir.y,dir.x);
  float along=dot(ofs,dir);
  float across=dot(ofs,side);
  float reach=energy*(1.-smoothstep(.95,5.75,abs(uHero.y-P.y)));
  float wake=reach*(1.-smoothstep(.31,3.78,abs(across)))*smoothstep(-11.,-1.,along)*(1.-smoothstep(.6,2.8,along));
  float phase=sin(angle*32.51+uTime*2.1);
  float lod=1.-smoothstep(38.,82.,distance(cameraPosition,P));
  float s=sin(angle+4.*wake),c=cos(angle+4.*wake);
  vec3 L=vec3(c*M.x-s*M.z,M.y,s*M.x+c*M.z)*size;
  if(angle>12.){
     L.x+=M.y*size*phase*.162;
     L.xz+=M.y*size*wake*(dir*1.54+side*sign(across)*.36);
     L.y*=1.-wake*.6;
  }else{
     P.xz+=wake*(side*sign(across)*(.65+phase*.24)+dir*.49);
     L.y+=wake*(.116+.215*phase+.3*abs(M.z));
     P.y+=wake*(.51+.35*sin(uTime*8.7+angle*17.));
  }
  pt=P+L*lod;
  hue=seed.rgb;
  gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
  #include <logdepthbuf_vertex>
}
`,D1=Fi+`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 hue;
varying vec3 pt;
void main(){
 #include <logdepthbuf_fragment>
 float lt=shade(pt,vec3(0.,1.,0.));
 gl_FragColor=vec4(hue*(.743+.326*lt),1.);
}
`;function U1(i,e){let t=un(86271),n=new Map,r={...e.uniforms,energy:{value:0},direction:{value:Be(1,0,0)}},s=new Tt({uniforms:r,vertexShader:L1,fragmentShader:D1,side:lt}),o=[[0,.13,1],[-.43,.042,.26],[-.369,.18,-.421],[0,0,-1],[.368,.122,-.38],[.56,.084,.407],[0,.26,0]].flat();function l(h,p,M,S,v,A){let w=dr(h/68)*200+dr(p/68);n.has(w)||n.set(w,[[],[],[]]);let b=A[dr(t()*A.length)],E=.832+t()*.183;n.get(w)[M].push([h,v,p,S,b[0]*E,b[1]*E,b[2]*E,vt*t()+M*15])}let f=[[.981,.737,.24],[.817,.562,.23],[.81,.461,.192],[.704,.551,.254],[.657,.645,.261],[.938,.707,.318]],c=[[1,.617,.696],[1,.817,.855],[1,.929,.788],[.989,.909,.927],[1,.634,.667],[1,.568,.599]],u=[[.54,.687,.282],[.664,.793,.32],[.462,.661,.262],[.818,.833,.283]],d=e.ground,m=e.height,x=[];for(let[h,p,M,S,v]of e.data.trees){let A=v===2||v===6||t()<.128;for(let w=0;w<(_t?13:21);w++){let b=vt*t(),E=.3+8.46*P1(t()),g=h+E*hr(b),_=p+E*Rn(b),T=d(g,_);if(T===9){w%6===0&&x.push([g,_]);continue}![5,6,1].includes(T)||m(g,_)>.41||l(g,_,0,(.058+t()*.136)*(A?.78:1),T===6?.113:.206,A?c:f)}}for(let h of e.data.roads)for(let p=1;p<h.length;p++){let M=h[p-1],S=h[p],v=S[0]-M[0],A=S[1]-M[1],w=I1(v,A);if(!(w<.08))for(let b=0;b<w*(_t?1.65:3.24);b++){let E=t(),g=(2.7+t()*2.43)*(t()>.5?1:-1),_=M[0]+v*E-A/w*g,T=M[1]+A*E+v/w*g;t()<.17&&(_+=t()*4-2,T+=t()*4-2);let L=d(_,T);(L===6||L===5)&&m(_,T)<.29&&l(_,T,0,t()*.104+.071,L===6?.109:.178,t()<.136?c:f)}}for(let h=0;h<3400;h++){let p=ua(898)+(t()-.5)*20.9,M=ns(668)+t()*179;d(p,M)===9&&x.push([p,M])}for(let[h,p]of x){let M=t()<.37,S=R1(h)<12&&p>ns(669)?.168:.041;for(let v=0;v<(_t?4:9);v++){let A=h+1.51*(t()-.5),w=p+1.58*(t()-.5);d(A,w)!==9||m(A,w)>.31||(l(A,w,1,.153+t()*.215,S,u),M&&v%2===0&&l(A+.02,w,2,.237+t()*.26,S,c))}}let y=[];for(let[h,p]of n)for(let M=0;M<3;M++){if(!p[M].length)continue;let S=new fi,v=[],A=[];if(!M)v=o,A=[6,0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0];else if(M===1)v=[-.13,0,0,.13,0,0,-.35,.94,.26,0,0,-.11,0,0,.09,.26,.63,-.32,.18,0,0,.34,0,0,.37,1.15,.07],A=[0,1,2,3,4,5,6,7,8];else for(let _=0;_<5;_++){let T=_*vt/5,L=hr(T),P=Rn(T);v.push(0,.81,0,.179*L-.122*P,1,.179*P+.122*L,.31*L,.943,.31*P,.17*L+.115*P,1,.17*P-.115*L),A.push(_*4,_*4+1,_*4+2,_*4,_*4+2,_*4+3)}S.setAttribute("position",$t(v,3)),S.setIndex(A);let w=[],b=[],E=new Ht;for(let _ of p[M])w.push(..._.slice(0,4)),b.push(..._.slice(4)),E.expandByPoint(Be(_[0],_[1],_[2]));S.setAttribute("place",new vn(new Float32Array(w),4)),S.setAttribute("seed",new vn(new Float32Array(b),4)),S.instanceCount=p[M].length,S.boundingBox=E.expandByScalar(1.66),S.boundingSphere=E.getBoundingSphere(new tn);let g=new Je(S,s);i.add(g),y.push(g)}return(h,p,M)=>{r.energy.value=ht(1,24,p.speed),r.direction.value.set(hr(p.yaw),0,Rn(p.yaw));for(let S of y)S.visible=!M&&S.geometry.boundingBox.distanceToPoint(h.position)<(_t?58:79)}}function fs(i,e,t=.78){let r=new Float32Array(324),s=new Float32Array(432),a=[],o=new Ge(e);for(let m=0;m<54;m++){for(let y=0;y<2;y++)s.set([o.r,o.g,o.b,t*(1-m/54)**1.3],m*8+y*4);let x=m*2;m>0&&a.push(x-2,x-1,x,x,x-1,x+1)}let l=new dt;l.setAttribute("position",new At(r,3).setUsage(Br)),l.setAttribute("color",new At(s,4)),l.setIndex(a);let f=new Je(l,new Gt({vertexColors:!0,transparent:!0,side:lt,depthWrite:!1}));f.frustumCulled=!1,f.renderOrder=81,i.add(f);let c=[],u=-10;function d(m,x,y,h,p){if((h<u||h-u>.257||p<.008)&&(c=[],f.visible=!1,u=h,p<.008))return;for(!c.length||h-u>.0138?(c.unshift([m.clone(),x.clone(),y,h]),c.length>54&&c.pop(),u=h):c[0]&&(c[0]=[m.clone(),x.clone(),y,h]);c.length&&c.at(-1)[3]<h-.788;)c.pop();f.visible=c.length>1,f.material.opacity=p;let M=c.length;for(let S=0;S<M;S++){let[v,A,w,b]=c[S],E=(h-b)/.788;for(let g=0;g<2;g++){let _=(g?1:-1)*(1-E**1.42)*w;r.set([v.x+A.x*_,v.y+A.y*_+Rn(15*b+E)*E*.079,v.z+A.z*_],S*6+3*g)}}l.setDrawRange(0,6*Op(0,M-1)),l.attributes.position.needsUpdate=!0}return d}function kp(i,e,t){let n=U1(i,e),r=Bp(i,e),s=Be(),a=un(51125),o=[],l=_t?1580:2980,f=new dt;f.setAttribute("position",$t([-.18,0,-.93,-.61,.216,-.33,-.55,.216,.442,0,.119,.93,.565,.256,.432,.46,.137,-.46,0,0,0],3)),f.setIndex([6,0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0]),f.computeVertexNormals();let c=new yn(f,new nn({side:lt,emissive:1641478}),l);c.instanceMatrix.setUsage(Br),c.frustumCulled=!1,i.add(c);let u=new Pt,d=new Ge,m=[16760640,13728291,15112990,15710516,16243560,12040007],x=[16749231,16636382,16769461,16742541,16756394,16763617],y=[14546687,9755116,16383231,14347770],h=[fs(i,16777215),fs(i,16777215),fs(i,16762739),fs(i,16762739)],p=[fs(i,15399679,.61),fs(i,15399679,.61)],M=is(128,128,L=>{let P=L.createRadialGradient(64,64,0,64,64,64);P.addColorStop(0,"rgba(34,37,61,0.7)"),P.addColorStop(.47,"rgba(37,42,53,0.54)"),P.addColorStop(1,"rgba(57,62,78,0)"),L.fillStyle=P,L.fillRect(0,0,128,128)}),S=new Je(new Nn(3.9,4.5),new Gt({transparent:!0,map:M,depthWrite:!1}));S.rotation.x=-ft/2,i.add(S);let v=0,A=0,w=0,b=0,E=Be(2e3,2e3,2e3);function g(L,P,D,O,B,V,N,q,ae,ne,le){o.length>=l&&(o[0]=o.pop()),o.push({x:L,y:P,z:D,vx:O,vy:B,vz:V,k:N,size:q,color:ae,left:ne,life:ne,spin:le,phase:a()*vt})}function _(L,P){for(let D=0;D<(P?121:26);D++){let O=a()*vt,B=(P?8:4)*(.4+.9*a());g(L.x,L.y,L.z,B*hr(O),a()*9-2,B*Rn(O),3,.057+a()*.138,D%2?16758325:16773321,a()*.67+.46,a()*9)}}function T(L,P,D,O,B=!1,V=!1){n(L,P,V);let N=P.pos,q=P.speed,ae=ht(1.7,22,q),ne=hr(P.yaw),le=Rn(P.yaw),me=e.height(N.x,N.z),Z=e.ground(N.x,N.z),H=Z===7&&N.y<4.16&&me<.54,ue=Oe(P.burst||0),F=ht(14,2.7,N.y),Y=B?0:ht(1.16,16,q)*F;N.distanceToSquared(E)>18**2&&(o.length=0),E.copy(N),r(L,s.set(ne,0,le),Y,V),S.visible=!B&&P.altitude<29,S.visible&&(S.position.set(N.x+.25,Math.max(me+.076,H?.234:.279),N.z-.23),S.rotation.z=-P.yaw+ft/2,S.material.opacity=.88*ht(24,.7,P.altitude),S.scale.setScalar(1+.071*P.altitude));let fe=Be(0,1,0).applyQuaternion(t.pivot.quaternion);fe.y+=.06;for(let te=0;te<2;te++){let K=te===0?-1:1,j=t.anchor(1.397*K,.343,1.282);h[te](j,fe,.016+P.burst*.032,O,B?0:Oe(.24+.39*ae+P.burst*.55)),h[te+2](t.anchor(1.27*K,.265,1.239),fe,.01+P.burst*.022,O,B?0:.848*P.burst);let U=Be(N.x-ne*.74-le*K*.926,.229,N.z-le*.74+ne*K*.926);p[te](U,Be(-le,0,ne),.139+.059*Rn(O*6.3+te),O,H?Y*.69:0)}for(A+=B?0:D*(_t?32:57)*(.36+F*.89);A>=1;){A--;let te=(a()-.126)*26,K=(a()-.5)*26,j=x[dr(a()*x.length)];a()>.89&&(j=m[dr(a()*m.length)]),g(N.x+te*ne-K*le,N.y+a()*9-2,N.z+te*le+K*ne,.64+a(),-.357,a()-.5,0,.024+a()*.071,j,1.65+a()*1.25,1.42+a()*3)}for(b+=B?0:D*(_t?204:408)*(.135+.84*F+.44*ue)*ht(3.6,13,q);b>=1;){b--;let te=a()<.5?-1:1,K=a(),j=a()*1.2,U=t.anchor(te*(1.135+.557*a()),.193+.3*a(),.583+j*.55),Re=q*(.38+.29*a()),ge=H&&a()<.51?y:x;g(U.x,U.y,U.z,ne*Re,(a()-.23)*2,le*Re,4,.041+.091*K,ge[dr(a()*ge.length)],1.07+.94*a(),te*(5.13+6*a()));let Me=o[o.length-1];Me.dx=-le*te,Me.dz=ne*te,Me.u=.16+a()*.745,Me.speed=7.56+4.16*a(),Me.phase=a()*2.21-.83}let he=H?491:Z===9?573:408;for(v+=D*Y*he*(1+.77*P.burst)*(_t?.713:1),w=H?2:Z===9?1:0;v>=1;){v--;let te=a(),K=a()<.5?-1:1,j=(a()-.44)*3.56,U=(.279+a()*(H?.959:3.64))*K,Re=N.x+ne*j-U*le,ge=N.z+le*j+U*ne,Me=(H?2.61:1.72)+.125*q,de=ne*q*.352-le*K*Me*(.44+te),re=le*q*.352+ne*K*Me*(.44+te),ie=H?y:Z===9||a()<.734?x:m,I=.21+a()*.16;g(Re,I,ge,de,(H?4.94:6.81)*(.372+a()*.899)*(1+P.burst*.34),re,H?2:1,(H?.025:.047)+a()*(H?.086:.098),ie[dr(a()*ie.length)],(H?.76:1.74)+a()*.4,K*(3+7*a()))}for(let te=o.length-1;te>=0;te--){let K=o[te];K.left-=D;let j=K.life-K.left;if(K.left<=0||K.y<.154||V){o[te]=o[o.length-1],o.pop();continue}let U=F1(K.k===4?.97:K.k===2?1.82:K.k===3?3.87:K.k===0?.11:2.34,D);if(K.vx*=U,K.vz*=U,K.k==1||K.k==3){let Re=K.phase+j*K.spin;K.vx+=Rn(Re)*D*11,K.vz+=hr(Re)*D*11,K.vy=Op(-2.99,K.vy-D*(10.46+3.21*Rn(Re)))}K.k===2&&(K.vy-=D*18.06),K.k===0&&(K.vy=-.51+.234*Rn(j*3.54)),K.x+=D*K.vx,K.y+=D*K.vy,K.z+=D*K.vz}for(let[te,K]of o.entries()){let j=K.life-K.left,U=K.size*ht(0,.18,K.left)*ht(0,.086,j);if(u.position.set(K.x,K.y,K.z),K.k===4){let Re=K.phase+j*K.speed,ge=(.132+2.84*j)*K.u,Me=Rn(Re)*ge+j*2.63+.17*j*Rn(K.phase);u.position.x+=K.dx*Me,u.position.z+=K.dz*Me,u.position.y+=(1-hr(Re))*ge+.703*j-1.52*j**2}U*=ht(.74,2.21,L.position.distanceTo(u.position)),u.rotation.set(K.spin*j,K.phase+4.22*j,j*3.2),u.scale.set(U,K.k===2?U*.54:U,K.k===2?U*1.82:U),u.updateMatrix(),c.setMatrixAt(te,u.matrix),c.setColorAt(te,d.setHex(K.color))}c.count=o.length,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}return{update:T,shower:_,clear:()=>{o.length=v=A=b=0},count:()=>o.length,kind:()=>w}}function F1(i,e){return Math.exp(-i*e)}var N1=`
varying vec3 eye;
void main(){
  eye=position;
  gl_Position=projectionMatrix * modelViewMatrix * vec4(position,1.);
  gl_Position.z=gl_Position.w*.99996;
}`,B1=`
uniform sampler2D uNoise;
uniform vec3 uSun;
uniform float uTime;
varying vec3 eye;
float hash(vec2 uv){return texture2D(uNoise,uv/256.).r;}
float puff(vec2 q){
 mat2 A=mat2(.82,-.54,.54,.82);
 vec2 p=q;
 float r=hash(p)*.488;p=A*p*2.14+7.91;
 r+=hash(p)*.279;p=A*p*2.3+6.17;
 r+=hash(p)*.144;p=A*p*2.36;
 r+=hash(p)*.067;
 return r;
}
void main(){
 vec3 d=normalize(eye);
 float y=max(.0,d.y);
 vec3 sun=normalize(uSun);
 float a=pow(clamp(y*1.32,0.,1.),.637);
 vec3 c=mix(vec3(.938,.953,.994),vec3(.203,.569,.902),a);
 c+=vec3(.074,.047,.008)*smoothstep(.91,.025,y);
 float s=clamp(dot(d,sun),0.,1.);
 c+=vec3(.39,.332,.233)*pow(s,9.);
 vec2 uv=d.xz*3.42/(y+.095)+vec2(uTime*.018,7.7);
 float t=puff(uv);
 float rim=smoothstep(.41,.58,t)-smoothstep(.598,.83,t);
 vec3 cloud=mix(vec3(.707,.82,.925),vec3(1.,.992,.963),smoothstep(.53,.78,t));
 cloud+=.139*rim+vec3(.12,.061,.019)*pow(s,7.);
 c=mix(c,cloud,smoothstep(.501,.613,t)*smoothstep(.02,.19,y));
 c+=vec3(1.,.854,.716)*(pow(s,90.)*.37+pow(s,1100.));
 gl_FragColor=vec4(c,1.);
}
`,O1=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec3 tint;
varying vec3 base;
varying vec3 wp;
void main(){
 base=tint;
 wp=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 #include <logdepthbuf_vertex>
}
`,k1=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 base;
varying vec3 wp;
uniform sampler2D uNoise;
void main(){
 #include <logdepthbuf_fragment>
 float d=distance(wp,cameraPosition);
 vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));
 vec3 c=base;
 if(wp.y<-.1&&n.y>.9){
  vec2 uv=wp.xz;
  c=vec3(.562,.679,.443)+vec3(.196,.088,.036)*texture2D(uNoise,uv/4608.).r;
  c+=.059*(texture2D(uNoise,uv/195.).r-.5);
  vec2 g=abs(fract((uv+vec2(3.,7.))/vec2(108.,72.))-.5);
  c=mix(c,vec3(.696,.69,.655),1.-smoothstep(.022,.055,min(g.x,g.y)));
 }else if(wp.y<85.&&abs(n.y)<.12){
  vec2 uv=vec2(n.x>.4||n.x<-.4?wp.z:wp.x,wp.y);
  vec2 u=abs(fract(uv/vec2(3.1,3.54))-.5);
  float glass=(1.-smoothstep(.098,.272,u.x))*(1.-smoothstep(.07,.283,u.y));
  c=mix(c,c*vec3(.64,.676,.755),glass);
 }
 float fade=smoothstep(90.,1986.,d);
 c=mix(c,vec3(.837,.89,.956),.17+.79*fade);
 gl_FragColor=vec4(c,1.);
}
`;function zp(i,e,t){let n=un(1496),r=new Je(new ji(2368,50,29),new Tt({uniforms:e,vertexShader:N1,fragmentShader:B1,side:Nt,depthTest:!1,depthWrite:!1}));r.renderOrder=-200,r.frustumCulled=!1,i.add(r);let s=[],a=[],o=[];function l(M,S,v,A,w){let b=s.length/3;for(let E of[M,S,v,A])s.push(...E),a.push(...w);o.push(b,b+1,b+2,b,b+2,b+3)}let f=2400;l([-f,-.27,-f],[f,-.27,-f],[f,-.27,f],[-f,-.27,f],[.76,.8,.695]);let c=3;for(let M=0;M<c;M++){let S=1e3+379*M,v=[],A=24+101*M;for(let w=0;w<266;w++){let b=vt*w/266,E=Math.cos(b),g=Math.sin(b),_=.67+Math.cos(b*7+2.3*M)*.187+Math.sin(b*17+M)*.126+Math.cos(b*43-M)*.076+.102*n();_*=A*(1-.594*g-.273*E),_+=28,v.push([E*S-80,_,g*S-55])}for(let w=0;w<v.length;w++){let b=v[w],E=v[(w+1)%v.length],g=.4+n()*.06+.06*M;l([b[0]*.79,-2,b[2]*.79],b,E,[E[0]*.79,-2,E[2]*.79],[g,g+.123,g+.169])}}function u(M,S,v,A,w,b){let E=[b,b-.005,b+.004],g=[[M-v,-1,S-A],[M-v,-1,S+A],[M+v,-1,S+A],[M+v,-1,S-A]],_=g.map(([T,L,P])=>[T,w,P]);for(let T=0;T<4;T++)l(g[T],g[(T+1)%4],_[(T+1)%4],_[T],E.map(L=>L*[.92,.98,.78,.81][T]));l(..._,E.map(T=>T+.036))}for(let M=-9;M<=7;M++)for(let S=-11;S<10;S++){let v=114*M+8*n(),A=83*S+11*n();if(Jn(v,A,t.site))continue;let w=2e3,b=t.site.at(-1);for(let _ of t.site){let T=_[0]-b[0],L=_[1]-b[1],P=Oe(((v-b[0])*T+(A-b[1])*L)/(T*T+L*L));w=Math.min(w,Math.hypot(v-(b[0]+T*P),A-(b[1]+L*P))),b=_}if(w<81||n()<(v<-308?.74:.46))continue;let E=8+Math.pow(n(),1.8)*53,g=.709+.19*n();for(let _=-1;_<2;_++){let T=E+4*n();u(v+5*n(),A+_*21,24+14*n(),6+n()*3,T,g),n()>.6&&u(v,A+_*21,8,4,T+3,g*.86)}}let d=new dt;d.setAttribute("position",$t(s,3)),d.setAttribute("tint",$t(a,3)),d.setIndex(o);let m=new Je(d,new Tt({uniforms:e,side:lt,vertexShader:O1,fragmentShader:k1}));m.renderOrder=26,i.add(m);let x=new Wt,y=new Ei;y.moveTo(0,0),y.bezierCurveTo(.26,.179,.548,.152,.853,.26),y.bezierCurveTo(.58,.059,.42,-.112,.16,-.142),y.lineTo(.018,-.272);let h=new $i(y,5);h.rotateX(ft/2);let p=new nn({color:16249832,side:lt});for(let M=0;M<17;M++){let S=new Je(h,p),v=new Je(h,p),A=new Wt;A.add(S,v),v.scale.x=-1,A.scale.setScalar(.72+n()*.58),x.add(A)}return i.add(x),(M,S)=>{r.position.copy(M.position);for(let[v,A]of x.children.entries()){let w=S*(v<9?.171:.119)+v*.347,b=v<9?25:57,E=b+2.57*(v%5),g=Math.sin(S*6+v*1.17)*.448*(.5+.5*Math.sin(S*1.56+v*.17))+.15;A.children[0].rotation.z=g,A.children[1].rotation.z=-g,A.position.set(ua(v<9?794:935)+E*Math.cos(w),(v<9?10:42)+Math.sin(w*1.5)*2.29+.54*v,ns(v<9?700:518)+E*Math.sin(w)),A.rotation.y=-w,A.rotation.z=-.22*Math.sin(w)}}}function Vp(i){let e=is(768,512,t=>{if(t.scale(25.6,25.6),t.fillStyle=i?"#df2033":"#205abb",t.fillRect(0,0,30,20),!i){t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.font="600 6px Arial,sans-serif",t.fillText("BISTU",15,10);return}t.translate(30,0),t.scale(-1,1),t.fillStyle="#ffda2c";for(let[n,r,s]of[[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){let a=s===3?-ft/2:Math.atan2(5-r,5-n);t.beginPath();for(let o=0;o<10;o++){let l=a+ft*o/5,f=o%2===0?s:.381966*s;t.lineTo(n+f*Math.cos(l),r+f*Math.sin(l))}t.closePath(),t.fill()}});return e.anisotropy=4,new nn({map:e,emissive:1970197,side:lt})}function Hp(i){let e=[Vp(!1),Vp(!0)],t=[];for(let n=0;n<2;n++)for(let r=-1;r<=1;r++){let s=n?1125:898+3*r,a=n?496+3*r:666,o=(n?17.36:19.19)-(r?2:0),l=new Nn(1,1,19,7),f=new Je(l,e[+!r]);f.position.copy(hn(s,a,o)),l.boundingSphere=new tn(new k(-1,-.84,0),2.46),i.add(f),t.push([f,n*1.6+r*.51])}return(n,r)=>{for(let[s,a]of t){let o=s.position.distanceTo(r.position);if(s.visible=o<451,!s.visible)continue;let{position:l,uv:f}=s.geometry.attributes;for(let c=0;c<l.count;c++){let u=1-f.getX(c),d=1-f.getY(c),m=n*4.78-8.96*u+a+.604*d,x=.051+(.148+.11*u)*Math.sin(m)+.054*Math.sin(2.4*m-d)+.133*Math.sin(.93*n+.55*d);l.setXYZ(c,-.054-2.396*u+.039*u*Math.cos(2*m),-1.64*d-.089*u+u*.086*Math.cos(m+.47),u*x)}l.needsUpdate=!0,s.geometry.computeVertexNormals()}}}function z1(){let i=un(2414),e=512,t=is(e*2,e*2,n=>{function r(s,a,o,l,f,c){let u=Oe(Math.round(c),35,255);n.fillStyle="rgb("+u+","+u+","+u+")",n.beginPath(),n.ellipse(s,a,o,l,f,0,vt),n.fill()}for(let s=0;s<4;s++){if(n.save(),n.translate(s%2*e+256,(s>>1)*e+256),s===3)for(let a=0;a<38;a++){let o=i()*339+122,l=(i()-.5)*361,f=0;for(let c=0;c<o;c+=3+i()*2){f+=i()*1.72-.86;let u=l*(.44+.56*c/o)+f+12*Math.sin(c*.011+a);r(u,-235+c,i()*2+1.47,7+i()*7,(i()-.5)*.84,154+97*i())}}else for(let a=0;a<(s===0?216:s===1?90:47);a++){let o=a*2.4,l=Math.sqrt(i())*(s===2?166:179),f=Math.cos(o)*l,c=Math.sin(o)*l,u=143+58*i()-c*.136+(.5-i())*25;s===0&&r(.859*f,.859*c,32+17*i(),31+27*i(),i()*vt,u-33);for(let d=0;d<(s===2?21:38);d++){let m=i()*vt,x=48*Math.sqrt(i()),y=f+x*Math.cos(m),h=c+x*Math.sin(m),p=u-h*.042+i()*66-23;r(y,h,(s===2?4.65:3.51)+i()*4.04,(s===2?8.96:6.86)+i()*7.36,m+.61*i(),p)}}n.restore()}});return t.colorSpace=On,t.anisotropy=2,t}var V1=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec4 xyzr;
attribute vec4 dye;
attribute vec4 attr;
uniform float uTime;
varying vec2 q;
varying vec3 col;
varying vec3 wp;
varying float opacity;
varying float shadowing;
void main(){
  vec3 center=xyzr.xyz;
  float leaf=dye.w;
  vec2 dir=normalize(cameraPosition.xz-center.xz+vec2(.0001));
  vec3 rt=vec3(-dir.y,0.,dir.x);
  vec3 up=normalize(cross(normalize(cameraPosition-center),rt));
  if(leaf>2.5)up=vec3(0.,1.,0.);
  float h=attr.x;
  float offset=attr.y;
  vec3 p=center+rt*(position.x*xyzr.w)+(position.y*h)*up;
  float wind=sin(uTime*1.69+center.x*.79)*.079+sin(uTime*2.3+center.z)*.049;
  p.x+=wind*(leaf>2.5?1.-uv.y:uv.y);
  p.z+=.029*cos(uTime*1.36+center.z);
  wp=p;
  q=(vec2(mod(leaf,2.),1.-floor(leaf*.5))+(uv-.5)*.975+.5)*.5;
  col=dye.rgb*(.749+.381*uv.y+attr.w*.099);
  float dist=distance(cameraPosition,center);
  opacity=leaf>1.5?1.-smoothstep(72.+offset,128.+offset,dist):1.;
  shadowing=attr.z;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  #include <logdepthbuf_vertex>
}
`,H1=Fi+`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D uLeaves;
varying vec2 q;
varying vec3 col;
varying vec3 wp;
varying float opacity;
varying float shadowing;
void main(){
 #include <logdepthbuf_fragment>
 vec4 leaf=texture2D(uLeaves,q);
 float dense=leaf.a*opacity;
 float d=distance(wp,cameraPosition);
 // Let the viewer pass between the branches without a whole screen of opaque leaves.
 vec3 da=uHero-cameraPosition;
 float s=clamp(dot(wp-cameraPosition,da)/max(.05,dot(da,da)),0.,1.);
 float cone=length(cameraPosition+da*s-wp);
 float mask=mix(.11,1.,smoothstep(.31,1.19,cone))*smoothstep(.25,1.21,d);
 if(cone<1.25&&s<.999&&s>.001)dense*=mask;
 if(dense<.29)discard;
 float sun=shade(wp+vec3(.0,.33,.0),vec3(0.,1.,0.));
 vec3 color=col*(.55+leaf.r*.67)*mix(vec3(.708,.853,.895),vec3(1.18,1.101,.969),sun*.85+.15*shadowing);
 color*=1.+.16*(field(wp.xz*.64)-.5);
 gl_FragColor=vec4(atmosphere(color,wp),1.);
}
`,G1=["","68983e","8caa4d","588240","517a3c","739840","91af54"];function W1(i,e){let t=new fi,n=new Nn(1,1);t.index=n.index,t.setAttribute("position",n.attributes.position),t.setAttribute("uv",n.attributes.uv);let r=[],s=[],a=[];for(let f of i)r.push(...f.slice(0,4)),s.push(...f.slice(4,8)),a.push(...f.slice(8,12));for(let[f,c]of[["xyzr",r],["dye",s],["attr",a]])t.setAttribute(f,new vn(new Float32Array(c),4));t.instanceCount=i.length;let o=new Ht;for(let f of i)o.expandByPoint(Be(f[0],f[1],f[2]));o.expandByScalar(6),t.boundingBox=o,t.boundingSphere=o.getBoundingSphere(new tn);let l=new Je(t,e);return l.renderOrder=12,l}function Gp(i,e,t,n){let r=un(11691),s=new Map,a=z1(),o=new Tt({uniforms:{...e,uLeaves:{value:a}},vertexShader:V1,fragmentShader:H1,side:lt}),l=new Set(t.willow.map(u=>u[0].toFixed(2)+"/"+u[1].toFixed(2))),f=G1.map(u=>u?u.match(/../g).map(d=>parseInt(d,16)/255):[.4,.54,.23]);for(let[u,d,m,x,y,h]of t.trees){let g=function(L,P,D,O,B,V,N,q){let ae=r()*.158+q-.073;M[L].push([D,O,B,V,v[0]*ae,v[1]*ae,v[2]*ae,P,N,r()*13,r(),r()])},p=Math.floor(u/141)*100+Math.floor(d/141),M=s.get(p);M||(M=[[],[],[]],s.set(p,M));let S=l.has(u.toFixed(2)+"/"+d.toFixed(2)),v=f[y],A=(h?.684:1)*m,w=(h?.81:.634)*x,b=x*(h?.66:.715),E=vt*r();g(0,0,u,b,d,A*2.56,w*1.19,.906);let _=_t?4:6;for(let L=0;L<_;L++){let P=E+2.399*L,D=r()*.88-.38,O=(.41+r()*.41)*A*Math.sqrt(1-D*D),B=u+Math.cos(P)*O,V=b+w*D*.6,N=d+Math.sin(P)*O,q=.93+r()*.44;g(1,1,B,V,N,A*1.52*q,w*.715*q,.994+.116*D)}let T=_t?8:16;for(let L=0;L<T;L++){let P=E+2.399*L,D=1-2*(L+.5)/T,O=(.722+.239*r())*A*Math.sqrt(1-D*D),B=u+Math.cos(P)*O,V=b+w*D*.47,N=d+O*Math.sin(P);g(2,2,B,V,N,A*(.924+r()*.69),(.342+r()*.195)*w,.982+.11*D)}if(S)for(let L=0;L<(_t?6:10);L++){let P=E+vt*L/10,D=.876*A;g(1,3,u+D*Math.cos(P),x*.438,d+D*Math.sin(P),A*.935,x*.58,.992+r()*.144)}}let c=[];for(let u of s.values()){let d=W1(u.flat(),o);i.add(d),c.push([d,u[0].length,u[0].length+u[1].length,d.geometry.instanceCount])}return(u,d,m,x)=>{let y=x*(_t?.815:1);for(let[h,p,M,S]of c){let v=h.geometry.boundingBox.distanceToPoint(u.position);h.visible=v<(m?160:860),h.geometry.instanceCount=v<89*y?S:v<237*y?M:p}}}var q1=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec4 ink;
varying vec3 wp;
varying vec4 tint;
void main(){
 wp=position;tint=ink;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 #include <logdepthbuf_vertex>
}
`,X1=Fi+`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 wp;
varying vec4 tint;
float joint(vec2 uv,float thickness){
 vec2 dx=max(fwidth(uv),vec2(.00001));
 vec2 m=abs(fract(uv+.5)-.5);
 vec2 v=(1.-smoothstep(vec2(.0),max(dx,vec2(thickness)),m))*min(vec2(1.),thickness/dx);
 return max(v.x,v.y);
}
void main(){
 #include <logdepthbuf_fragment>
 vec3 normal=faceNormal(wp),no=abs(normal);
 vec3 albedo=tint.rgb;
 vec3 eye=wp-cameraPosition;
 float dist=length(eye);
 float style=floor(tint.a*255.+.5);
 vec2 st=no.y>.69?wp.xz:(no.x>no.z?wp.zy:wp.xy);
 float sun=shade(wp,normal),facing=max(0.,dot(normal,normalize(uSun)));
 float f=1.-smoothstep(35.,158.,dist);
 float rim=.5+.5*normal.y;
 float glint=0.;
 vec3 tone=vec3(.0);
 if(style==1.){
    vec2 uv=st/vec2(1.27,.615);
    albedo*=1.+f*((hash(floor(uv))-.5)*.056-.19*joint(uv,.021))+.027*(field(st*48.)-.5);
 }else if(style==2.){
    vec2 u=st/vec2(.366,.143);
    u.x+=mod(floor(u.y),2.)*.5;
    albedo*=1.+f*((hash(floor(u))-.5)*.096+joint(u,.047)*.169);
 }else if(style==3.){
    vec3 refl=reflect(normalize(eye),normal);
    float fr=pow(1.-abs(dot(normalize(eye),normal)),3.);
    float p=field(refl.xz*4.8);
    float edge=field(vec2(floor((refl.x+refl.z)*13.),6.77))*.113;
    float sky=smoothstep(edge-.035,edge+.019,refl.y);
    vec3 view=mix(vec3(.222,.313,.382)+p*.076,mix(vec3(.555,.778,.945),vec3(1.,.97,.942),smoothstep(.435,.861,p)),sky);
    albedo=mix(albedo*.85,view,.29+.33*fr+.172*sky);
    tone+=.045*view;
    albedo*=1.-.04*joint(vec2(st.x/1.35,st.y/.414),.012);
 }else if(style==5.){
    vec2 uv=st/vec2(.92,.584);
    albedo*=1.+f*((hash(floor(uv))-.5)*.089-.221*joint(uv,.023))+.028*(field(st*82.)-.5);
 }else if(style==4.||style==6.){
    albedo*=.994+.071*(field(st*52.)-.5)+.033*(field(st*.367)-.5);
 }else if(style==7.){
    vec2 w=st*vec2(.65,2.86);
    float noise=.56*field(w+uTime*.294)+.27*field(w*3.45-uTime*.41)+.17*field(w*14.+uTime*.6);
    vec3 n2=normalize(normal+vec3(.088*(field(w*2.+uTime*.7)-.5),0.,(noise-.5)*.434));
    vec3 refl=reflect(normalize(eye),n2);
    float gl=pow(max(.0,dot(normalize(uSun),refl)),57.);
    float fr=pow(1.-abs(dot(normalize(eye),n2)),3.);
    albedo=mix(vec3(.26,.565,.684),vec3(.772,.873,.922),fr*.57+max(.0,refl.y)*.327)+.144*(noise-.5);
    float hl=smoothstep(.698,.754,noise);
    tone+=(.087+gl*.77)*hl+.042*fr+gl*.22;
 }else if(style==8.){
    albedo*=1.+.082*(field(st*vec2(3.,81.))-.5);
 }else if(style==9.||style==13.){
    float lawn=field(st*.155)+field(st*.423)*.422-.72;
    albedo*=.971+.137*lawn+.083*(field(st*7.2)-.5)+.22*(field(st*vec2(93.,31.))-.5);
    albedo+=vec3(.035,.004,-.016)*lawn;
    if(style==9.){
       float density=smoothstep(.415,.71,field(st*.089)+field(st*.24)*.25);
       float m=field(st*5.33);
       float bloom=smoothstep(.56,.689,m)*density;
       vec3 flowers=mix(vec3(1.,.73,.81),vec3(1.,.919,.81),smoothstep(.23,.88,field(st*.18)));
       albedo=mix(albedo,flowers,(bloom*.33+.102*density)*(1.-smoothstep(59.,114.,dist)));
    }
 }else if(style==10.||style==15.){
    facing=mix(.68,facing,.44);rim=.81;
    albedo*=1.+.16*(field(st*5.)-.5);
 }
 // Use a soft sky fill on north-facing facades and warm direct light.
 vec3 light=vec3(.628,.707,.777)+vec3(.134,.104,.088)*rim;
 light+=sun*(vec3(.113,.106,.088)+vec3(.313,.279,.197)*facing);
 if(style==3.)light=mix(light,vec3(.99),.45);
 vec3 rgb=albedo*light+tone;
 if(no.y<.47)rgb*=.84+.16*smoothstep(.0,2.35,wp.y);
 float fade=max(.0,max(rgb.r,max(rgb.g,rgb.b))-.882);
 rgb/=1.+.52*fade;
 rgb=atmosphere(rgb,wp);
 gl_FragColor=vec4(rgb,1.);
}
`;async function Wp(i,e){let t=await Yc("campus.bin"),n=new Uint32Array(t,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),s=4+n,[a,o]=r.origin,[l,f]=r.size,c=new Uint8Array(t,s+r.height,l*f*4).slice(),u=new Uint8Array(t,s+r.terrain,l*f).slice();function d(T,L){let P=Math.floor((T-a)*2),D=Math.floor((L-o)*2);return P<0||P>=2*l||D<0||D>=2*f?0:c[D*l*2+P]*.2}function m(T,L){let P=Math.floor(T-a),D=Math.floor(L-o);return P<0||P>=l||D<0||D>=f?0:u[D*l+P]}let x=new Uint8Array(t,s+r.shade,l*f*16),y=4;if(e.capabilities.maxTextureSize<4*l){y=2;let T=new Uint8Array(l*f*4);for(let L=0;L<f*2;L++)for(let P=0;P<l*2;P++){let D=L*8*l+2*P;T[L*l*2+P]=x[D]+x[D+1]+x[D+l*4]+x[D+l*4+1]+2>>2}x=T}else x=x.slice();let h=new li(x,l*y,f*y,hi);h.minFilter=h.magFilter=Yt,h.needsUpdate=!0;let p=new li(u,l,f,hi);p.minFilter=p.magFilter=Vt,p.needsUpdate=!0;let M={uGround:{value:p},uShade:{value:h},uOrigin:{value:new Ae(a,o)},uSpan:{value:new Ae(l,f)},uSun:{value:Be(...r.light)},uTime:{value:0},uNoise:{value:Rp(1391)},uHero:{value:Be(0,99,0)}},S=new Tt({uniforms:M,vertexShader:q1,fragmentShader:X1,side:lt}),v=[],A=new Map,w=r.colors.flat();for(let[T,L,P,D,O,B,V,N,q,ae,ne,le,me,Z]of r.meshes){let H=new Uint16Array(t,s+L,O*3),ue=new Uint8Array(t,s+P,O),F=new Float32Array(O*3),Y=new Uint8Array(O*4),fe=0,he=0,te=0;for(let de=0;de<O;de++){fe=fe+H[de]&65535,he=he+H[O+de]&65535,te=te+H[2*O+de]&65535;let re=de*3,ie=de*4,I=ue[de]*4;F[re]=q+le*fe,F[re+1]=ae+me*he,F[re+2]=ne+Z*te,Y[ie]=w[I],Y[ie+1]=w[I+1],Y[ie+2]=w[I+2],Y[ie+3]=w[I+3]}let K=new Uint16Array(t,s+D,B).slice();for(let de=1;de<B;de++)K[de]+=K[de-1];let j=new dt;j.setAttribute("position",new At(F,3)),j.setAttribute("ink",new At(Y,4,!0)),j.setIndex(new At(K,1)),j.computeBoundingSphere();let U=new Je(j,S);U.name=T;let Re=A.get(T);Re||(Re=new Wt,Re.name=T,A.set(T,Re),i.add(Re)),Re.add(U);let ge=j.boundingSphere,Me=ge.radius>130?new Ht().setFromBufferAttribute(j.getAttribute("position")):null;v.push({m:U,s:ge,g:j,medium:V,far:N,indexCount:B,bound:Me,k:T})}x=null,t=null;let b=zp(i,M,r),E=Hp(i),g=Gp(i,M,r,m);function _(T,L,P,D,O=1){M.uTime.value=L,M.uHero.value.copy(P),E(L,T),b(T,L),g(T,L,D,O);let B=(_t?.76:1)*O;for(let[V,N]of A)N.visible=V!==D&&!(D==="A2"&&V==="A4"),D&&D!=="WC"&&V==="BASE"&&P.y<.23&&(N.visible=!1),D==="LIB"&&V==="ATR"&&(N.visible=!1);for(let V of v){let{g:N,s:q,m:ae,medium:ne,far:le,indexCount:me,bound:Z,k:H}=V,ue=Z?Z.distanceToPoint(T.position):Math.max(0,T.position.distanceTo(q.center)-q.radius),F=ue/B,Y=F<96?me:F<243?ne:le;(H==="ROADS"||H==="BASE"||H==="WALK"||H==="BR"||H==="CULT")&&(Y=me),(H==="LIB"||H==="GS"||H==="GE"||H==="GN"||H==="PAV")&&(Y=F<155?me:ne),ae.visible=Y>0&&ue<(D?269:1060),N.drawRange.count!==Y&&N.setDrawRange(0,Y)}}return{data:r,height:d,ground:m,uniforms:M,update:_,groups:A,land:b,grove:g}}var Y1=`
float shHash(vec2 p){
  vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float shNoise(vec2 p){
 vec2 g=floor(p);vec2 a=fract(p);a=a*a*(3.0-2.0*a);
 return mix(mix(shHash(g),shHash(g+vec2(1.,0.)),a.x),mix(shHash(g+vec2(0.,1.)),shHash(g+1.),a.x),a.y);
}
float seam(vec2 t,float thickness){
 vec2 w=fwidth(t);vec2 e=abs(fract(t-.5)-.5);
 vec2 aa=1.-smoothstep(vec2(.0),max(vec2(thickness),w),e);
 aa*=min(vec2(1.),vec2(thickness)/max(w,vec2(.00001)));
 return max(aa.x,aa.y);
}
float speck(vec2 p, float strength){
 vec2 w=fwidth(p);float f=clamp(1.0-max(w.x,w.y)*.92,0.,1.);
 return strength*(shNoise(p)-.5)*f;
}
`,Z1=`
vec3 skyLook(vec3 d){
 float t=pow(clamp(d.y*1.59,.0,1.),.61);
 vec3 col=mix(vec3(.847,.903,.973),vec3(.188,.416,.759),t);
 vec3 su=normalize(vec3(.5,1.12,.69));float nl=max(0.,dot(d,su));
 vec2 skyuv=d.xz*2.07/max(.055,d.y+.15);
 skyuv.x+=.157*skyuv.y;
 float haze=.55*shNoise(skyuv)+.242*shNoise(skyuv*2.24+.55)+.128*shNoise(skyuv*4.6)+.063*shNoise(skyuv*9.15)+.026*shNoise(skyuv*18.);
 float cloud=smoothstep(.49,.694,haze)*smoothstep(.05,.32,d.y);
 col=mix(col,vec3(.997,.983,.965),cloud*.869);
 col+=vec3(.57,.49,.392)*pow(nl,40.)+vec3(.935,.91,.872)*pow(nl,3100.);
 return col;
}
`;var J1=(i,e)=>{let t=n=>n.split(" ").includes(i);return e?t("floor vinyl paper concrete tile")?"insidefloor":t("birch oak cedar walnut wood court")?"woodwork":t("alt wall panel")?"plaster":i==="lid"?"ceiling":"":t("stone sand sand2 side beige cream pearl")?"cladding":t("tint glass slate pale sky")?"curtain":t("brick tile clay terra russet")?"brickwall":t("grass lawn dune soil")?"yard":t("drive asphalt pebble roof roof2 roof3")?"road":t("pave granite walk path space")?"paving":t("water deep lake stream")?"water":t("wood wood2 bark trunk")?"woodwork":i.startsWith("leaf")||t("hedge hedge2 shrub")?"leaves":""},K1={cladding:`vec2 uv=uvM/vec2(1.19,.59);
float pat=shHash(floor(uv))-.5;
tinted*=1.+pat*.079*clamp(2.-meters/110.,0.,1.)-.39*seam(uv,.026)+speck(uvM*97.,.135)+speck(uvM*2.8,.045);`,brickwall:`vec2 uv=uvM/vec2(.381,.16);
uv.x+=mod(floor(uv.y),2.)*.5;
tinted*=1.+(shHash(floor(uv))-.5)*.236*(1.-smoothstep(18.,70.,meters))+seam(uv,.068)*.46+speck(uvM*98.,.143);`,road:"tinted*=.99+speck(uvM*72.7,.279)+speck(uvM*11.8,.074)+.092*(shNoise(uvM*.23)-.5);",paving:`vec2 uv=uvM/vec2(.862,.578);
float pat=shHash(floor(uv))-.5;
tinted*=.97+pat*.124*(1.-smoothstep(48.,118.,meters))-.33*seam(uv,.0185)+speck(uvM*110.,.179)+speck(uvM*8.9,.061);`,insidefloor:`vec2 uv=uvM/.8024;
tinted*=1.+.029*(shHash(floor(uv))-.5)-.207*seam(uv,.0091)+speck(uvM*82.,.068);
tinted+=.011*horiz;`,woodwork:`vec2 uv0=uvM*vec2(6.9,124.3);uv0.y+=2.2*shNoise(uvM*5.8);
tinted*=.997+speck(uv0,.169)+speck(uvM*vec2(1.77,25.9),.076)+speck(uvM*vec2(7.29,42.7),.048);`,plaster:"tinted*=.995+speck(uvM*106.,.069)+speck(uvM*4.8,.017);",ceiling:"tinted*=1.0-.166*seam(uvM/.707,.009)+speck(uvM*108.,.04);",curtain:`vec3 dir=normalize(eyeVec);
vec3 refl=reflect(dir,sceneN);
float fres=pow(1.-abs(dot(dir,sceneN)),4.0);
vec3 sc=skyLook(refl);
float up=smoothstep(-.2,.55,refl.y);
float profile=floor((refl.x+refl.z)*12.);
float peak=.076*shHash(vec2(profile,2.01))-.026;
float skyline=1.-smoothstep(peak,peak+.022,refl.y);
vec3 cloud=mix(sc,vec3(.18,.211,.272)*(.76+.36*shHash(vec2(profile,1.8))),skyline);
float slats=seam(vec2(uvM.x/1.55,uvM.y/.31),.009);
tinted=tinted*mix(.78,.96,up)+cloud*(.149+.155*up+.387*fres)*.77;
tinted*=.99+speck(uvM*.35,.048)-slats*.087;`,water:`vec2 uv=uvM*vec2(.56,2.44);
float rip=shNoise(uv)+.53*shNoise(uv*3.67)+.146*shNoise(uv*12.2)-.842;
vec3 rd=reflect(normalize(eyeVec),normalize(vec3(.063*rip,1.,.138*rip)));
vec3 refl=skyLook(rd);
float fr=.11+pow(1.-abs(dot(normalize(eyeVec),sceneN)),4.)*.65;
tinted=mix(tinted*.779,refl*.876,fr)+.131*rip+.324*smoothstep(.483,.69,rip);`,yard:`vec2 uv=uvM*.24;
tinted*=.965+.182*(shNoise(uv)-.5)+speck(uvM*3.91,.108)+speck(uvM*vec2(72.,139.),.518)+speck(uvM*18.,.184);`,leaves:`vec2 uv=uvM*5.24;
tinted*=.93+.39*(shNoise(uv)-.5)+speck(uvM*14.3,.58)+speck(uvM*52.,.26);`};function nu(i,e,t=!1){let n=J1(e,t);return!n||i.userData.finished||(i.userData.finished=!0,i.customProgramCacheKey=()=>n,i.onBeforeCompile=r=>{r.vertexShader=`varying vec3 vPosCampus;
`+r.vertexShader.replace("#include <project_vertex>",["vec4 vp0=vec4(transformed,1.0);","#ifdef USE_INSTANCING","vp0=instanceMatrix * vp0;","#endif","vPosCampus=(modelMatrix*vp0).xyz;","#include <project_vertex>"].join(`
`)),r.fragmentShader=`varying vec3 vPosCampus;
`+Y1+(n==="curtain"||n==="water"?Z1:"")+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",["#include <color_fragment>","vec3 pScene=vPosCampus; vec3 eyeVec=pScene-cameraPosition; float meters=length(eyeVec);","vec3 sceneN=normalize(cross(dFdx(pScene),dFdy(pScene)));","vec3 an=abs(sceneN);float horiz=smoothstep(.54,.88,an.y);","vec2 uvM=an.y>.7?pScene.xz:(an.x>an.z?pScene.zy:pScene.xy);","vec3 tinted=diffuseColor.rgb;",K1[n],"diffuseColor.rgb=max(vec3(.002),tinted);"].join(`
`))}),i}var{sin:iu,cos:ru,PI:$1,ceil:j1,floor:Q1}=Math,su={},e_=new gn;function qp(i,e,t){function n(l){if(su[l])return su[l];let f="#"+i.palette[l];if(!i.palette[l])throw Error("unknown "+l);let c=l==="light"?new Gt({color:16777215}):new nn({color:f});return l==="glass"&&(c.transparent=!0,c.opacity=.224,c.depthWrite=!1),["metal","iron","silver","ink","blue"].includes(l)&&(c.metalness=.2,c.roughness=.48),su[l]=nu(c,l,!0)}function r(l,f,c){let u=l.map(([y,...h])=>{let p=new Ei(y.map(([M,S])=>new Ae(M,-S)));return h.forEach(M=>p.holes.push(new Ji(M.map(([S,v])=>new Ae(S,-v))))),p}),d=new $i(u);d.rotateX(-$1/2);let m=n(f).color,x=new Je(d,new nn({color:m,side:lt}));return x.position.y=c,x.receiveShadow=!0,nu(x.material,c>0?"lid":f,!0),x}function s(l){let f=l.length;if(!f)return;let c=6,u=288,d=72,m=u*c,x=j1(f/c)*d,y=document.createElement("canvas");y.width=m,y.height=x;let h=y.getContext("2d",{alpha:!1}),p=[],M=[],S=[];for(let w=0;w<f;w++){let[b,E,g,_,T,L,P,D]=l[w],O=w%c*u,B=Q1(w/c)*d;h.fillStyle=D===2?"#f8f9fa":D===1?"#174493":D===3?"#181d24":"#243958",h.fillRect(O,B,u,d),h.fillStyle=D===2?"#174493":D===3?"#f16455":"#fff",h.font='600 40px "Microsoft YaHei", sans-serif',h.textAlign="center",h.textBaseline="middle",h.fillText(b,O+u/2,B+d*.516,u*.924);for(let[N,q]of[[-1,-1],[1,-1],[1,1],[-1,1]])p.push(E+N*T*.5*ru(P),_+q*L*.5,g+N*T*.5*iu(P)),S.push((O+u*(.5+.496*N))/m,1-(B+d*(.5-.479*q))/x);let V=4*w;M.push(V,V+1,V+2,V,V+2,V+3)}let v=new Zi(y);v.colorSpace=Ft,v.anisotropy=2;let A=new dt;return A.setAttribute("position",new ot(p,3)),A.setAttribute("uv",new ot(S,2)),A.setIndex(M),new Je(A,new Gt({map:v,side:Fn}))}function a(l){let f=new Wt;f.name=l.id,f.position.y=l.z;let c={},u={},d=(p,M)=>p==="light"||M>l.h-.84&&["silver","panel","metal","white","gold","iron","ink","red"].includes(p);function m(p,M,S,v,A,w,b,E,g=0){let _=p+(d(p,v)?"+":""),T=c[_]||=[],L=ru(E),P=iu(E);T.push(L*A,0,P*A,0,0,b,0,0,-P*w,g,L*w,0,M,v+b*.5,S,1)}for(let p of l.blocks)m(...p);for(let[p,M,S,v,A]of l.props){let w=ru(A),b=iu(A);for(let[E,g,_,T,L,P,D,O]of i.assets[p])m(E,M+g*w-_*b,S+g*b+_*w,v+T,L,P,D,A+O)}let x=l.h;for(let[p,M]of Object.entries(c)){let S=p.replace("+",""),v=new yn(e_,n(S),M.length/16);v.instanceMatrix.array.set(M),v.instanceMatrix.needsUpdate=!0,v.castShadow=S!=="glass"&&!p.endsWith("+"),v.receiveShadow=S!=="light",v.computeBoundingSphere(),f.add(v)}f.add(r(l.deck||l.floor,l.fm,0));let y=r(l.lid||l.floor,"wall",x);y.receiveShadow=!1,f.add(y);let h=s(l.text);return h&&f.add(h),e.add(f),f.updateMatrixWorld(!0),f}function o(l){for(let f of l.children)f.isInstancedMesh?f.dispose():(f.geometry.dispose(),f.material.map&&f.material.map.dispose(),f.material.dispose());e.remove(l),t.renderLists.dispose()}return{chamber:a,unbuild:o}}var{sin:Xl,cos:_a,abs:Xp,hypot:Yp,max:Yl,min:Pw,atan2:Iw}=Math,Zl=class{constructor(e,t,n){this.scene=e,this.renderer=t,this.world=n,this.loading=null,this.p=null,this.pending=new Map,this.recent=new Map,this.eye=Be(),this.look=Be(),this.visible=[],this.seq=0,this.error=""}load(){return this.loading?this.loading:(this.error="",this.loading=Zc("indoors.bin").then(([e,t])=>(t.botany=this.world.data.trees,this.p=new Bl(e,t),this.rooms=qp(e,this.scene,this.renderer),this.p)).catch(e=>(this.loading=null,this.error=e.message,null)),this.loading)}async fetch(e){if(!this.p||!e||this.pending.has(e))return this.pending.get(e);let t=Zc("interiors/"+e+".bin").then(n=>(this.p.B[e].floors.forEach((s,a)=>Object.assign(s,n[a])),!0)).catch(n=>(this.error=n.message,this.pending.delete(e),!1));return this.pending.set(e,t),t}floor(e){if(!e?.blocks)return;let t=e.id,n=this.recent.get(t);n||(n={root:this.rooms.chamber(e),last:this.seq},this.recent.set(t,n)),n.last=this.seq,n.root.visible=!0}choose(e,t){let n=this.p;if(!n)return null;let r=9999,s=null;for(let a of[0,1,2,3,4,6,8,10,12,15,18,21,24,28,32,36,40,44,48,55,65,75,92,113]){let o=a?Yl(12,Math.round(a*2.68)):1;for(let l=0;l<o;l++){let f=t+l*2*ft/o,c=e.x+a*_a(f),u=e.z+a*Xl(f);if(this.world.height(c,u)>2.46||!n.freeOutside(c,u))continue;let d=n.outdoors(c,u);if(d<.1||this.world.ground(c,u)===0||![0,1,2,3].every(x=>n.freeOutside(c+.46*_a(x*ft*.5),u+.46*Xl(x*ft*.5))))continue;let m=a*(1.143-.396*_a(f-t))+(this.world.height(c,u)>.69?2.9:0);m<r&&(r=m,s=Be(c,d,u))}if(r<.72*(a+1))break}return s}plan(e,t){let n=this.choose(e,t);if(!n)return null;let r=e.clone(),s=e.y;for(let l=0;l<=75;l++){let f=r.clone().lerp(n,l/75);s=Yl(s,this.world.height(f.x,f.z)+2.1)}let a=r.distanceTo(n),o=Oe(.68+a*.021,.823,3.04);return this.curve={start:r,point:n,peak:s,duration:o,age:0,yaw:t},this.curve}descend(e,t){let{start:n,point:r,peak:s,yaw:a,duration:o}=this.curve;this.curve.age+=t;let l=Oe(this.curve.age/o);return e.pos.copy(n).lerp(r,ht(0,.56,l)),e.pos.y=n.y+(s-n.y)*ht(0,.27,l)-(s-(r.y+.637))*ht(.52,1,l),l<.9&&(e.pos.y=Yl(e.pos.y,this.world.height(e.pos.x,e.pos.z)+.678)),e.burst=sn(e.burst,0,10,t),e.bank=sn(e.bank,0,7,t),e.flip=0,e.pitch=sn(e.pitch,.097,6.34,t),e.speed=sn(e.speed,1,5.41,t),l>=1?(this.enter(r,a),!0):!1}enter(e,t){let n=this.p;Object.assign(n,{x:e.x,z:e.z,y:e.y,h:e.y+n.head,yaw:t,pitch:-.031,fl:null,rise:null,walking:!0,falling:!1}),this.refresh()}refresh(){let e=this.p,t=e.fl,n=new Set;this.seq++;let r=s=>{s&&n.add(s)};if(t){r(t),r(t.up),r(t.down);for(let s of t.passages)r(s.f),this.fetch(s.f.k);if(t.k==="LIB"&&t.level>1)for(let s of e.B.LIB.floors)s.level>1&&r(s);if(t.k==="GYM"&&t.level>0)for(let s of e.B.GYM.floors)s.level>0&&r(s)}else{let s=e.doors.map(a=>[a,Yp(a.x-e.x,a.z-e.z)]).filter(([a,o])=>o<53&&Xp(e.y-a.f.z)<8).sort((a,o)=>a[1]-o[1]);for(let[a,o]of s.slice(0,3))this.fetch(a.f.k),o<27&&(r(a.f),o<11&&!_t&&r(a.f.up))}for(let s of n)this.floor(s);for(let s of this.recent.values())s.last!==this.seq&&(s.root.visible=!1);for(;this.recent.size>Math.max(n.size,_t?5:11);){let[s,a]=[...this.recent].sort((o,l)=>o[1].last-l[1].last)[0];this.rooms.unbuild(a.root),this.recent.delete(s)}this.eye.set(e.x,e.h,e.z),this.look.copy(this.eye).addScaledVector(zn(e.yaw,e.pitch),4)}walk(e,t){let n=this.p,r=e.walkX,s=e.walkY;n.yaw=mi(n.yaw+e.lookX+t*e.yaw*1.82),n.pitch=Oe(n.pitch+e.lookY+t*e.tilt*1.37,-1.45,1.47);let a=t*(n.fl?2.87:4.88)*(e.boost?2.35:1)/Yl(1,Yp(r,s));if(r||s||Xp(n.y+n.head-n.h)>.001){let o=[n.x,n.y,n.z,n.fl,n.rise];n.go((_a(n.yaw)*s-Xl(n.yaw)*r)*a,(Xl(n.yaw)*s+_a(n.yaw)*r)*a,0,t),n.fl&&!n.fl.blocks&&(this.fetch(n.fl.k),[n.x,n.y,n.z,n.fl,n.rise]=o,n.h=n.y+n.head)}this.refresh()}hide(){for(let e of this.recent.values())e.root.visible=!1}clear(){for(let e of this.recent.values())this.rooms.unbuild(e.root);this.recent.clear()}};var{min:zw,max:Zp,abs:t_,hypot:Jp,sign:n_}=Math,$e=i=>document.getElementById(i);function Kn(i,e=.112){let t=Oe((t_(i)-e)/(1-e));return n_(i)*t*(.73+.27*t)}function Kp(i){let e=new Set,t=new Set,n=$e("play"),r=$e("stick"),s=$e("nub"),a=null,o=null,l=null,f=[],c=0,u=0,d=0,m=0,x=-500,y=0,h=0,p=0,M=()=>i.accept();function S(){a=o=l=null,y=h=c=u=d=m=0,e.clear(),t.clear(),document.querySelectorAll(".held").forEach(g=>g.classList.remove("held")),s.style.transform="",r.style.transform=""}function v(){let g=performance.now();if(i.walking()){i.command("land"),x=-500;return}g-x>32&&g-x<355?(x=-500,i.command("land")):x=g}addEventListener("keydown",g=>{if(g.altKey||g.ctrlKey||g.metaKey||g.code==="Tab"||(["ArrowUp","ArrowLeft","ArrowRight","ArrowDown","Space","PageUp","PageDown"].includes(g.code)&&g.preventDefault(),g.repeat))return;if((g.code==="Enter"||g.code==="Space")&&!M()){i.command("confirm");return}g.code==="Space"&&v();let _={KeyQ:"flip",KeyP:"clean",KeyM:"sound",KeyI:"invert",KeyC:"view",KeyJ:"journal",Escape:"pause",KeyF:"land",KeyE:"land",KeyG:"full",Enter:"confirm"};_[g.code]&&i.command(_[g.code]),e.add(g.code),/^(Arrow|Key[WASD])/.test(g.code)&&(y=h=0)}),addEventListener("keyup",g=>e.delete(g.code)),addEventListener("blur",S),addEventListener("contextmenu",g=>g.preventDefault());for(let g of document.querySelectorAll("[data-act]"))g.addEventListener("click",_=>{_.preventDefault(),g.blur(),i.command(g.dataset.act)});for(let g of document.querySelectorAll("[data-press]")){let T=function(){t.delete(_),g.classList.remove("held")},_=g.dataset.press;g.addEventListener("pointerdown",L=>{L.preventDefault(),g.setPointerCapture(L.pointerId),M()&&(_==="brake"&&v(),t.add(_),g.classList.add("held"))});for(let L of["pointerup","pointercancel","lostpointercapture"])g.addEventListener(L,T)}function A(g){if(!M())return;g.preventDefault();let _=g.clientX,T=g.clientY,L=g.pointerId;if(g.pointerType!=="mouse")if(document.body.classList.add("touch"),!a&&(_<innerWidth*.52||g.currentTarget===r)){r.style.transform="";let P=r.getBoundingClientRect(),D=P.left+P.width*.5,O=P.top+P.height*.5,B=Zp(28,P.width*.37);Jp(_-D,T-O)>P.width*.56&&(r.style.transform="translate("+(_-D)+"px,"+(T-O)+"px)",D=_,O=T),a={id:L,x:D,y:O,radius:B},r.classList.add("held"),w(g)}else o||(o={id:L,x:_,y:T,x0:_,y0:T});else g.button===0&&t.add("mouse"),g.button===2&&(t.add("brake"),v()),l={id:L,x:_,y:T,x0:_,y0:T};if(g.currentTarget?.setPointerCapture)try{g.currentTarget.setPointerCapture(L)}catch{}}function w(g){if(!M())return;let _=g.clientX,T=g.clientY,L=g.pointerId;if(g.pointerType!=="mouse")if(a?.id===L){let P=(_-a.x)/a.radius,D=(T-a.y)/a.radius,O=Zp(1,Jp(P,D));c=P/O,u=-D/O,s.style.transform="translate("+c*a.radius+"px,"+-u*a.radius+"px)"}else o?.id===L&&(i.walking()?(d+=(o.x-_)*.0062,m+=(o.y-T)*.0051):(y=Oe((_-o.x0)/86,-1,1),h=Oe((o.y0-T)/76,-1,1),p=performance.now()),o.x=_,o.y=T);else i.walking()?l&&(d+=(l.x-_)*.0043,m+=(l.y-T)*.0043,l.x=_,l.y=T):a||(y=Oe((_-innerWidth*.5)/(innerWidth*.361),-1,1),h=Oe((innerHeight*.5-T)/(innerHeight*.399),-1,1),p=performance.now())}function b(g){let _=g.pointerId;a?.id===_&&(a=null,c=u=0,s.style.transform="",r.style.transform="",r.classList.remove("held")),o?.id===_&&(o=null,y=h=0),l?.id===_&&(l=null,t.delete("mouse"),t.delete("brake"))}for(let g of[n,r]){g.addEventListener("pointerdown",A),g.addEventListener("pointermove",w);for(let _ of["pointerup","pointercancel","lostpointercapture"])g.addEventListener(_,b)}n.addEventListener("pointerleave",g=>{g.pointerType==="mouse"&&!l&&(y=h=0)});function E(){let g=0,_=0,T=!1,L=!1,P=navigator.getGamepads?.()?.[0];if(P){g=Kn(P.axes[0]),_=Kn(-P.axes[1]);let ne=P.buttons.map(le=>le.pressed);T=!!(ne[7]||ne[0]),L=!!(ne[6]||ne[1]);for(let[le,me]of[[2,"flip"],[3,"view"],[4,"land"],[8,"journal"],[9,"pause"]])ne[le]&&!f[le]&&i.command(me);!M()&&ne[0]&&!f[0]&&i.command("confirm"),f=ne,i.walking()&&(d+=Kn(P.axes[2]||0)*.034,m-=Kn(P.axes[3]||0)*.029)}let D=ne=>e.has(ne)?1:0,O=D("ArrowRight")-D("ArrowLeft"),B=D("KeyS")-D("KeyW"),V=D("KeyD")-D("KeyA");!l&&!o&&performance.now()-p>1630&&(y=h=0);let N=V||O||g||Kn(c)||Kn(y,.126),q=B||D("ArrowDown")-D("ArrowUp")||_||Kn(u)||Kn(h,.125),ae={x:N,y:(i.inverted()?-1:1)*q,brake:!!(D("Space")||t.has("brake")||L),boost:!!(D("ShiftLeft")||D("ShiftRight")||t.has("boost")||t.has("mouse")||T),walkX:V||g||Kn(c),walkY:-B||-O*0+(D("ArrowUp")-D("ArrowDown"))||_||Kn(u),lookX:d,lookY:m,yaw:O,tilt:D("PageUp")-D("PageDown")};return d=m=0,ae}return{poll:E,release:S}}function $p(){let i,e,t,n,r,s,a,o,l,f,c,u,d,m,x,y,h=!1,p=!!xi("mute"),M=!1,S=!1,v=0,A=0,w=0,b=0,E=0,g=!1,_=0,T=un(412735),L;function P(H,ue,F=.09){H.setTargetAtTime(ue,i.currentTime,F)}function D(){return i.createStereoPanner?i.createStereoPanner():i.createGain()}function O(){if(i)return;let H=window.AudioContext||window.webkitAudioContext;if(!H)return;i=new H({latencyHint:"interactive"}),e=i.createGain(),e.gain.value=0,t=i.createDynamicsCompressor(),t.threshold.value=-10,t.knee.value=5,t.ratio.value=3.8,t.attack.value=.004,t.release.value=.18,e.connect(t).connect(i.destination),n=i.createGain(),n.gain.value=.69,n.connect(e),r=i.createDelay(.43);let ue=i.createGain();ue.gain.value=.17,r.delayTime.value=.254,n.connect(r).connect(ue).connect(e),ue.connect(r),L=i.createBuffer(1,Math.floor(i.sampleRate*4.21),i.sampleRate);let F=L.getChannelData(0);for(let fe=0;fe<F.length;fe++)F[fe]=T()*2-1;function Y(fe,he,te,K=0){let j=i.createBufferSource();j.buffer=L,j.loop=!0;let U=i.createBiquadFilter();U.type=he,U.Q.value=te,U.frequency.value=fe;let Re=i.createGain();Re.gain.value=0;let ge=D();return ge.pan&&(ge.pan.value=K),j.connect(U).connect(Re).connect(ge).connect(e),j.start(i.currentTime,T()*3.7),{gain:Re.gain,f:U.frequency,stereo:ge.pan}}s=Y(542,"lowpass",.24),x=Y(231,"bandpass",1,-.19),a=Y(3466,"bandpass",.66,.17),l=Y(1452,"bandpass",.94,-.6),o=Y(842,"bandpass",1.25,.57),f=Y(927,"bandpass",8),c=Y(2360,"bandpass",.71,-.34),y=Y(5360,"bandpass",1.12,.38),u=Y(1528,"bandpass",1.17),d=Y(3424,"bandpass",2.6),m=Y(721,"bandpass",1.54),g=!0}function B(H,ue,F,Y,fe="sine",he,te=0){if(!i||p||!h)return;let K=i.currentTime+ue,j=i.createOscillator();j.type=fe,j.frequency.setValueAtTime(H,K),he&&j.frequency.exponentialRampToValueAtTime(he,K+F);let U=i.createGain();U.gain.setValueAtTime(1e-4,K),U.gain.exponentialRampToValueAtTime(Y,K+Math.min(.019,F*.21)),U.gain.exponentialRampToValueAtTime(1e-4,K+F);let Re=D();Re.pan&&(Re.pan.value=te),j.connect(U).connect(Re).connect(n),j.start(K),j.stop(K+F+.04)}let V=H=>440*Math.pow(2,(H-69)/12);function N(H,ue,F,Y=.83){B(V(H),ue,Y,F,"sine"),B(V(H)*2.007,ue,.46*Y,F*.25,"triangle"),B(V(H)*3.01,ue,.25*Y,F*.17,"sine")}function q(H,ue,F,Y,fe=.014,he=0,te=0,K=.92){if(!i||p||!h)return;let j=i.currentTime+te,U=i.createBufferSource();U.buffer=L;let Re=i.createBiquadFilter();Re.type="bandpass",Re.Q.value=K,Re.frequency.setValueAtTime(H,j),Re.frequency.exponentialRampToValueAtTime(ue,j+Y);let ge=i.createGain(),Me=D();Me.pan&&(Me.pan.value=he),ge.gain.setValueAtTime(0,j),ge.gain.linearRampToValueAtTime(F,j+fe),ge.gain.exponentialRampToValueAtTime(1e-4,j+Y),U.connect(Re).connect(ge).connect(Me).connect(e),U.start(j,T()*2.98),U.stop(j+Y+.01)}function ae(H,ue=0){if(!(!i||p||!h)){if(H==="wind"&&N([74,76,79,81,83,86,88,91][(ue-1)%8],0,.133,.602),H==="flip"&&(q(478,2674,.262,.73,.19,-.67),q(2009,384,.31,.61,.16,.71,.247),q(6340,1402,.078,.27,.031,.43,.59)),(H==="lift"||H==="start")&&(q(447,3677,.295,.92,.196),q(4324,1591,.137,.27,.01,-.28,.02,1.4)),(H==="done"||H==="mail"||H==="seal"||H==="start")&&((H==="done"?[67,71,74,79,81,83,86,91]:H==="mail"?[69,74,78,81]:H==="seal"?[76,79,83,88]:[62,69,76,81]).forEach((Y,fe)=>N(Y,fe*.092,.122,1.47)),(H==="mail"||H==="seal")&&(q(3910,1234,.169,.182,.02,.07),q(352,109,.494,.169,.015,.02,.069))),H==="foot"){E++;let F=(E%2?1:-1)*.19;q(338+68*T(),91,.51,.238,.013,F,0),q(ue?1089:4038,ue?522:1738,ue?.126:.153,.193,.012,F,.027)}H==="no"&&B(392,0,.176,.112,"sine",293)}}function ne(H,ue,F,Y,fe=!1){if(!g||p||!h||!i)return;let he=i.currentTime,te=F?.035:Oe(H.speed/39),K=F?0:Oe(H.low),j=F?0:H.burst,U=F?0:H.bank,Re=Math.abs(U),ge=1+.084*Math.sin(he*1.44)+.041*Math.sin(he*4.29)+.026*Math.cos(he*7.82);b+=Y*((fe?1:0)-b)*3.56;let Me=1-.91*b;P(s.gain,(.054+.381*te)*ge*Me,.123),P(s.f,294+999*te+117*Math.sin(he*1.38)+241*K),P(x.gain,(.029+te*.213+j*.113)*ge*Me),P(x.f,141+102*te+33*Math.sin(he*.95)),P(l.gain,(.005+.12*te+.07*j)*ge*Me),P(l.f,727+1234*te+93*Math.sin(he*2.7)),P(o.gain,(.016+te*.148+j*.078)*(2-ge)*Me),P(o.f,708+1120*te+165*Math.sin(he*1.91)),P(a.gain,(.004+.059*te*te+.019*K)*Me),P(f.gain,(.065*j*te+.023*Re)*ge),P(f.f,496+611*te-129*(H.pitch||0)+31*Math.sin(he*5)),P(m.gain,Re*(.022+.128*te),.045),P(m.f,472+658*Re),m.stereo&&P(m.stereo,U*.85);let de=ue&&!F?(.76*K+.26)*te:0;P(c.gain,de*.217*ge),P(y.gain,de*(.103+.032*Math.cos(he*15.1))),P(u.gain,ue?0:K*(.025+.046*te)*ge),P(u.f,898+1088*te+566*Math.sin(he*13)),_+=Y*(8.62+14.62*te),P(d.gain,(.011+.052*te)*(1.03+Math.sin(_*6.283)*.58+Math.sin(_*3.2)*.19)*te,.009);let re=j>.18;if(re&&!M&&he>v&&(q(356,2269,.36,.828,.144,-.14),q(2634,378,.164,.661,.098,.18,.125),v=he+.336),H.brake>.29&&!S&&!F&&(q(3662,413,.173,.44,.08,.129),q(1508,297,.139,.31,.056,-.183,.084)),M=re,S=H.brake>.29,(K>.22||te>.6)&&A<he){let ie=T()>.5?.62:-.62;ue?q(900+T()*2110,5100,.12,.14,.011,ie):q(1920+T()*2571,1530,.054+.069*T(),.08+.079*T(),.009,ie),A=he+.049+.141*T()}if(!fe&&te<.61&&he>w){let ie=1947+T()*843,I=T()*1.6-.8;B(ie,.12,.132,.014,"sine",ie*1.61,I),B(ie*1.58,.22,.158,.012,"sine",ie*.92,I),T()>.56&&B(ie*1.27,.422,.174,.011,"sine",ie*1.56,I),w=he+6+T()*8.81}}function le(H){if(h=H,h&&!p)try{O(),i?.resume()?.catch(()=>{})}catch{g=!1}i&&e&&P(e.gain,h&&!p?.56:0,.031)}function me(){return p=!p,xi("mute",p),le(h),!p&&h&&N(74,0,.17),p}return{toggle:me,state:le,event:ae,update:ne,get muted(){return p}}}/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Jl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jp=([i,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let s=jp(r);n.appendChild(s)}),n},Qp=(i,e={})=>{let n={...Jl,...e};return jp(["svg",n,i])};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var em=(...i)=>{let e=new Set;for(let t of i)if(typeof t=="string")for(let n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var au=i=>{if(i==null||typeof i!="object")return!1;for(let e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tm=i=>{let e="",t=!1;for(let n of i){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nm=i=>{let e=tm(i);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var i_=i=>Array.from(i.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),im=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],ou=(i,{nameAttr:e,icons:t,attrs:n})=>{let r=i.getAttribute(e);if(r==null)return;let s=nm(r),a=t[s];if(!a)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);let o=i_(i),l=au(o)||au(n)?{}:{"aria-hidden":"true"},f={...Jl,"data-lucide":r,...l,...n,...o},c=im(o),u=im(n),d=em("lucide",`lucide-${r}`,...c,...u);d&&Object.assign(f,{class:d});let m=Qp(a,f);return i.parentNode?.replaceChild(m,i)};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lu=[["path",{d:"m21 16-4 4-4-4"}],["path",{d:"M17 20V4"}],["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fu=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cu=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uu=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hu=[["path",{d:"m7 6 5 5 5-5"}],["path",{d:"m7 13 5 5 5-5"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var du=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mu=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xu=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gu=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var vu=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yu=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Kl=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _u=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Mu=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Su=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bu=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wu=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $l=[["path",{d:"M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Tu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Au=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ma=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Eu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Cu=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ru=[["path",{d:"M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"}],["path",{d:"M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z"}],["path",{d:"M5 22h14"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Pu=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Iu=[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Lu=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Du=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Uu=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Nu=({icons:i={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(a=>ou(a,{nameAttr:e,icons:i,attrs:t})),r&&Array.from(n.querySelectorAll("template")).forEach(o=>Nu({icons:i,nameAttr:e,attrs:t,root:o.content,inTemplates:r})),e==="data-lucide"){let a=n.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(o=>ou(o,{nameAttr:"icon-name",icons:i,attrs:t})))}};var{min:Bu,max:Ou,abs:jl,round:Ql,atan2:rm,cos:MT,sin:ST}=Math,r_={Send:Cu,Compass:pu,Mail:Mu,Navigation2:$l,Wind:Uu,Rotate3D:Ma,Rotate3d:Ma,Footprints:yu,ChevronsUp:du,ChevronsDown:hu,Eye:xu,EyeOff:mu,Stamp:Ru,Camera:uu,Volume2:Lu,VolumeX:Du,Maximize:Su,Minimize:bu,Pause:Tu,Play:Au,ArrowUpDown:lu,RotateCcw:Eu,House:Kl,X:Fu,Moon:wu,Bell:fu,BookOpen:cu,Feather:gu,Flag:vu,Sunset:Pu,Landmark:_u,Trophy:Iu};function ku(i){return i>999?(i/1e3).toFixed(2)+" km":Ql(i)+" m"}var sm=new Map;function $n(i,e){sm.get(i)!==e&&($e(i).textContent=e,sm.set(i,e))}function cs(i,e){document.body.classList.toggle(i,!!e)}function am(i,e){$e(i).replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),s=document.createElement("b");return s.textContent=n,r.append(s,document.createTextNode(t)),r}))}function om(){for(let[u,d]of["moon","bell","book-open","wind","trophy","landmark","feather","sunset"].entries()){let m=document.createElement("div"),x=document.createElement("i");x.dataset.lucide=d,m.append(x,document.createTextNode(Wl[u][0])),$e("stamps").append(m)}Nu({icons:r_}),cs("touch",Xc),!document.fullscreenEnabled&&!document.documentElement.webkitRequestFullscreen&&($e("full").hidden=!0);function i(){cs("full",document.fullscreenElement||document.webkitFullscreenElement)}addEventListener("fullscreenchange",i),addEventListener("webkitfullscreenchange",i);function e(){try{let u=document,d=u.documentElement;(u.fullscreenElement||u.webkitFullscreenElement?(u.exitFullscreen||u.webkitExitFullscreen).call(u):(d.requestFullscreen||d.webkitRequestFullscreen).call(d))?.catch(()=>{})}catch{}}function t(u){let d=$e("pickup");$n("pickup",u),d.classList.remove("show"),d.offsetWidth,d.classList.add("show")}function n(u,d,m){cs("modal",!!u),$e("modal").hidden=!u;for(let x of["pause","journal","finish"])$e(x).hidden=x!==u;if(u==="pause"&&($e("mode").querySelector("span").textContent=d.free?"继续送信":"自由飞行",$n("pauseTitle",document.body.classList.contains("walking")?"漫游暂停":"飞行暂停")),u==="journal"){for(let[y,h]of[...$e("stamps").children].entries()){let p=!!(d.record.stamps&1<<y);h.classList.toggle("got",p),h.setAttribute("aria-label",Wl[y][0]+(p?" · 已收集":" · 未收集"))}let x=d.record.personal[d.sequence%2];am("journalStats",[["已送达",d.record.post],["飞行里程",ku(m.travel)],["最快送达",x?ql(x):"—"]])}u==="finish"&&($n("finishTitle",d.best?"全程送达 · 新纪录":"全程送达"),am("results",[["用时",ql(d.time)],["得分",d.points],["最高连击",d.peak]]))}function r(u,d,m,x){document.body.dataset.screen=u==="start"?"start":"play",cs("walking",u==="walk"),cs("free",d.free);let y=u==="walk"?"起飞":"落地步行";for(let h of[$e("keyLand"),$e("land")])h.title=y+" F",h.setAttribute("aria-label",y),h.disabled=u==="descent"||!!(u==="walk"&&x.p?.fl);$e("pickup").classList.remove("show")}let s="",a=$e("marker"),o=$e("pointer"),l=Be();function f(u,d,m){let x=m.goal?.pos,y=d.border;if(y&&(x=hn(898,690,36)),!x){a.hidden=!0;return}let h=d.pos.distanceTo(x);if(a.hidden=h<12.1,a.hidden)return;l.copy(x).applyMatrix4(u.matrixWorldInverse);let p=l.z>=0;l.applyMatrix4(u.projectionMatrix);let M=innerWidth,S=innerHeight,v=M<550?39:59,A=S<446?75:96,w=l.x*M*.5,b=-l.y*S*.5,E=M*.5-v,g=Ou(S*.5-A,S*.225),_=!p&&jl(w)<E&&jl(b)<g;if(p){let L=mi(rm(x.z-d.pos.z,x.x-d.pos.x)-d.yaw);w=Math.sign(L||1)*M*.71,b=Oe((d.pos.y-x.y)/h,-.74,.74)*S*.5}let T=Math.PI;if(_){let P=Oe(5/h,.015,.151)*S/(2*Math.tan(u.fov*ft/360));b-=Bu(P+37,S*.23)}else{T=rm(w,-b);let L=Bu(1,E/Ou(.01,jl(w)),g/Ou(.01,jl(b)));w*=L,b*=L}w=Oe(w+M/2,v,M-v),b=Oe(b+S/2,A,S-54),(w<M*.28||w>M*.72)&&document.body.classList.contains("touch")&&(b=Bu(b,S-178)),_||(b=Oe(b,A,S-A)),a.style.transform="translate3d("+Ql(w)+"px,"+Ql(b)+"px,0) translate(-50%,-50%)",o.style.transform="rotate("+T+"rad)",$n("distance",y?"返航":ku(h))}function c(u,d,m,x,y){let h=x==="walk",p=h&&y.p?.fl,M=[x,m.index,m.sequence,+m.free,p?.id].join();if(s!==M){s=M,$n("destination",h?p?y.p.B[p.k].name:"校园漫游":m.free?"自由飞行":m.goal?.name||"已送达");let S=m.stops.length;h||m.free?$e("milestones").hidden=!0:($e("milestones").hidden=!1,$e("milestones").replaceChildren(...Array.from({length:S},(v,A)=>{let w=document.createElement("i");return w.className=A<m.index?"filled":A===m.index?"next":"",w})));for(let v of[$e("keyLand"),$e("land")])v.disabled=x==="descent"||!!p}$n("fraction",h?p?p.level>0?p.level+"F":"B"+-p.level:"":m.free?ku(d.travel):m.index+" / "+m.stops.length),$n("marks",m.stamps+"/8"),$n("clock",h?"":ql(m.time)),$n("velocity",Ql(d.speed*3.6)),$n("chain",h?"":m.combo>1?"× "+m.combo:m.points?m.points+" 分":""),$e("fuel").style.strokeDashoffset=100*(1-d.energy),h?a.hidden=!0:f(u,d,m)}return{menu:n,state:r,notice:t,update:c,toggle:cs,full:e}}var{min:zu,max:gi,sin:pr,cos:Sa,abs:zT,atan2:lm}=Math,Vu=$e("play"),s_=document.body;function a_(i,e){$e("faultText").textContent=i,$e("fault").hidden=!1,e&&console.error(e)}$e("refresh").addEventListener("click",()=>location.reload());var o_=["start","explore"];async function l_(){let i=om(),e=$p(),t=new Ls,n=!!xi("invert"),r=new _l({canvas:Vu,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance",alpha:!1}),s=new zt(53,innerWidth/innerHeight,.054,3300);$e("loading").value=.16;let a=1,o=1,l=1,f=1,c=1,u=!1;function d(){f=gi(1,innerWidth),c=gi(1,innerHeight),u=f/c<1.1&&c>500,s.aspect=f/c,s.clearViewOffset(),s.updateProjectionMatrix(),l=zu(devicePixelRatio||1,_t?1.77:1.65,Math.sqrt((_t?127e4:2816e3)/f/c))*o,r.setPixelRatio(l),r.setSize(f,c,!1)}d(),addEventListener("resize",d),addEventListener("orientationchange",()=>{setTimeout(d,150)}),window.visualViewport&&visualViewport.addEventListener("resize",d),t.add(new Xs(16775935,10858441,1.88));let m=new Zs(16773593,2.61);m.position.set(-.62,1,.514),t.add(m);let x=await Wp(t,r);$e("loading").value=.68;let y=Up(t),h=new kl(x),p=new zl(s,x),M=new Zl(t,r,x),S=kp(t,x,y),v=0,A="start",w="",b=!1,E=0,g=!1,_=0,T=0,L=null,P=!1,D=!1,O=!1,B={frames:0,n:0,avg:0,sec:0,elapsed:0,quality:1,fps:0,dt:0};function V(re,ie,I){S.shower(ie,re!=="wind"),e.event(re,re==="wind"?I:0),re==="mail"&&i.notice(I.name+" · 已送达"),re==="seal"&&i.notice("邮戳 · "+I.name),re==="done"&&(N=.69)}let N=0,q=new Gl(t,x,h.pos,V),ae=()=>b&&!w&&A!=="start"&&!N&&!g,ne=Kp({accept:ae,walking:()=>A==="walk",inverted:()=>n,command:fe});function le(re){A=re,i.state(re,q,h,M),ne.release()}function me(){i.toggle("muted",e.muted),$e("audio").setAttribute("aria-pressed",String(!e.muted)),$e("flipPitch").setAttribute("aria-pressed",String(n))}me();function Z(re){w=re,i.menu(w,q,h),ne.release(),e.state(!w&&A!=="start"),E=0}function H(re){D=re,i.toggle("clean",D)}function ue(re=!1,ie=0){F=!1,M.hide(),M.load(),h.reset(),p.reset(),ie%2&&(h.pos.copy(hn(898,872,8.74)),h.yaw=lm(-182,-84)),h.prev.copy(h.pos),S.clear(),q.begin(ie),q.free=re,s.clearViewOffset(),le("fly"),Z(""),H(!1),N=0,T=.99,L=null,e.event("start"),E=0,p.step(h,0,!0),Re(0)}let F=!1;async function Y(){if(A==="walk"){let ie=M.p;if(ie.fl||ie.rise){e.event("no");return}M.hide(),le("fly"),h.launch(Be(ie.x,ie.y,ie.z),ie.yaw),p.reset(),e.event("lift"),L={cam:s.position.clone(),target:M.look.clone(),age:0},T=0;return}if(A!=="fly"||F)return;if(F=!0,M.p||await M.load(),!F||A!=="fly"||!ae()){F=!1;return}if(F=!1,!M.plan(h.pos,h.yaw)){e.event("no"),i.notice(M.error?"楼层载入失败":"未找到落点");return}le("descent"),p.mode=0,h.spinT=0,h.flip=0}function fe(re){if(b){if(re==="sound"){e.toggle(),me();return}if(re==="full"){i.full();return}if(re==="invert"){n=!n,xi("invert",n),me();return}if(re==="confirm"&&(w==="finish"?re="next":w?re="resume":A==="start"&&(re="start")),o_.includes(re)){ue(re==="explore",0);return}if(re==="home"){N=0,F=!1,M.hide(),le("start"),Z(""),q.begin(0),S.clear(),H(!1);return}if(re==="next"||re==="retry"){ue(re==="retry"&&q.free,q.sequence+ +(re==="next"));return}if(re==="mode"){q.free=!q.free,le(A),Z("");return}if(!(A==="start"||N>0)){if(re==="resume"||re==="pause"||re==="journal"){if(w==="finish")return;Z(w?"":re==="journal"?"journal":"pause");return}ae()&&(re==="clean"&&H(!D),re==="land"&&Y(),A==="fly"&&(re==="view"&&(p.mode=(p.mode+1)%3,p.snapped=!1,L=null,T=0),re==="flip"&&h.stunt()&&e.event("flip")))}}}let he={pos:Be(),yaw:0,bank:0,pitch:0,burst:.06,speed:17.3,altitude:16,low:0},te=matchMedia("(prefers-reduced-motion:reduce)").matches;function K(){let re=te?1:v,ie=812+3.77*pr(re*.134),I=711+4.62*Sa(re*.123),C=18.4+.41*Sa(re*.274),X=lm(584-I,898-ie)+.092*pr(re*.158),oe=(u?gi(5.64,3.71/s.aspect):gi(4.81,8.94/s.aspect))+.16*Sa(re*.41),se=he;return se.pos.copy(hn(ie,I,C)),se.yaw=X+2.45+.126*pr(re*.451),se.bank=.195+.094*pr(re*.572),se.pitch=-.041+.064*Sa(re*.661),se.pos.y+=.126*pr(re*1.61),s.position.copy(se.pos).add(Be(-oe*Sa(X),1.61+.267*pr(re*.52),-oe*pr(X))),s.up.set(0,1,0),s.lookAt(se.pos.clone().add(Be(0,.864,0))),s.fov=u?61:47,s.setViewOffset(f,c,u?f*.026:-f*.182,u?-c*.077:c*.008,f,c),se}let j=0;function U(re,ie){if(v+=re,A!=="start"){if(A==="descent")M.descend(h,re)&&(le("walk"),e.event("foot"),j=0);else if(A==="walk"){let I=M.p,C=I.x,X=I.z;M.walk(ie,re),j+=Math.hypot(C-I.x,X-I.z),j>(ie.boost?1.86:1.27)&&(e.event("foot",!!I.fl),j=0),h.pos.set(I.x,I.y,I.z),h.yaw=I.yaw,h.speed=0,h.burst=0,h.low=0}else N||(h.step(re,ie,q.goal?.pos),q.update(h,re));T>0&&(T=gi(0,T-re)),N>0&&(N=gi(0,N-re),N||Z("finish")),e.update(h,S.kind()===2,A==="walk",re,!!(A==="walk"&&M.p?.fl))}}function Re(re){let ie=A==="walk",I=A==="start",C=A==="descent",X=I?K():h,oe=ie&&(M.p?.fl?.k||""),se=0;if(ie)s.position.copy(M.eye),s.up.set(0,1,0),s.lookAt(M.look),s.fov=u?85:73,s.updateProjectionMatrix();else if(!I){let ee=null;if(L){let we=L;we.age+=re,ee=[we.cam,we.target,1-ht(0,.54,we.age)],we.age>=.54&&(L=null)}if(C){se=ht(.554,.976,M.curve.age/M.curve.duration);let we=h.pos.clone().add(Be(0,1,0));ee=[we,we.clone().addScaledVector(zn(h.yaw,-.031),4),se]}p.step(h,re,se>.952,ee)}y.pivot.visible=I||!ie&&p.mode!==2&&se<.685&&!L&&s.position.distanceTo(X.pos)>1.74,y.update(X,v,re),S.update(s,X,re,v,ie||!!L||se>.45,!!oe),x.update(s,v,X.pos,oe||"",a),s.updateMatrixWorld(),q.draw(s,v,!I&&!ie),r.render(t,s),!I&&!D&&i.update(s,h,q,A,M)}function ge(re){let ie=B;re<=0||re>.26||(ie.frames++,ie.n++,ie.elapsed+=re,ie.sec+=re,ie.dt=re,ie.sec>2.4&&(ie.fps=Math.round(ie.n/ie.sec),ie.fps<32&&o>.68?(o=gi(.66,o-.117),a=gi(.61,a-.101),d()):ie.fps>54&&o<.99&&(o=zu(1,o+.053),a=zu(1,a+.061),d()),ie.n=0,ie.sec=0,ie.quality=a))}function Me(re){if(requestAnimationFrame(Me),P||g||document.hidden)return;let ie=ne.poll();if(w){E=0;return}let I=E?gi(0,(re-E)*.001):.016;if(A==="start"&&I<(te?.16:.024)&&E)return;E=re,A!=="start"&&ge(I);let C=Math.min(.086,I);U(C,ie),Re(C)}function de(){A!=="start"&&!w&&!N&&Z("pause"),document.hidden&&e.state(!1),E=0}addEventListener("blur",de),document.addEventListener("visibilitychange",()=>{document.hidden?de():E=0}),Vu.addEventListener("webglcontextlost",re=>{re.preventDefault(),g=!0,e.state(!1)}),Vu.addEventListener("webglcontextrestored",()=>{g=!1,d(),de(),Re(0)}),$e("loading").value=.92,Re(.01),b=!0,$e("warmup").hidden=!0,s_.classList.add("loaded"),$e("takeoff").disabled=$e("explore").disabled=!1,requestAnimationFrame(Me)}l_().catch(i=>a_(/webgl/i.test(String(i))?"WebGL 2 不可用":"校园载入失败",i));})();
