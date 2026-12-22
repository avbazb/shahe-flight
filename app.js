(()=>{var bm=Object.defineProperty;var wm=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Tm=(i,e)=>{for(var t in e)bm(i,t,{get:e[t],enumerable:!0})};var Dp={};Tm(Dp,{AsyncCompress:()=>s1,AsyncDecompress:()=>f1,AsyncDeflate:()=>_p,AsyncGunzip:()=>Sp,AsyncGzip:()=>s1,AsyncInflate:()=>qc,AsyncUnzipInflate:()=>_1,AsyncUnzlib:()=>wp,AsyncZipDeflate:()=>m1,AsyncZlib:()=>o1,Compress:()=>Ic,DecodeUTF8:()=>h1,Decompress:()=>Fc,Deflate:()=>An,EncodeUTF8:()=>d1,FlateErrorCode:()=>i1,Gunzip:()=>Ll,Gzip:()=>Ic,Inflate:()=>sn,Unzip:()=>M1,UnzipInflate:()=>y1,UnzipPassThrough:()=>Lp,Unzlib:()=>Ul,Zip:()=>x1,ZipDeflate:()=>p1,ZipPassThrough:()=>aa,Zlib:()=>Dc,compress:()=>a1,compressSync:()=>Lc,decompress:()=>c1,decompressSync:()=>u1,deflate:()=>Mp,deflateSync:()=>ca,gunzip:()=>bp,gunzipSync:()=>Dl,gzip:()=>a1,gzipSync:()=>Lc,inflate:()=>Xc,inflateSync:()=>ts,strFromU8:()=>Zc,strToU8:()=>Di,unzip:()=>S1,unzipSync:()=>b1,unzlib:()=>Tp,unzlibSync:()=>Fl,zip:()=>g1,zipSync:()=>v1,zlib:()=>l1,zlibSync:()=>Uc});function ur(i,e){return typeof i=="function"&&(e=i,i={}),this.ondata=e,i}function Mp(i,e,t){return t||(t=e,e={}),typeof t!="function"&&Le(7),Qr(i,e,[jr],function(n){return Ui(ca(n.data[0],n.data[1]))},0,t)}function ca(i,e){return cr(i,e||{},0,0)}function Xc(i,e,t){return t||(t=e,e={}),typeof t!="function"&&Le(7),Qr(i,e,[$r],function(n){return Ui(ts(n.data[0],kc(n.data[1])))},1,t)}function ts(i,e){return la(i,{i:2},e&&e.out,e&&e.dictionary)}function a1(i,e,t){return t||(t=e,e={}),typeof t!="function"&&Le(7),Qr(i,e,[jr,mp,function(){return[Lc]}],function(n){return Ui(Lc(n.data[0],n.data[1]))},2,t)}function Lc(i,e){e||(e={});var t=Kr(),n=i.length;t.p(i);var r=cr(i,e,Hc(e),8),s=r.length;return zc(r,e),rt(r,s-8,t.d()),rt(r,s-4,n),r}function bp(i,e,t){return t||(t=e,e={}),typeof t!="function"&&Le(7),Qr(i,e,[$r,xp,function(){return[Dl]}],function(n){return Ui(Dl(n.data[0],n.data[1]))},3,t)}function Dl(i,e){var t=Vc(i);return t+8>i.length&&Le(6,"invalid gzip data"),la(i.subarray(t,-8),{i:2},e&&e.out||new qe(yp(i)),e&&e.dictionary)}function l1(i,e,t){return t||(t=e,e={}),typeof t!="function"&&Le(7),Qr(i,e,[jr,gp,function(){return[Uc]}],function(n){return Ui(Uc(n.data[0],n.data[1]))},4,t)}function Uc(i,e){e||(e={});var t=Bl();t.p(i);var n=cr(i,e,e.dictionary?6:2,4);return Gc(n,e),rt(n,n.length-4,t.d()),n}function Tp(i,e,t){return t||(t=e,e={}),typeof t!="function"&&Le(7),Qr(i,e,[$r,vp,function(){return[Fl]}],function(n){return Ui(Fl(n.data[0],kc(n.data[1])))},5,t)}function Fl(i,e){return la(i.subarray(Wc(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}function c1(i,e,t){return t||(t=e,e={}),typeof t!="function"&&Le(7),i[0]==31&&i[1]==139&&i[2]==8?bp(i,e,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?Xc(i,e,t):Tp(i,e,t)}function u1(i,e){return i[0]==31&&i[1]==139&&i[2]==8?Dl(i,e):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?ts(i,e):Fl(i,e)}function Di(i,e){if(e){for(var t=new qe(i.length),n=0;n<i.length;++n)t[n]=i.charCodeAt(n);return t}if(tp)return tp.encode(i);for(var r=i.length,s=new qe(i.length+(i.length>>1)),a=0,o=function(c){s[a++]=c},n=0;n<r;++n){if(a+5>s.length){var l=new qe(a+8+(r-n<<1));l.set(s),s=l}var f=i.charCodeAt(n);f<128||e?o(f):f<2048?(o(192|f>>6),o(128|f&63)):f>55295&&f<57344?(f=65536+(f&1047552)|i.charCodeAt(++n)&1023,o(240|f>>18),o(128|f>>12&63),o(128|f>>6&63),o(128|f&63)):(o(224|f>>12),o(128|f>>6&63),o(128|f&63))}return Tn(s,0,a)}function Zc(i,e){if(e){for(var t="",n=0;n<i.length;n+=16384)t+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return t}else{if(Nc)return Nc.decode(i);var r=Ep(i),s=r.s,t=r.r;return t.length&&Le(8),s}}function g1(i,e,t){t||(t=e,e={}),typeof t!="function"&&Le(7);var n={};Yc(i,"",n,e);var r=Object.keys(n),s=r.length,a=0,o=0,l=s,f=new Array(s),c=[],u=function(){for(var d=0;d<c.length;++d)c[d]()},h=function(d,p){Nl(function(){t(d,p)})};Nl(function(){h=t});var m=function(){var d=new qe(o+22),p=a,M=o-a;o=0;for(var S=0;S<l;++S){var g=f[S];try{var R=g.c.length;Xr(d,o,g,g.f,g.u,R);var T=30+g.f.length+Li(g.extra),b=o+T;d.set(g.c,b),Xr(d,a,g,g.f,g.u,R,o,g.m),a+=16+T+(g.m?g.m.length:0),o=b+R}catch(E){return h(E,null)}}Jc(d,a,f.length,M,p),h(null,d)};s||m();for(var x=function(d){var p=r[d],M=n[p],S=M[0],g=M[1],R=Kr(),T=S.length;R.p(S);var b=Di(p),E=b.length,v=g.comment,y=v&&Di(v),A=y&&y.length,L=Li(g.extra),I=g.level==0?0:8,D=function(k,F){if(k)u(),h(k,null);else{var O=F.length;f[d]=fa(g,{size:T,crc:R.d(),c:F,f:b,m:y,u:E!=p.length||y&&v.length!=A,compression:I}),a+=30+E+L+O,o+=76+2*(E+L)+(A||0)+O,--s||m()}};if(E>65535&&D(Le(11,0,1),null),!I)D(null,S);else if(T<16e4)try{D(null,ca(S,g))}catch(k){D(k,null)}else c.push(Mp(S,g,D))},_=0;_<l;++_)x(_);return u}function v1(i,e){e||(e={});var t={},n=[];Yc(i,"",t,e);var r=0,s=0;for(var a in t){var o=t[a],l=o[0],f=o[1],c=f.level==0?0:8,u=Di(a),h=u.length,m=f.comment,x=m&&Di(m),_=x&&x.length,d=Li(f.extra);h>65535&&Le(11);var p=c?ca(l,f):l,M=p.length,S=Kr();S.p(l),n.push(fa(f,{size:l.length,crc:S.d(),c:p,f:u,m:x,u:h!=a.length||x&&m.length!=_,o:r,compression:c})),r+=30+h+d+M,s+=76+2*(h+d)+(_||0)+M}for(var g=new qe(s+22),R=r,T=s-r,b=0;b<n.length;++b){var u=n[b];Xr(g,u.o,u,u.f,u.u,u.c.length);var E=30+u.f.length+Li(u.extra);g.set(u.c,u.o+E),Xr(g,r,u,u.f,u.u,u.c.length,u.o,u.m),r+=16+E+(u.m?u.m.length:0)}return Jc(g,r,n.length,T,R),g}function S1(i,e,t){t||(t=e,e={}),typeof t!="function"&&Le(7);var n=[],r=function(){for(var d=0;d<n.length;++d)n[d]()},s={},a=function(d,p){Nl(function(){t(d,p)})};Nl(function(){a=t});for(var o=i.length-22;Et(i,o)!=101010256;--o)if(!o||i.length-o>65558)return a(Le(13,0,1),null),r;var l=Kt(i,o+8);if(l){var f=l,c=Et(i,o+16),u=c==4294967295||f==65535;if(u){var h=Et(i,o-12);u=Et(i,h)==101075792,u&&(f=l=Et(i,h+32),c=Et(i,h+48))}for(var m=e&&e.filter,x=function(d){var p=Pp(i,c,u),M=p[0],S=p[1],g=p[2],R=p[3],T=p[4],b=p[5],E=Rp(i,b);c=T;var v=function(A,L){A?(r(),a(A,null)):(L&&(s[R]=L),--l||a(null,s))};if(!m||m({name:R,size:S,originalSize:g,compression:M}))if(!M)v(null,Tn(i,E,E+S));else if(M==8){var y=i.subarray(E,E+S);if(g<524288||S>.8*g)try{v(null,ts(y,{out:new qe(g)}))}catch(A){v(A,null)}else n.push(Xc(y,{size:g},v))}else v(Le(14,"unknown compression type "+M,1),null);else v(null,null)},_=0;_<f;++_)x(_)}else a(null,{});return r}function b1(i,e){for(var t={},n=i.length-22;Et(i,n)!=101010256;--n)(!n||i.length-n>65558)&&Le(13);var r=Kt(i,n+8);if(!r)return{};var s=Et(i,n+16),a=s==4294967295||r==65535;if(a){var o=Et(i,n-12);a=Et(i,o)==101075792,a&&(r=Et(i,o+32),s=Et(i,o+48))}for(var l=e&&e.filter,f=0;f<r;++f){var c=Pp(i,s,a),u=c[0],h=c[1],m=c[2],x=c[3],_=c[4],d=c[5],p=Rp(i,d);s=_,(!l||l({name:x,size:h,originalSize:m,compression:u}))&&(u?u==8?t[x]=ts(i.subarray(p,p+h),{out:new qe(m)}):Le(14,"unknown compression type "+u):t[x]=Tn(i,p,p+h))}return t}var Qd,n1,qe,$t,oa,Yr,Zr,ra,np,ip,Bc,Pl,rp,sp,Cc,sa,pi,st,wn,mi,st,st,st,st,qr,st,ap,op,lp,fp,El,bn,Cl,Jr,Tn,i1,cp,Le,la,Jn,Gr,Rl,Il,Rc,Wr,Oc,Pc,up,Ii,hp,dp,Kr,Bl,cr,fa,ep,Al,r1,pp,$r,jr,mp,xp,gp,vp,Ui,kc,Qr,En,es,Kt,Et,Ec,rt,zc,Vc,yp,Hc,Gc,Wc,An,_p,sn,qc,Ic,s1,Ll,Sp,Dc,o1,Ul,wp,Fc,f1,Yc,tp,Nc,Ap,Ep,h1,d1,Cp,Rp,Pp,Ip,Li,Xr,Jc,aa,p1,m1,x1,Lp,y1,_1,M1,Nl,Up=wm(()=>{/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/Qd={},n1=(function(i,e,t,n,r){var s=new Worker(Qd[e]||(Qd[e]=URL.createObjectURL(new Blob([i+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return s.onmessage=function(a){var o=a.data,l=o.$e$;if(l){var f=new Error(l[0]);f.code=l[1],f.stack=l[2],r(f,null)}else r(null,o)},s.postMessage(t,n),s}),qe=Uint8Array,$t=Uint16Array,oa=Int32Array,Yr=new qe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Zr=new qe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ra=new qe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),np=function(i,e){for(var t=new $t(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new oa(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},ip=np(Yr,2),Bc=ip.b,Pl=ip.r;Bc[28]=258,Pl[258]=28;rp=np(Zr,0),sp=rp.b,Cc=rp.r,sa=new $t(32768);for(st=0;st<32768;++st)pi=(st&43690)>>1|(st&21845)<<1,pi=(pi&52428)>>2|(pi&13107)<<2,pi=(pi&61680)>>4|(pi&3855)<<4,sa[st]=((pi&65280)>>8|(pi&255)<<8)>>1;wn=(function(i,e,t){for(var n=i.length,r=0,s=new $t(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new $t(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new $t(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var f=r<<4|i[r],c=e-i[r],u=a[i[r]-1]++<<c,h=u|(1<<c)-1;u<=h;++u)o[sa[u]>>l]=f}else for(o=new $t(n),r=0;r<n;++r)i[r]&&(o[r]=sa[a[i[r]-1]++]>>15-i[r]);return o}),mi=new qe(288);for(st=0;st<144;++st)mi[st]=8;for(st=144;st<256;++st)mi[st]=9;for(st=256;st<280;++st)mi[st]=7;for(st=280;st<288;++st)mi[st]=8;qr=new qe(32);for(st=0;st<32;++st)qr[st]=5;ap=wn(mi,9,0),op=wn(mi,9,1),lp=wn(qr,5,0),fp=wn(qr,5,1),El=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},bn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Cl=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Jr=function(i){return(i+7)/8|0},Tn=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new qe(i.subarray(e,t))},i1={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14},cp=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Le=function(i,e,t){var n=new Error(e||cp[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Le),!t)throw n;return n},la=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new qe(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new qe(r*3));var f=function(re){var K=t.length;if(re>K){var ee=new qe(Math.max(K*2,re));ee.set(t),t=ee}},c=e.f||0,u=e.p||0,h=e.b||0,m=e.l,x=e.d,_=e.m,d=e.n,p=r*8;do{if(!m){c=bn(i,u,1);var M=bn(i,u+1,3);if(u+=3,M)if(M==1)m=op,x=fp,_=9,d=5;else if(M==2){var T=bn(i,u,31)+257,b=bn(i,u+10,15)+4,E=T+bn(i,u+5,31)+1;u+=14;for(var v=new qe(E),y=new qe(19),A=0;A<b;++A)y[ra[A]]=bn(i,u+A*3,7);u+=b*3;for(var L=El(y),I=(1<<L)-1,D=wn(y,L,1),A=0;A<E;){var k=D[bn(i,u,I)];u+=k&15;var S=k>>4;if(S<16)v[A++]=S;else{var F=0,O=0;for(S==16?(O=3+bn(i,u,3),u+=2,F=v[A-1]):S==17?(O=3+bn(i,u,7),u+=3):S==18&&(O=11+bn(i,u,127),u+=7);O--;)v[A++]=F}}var B=v.subarray(0,T),q=v.subarray(T);_=El(B),d=El(q),m=wn(B,_,1),x=wn(q,d,1)}else Le(1);else{var S=Jr(u)+4,g=i[S-4]|i[S-3]<<8,R=S+g;if(R>r){l&&Le(0);break}o&&f(h+g),t.set(i.subarray(S,R),h),e.b=h+=g,e.p=u=R*8,e.f=c;continue}if(u>p){l&&Le(0);break}}o&&f(h+131072);for(var Q=(1<<_)-1,j=(1<<d)-1,oe=u;;oe=u){var F=m[Cl(i,u)&Q],ue=F>>4;if(u+=F&15,u>p){l&&Le(0);break}if(F||Le(2),ue<256)t[h++]=ue;else if(ue==256){oe=u,m=null;break}else{var Z=ue-254;if(ue>264){var A=ue-257,G=Yr[A];Z=bn(i,u,(1<<G)-1)+Bc[A],u+=G}var le=x[Cl(i,u)&j],N=le>>4;le||Le(3),u+=le&15;var q=sp[N];if(N>3){var G=Zr[N];q+=Cl(i,u)&(1<<G)-1,u+=G}if(u>p){l&&Le(0);break}o&&f(h+131072);var Y=h+Z;if(h<q){var ae=s-q,ce=Math.min(q,Y);for(ae+h<0&&Le(3);h<ce;++h)t[h]=n[ae+h]}for(;h<Y;++h)t[h]=t[h-q]}}e.l=m,e.p=oe,e.b=h,e.f=c,m&&(c=1,e.m=_,e.d=x,e.n=d)}while(!c);return h!=t.length&&a?Tn(t,0,h):t.subarray(0,h)},Jn=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8},Gr=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8,i[n+2]|=t>>16},Rl=function(i,e){for(var t=[],n=0;n<i.length;++n)i[n]&&t.push({s:n,f:i[n]});var r=t.length,s=t.slice();if(!r)return{t:Ii,l:0};if(r==1){var a=new qe(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(R,T){return R.f-T.f}),t.push({s:-1,f:25001});var o=t[0],l=t[1],f=0,c=1,u=2;for(t[0]={s:-1,f:o.f+l.f,l:o,r:l};c!=r-1;)o=t[t[f].f<t[u].f?f++:u++],l=t[f!=c&&t[f].f<t[u].f?f++:u++],t[c++]={s:-1,f:o.f+l.f,l:o,r:l};for(var h=s[0].s,n=1;n<r;++n)s[n].s>h&&(h=s[n].s);var m=new $t(h+1),x=Il(t[c-1],m,0);if(x>e){var n=0,_=0,d=x-e,p=1<<d;for(s.sort(function(T,b){return m[b.s]-m[T.s]||T.f-b.f});n<r;++n){var M=s[n].s;if(m[M]>e)_+=p-(1<<x-m[M]),m[M]=e;else break}for(_>>=d;_>0;){var S=s[n].s;m[S]<e?_-=1<<e-m[S]++-1:++n}for(;n>=0&&_;--n){var g=s[n].s;m[g]==e&&(--m[g],++_)}x=e}return{t:new qe(m),l:x}},Il=function(i,e,t){return i.s==-1?Math.max(Il(i.l,e,t+1),Il(i.r,e,t+1)):e[i.s]=t},Rc=function(i){for(var e=i.length;e&&!i[--e];);for(var t=new $t(++e),n=0,r=i[0],s=1,a=function(l){t[n++]=l},o=1;o<=e;++o)if(i[o]==r&&o!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(r),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(r);s=1,r=i[o]}return{c:t.subarray(0,n),n:e}},Wr=function(i,e){for(var t=0,n=0;n<e.length;++n)t+=i[n]*e[n];return t},Oc=function(i,e,t){var n=t.length,r=Jr(e+2);i[r]=n&255,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=t[s];return(r+4+n)*8},Pc=function(i,e,t,n,r,s,a,o,l,f,c){Jn(e,c++,t),++r[256];for(var u=Rl(r,15),h=u.t,m=u.l,x=Rl(s,15),_=x.t,d=x.l,p=Rc(h),M=p.c,S=p.n,g=Rc(_),R=g.c,T=g.n,b=new $t(19),E=0;E<M.length;++E)++b[M[E]&31];for(var E=0;E<R.length;++E)++b[R[E]&31];for(var v=Rl(b,7),y=v.t,A=v.l,L=19;L>4&&!y[ra[L-1]];--L);var I=f+5<<3,D=Wr(r,mi)+Wr(s,qr)+a,k=Wr(r,h)+Wr(s,_)+a+14+3*L+Wr(b,y)+2*b[16]+3*b[17]+7*b[18];if(l>=0&&I<=D&&I<=k)return Oc(e,c,i.subarray(l,l+f));var F,O,B,q;if(Jn(e,c,1+(k<D)),c+=2,k<D){F=wn(h,m,0),O=h,B=wn(_,d,0),q=_;var Q=wn(y,A,0);Jn(e,c,S-257),Jn(e,c+5,T-1),Jn(e,c+10,L-4),c+=14;for(var E=0;E<L;++E)Jn(e,c+3*E,y[ra[E]]);c+=3*L;for(var j=[M,R],oe=0;oe<2;++oe)for(var ue=j[oe],E=0;E<ue.length;++E){var Z=ue[E]&31;Jn(e,c,Q[Z]),c+=y[Z],Z>15&&(Jn(e,c,ue[E]>>5&127),c+=ue[E]>>12)}}else F=ap,O=mi,B=lp,q=qr;for(var E=0;E<o;++E){var G=n[E];if(G>255){var Z=G>>18&31;Gr(e,c,F[Z+257]),c+=O[Z+257],Z>7&&(Jn(e,c,G>>23&31),c+=Yr[Z]);var le=G&31;Gr(e,c,B[le]),c+=q[le],le>3&&(Gr(e,c,G>>5&8191),c+=Zr[le])}else Gr(e,c,F[G]),c+=O[G]}return Gr(e,c,F[256]),c+O[256]},up=new oa([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ii=new qe(0),hp=function(i,e,t,n,r,s){var a=s.z||i.length,o=new qe(n+a+5*(1+Math.ceil(a/7e3))+r),l=o.subarray(n,o.length-r),f=s.l,c=(s.r||0)&7;if(e){c&&(l[0]=s.r>>3);for(var u=up[e-1],h=u>>13,m=u&8191,x=(1<<t)-1,_=s.p||new $t(32768),d=s.h||new $t(x+1),p=Math.ceil(t/3),M=2*p,S=function(U){return(i[U]^i[U+1]<<p^i[U+2]<<M)&x},g=new oa(25e3),R=new $t(288),T=new $t(32),b=0,E=0,v=s.i||0,y=0,A=s.w||0,L=0;v+2<a;++v){var I=S(v),D=v&32767,k=d[I];if(_[D]=k,d[I]=D,A<=v){var F=a-v;if((b>7e3||y>24576)&&(F>423||!f)){c=Pc(i,l,0,g,R,T,E,y,L,v-L,c),y=b=E=0,L=v;for(var O=0;O<286;++O)R[O]=0;for(var O=0;O<30;++O)T[O]=0}var B=2,q=0,Q=m,j=D-k&32767;if(F>2&&I==S(v-j))for(var oe=Math.min(h,F)-1,ue=Math.min(32767,v),Z=Math.min(258,F);j<=ue&&--Q&&D!=k;){if(i[v+B]==i[v+B-j]){for(var G=0;G<Z&&i[v+G]==i[v+G-j];++G);if(G>B){if(B=G,q=j,G>oe)break;for(var le=Math.min(j,G-2),N=0,O=0;O<le;++O){var Y=v-j+O&32767,ae=_[Y],ce=Y-ae&32767;ce>N&&(N=ce,k=Y)}}}D=k,k=_[D],j+=D-k&32767}if(q){g[y++]=268435456|Pl[B]<<18|Cc[q];var re=Pl[B]&31,K=Cc[q]&31;E+=Yr[re]+Zr[K],++R[257+re],++T[K],A=v+B,++b}else g[y++]=i[v],++R[i[v]]}}for(v=Math.max(v,A);v<a;++v)g[y++]=i[v],++R[i[v]];c=Pc(i,l,f,g,R,T,E,y,L,v-L,c),f||(s.r=c&7|l[c/8|0]<<3,c-=7,s.h=d,s.p=_,s.i=v,s.w=A)}else{for(var v=s.w||0;v<a+f;v+=65535){var ee=v+65535;ee>=a&&(l[c/8|0]=f,ee=a),c=Oc(l,c+1,i.subarray(v,ee))}s.i=a}return Tn(o,0,n+Jr(c)+r)},dp=(function(){for(var i=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;i[e]=t}return i})(),Kr=function(){var i=-1;return{p:function(e){for(var t=i,n=0;n<e.length;++n)t=dp[t&255^e[n]]^t>>>8;i=t},d:function(){return~i}}},Bl=function(){var i=1,e=0;return{p:function(t){for(var n=i,r=e,s=t.length|0,a=0;a!=s;){for(var o=Math.min(a+2655,s);a<o;++a)r+=n+=t[a];n=(n&65535)+15*(n>>16),r=(r&65535)+15*(r>>16)}i=n,e=r},d:function(){return i%=65521,e%=65521,(i&255)<<24|(i&65280)<<8|(e&255)<<8|e>>8}}},cr=function(i,e,t,n,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),a=new qe(s.length+i.length);a.set(s),a.set(i,s.length),i=a,r.w=s.length}return hp(i,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+e.mem,t,n,r)},fa=function(i,e){var t={};for(var n in i)t[n]=i[n];for(var n in e)t[n]=e[n];return t},ep=function(i,e,t){for(var n=i(),r=i.toString(),s=r.slice(r.indexOf("[")+1,r.lastIndexOf("]")).replace(/\s+/g,"").split(","),a=0;a<n.length;++a){var o=n[a],l=s[a];if(typeof o=="function"){e+=";"+l+"=";var f=o.toString();if(o.prototype)if(f.indexOf("[native code]")!=-1){var c=f.indexOf(" ",8)+1;e+=f.slice(c,f.indexOf("(",c))}else{e+=f;for(var u in o.prototype)e+=";"+l+".prototype."+u+"="+o.prototype[u].toString()}else e+=f}else t[l]=o}return e},Al=[],r1=function(i){var e=[];for(var t in i)i[t].buffer&&e.push((i[t]=new i[t].constructor(i[t])).buffer);return e},pp=function(i,e,t,n){if(!Al[t]){for(var r="",s={},a=i.length-1,o=0;o<a;++o)r=ep(i[o],r,s);Al[t]={c:ep(i[a],r,s),e:s}}var l=fa({},Al[t].e);return n1(Al[t].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+e.toString()+"}",t,l,r1(l),n)},$r=function(){return[qe,$t,oa,Yr,Zr,ra,Bc,sp,op,fp,sa,cp,wn,El,bn,Cl,Jr,Tn,Le,la,ts,Ui,kc]},jr=function(){return[qe,$t,oa,Yr,Zr,ra,Pl,Cc,ap,mi,lp,qr,sa,up,Ii,wn,Jn,Gr,Rl,Il,Rc,Wr,Oc,Pc,Jr,Tn,hp,cr,ca,Ui]},mp=function(){return[zc,Hc,rt,Kr,dp]},xp=function(){return[Vc,yp]},gp=function(){return[Gc,rt,Bl]},vp=function(){return[Wc]},Ui=function(i){return postMessage(i,[i.buffer])},kc=function(i){return i&&{out:i.size&&new qe(i.size),dictionary:i.dictionary}},Qr=function(i,e,t,n,r,s){var a=pp(t,n,r,function(o,l){a.terminate(),s(o,l)});return a.postMessage([i,e],e.consume?[i.buffer]:[]),function(){a.terminate()}},En=function(i){return i.ondata=function(e,t){return postMessage([e,t],[e.buffer])},function(e){e.data.length?(i.push(e.data[0],e.data[1]),postMessage([e.data[0].length])):i.flush()}},es=function(i,e,t,n,r,s,a){var o,l=pp(i,n,r,function(f,c){f?(l.terminate(),e.ondata.call(e,f)):Array.isArray(c)?c.length==1?(e.queuedSize-=c[0],e.ondrain&&e.ondrain(c[0])):(c[1]&&l.terminate(),e.ondata.call(e,f,c[0],c[1])):a(c)});l.postMessage(t),e.queuedSize=0,e.push=function(f,c){e.ondata||Le(5),o&&e.ondata(Le(4,0,1),null,!!c),e.queuedSize+=f.length,l.postMessage([f,o=c],[f.buffer])},e.terminate=function(){l.terminate()},s&&(e.flush=function(){l.postMessage([])})},Kt=function(i,e){return i[e]|i[e+1]<<8},Et=function(i,e){return(i[e]|i[e+1]<<8|i[e+2]<<16|i[e+3]<<24)>>>0},Ec=function(i,e){return Et(i,e)+Et(i,e+4)*4294967296},rt=function(i,e,t){for(;t;++e)i[e]=t,t>>>=8},zc=function(i,e){var t=e.filename;if(i[0]=31,i[1]=139,i[2]=8,i[8]=e.level<2?4:e.level==9?2:0,i[9]=3,e.mtime!=0&&rt(i,4,Math.floor(new Date(e.mtime||Date.now())/1e3)),t){i[3]=8;for(var n=0;n<=t.length;++n)i[n+10]=t.charCodeAt(n)}},Vc=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Le(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},yp=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0},Hc=function(i){return 10+(i.filename?i.filename.length+1:0)},Gc=function(i,e){var t=e.level,n=t==0?0:t<6?1:t==9?3:2;if(i[0]=120,i[1]=n<<6|(e.dictionary&&32),i[1]|=31-(i[0]<<8|i[1])%31,e.dictionary){var r=Bl();r.p(e.dictionary),rt(i,2,r.d())}},Wc=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Le(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&Le(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};An=(function(){function i(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new qe(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n,32768-n.length),this.s.i=32768-n.length}}return i.prototype.p=function(e,t){this.ondata(cr(e,this.o,0,0,this.s),t)},i.prototype.push=function(e,t){this.ondata||Le(5),this.s.l&&Le(4);var n=e.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var r=new qe(n&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},i.prototype.flush=function(){this.ondata||Le(5),this.s.l&&Le(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},i})(),_p=(function(){function i(e,t){es([jr,function(){return[En,An]}],this,ur.call(this,e,t),function(n){var r=new An(n.data);onmessage=En(r)},6,1)}return i})();sn=(function(){function i(e,t){typeof e=="function"&&(t=e,e={}),this.ondata=t;var n=e&&e.dictionary&&e.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new qe(32768),this.p=new qe(0),n&&this.o.set(n)}return i.prototype.e=function(e){if(this.ondata||Le(5),this.d&&Le(4),!this.p.length)this.p=e;else if(e.length){var t=new qe(this.p.length+e.length);t.set(this.p),t.set(e,this.p.length),this.p=t}},i.prototype.c=function(e){this.s.i=+(this.d=e||!1);var t=this.s.b,n=la(this.p,this.s,this.o);this.ondata(Tn(n,t,this.s.b),this.d),this.o=Tn(n,this.s.b-32768),this.s.b=this.o.length,this.p=Tn(this.p,this.s.p/8|0),this.s.p&=7},i.prototype.push=function(e,t){this.e(e),this.c(t)},i})(),qc=(function(){function i(e,t){es([$r,function(){return[En,sn]}],this,ur.call(this,e,t),function(n){var r=new sn(n.data);onmessage=En(r)},7,0)}return i})();Ic=(function(){function i(e,t){this.c=Kr(),this.l=0,this.v=1,An.call(this,e,t)}return i.prototype.push=function(e,t){this.c.p(e),this.l+=e.length,An.prototype.push.call(this,e,t)},i.prototype.p=function(e,t){var n=cr(e,this.o,this.v&&Hc(this.o),t&&8,this.s);this.v&&(zc(n,this.o),this.v=0),t&&(rt(n,n.length-8,this.c.d()),rt(n,n.length-4,this.l)),this.ondata(n,t)},i.prototype.flush=function(){An.prototype.flush.call(this)},i})(),s1=(function(){function i(e,t){es([jr,mp,function(){return[En,An,Ic]}],this,ur.call(this,e,t),function(n){var r=new Ic(n.data);onmessage=En(r)},8,1)}return i})();Ll=(function(){function i(e,t){this.v=1,this.r=0,sn.call(this,e,t)}return i.prototype.push=function(e,t){if(sn.prototype.e.call(this,e),this.r+=e.length,this.v){var n=this.p.subarray(this.v-1),r=n.length>3?Vc(n):4;if(r>n.length){if(!t)return}else this.v>1&&this.onmember&&this.onmember(this.r-n.length);this.p=n.subarray(r),this.v=0}sn.prototype.c.call(this,t),this.s.f&&!this.s.l&&!t&&(this.v=Jr(this.s.p)+9,this.s={i:0},this.o=new qe(0),this.push(new qe(0),t))},i})(),Sp=(function(){function i(e,t){var n=this;es([$r,xp,function(){return[En,sn,Ll]}],this,ur.call(this,e,t),function(r){var s=new Ll(r.data);s.onmember=function(a){return postMessage(a)},onmessage=En(s)},9,0,function(r){return n.onmember&&n.onmember(r)})}return i})();Dc=(function(){function i(e,t){this.c=Bl(),this.v=1,An.call(this,e,t)}return i.prototype.push=function(e,t){this.c.p(e),An.prototype.push.call(this,e,t)},i.prototype.p=function(e,t){var n=cr(e,this.o,this.v&&(this.o.dictionary?6:2),t&&4,this.s);this.v&&(Gc(n,this.o),this.v=0),t&&rt(n,n.length-4,this.c.d()),this.ondata(n,t)},i.prototype.flush=function(){An.prototype.flush.call(this)},i})(),o1=(function(){function i(e,t){es([jr,gp,function(){return[En,An,Dc]}],this,ur.call(this,e,t),function(n){var r=new Dc(n.data);onmessage=En(r)},10,1)}return i})();Ul=(function(){function i(e,t){sn.call(this,e,t),this.v=e&&e.dictionary?2:1}return i.prototype.push=function(e,t){if(sn.prototype.e.call(this,e),this.v){if(this.p.length<6&&!t)return;this.p=this.p.subarray(Wc(this.p,this.v-1)),this.v=0}t&&(this.p.length<4&&Le(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),sn.prototype.c.call(this,t)},i})(),wp=(function(){function i(e,t){es([$r,vp,function(){return[En,sn,Ul]}],this,ur.call(this,e,t),function(n){var r=new Ul(n.data);onmessage=En(r)},11,0)}return i})();Fc=(function(){function i(e,t){this.o=ur.call(this,e,t)||{},this.G=Ll,this.I=sn,this.Z=Ul}return i.prototype.i=function(){var e=this;this.s.ondata=function(t,n){e.ondata(t,n)}},i.prototype.push=function(e,t){if(this.ondata||Le(5),this.s)this.s.push(e,t);else{if(this.p&&this.p.length){var n=new qe(this.p.length+e.length);n.set(this.p),n.set(e,this.p.length)}else this.p=e;this.p.length>2&&(this.s=this.p[0]==31&&this.p[1]==139&&this.p[2]==8?new this.G(this.o):(this.p[0]&15)!=8||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,t),this.p=null)}},i})(),f1=(function(){function i(e,t){Fc.call(this,e,t),this.queuedSize=0,this.G=Sp,this.I=qc,this.Z=wp}return i.prototype.i=function(){var e=this;this.s.ondata=function(t,n,r){e.ondata(t,n,r)},this.s.ondrain=function(t){e.queuedSize-=t,e.ondrain&&e.ondrain(t)}},i.prototype.push=function(e,t){this.queuedSize+=e.length,Fc.prototype.push.call(this,e,t)},i})();Yc=function(i,e,t,n){for(var r in i){var s=i[r],a=e+r,o=n;Array.isArray(s)&&(o=fa(n,s[1]),s=s[0]),s instanceof qe?t[a]=[s,o]:(t[a+="/"]=[new qe(0),o],Yc(s,a,t,n))}},tp=typeof TextEncoder<"u"&&new TextEncoder,Nc=typeof TextDecoder<"u"&&new TextDecoder,Ap=0;try{Nc.decode(Ii,{stream:!0}),Ap=1}catch{}Ep=function(i){for(var e="",t=0;;){var n=i[t++],r=(n>127)+(n>223)+(n>239);if(t+r>i.length)return{s:e,r:Tn(i,t-1)};r?r==3?(n=((n&15)<<18|(i[t++]&63)<<12|(i[t++]&63)<<6|i[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?e+=String.fromCharCode((n&31)<<6|i[t++]&63):e+=String.fromCharCode((n&15)<<12|(i[t++]&63)<<6|i[t++]&63):e+=String.fromCharCode(n)}},h1=(function(){function i(e){this.ondata=e,Ap?this.t=new TextDecoder:this.p=Ii}return i.prototype.push=function(e,t){if(this.ondata||Le(5),t=!!t,this.t){this.ondata(this.t.decode(e,{stream:!0}),t),t&&(this.t.decode().length&&Le(8),this.t=null);return}this.p||Le(4);var n=new qe(this.p.length+e.length);n.set(this.p),n.set(e,this.p.length);var r=Ep(n),s=r.s,a=r.r;t?(a.length&&Le(8),this.p=null):this.p=a,this.ondata(s,t)},i})(),d1=(function(){function i(e){this.ondata=e}return i.prototype.push=function(e,t){this.ondata||Le(5),this.d&&Le(4),this.ondata(Di(e),this.d=t||!1)},i})();Cp=function(i){return i==1?3:i<6?2:i==9?1:0},Rp=function(i,e){return e+30+Kt(i,e+26)+Kt(i,e+28)},Pp=function(i,e,t){var n=Kt(i,e+28),r=Zc(i.subarray(e+46,e+46+n),!(Kt(i,e+8)&2048)),s=e+46+n,a=Et(i,e+20),o=t&&a==4294967295?Ip(i,s):[a,Et(i,e+24),Et(i,e+42)],l=o[0],f=o[1],c=o[2];return[Kt(i,e+10),l,f,r,s+Kt(i,e+30)+Kt(i,e+32),c]},Ip=function(i,e){for(;Kt(i,e)!=1;e+=4+Kt(i,e+2));return[Ec(i,e+12),Ec(i,e+4),Ec(i,e+20)]},Li=function(i){var e=0;if(i)for(var t in i){var n=i[t].length;n>65535&&Le(9),e+=n+4}return e},Xr=function(i,e,t,n,r,s,a,o){var l=n.length,f=t.extra,c=o&&o.length,u=Li(f);rt(i,e,a!=null?33639248:67324752),e+=4,a!=null&&(i[e++]=20,i[e++]=t.os),i[e]=20,e+=2,i[e++]=t.flag<<1|(s<0&&8),i[e++]=r&&8,i[e++]=t.compression&255,i[e++]=t.compression>>8;var h=new Date(t.mtime==null?Date.now():t.mtime),m=h.getFullYear()-1980;if((m<0||m>119)&&Le(10),rt(i,e,m<<25|h.getMonth()+1<<21|h.getDate()<<16|h.getHours()<<11|h.getMinutes()<<5|h.getSeconds()>>1),e+=4,s!=-1&&(rt(i,e,t.crc),rt(i,e+4,s<0?-s-2:s),rt(i,e+8,t.size)),rt(i,e+12,l),rt(i,e+14,u),e+=16,a!=null&&(rt(i,e,c),rt(i,e+6,t.attrs),rt(i,e+10,a),e+=14),i.set(n,e),e+=l,u)for(var x in f){var _=f[x],d=_.length;rt(i,e,+x),rt(i,e+2,d),i.set(_,e+4),e+=4+d}return c&&(i.set(o,e),e+=c),e},Jc=function(i,e,t,n,r){rt(i,e,101010256),rt(i,e+8,t),rt(i,e+10,t),rt(i,e+12,n),rt(i,e+16,r)},aa=(function(){function i(e){this.filename=e,this.c=Kr(),this.size=0,this.compression=0}return i.prototype.process=function(e,t){this.ondata(null,e,t)},i.prototype.push=function(e,t){this.ondata||Le(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},i})(),p1=(function(){function i(e,t){var n=this;t||(t={}),aa.call(this,e),this.d=new An(t,function(r,s){n.ondata(null,r,s)}),this.compression=8,this.flag=Cp(t.level)}return i.prototype.process=function(e,t){try{this.d.push(e,t)}catch(n){this.ondata(n,null,t)}},i.prototype.push=function(e,t){aa.prototype.push.call(this,e,t)},i})(),m1=(function(){function i(e,t){var n=this;t||(t={}),aa.call(this,e),this.d=new _p(t,function(r,s,a){n.ondata(r,s,a)}),this.compression=8,this.flag=Cp(t.level),this.terminate=this.d.terminate}return i.prototype.process=function(e,t){this.d.push(e,t)},i.prototype.push=function(e,t){aa.prototype.push.call(this,e,t)},i})(),x1=(function(){function i(e){this.ondata=e,this.u=[],this.d=1}return i.prototype.add=function(e){var t=this;if(this.ondata||Le(5),this.d&2)this.ondata(Le(4+(this.d&1)*8,0,1),null,!1);else{var n=Di(e.filename),r=n.length,s=e.comment,a=s&&Di(s),o=r!=e.filename.length||a&&s.length!=a.length,l=r+Li(e.extra)+30;r>65535&&this.ondata(Le(11,0,1),null,!1);var f=new qe(l);Xr(f,0,e,n,o,-1);var c=[f],u=function(){for(var d=0,p=c;d<p.length;d++){var M=p[d];t.ondata(null,M,!1)}c=[]},h=this.d;this.d=0;var m=this.u.length,x=fa(e,{f:n,u:o,o:a,t:function(){e.terminate&&e.terminate()},r:function(){if(u(),h){var d=t.u[m+1];d?d.r():t.d=1}h=1}}),_=0;e.ondata=function(d,p,M){if(d)t.ondata(d,p,M),t.terminate();else if(_+=p.length,c.push(p),M){var S=new qe(16);rt(S,0,134695760),rt(S,4,e.crc),rt(S,8,_),rt(S,12,e.size),c.push(S),x.c=_,x.b=l+_+16,x.crc=e.crc,x.size=e.size,h&&x.r(),h=1}else h&&u()},this.u.push(x)}},i.prototype.end=function(){var e=this;if(this.d&2){this.ondata(Le(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},i.prototype.e=function(){for(var e=0,t=0,n=0,r=0,s=this.u;r<s.length;r++){var a=s[r];n+=46+a.f.length+Li(a.extra)+(a.o?a.o.length:0)}for(var o=new qe(n+22),l=0,f=this.u;l<f.length;l++){var a=f[l];Xr(o,e,a,a.f,a.u,-a.c-2,t,a.o),e+=46+a.f.length+Li(a.extra)+(a.o?a.o.length:0),t+=a.b}Jc(o,e,this.u.length,n,t),this.ondata(null,o,!0),this.d=2},i.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var n=t[e];n.t()}this.d=2},i})();Lp=(function(){function i(){}return i.prototype.push=function(e,t){this.ondata(null,e,t)},i.compression=0,i})(),y1=(function(){function i(){var e=this;this.i=new sn(function(t,n){e.ondata(null,t,n)})}return i.prototype.push=function(e,t){try{this.i.push(e,t)}catch(n){this.ondata(n,null,t)}},i.compression=8,i})(),_1=(function(){function i(e,t){var n=this;t<32e4?this.i=new sn(function(r,s){n.ondata(null,r,s)}):(this.i=new qc(function(r,s,a){n.ondata(r,s,a)}),this.terminate=this.i.terminate)}return i.prototype.push=function(e,t){this.i.terminate&&(e=Tn(e,0)),this.i.push(e,t)},i.compression=8,i})(),M1=(function(){function i(e){this.onfile=e,this.k=[],this.o={0:Lp},this.p=Ii}return i.prototype.push=function(e,t){var n=this;if(this.onfile||Le(5),this.p||Le(4),this.c>0){var r=Math.min(this.c,e.length),s=e.subarray(0,r);if(this.c-=r,this.d?this.d.push(s,!this.c):this.k[0].push(s),e=e.subarray(r),e.length)return this.push(e,t)}else{var a=0,o=0,l=void 0,f=void 0;this.p.length?e.length?(f=new qe(this.p.length+e.length),f.set(this.p),f.set(e,this.p.length)):f=this.p:f=e;for(var c=f.length,u=this.c,h=u&&this.d,m=function(){var p,M=Et(f,o);if(M==67324752){a=1,l=o,x.d=null,x.c=0;var S=Kt(f,o+6),g=Kt(f,o+8),R=S&2048,T=S&8,b=Kt(f,o+26),E=Kt(f,o+28);if(c>o+30+b+E){var v=[];x.k.unshift(v),a=2;var y=Et(f,o+18),A=Et(f,o+22),L=Zc(f.subarray(o+30,o+=30+b),!R);y==4294967295?(p=T?[-2]:Ip(f,o),y=p[0],A=p[1]):T&&(y=-1),o+=E,x.c=y;var I,D={name:L,compression:g,start:function(){if(D.ondata||Le(5),!y)D.ondata(null,Ii,!0);else{var k=n.o[g];k||D.ondata(Le(14,"unknown compression type "+g,1),null,!1),I=y<0?new k(L):new k(L,y,A),I.ondata=function(q,Q,j){D.ondata(q,Q,j)};for(var F=0,O=v;F<O.length;F++){var B=O[F];I.push(B,!1)}n.k[0]==v&&n.c?n.d=I:I.push(Ii,!0)}},terminate:function(){I&&I.terminate&&I.terminate()}};y>=0&&(D.size=y,D.originalSize=A),x.onfile(D)}return"break"}else if(u){if(M==134695760)return l=o+=12+(u==-2&&8),a=3,x.c=0,"break";if(M==33639248)return l=o-=4,a=3,x.c=0,"break"}},x=this;o<c-4;++o){var _=m();if(_==="break")break}if(this.p=Ii,u<0){var d=a?f.subarray(0,l-12-(u==-2&&8)-(Et(f,l-16)==134695760&&4)):f.subarray(0,o);h?h.push(d,!!a):this.k[+(a==2)].push(d)}if(a&2)return this.push(f.subarray(o),t);this.p=f.subarray(o)}t&&(this.c&&Le(13),this.p=null)},i.prototype.register=function(e){this.o[e.compression]=e},i})(),Nl=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(i){i()}});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ch=0,Gf=1,Rh=2;var Wf=1,Ph=2,qn=3,Nn=0,Nt=1,ft=2,ui=0,Wi=1,qf=2,Xf=3,Yf=4,Ih=5,Ai=100,Lh=101,Dh=102,Uh=103,Fh=104,Nh=200,Bh=201,Oh=202,kh=203,ja=204,Qa=205,zh=206,Vh=207,Hh=208,Gh=209,Wh=210,qh=211,Xh=212,Yh=213,Zh=214,Ro=0,Po=1,Io=2,qi=3,Lo=4,Do=5,Uo=6,Fo=7,No=0,Jh=1,Kh=2,hi=0,$h=1,jh=2,Qh=3,ed=4,td=5,nd=6,id=7;var Zf=300,tr=301,nr=302,Bo=303,Oo=304,Js=306,Lr=1e3,Ti=1001,eo=1002,Ht=1003,rd=1004;var Ks=1005;var Zt=1006,ko=1007;var Xn=1008;var Yn=1009,Jf=1010,Kf=1011,Fr=1012,zo=1013,Pi=1014,On=1015,Nr=1016,Vo=1017,Ho=1018,ir=1020,$f=35902,jf=1021,Qf=1022,Sn=1023,ec=1024,tc=1025,Gi=1026,Xi=1027,di=1028,Go=1029,nc=1030,Wo=1031;var qo=1033,$s=33776,js=33777,Qs=33778,ea=33779,Xo=35840,Yo=35841,Zo=35842,Jo=35843,Ko=36196,$o=37492,jo=37496,Qo=37808,el=37809,tl=37810,nl=37811,il=37812,rl=37813,sl=37814,al=37815,ol=37816,ll=37817,fl=37818,cl=37819,ul=37820,hl=37821,ta=36492,dl=36494,pl=36495,ic=36283,ml=36284,xl=36285,gl=36286;var Ms=2300,to=2301,$a=2302,Df=2400,Uf=2401,Ff=2402;var sd=3200,ad=3201;var vl=0,od=1,kn="",Ft="srgb",Yi="srgb-linear",Ss="linear",ut="srgb";var Hi=7680;var Nf=519,ld=512,fd=513,cd=514,rc=515,ud=516,hd=517,dd=518,pd=519,Bf=35044,Br=35048;var sc="300 es",Gn=2e3,bs=2001,ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var of=Math.PI/180,no=180/Math.PI;function Or(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Am(i,e){return(i%e+e)%e}function lf(i,e,t){return(1-t)*i+t*e}function hs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class i{constructor(e,t,n,r,s,a,o,l,f){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f)}set(e,t,n,r,s,a,o,l,f){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=s,c[5]=l,c[6]=n,c[7]=a,c[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],f=n[1],c=n[4],u=n[7],h=n[2],m=n[5],x=n[8],_=r[0],d=r[3],p=r[6],M=r[1],S=r[4],g=r[7],R=r[2],T=r[5],b=r[8];return s[0]=a*_+o*M+l*R,s[3]=a*d+o*S+l*T,s[6]=a*p+o*g+l*b,s[1]=f*_+c*M+u*R,s[4]=f*d+c*S+u*T,s[7]=f*p+c*g+u*b,s[2]=h*_+m*M+x*R,s[5]=h*d+m*S+x*T,s[8]=h*p+m*g+x*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],c=e[8];return t*a*c-t*o*f-n*s*c+n*o*l+r*s*f-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],c=e[8],u=c*a-o*f,h=o*l-c*s,m=f*s-a*l,x=t*u+n*h+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=u*_,e[1]=(r*f-c*n)*_,e[2]=(o*n-r*a)*_,e[3]=h*_,e[4]=(c*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=m*_,e[7]=(n*l-f*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),f=Math.sin(s);return this.set(n*l,n*f,-n*(l*a+f*o)+a+e,-r*f,r*l,-r*(-f*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ff.makeScale(e,t)),this}rotate(e){return this.premultiply(ff.makeRotation(-e)),this}translate(e,t){return this.premultiply(ff.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ff=new We;function ac(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=ws("canvas");return i.style.display="block",i}var nh={};function rr(i){i in nh||(nh[i]=!0,console.warn(i))}function xd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function gd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ih=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Em(){let i={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ut&&(r.r=si(r.r),r.g=si(r.g),r.b=si(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kn?Ss:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yi]:{primaries:e,whitePoint:n,transfer:Ss,toXYZ:ih,fromXYZ:rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:ih,fromXYZ:rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var tt=Em();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,io=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xr===void 0&&(xr=ws("canvas")),xr.width=e.width,xr.height=e.height;let n=xr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=si(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cm=0,Ts=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(cf(r[a].image)):s.push(cf(r[a]))}else s=cf(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function cf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rm=0,Jt=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ti,r=Ti,s=Zt,a=Xn,o=Sn,l=Yn,f=i.DEFAULT_ANISOTROPY,c=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Or(),this.name="",this.source=new Ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Zf;Jt.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,f=l[0],c=l[4],u=l[8],h=l[1],m=l[5],x=l[9],_=l[2],d=l[6],p=l[10];if(Math.abs(c-h)<.01&&Math.abs(u-_)<.01&&Math.abs(x-d)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+_)<.1&&Math.abs(x+d)<.1&&Math.abs(f+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(f+1)/2,g=(m+1)/2,R=(p+1)/2,T=(c+h)/4,b=(u+_)/4,E=(x+d)/4;return S>g&&S>R?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=T/n,s=b/n):g>R?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=T/r,s=E/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=b/s,r=E/s),this.set(n,r,s,t),this}let M=Math.sqrt((d-x)*(d-x)+(u-_)*(u-_)+(h-c)*(h-c));return Math.abs(M)<.001&&(M=1),this.x=(d-x)/M,this.y=(u-_)/M,this.z=(h-c)/M,this.w=Math.acos((f+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Jt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Ts(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},As=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends Jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],f=n[r+1],c=n[r+2],u=n[r+3],h=s[a+0],m=s[a+1],x=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=f,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=_;return}if(u!==_||l!==h||f!==m||c!==x){let d=1-o,p=l*h+f*m+c*x+u*_,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let R=Math.sqrt(S),T=Math.atan2(R,p*M);d=Math.sin(d*T)/R,o=Math.sin(o*T)/R}let g=o*M;if(l=l*d+h*g,f=f*d+m*g,c=c*d+x*g,u=u*d+_*g,d===1-o){let R=1/Math.sqrt(l*l+f*f+c*c+u*u);l*=R,f*=R,c*=R,u*=R}}e[t]=l,e[t+1]=f,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],f=n[r+2],c=n[r+3],u=s[a],h=s[a+1],m=s[a+2],x=s[a+3];return e[t]=o*x+c*u+l*m-f*h,e[t+1]=l*x+c*h+f*u-o*m,e[t+2]=f*x+c*m+o*h-l*u,e[t+3]=c*x-o*u-l*h-f*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,f=o(n/2),c=o(r/2),u=o(s/2),h=l(n/2),m=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=h*c*u+f*m*x,this._y=f*m*u-h*c*x,this._z=f*c*x+h*m*u,this._w=f*c*u-h*m*x;break;case"YXZ":this._x=h*c*u+f*m*x,this._y=f*m*u-h*c*x,this._z=f*c*x-h*m*u,this._w=f*c*u+h*m*x;break;case"ZXY":this._x=h*c*u-f*m*x,this._y=f*m*u+h*c*x,this._z=f*c*x+h*m*u,this._w=f*c*u-h*m*x;break;case"ZYX":this._x=h*c*u-f*m*x,this._y=f*m*u+h*c*x,this._z=f*c*x-h*m*u,this._w=f*c*u+h*m*x;break;case"YZX":this._x=h*c*u+f*m*x,this._y=f*m*u+h*c*x,this._z=f*c*x-h*m*u,this._w=f*c*u-h*m*x;break;case"XZY":this._x=h*c*u-f*m*x,this._y=f*m*u-h*c*x,this._z=f*c*x+h*m*u,this._w=f*c*u+h*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],f=t[2],c=t[6],u=t[10],h=n+o+u;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(c-l)*m,this._y=(s-f)*m,this._z=(a-r)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(c-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+f)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-f)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+c)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-r)/m,this._x=(s+f)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,f=t._z,c=t._w;return this._x=n*c+a*o+r*f-s*l,this._y=r*c+a*l+s*o-n*f,this._z=s*c+a*f+n*l-r*o,this._w=a*c-n*o-r*l-s*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let f=Math.sqrt(l),c=Math.atan2(f,o),u=Math.sin((1-t)*c)/f,h=Math.sin(t*c)/f;return this._w=a*u+this._w*h,this._x=n*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,f=2*(a*r-o*n),c=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*f+a*u-o*c,this.y=n+l*c+o*f-s*u,this.z=r+l*u+s*c-a*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uf.copy(this).projectOnVector(e),this.sub(uf)}reflect(e){return this.sub(uf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uf=new z,sh=new oi,Gt=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(s,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),Pa.subVectors(this.max,ds),gr.subVectors(e.a,ds),vr.subVectors(e.b,ds),yr.subVectors(e.c,ds),vi.subVectors(vr,gr),yi.subVectors(yr,vr),Oi.subVectors(gr,yr);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Oi.z,Oi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Oi.z,0,-Oi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Oi.y,Oi.x,0];return!hf(t,gr,vr,yr,Pa)||(t=[1,0,0,0,1,0,0,0,1],!hf(t,gr,vr,yr,Pa))?!1:(Ia.crossVectors(vi,yi),t=[Ia.x,Ia.y,Ia.z],hf(t,gr,vr,yr,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ei=[new z,new z,new z,new z,new z,new z,new z,new z],Dn=new z,Ra=new Gt,gr=new z,vr=new z,yr=new z,vi=new z,yi=new z,Oi=new z,ds=new z,Pa=new z,Ia=new z,ki=new z;function hf(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ki.fromArray(i,s);let o=r.x*Math.abs(ki.x)+r.y*Math.abs(ki.y)+r.z*Math.abs(ki.z),l=e.dot(ki),f=t.dot(ki),c=n.dot(ki);if(Math.max(-Math.max(l,f,c),Math.min(l,f,c))>o)return!1}return!0}var Pm=new Gt,ps=new z,df=new z,nn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ps,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(df.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(df)),this.expandByPoint(ps.copy(e.center).sub(df))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new z,pf=new z,La=new z,_i=new z,mf=new z,Da=new z,xf=new z,ao=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){pf.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(pf);let s=e.distanceTo(t)*.5,a=-this.direction.dot(La),o=_i.dot(this.direction),l=-_i.dot(La),f=_i.lengthSq(),c=Math.abs(1-a*a),u,h,m,x;if(c>0)if(u=a*l-o,h=a*o-l,x=s*c,u>=0)if(h>=-x)if(h<=x){let _=1/c;u*=_,h*=_,m=u*(u+a*h+2*o)+h*(a*u+h+2*l)+f}else h=s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+f;else h=-s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+f;else h<=-x?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+h*(h+2*l)+f):h<=x?(u=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+f):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+h*(h+2*l)+f);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),m=-u*u+h*(h+2*l)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pf).addScaledVector(La,h),m}intersectSphere(e,t){ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),r=ti.dot(ti)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,f=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return f>=0?(n=(e.min.x-h.x)*f,r=(e.max.x-h.x)*f):(n=(e.max.x-h.x)*f,r=(e.min.x-h.x)*f),c>=0?(s=(e.min.y-h.y)*c,a=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,a=(e.min.y-h.y)*c),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,r,s){mf.subVectors(t,e),Da.subVectors(n,e),xf.crossVectors(mf,Da);let a=this.direction.dot(xf),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_i.subVectors(this.origin,e);let l=o*this.direction.dot(Da.crossVectors(_i,Da));if(l<0)return null;let f=o*this.direction.dot(mf.cross(_i));if(f<0||l+f>a)return null;let c=-o*_i.dot(xf);return c<0?null:this.at(c/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class i{constructor(e,t,n,r,s,a,o,l,f,c,u,h,m,x,_,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,f,c,u,h,m,x,_,d)}set(e,t,n,r,s,a,o,l,f,c,u,h,m,x,_,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=f,p[6]=c,p[10]=u,p[14]=h,p[3]=m,p[7]=x,p[11]=_,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),s=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),f=Math.sin(r),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*c,m=a*u,x=o*c,_=o*u;t[0]=l*c,t[4]=-l*u,t[8]=f,t[1]=m+x*f,t[5]=h-_*f,t[9]=-o*l,t[2]=_-h*f,t[6]=x+m*f,t[10]=a*l}else if(e.order==="YXZ"){let h=l*c,m=l*u,x=f*c,_=f*u;t[0]=h+_*o,t[4]=x*o-m,t[8]=a*f,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=m*o-x,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*c,m=l*u,x=f*c,_=f*u;t[0]=h-_*o,t[4]=-a*u,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*c,t[9]=_-h*o,t[2]=-a*f,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*c,m=a*u,x=o*c,_=o*u;t[0]=l*c,t[4]=x*f-m,t[8]=h*f+_,t[1]=l*u,t[5]=_*f+h,t[9]=m*f-x,t[2]=-f,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*f,x=o*l,_=o*f;t[0]=l*c,t[4]=_-h*u,t[8]=x*u+m,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-f*c,t[6]=m*u+x,t[10]=h-_*u}else if(e.order==="XZY"){let h=a*l,m=a*f,x=o*l,_=o*f;t[0]=l*c,t[4]=-u,t[8]=f*c,t[1]=h*u+_,t[5]=a*c,t[9]=m*u-x,t[2]=x*u-m,t[6]=o*c,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Im,e,Lm)}lookAt(e,t,n){let r=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Mi.crossVectors(n,fn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Mi.crossVectors(n,fn)),Mi.normalize(),Ua.crossVectors(fn,Mi),r[0]=Mi.x,r[4]=Ua.x,r[8]=fn.x,r[1]=Mi.y,r[5]=Ua.y,r[9]=fn.y,r[2]=Mi.z,r[6]=Ua.z,r[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],f=n[12],c=n[1],u=n[5],h=n[9],m=n[13],x=n[2],_=n[6],d=n[10],p=n[14],M=n[3],S=n[7],g=n[11],R=n[15],T=r[0],b=r[4],E=r[8],v=r[12],y=r[1],A=r[5],L=r[9],I=r[13],D=r[2],k=r[6],F=r[10],O=r[14],B=r[3],q=r[7],Q=r[11],j=r[15];return s[0]=a*T+o*y+l*D+f*B,s[4]=a*b+o*A+l*k+f*q,s[8]=a*E+o*L+l*F+f*Q,s[12]=a*v+o*I+l*O+f*j,s[1]=c*T+u*y+h*D+m*B,s[5]=c*b+u*A+h*k+m*q,s[9]=c*E+u*L+h*F+m*Q,s[13]=c*v+u*I+h*O+m*j,s[2]=x*T+_*y+d*D+p*B,s[6]=x*b+_*A+d*k+p*q,s[10]=x*E+_*L+d*F+p*Q,s[14]=x*v+_*I+d*O+p*j,s[3]=M*T+S*y+g*D+R*B,s[7]=M*b+S*A+g*k+R*q,s[11]=M*E+S*L+g*F+R*Q,s[15]=M*v+S*I+g*O+R*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],f=e[13],c=e[2],u=e[6],h=e[10],m=e[14],x=e[3],_=e[7],d=e[11],p=e[15];return x*(+s*l*u-r*f*u-s*o*h+n*f*h+r*o*m-n*l*m)+_*(+t*l*m-t*f*h+s*a*h-r*a*m+r*f*c-s*l*c)+d*(+t*f*u-t*o*m-s*a*u+n*a*m+s*o*c-n*f*c)+p*(-r*o*c-t*l*u+t*o*h+r*a*u-n*a*h+n*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],f=e[7],c=e[8],u=e[9],h=e[10],m=e[11],x=e[12],_=e[13],d=e[14],p=e[15],M=u*d*f-_*h*f+_*l*m-o*d*m-u*l*p+o*h*p,S=x*h*f-c*d*f-x*l*m+a*d*m+c*l*p-a*h*p,g=c*_*f-x*u*f+x*o*m-a*_*m-c*o*p+a*u*p,R=x*u*l-c*_*l-x*o*h+a*_*h+c*o*d-a*u*d,T=t*M+n*S+r*g+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return e[0]=M*b,e[1]=(_*h*s-u*d*s-_*r*m+n*d*m+u*r*p-n*h*p)*b,e[2]=(o*d*s-_*l*s+_*r*f-n*d*f-o*r*p+n*l*p)*b,e[3]=(u*l*s-o*h*s-u*r*f+n*h*f+o*r*m-n*l*m)*b,e[4]=S*b,e[5]=(c*d*s-x*h*s+x*r*m-t*d*m-c*r*p+t*h*p)*b,e[6]=(x*l*s-a*d*s-x*r*f+t*d*f+a*r*p-t*l*p)*b,e[7]=(a*h*s-c*l*s+c*r*f-t*h*f-a*r*m+t*l*m)*b,e[8]=g*b,e[9]=(x*u*s-c*_*s-x*n*m+t*_*m+c*n*p-t*u*p)*b,e[10]=(a*_*s-x*o*s+x*n*f-t*_*f-a*n*p+t*o*p)*b,e[11]=(c*o*s-a*u*s-c*n*f+t*u*f+a*n*m-t*o*m)*b,e[12]=R*b,e[13]=(c*_*r-x*u*r+x*n*h-t*_*h-c*n*d+t*u*d)*b,e[14]=(x*o*r-a*_*r-x*n*l+t*_*l+a*n*d-t*o*d)*b,e[15]=(a*u*r-c*o*r+c*n*l-t*u*l-a*n*h+t*o*h)*b,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,f=s*a,c=s*o;return this.set(f*a+n,f*o-r*l,f*l+r*o,0,f*o+r*l,c*o+n,c*l-r*a,0,f*l-r*o,c*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,f=s+s,c=a+a,u=o+o,h=s*f,m=s*c,x=s*u,_=a*c,d=a*u,p=o*u,M=l*f,S=l*c,g=l*u,R=n.x,T=n.y,b=n.z;return r[0]=(1-(_+p))*R,r[1]=(m+g)*R,r[2]=(x-S)*R,r[3]=0,r[4]=(m-g)*T,r[5]=(1-(h+p))*T,r[6]=(d+M)*T,r[7]=0,r[8]=(x+S)*b,r[9]=(d-M)*b,r[10]=(1-(h+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=_r.set(r[0],r[1],r[2]).length(),a=_r.set(r[4],r[5],r[6]).length(),o=_r.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Un.copy(this);let f=1/s,c=1/a,u=1/o;return Un.elements[0]*=f,Un.elements[1]*=f,Un.elements[2]*=f,Un.elements[4]*=c,Un.elements[5]*=c,Un.elements[6]*=c,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Gn){let l=this.elements,f=2*s/(t-e),c=2*s/(n-r),u=(t+e)/(t-e),h=(n+r)/(n-r),m,x;if(o===Gn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===bs)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Gn){let l=this.elements,f=1/(t-e),c=1/(n-r),u=1/(a-s),h=(t+e)*f,m=(n+r)*c,x,_;if(o===Gn)x=(a+s)*u,_=-2*u;else if(o===bs)x=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*f,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new z,Un=new mt,Im=new z(0,0,0),Lm=new z(1,1,1),Mi=new z,Ua=new z,fn=new z,ah=new mt,oh=new oi,gn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],f=r[5],c=r[9],u=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,f),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,f)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,f));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,f),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oh.setFromEuler(this),this.setFromQuaternion(oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dm=0,lh=new z,Mr=new oi,ni=new mt,Fa=new z,ms=new z,Um=new z,Fm=new oi,fh=new z(1,0,0),ch=new z(0,1,0),uh=new z(0,0,1),hh={type:"added"},Nm={type:"removed"},Sr={type:"childadded",child:null},gf={type:"childremoved",child:null},Pt=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new gn,n=new oi,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new We}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(fh,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(uh,e)}translateOnAxis(e,t){return lh.copy(e).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fh,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ms,Fa,this.up):ni.lookAt(Fa,ms,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),Mr.setFromRotationMatrix(ni),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),gf.child=e,this.dispatchEvent(gf),gf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,c=l.length;f<c;f++){let u=l[f];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),f=a(e.textures),c=a(e.images),u=a(e.shapes),h=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),f.length>0&&(n.textures=f),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){let l=[];for(let f in o){let c=o[f];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Pt.DEFAULT_UP=new z(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new z,ii=new z,vf=new z,ri=new z,br=new z,wr=new z,dh=new z,yf=new z,_f=new z,Mf=new z,Sf=new St,bf=new St,wf=new St,wi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Fn.subVectors(r,t),ii.subVectors(n,t),vf.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ii),l=Fn.dot(vf),f=ii.dot(ii),c=ii.dot(vf),u=a*f-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,m=(f*l-o*c)*h,x=(a*c-o*l)*h;return s.set(1-m-x,x,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Sf.setScalar(0),bf.setScalar(0),wf.setScalar(0),Sf.fromBufferAttribute(e,t),bf.fromBufferAttribute(e,n),wf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sf,s.x),a.addScaledVector(bf,s.y),a.addScaledVector(wf,s.z),a}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),ii.subVectors(e,t),Fn.cross(ii).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Fn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;br.subVectors(r,n),wr.subVectors(s,n),yf.subVectors(e,n);let l=br.dot(yf),f=wr.dot(yf);if(l<=0&&f<=0)return t.copy(n);_f.subVectors(e,r);let c=br.dot(_f),u=wr.dot(_f);if(c>=0&&u<=c)return t.copy(r);let h=l*u-c*f;if(h<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(n).addScaledVector(br,a);Mf.subVectors(e,s);let m=br.dot(Mf),x=wr.dot(Mf);if(x>=0&&m<=x)return t.copy(s);let _=m*f-l*x;if(_<=0&&f>=0&&x<=0)return o=f/(f-x),t.copy(n).addScaledVector(wr,o);let d=c*x-m*u;if(d<=0&&u-c>=0&&m-x>=0)return dh.subVectors(s,r),o=(u-c)/(u-c+(m-x)),t.copy(r).addScaledVector(dh,o);let p=1/(d+_+h);return a=_*p,o=h*p,t.copy(n).addScaledVector(br,a).addScaledVector(wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Tf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=Am(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Tf(a,s,e+1/3),this.g=Tf(a,s,e),this.b=Tf(a,s,e-1/3)}return tt.toWorkingColorSpace(this,r),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=yd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return tt.fromWorkingColorSpace(zt.copy(this),e),Math.round($e(zt.r*255,0,255))*65536+Math.round($e(zt.g*255,0,255))*256+Math.round($e(zt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(zt.copy(this),t);let n=zt.r,r=zt.g,s=zt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,f,c=(o+a)/2;if(o===a)l=0,f=0;else{let u=a-o;switch(f=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=f,e.l=c,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Ft){tt.fromWorkingColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,r=zt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Na);let n=lf(Si.h,Na.h,t),r=lf(Si.s,Na.s,t),s=lf(Si.l,Na.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Ge;Ge.NAMES=yd;var Bm=0,li=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Wi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Wt=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new z,Ba=new Ae,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),r=tn(r,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bf&&(e.usage=this.usage),e}};var Cs=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rs=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Om=0,xn=new mt,Af=new Pt,Tr=new z,cn=new Gt,xs=new Gt,Dt=new z,dt=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ac(e)?Rs:Cs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Af.lookAt(e),Af.updateMatrix(),this.applyMatrix4(Af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(cn.min,xs.min),cn.expandByPoint(Dt),Dt.addVectors(cn.max,xs.max),cn.expandByPoint(Dt)):(cn.expandByPoint(xs.min),cn.expandByPoint(xs.max))}cn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Dt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Dt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let f=0,c=o.count;f<c;f++)Dt.fromBufferAttribute(o,f),l&&(Tr.fromBufferAttribute(e,f),Dt.add(Tr)),r=Math.max(r,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new z,l[E]=new z;let f=new z,c=new z,u=new z,h=new Ae,m=new Ae,x=new Ae,_=new z,d=new z;function p(E,v,y){f.fromBufferAttribute(n,E),c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,y),h.fromBufferAttribute(s,E),m.fromBufferAttribute(s,v),x.fromBufferAttribute(s,y),c.sub(f),u.sub(f),m.sub(h),x.sub(h);let A=1/(m.x*x.y-x.x*m.y);isFinite(A)&&(_.copy(c).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(A),d.copy(u).multiplyScalar(m.x).addScaledVector(c,-x.x).multiplyScalar(A),o[E].add(_),o[v].add(_),o[y].add(_),l[E].add(d),l[v].add(d),l[y].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,v=M.length;E<v;++E){let y=M[E],A=y.start,L=y.count;for(let I=A,D=A+L;I<D;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new z,g=new z,R=new z,T=new z;function b(E){R.fromBufferAttribute(r,E),T.copy(R);let v=o[E];S.copy(v),S.sub(R.multiplyScalar(R.dot(v))).normalize(),g.crossVectors(T,v);let A=g.dot(l[E])<0?-1:1;a.setXYZW(E,S.x,S.y,S.z,A)}for(let E=0,v=M.length;E<v;++E){let y=M[E],A=y.start,L=y.count;for(let I=A,D=A+L;I<D;I+=3)b(e.getX(I+0)),b(e.getX(I+1)),b(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let r=new z,s=new z,a=new z,o=new z,l=new z,f=new z,c=new z,u=new z;if(e)for(let h=0,m=e.count;h<m;h+=3){let x=e.getX(h+0),_=e.getX(h+1),d=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,d),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),f.fromBufferAttribute(n,d),o.add(c),l.add(c),f.add(c),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,f.x,f.y,f.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),c.subVectors(a,s),u.subVectors(r,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){let f=o.array,c=o.itemSize,u=o.normalized,h=new f.constructor(l.length*c),m=0,x=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*c;for(let p=0;p<c;p++)h[x++]=f[m++]}return new At(h,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],f=e(l,n);t.setAttribute(o,f)}let s=this.morphAttributes;for(let o in s){let l=[],f=s[o];for(let c=0,u=f.length;c<u;c++){let h=f[c],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let f=a[o];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(e[f]=l[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let f=n[l];e.data.attributes[l]=f.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],c=[];for(let u=0,h=f.length;u<h;u++){let m=f[u];c.push(m.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let f in r){let c=r[f];this.setAttribute(f,c.clone(t))}let s=e.morphAttributes;for(let f in s){let c=[],u=s[f];for(let h=0,m=u.length;h<m;h++)c.push(u[h].clone(t));this.morphAttributes[f]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let f=0,c=a.length;f<c;f++){let u=a[f];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ph=new mt,zi=new ao,Oa=new nn,mh=new z,ka=new z,za=new z,Va=new z,Ef=new z,Ha=new z,xh=new z,Ga=new z,Ke=class extends Pt{constructor(e=new dt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ha.set(0,0,0);for(let l=0,f=s.length;l<f;l++){let c=o[l],u=s[l];c!==0&&(Ef.fromBufferAttribute(u,e),a?Ha.addScaledVector(Ef,c):Ha.addScaledVector(Ef.sub(t),c))}t.add(Ha)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),zi.copy(e.ray).recast(e.near),!(Oa.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Oa,mh)===null||zi.origin.distanceToSquared(mh)>(e.far-e.near)**2))&&(ph.copy(s).invert(),zi.copy(e.ray).applyMatrix4(ph),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,f=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,h=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let d=h[x],p=a[d.materialIndex],M=Math.max(d.start,m.start),S=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let g=M,R=S;g<R;g+=3){let T=o.getX(g),b=o.getX(g+1),E=o.getX(g+2);r=Wa(this,p,e,n,f,c,u,T,b,E),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let x=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let d=x,p=_;d<p;d+=3){let M=o.getX(d),S=o.getX(d+1),g=o.getX(d+2);r=Wa(this,a,e,n,f,c,u,M,S,g),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let d=h[x],p=a[d.materialIndex],M=Math.max(d.start,m.start),S=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let g=M,R=S;g<R;g+=3){let T=g,b=g+1,E=g+2;r=Wa(this,p,e,n,f,c,u,T,b,E),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let x=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let d=x,p=_;d<p;d+=3){let M=d,S=d+1,g=d+2;r=Wa(this,a,e,n,f,c,u,M,S,g),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function km(i,e,t,n,r,s,a,o){let l;if(e.side===Nt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Nn,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(Ga);return f<t.near||f>t.far?null:{distance:f,point:Ga.clone(),object:i}}function Wa(i,e,t,n,r,s,a,o,l,f){i.getVertexPosition(o,ka),i.getVertexPosition(l,za),i.getVertexPosition(f,Va);let c=km(i,e,t,n,ka,za,Va,xh);if(c){let u=new z;wi.getBarycoord(xh,ka,za,Va,u),r&&(c.uv=wi.getInterpolatedAttribute(r,o,l,f,u,new Ae)),s&&(c.uv1=wi.getInterpolatedAttribute(s,o,l,f,u,new Ae)),a&&(c.normal=wi.getInterpolatedAttribute(a,o,l,f,u,new z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:f,normal:new z,materialIndex:0};wi.getNormal(ka,za,Va,h.normal),c.face=h,c.barycoord=u}return c}var vn=class i extends dt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],f=[],c=[],u=[],h=0,m=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(u,2));function x(_,d,p,M,S,g,R,T,b,E,v){let y=g/b,A=R/E,L=g/2,I=R/2,D=T/2,k=b+1,F=E+1,O=0,B=0,q=new z;for(let Q=0;Q<F;Q++){let j=Q*A-I;for(let oe=0;oe<k;oe++){let ue=oe*y-L;q[_]=ue*M,q[d]=j*S,q[p]=D,f.push(q.x,q.y,q.z),q[_]=0,q[d]=0,q[p]=T>0?1:-1,c.push(q.x,q.y,q.z),u.push(oe/b),u.push(1-Q/E),O+=1}}for(let Q=0;Q<E;Q++)for(let j=0;j<b;j++){let oe=h+j+k*Q,ue=h+j+k*(Q+1),Z=h+(j+1)+k*(Q+1),G=h+(j+1)+k*Q;l.push(oe,ue,G),l.push(ue,Z,G),B+=6}o.addGroup(m,B,v),m+=B,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let r in n)e[r]=n[r]}return e}function zm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function oc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var _d={clone:sr,merge:Xt},Vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vm,this.fragmentShader=Hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ps=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Gn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new z,gh=new Ae,vh=new Ae,Vt=class extends Ps{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(of*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(of*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,gh,vh),t.subVectors(vh,gh)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(of*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,f=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/f,r*=a.width/l,n*=a.height/f}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ar=-90,Er=1,oo=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(Ar,Er,e,t);r.layers=this.layers,this.add(r);let s=new Vt(Ar,Er,e,t);s.layers=this.layers,this.add(s);let a=new Vt(Ar,Er,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Ar,Er,e,t);o.layers=this.layers,this.add(o);let l=new Vt(Ar,Er,e,t);l.layers=this.layers,this.add(l);let f=new Vt(Ar,Er,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let f of t)this.remove(f);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,f,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,f),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(u,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Is=class extends Jt{constructor(e,t,n,r,s,a,o,l,f,c){e=e!==void 0?e:[],t=t!==void 0?t:tr,super(e,t,n,r,s,a,o,l,f,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lo=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Is(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vn(5,5,5),s=new Tt({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:ui});s.uniforms.tEquirect.value=t;let a=new Ke(r,s),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Zt),new oo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}};var Ls=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var fi=class extends Jt{constructor(e=null,t=1,n=1,r,s,a,o,l,f=Ht,c=Ht,u,h){super(null,a,o,l,f,c,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class extends At{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new mt,yh=new mt,qa=[],_h=new Gt,Gm=new mt,gs=new Ke,vs=new nn,_n=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),_h.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(_h)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),vs.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),e.ray.intersectsSphere(vs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Cr),yh.multiplyMatrices(n,Cr),gs.matrixWorld=yh,gs.raycast(e,qa);for(let a=0,o=qa.length;a<o;a++){let l=qa[a];l.instanceId=s,l.object=this,t.push(l)}qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fi(new Float32Array(r*this.count),r,this.count,di,On));let s=this.morphTexture.source.data.data,a=0;for(let f=0;f<n.length;f++)a+=n[f];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Cf=new z,Wm=new z,qm=new We,Hn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Cf.subVectors(n,t).cross(Wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Cf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qm.getNormalMatrix(e),r=this.coplanarPoint(Cf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new nn,Xa=new z,Dr=class{constructor(e=new Hn,t=new Hn,n=new Hn,r=new Hn,s=new Hn,a=new Hn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],f=r[4],c=r[5],u=r[6],h=r[7],m=r[8],x=r[9],_=r[10],d=r[11],p=r[12],M=r[13],S=r[14],g=r[15];if(n[0].setComponents(l-s,h-f,d-m,g-p).normalize(),n[1].setComponents(l+s,h+f,d+m,g+p).normalize(),n[2].setComponents(l+a,h+c,d+x,g+M).normalize(),n[3].setComponents(l-a,h-c,d-x,g-M).normalize(),n[4].setComponents(l-o,h-u,d-_,g-S).normalize(),t===Gn)n[5].setComponents(l+o,h+u,d+_,g+S).normalize();else if(t===bs)n[5].setComponents(o,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Xa.x=r.normal.x>0?e.max.x:e.min.x,Xa.y=r.normal.y>0?e.max.y:e.min.y,Xa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Zi=class extends Jt{constructor(e,t,n,r,s,a,o,l,f){super(e,t,n,r,s,a,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ds=class extends Jt{constructor(e,t,n,r,s,a,o,l,f,c=Gi){if(c!==Gi&&c!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Gi&&(n=Pi),n===void 0&&c===Xi&&(n=ir),super(null,r,s,a,o,l,c,n,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ht,this.minFilter=l!==void 0?l:Ht,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,f;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),f=n[r]-a,f<0)o=r+1;else if(f>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let c=n[r],h=n[r+1]-c,m=(a-c)/h;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ae:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new z,r=[],s=[],a=[],o=new z,l=new mt;for(let m=0;m<=e;m++){let x=m/e;r[m]=this.getTangentAt(x,new z)}s[0]=new z,a[0]=new z;let f=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=f&&(f=c,n.set(1,0,0)),u<=f&&(f=u,n.set(0,1,0)),h<=f&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos($e(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos($e(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],m*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends un{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),f=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,m=f-this.aY;l=h*c-m*u+this.aX,f=h*u+m*c+this.aY}return n.set(l,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fo=class extends Ur{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lc(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,f){r(a,o,f*(o-s),f*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,f,c,u){let h=(a-s)/f-(o-s)/(f+c)+(o-a)/c,m=(o-a)/c-(l-a)/(c+u)+(l-o)/u;h*=c,m*=c,r(a,o,h,m)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Ya=new z,Rf=new lc,Pf=new lc,If=new lc,co=class extends un{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let f,c;this.closed||o>0?f=r[(o-1)%s]:(Ya.subVectors(r[0],r[1]).add(r[0]),f=Ya);let u=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?c=r[(o+2)%s]:(Ya.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Ya),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(f.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(h),m),d=Math.pow(h.distanceToSquared(c),m);_<1e-4&&(_=1),x<1e-4&&(x=_),d<1e-4&&(d=_),Rf.initNonuniformCatmullRom(f.x,u.x,h.x,c.x,x,_,d),Pf.initNonuniformCatmullRom(f.y,u.y,h.y,c.y,x,_,d),If.initNonuniformCatmullRom(f.z,u.z,h.z,c.z,x,_,d)}else this.curveType==="catmullrom"&&(Rf.initCatmullRom(f.x,u.x,h.x,c.x,this.tension),Pf.initCatmullRom(f.y,u.y,h.y,c.y,this.tension),If.initCatmullRom(f.z,u.z,h.z,c.z,this.tension));return n.set(Rf.calc(l),Pf.calc(l),If.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mh(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Xm(i,e){let t=1-i;return t*t*e}function Ym(i,e){return 2*(1-i)*i*e}function Zm(i,e){return i*i*e}function ys(i,e,t,n){return Xm(i,e)+Ym(i,t)+Zm(i,n)}function Jm(i,e){let t=1-i;return t*t*t*e}function Km(i,e){let t=1-i;return 3*t*t*i*e}function $m(i,e){return 3*(1-i)*i*i*e}function jm(i,e){return i*i*i*e}function _s(i,e,t,n,r){return Jm(i,e)+Km(i,t)+$m(i,n)+jm(i,r)}var Us=class extends un{constructor(e=new Ae,t=new Ae,n=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ae){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,r.x,s.x,a.x,o.x),_s(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends un{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(_s(e,r.x,s.x,a.x,o.x),_s(e,r.y,s.y,a.y,o.y),_s(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fs=class extends un{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends un{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends un{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ys(e,r.x,s.x,a.x),ys(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends un{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ys(e,r.x,s.x,a.x),ys(e,r.y,s.y,a.y),ys(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],f=r[a],c=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Mh(o,l.x,f.x,c.x,u.x),Mh(o,l.y,f.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}},Sh=Object.freeze({__proto__:null,ArcCurve:fo,CatmullRomCurve3:co,CubicBezierCurve:Us,CubicBezierCurve3:uo,EllipseCurve:Ur,LineCurve:Fs,LineCurve3:ho,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:po,SplineCurve:Bs}),mo=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),f=l===0?0:1-a/l;return o.getPointAt(f,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let f=0;f<l.length;f++){let c=l[f];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Sh[r.type]().fromJSON(r))}return this}},Ji=class extends mo{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fs(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ns(this.currentPoint.clone(),new Ae(e,t),new Ae(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Us(this.currentPoint.clone(),new Ae(e,t),new Ae(n,r),new Ae(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let f=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+f,t+c,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let f=new Ur(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=f.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(f);let c=f.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Os=class i extends dt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let f=this;r=Math.floor(r),s=Math.floor(s);let c=[],u=[],h=[],m=[],x=0,_=[],d=n/2,p=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(m,2));function M(){let g=new z,R=new z,T=0,b=(t-e)/n;for(let E=0;E<=s;E++){let v=[],y=E/s,A=y*(t-e)+e;for(let L=0;L<=r;L++){let I=L/r,D=I*l+o,k=Math.sin(D),F=Math.cos(D);R.x=A*k,R.y=-y*n+d,R.z=A*F,u.push(R.x,R.y,R.z),g.set(k,b,F).normalize(),h.push(g.x,g.y,g.z),m.push(I,1-y),v.push(x++)}_.push(v)}for(let E=0;E<r;E++)for(let v=0;v<s;v++){let y=_[v][E],A=_[v+1][E],L=_[v+1][E+1],I=_[v][E+1];(e>0||v!==0)&&(c.push(y,A,I),T+=3),(t>0||v!==s-1)&&(c.push(A,L,I),T+=3)}f.addGroup(p,T,0),p+=T}function S(g){let R=x,T=new Ae,b=new z,E=0,v=g===!0?e:t,y=g===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,d*y,0),h.push(0,y,0),m.push(.5,.5),x++;let A=x;for(let L=0;L<=r;L++){let D=L/r*l+o,k=Math.cos(D),F=Math.sin(D);b.x=v*F,b.y=d*y,b.z=v*k,u.push(b.x,b.y,b.z),h.push(0,y,0),T.x=k*.5+.5,T.y=F*.5*y+.5,m.push(T.x,T.y),x++}for(let L=0;L<r;L++){let I=R+L,D=A+L;g===!0?c.push(D,D+1,I):c.push(D+1,D,I),E+=3}f.addGroup(p,E,g===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xo=class i extends dt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),f(n),c(),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(s.slice(),3)),this.setAttribute("uv",new lt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let S=new z,g=new z,R=new z;for(let T=0;T<t.length;T+=3)m(t[T+0],S),m(t[T+1],g),m(t[T+2],R),l(S,g,R,M)}function l(M,S,g,R){let T=R+1,b=[];for(let E=0;E<=T;E++){b[E]=[];let v=M.clone().lerp(g,E/T),y=S.clone().lerp(g,E/T),A=T-E;for(let L=0;L<=A;L++)L===0&&E===T?b[E][L]=v:b[E][L]=v.clone().lerp(y,L/A)}for(let E=0;E<T;E++)for(let v=0;v<2*(T-E)-1;v++){let y=Math.floor(v/2);v%2===0?(h(b[E][y+1]),h(b[E+1][y]),h(b[E][y])):(h(b[E][y+1]),h(b[E+1][y+1]),h(b[E+1][y]))}}function f(M){let S=new z;for(let g=0;g<s.length;g+=3)S.x=s[g+0],S.y=s[g+1],S.z=s[g+2],S.normalize().multiplyScalar(M),s[g+0]=S.x,s[g+1]=S.y,s[g+2]=S.z}function c(){let M=new z;for(let S=0;S<s.length;S+=3){M.x=s[S+0],M.y=s[S+1],M.z=s[S+2];let g=d(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;a.push(g,1-R)}x(),u()}function u(){for(let M=0;M<a.length;M+=6){let S=a[M+0],g=a[M+2],R=a[M+4],T=Math.max(S,g,R),b=Math.min(S,g,R);T>.9&&b<.1&&(S<.2&&(a[M+0]+=1),g<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function h(M){s.push(M.x,M.y,M.z)}function m(M,S){let g=M*3;S.x=e[g+0],S.y=e[g+1],S.z=e[g+2]}function x(){let M=new z,S=new z,g=new z,R=new z,T=new Ae,b=new Ae,E=new Ae;for(let v=0,y=0;v<s.length;v+=9,y+=6){M.set(s[v+0],s[v+1],s[v+2]),S.set(s[v+3],s[v+4],s[v+5]),g.set(s[v+6],s[v+7],s[v+8]),T.set(a[y+0],a[y+1]),b.set(a[y+2],a[y+3]),E.set(a[y+4],a[y+5]),R.copy(M).add(S).add(g).divideScalar(3);let A=d(R);_(T,y+0,M,A),_(b,y+2,S,A),_(E,y+4,g,A)}}function _(M,S,g,R){R<0&&M.x===1&&(a[S]=M.x-1),g.x===0&&g.z===0&&(a[S]=R/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ei=class extends Ji{constructor(e){super(e),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ji().fromJSON(r))}return this}},Qm={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Md(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,f,c,u,h,m;if(n&&(s=rx(i,e,s,t)),i.length>80*t){o=f=i[0],l=c=i[1];for(let x=t;x<r;x+=t)u=i[x],h=i[x+1],u<o&&(o=u),h<l&&(l=h),u>f&&(f=u),h>c&&(c=h);m=Math.max(f-o,c-l),m=m!==0?32767/m:0}return ks(s,a,t,o,l,m,0),a}};function Md(i,e,t,n,r){let s,a;if(r===mx(i,e,t,n)>0)for(s=e;s<t;s+=n)a=bh(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=bh(s,i[s],i[s+1],a);return a&&yl(a,a.next)&&(Vs(a),a=a.next),a}function Ki(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yl(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Vs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ks(i,e,t,n,r,s,a){if(!i)return;!a&&s&&fx(i,n,r,s);let o=i,l,f;for(;i.prev!==i.next;){if(l=i.prev,f=i.next,s?tx(i,n,r,s):ex(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(f.i/t|0),Vs(i),i=f.next,o=f.next;continue}if(i=f,i===o){a?a===1?(i=nx(Ki(i),e,t),ks(i,e,t,n,r,s,2)):a===2&&ix(i,e,t,n,r,s):ks(Ki(i),e,t,n,r,s,1);break}}}function ex(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,f=n.y,c=r<s?r<a?r:a:s<a?s:a,u=o<l?o<f?o:f:l<f?l:f,h=r>s?r>a?r:a:s>a?s:a,m=o>l?o>f?o:f:l>f?l:f,x=n.next;for(;x!==e;){if(x.x>=c&&x.x<=h&&x.y>=u&&x.y<=m&&Rr(r,o,s,l,a,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function tx(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Mt(r,s,a)>=0)return!1;let o=r.x,l=s.x,f=a.x,c=r.y,u=s.y,h=a.y,m=o<l?o<f?o:f:l<f?l:f,x=c<u?c<h?c:h:u<h?u:h,_=o>l?o>f?o:f:l>f?l:f,d=c>u?c>h?c:h:u>h?u:h,p=Of(m,x,e,t,n),M=Of(_,d,e,t,n),S=i.prevZ,g=i.nextZ;for(;S&&S.z>=p&&g&&g.z<=M;){if(S.x>=m&&S.x<=_&&S.y>=x&&S.y<=d&&S!==r&&S!==a&&Rr(o,c,l,u,f,h,S.x,S.y)&&Mt(S.prev,S,S.next)>=0||(S=S.prevZ,g.x>=m&&g.x<=_&&g.y>=x&&g.y<=d&&g!==r&&g!==a&&Rr(o,c,l,u,f,h,g.x,g.y)&&Mt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;S&&S.z>=p;){if(S.x>=m&&S.x<=_&&S.y>=x&&S.y<=d&&S!==r&&S!==a&&Rr(o,c,l,u,f,h,S.x,S.y)&&Mt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;g&&g.z<=M;){if(g.x>=m&&g.x<=_&&g.y>=x&&g.y<=d&&g!==r&&g!==a&&Rr(o,c,l,u,f,h,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function nx(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!yl(r,s)&&Sd(r,n,n.next,s)&&zs(r,s)&&zs(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Vs(n),Vs(n.next),n=i=s),n=n.next}while(n!==i);return Ki(n)}function ix(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hx(a,o)){let l=bd(a,o);a=Ki(a,a.next),l=Ki(l,l.next),ks(a,e,t,n,r,s,0),ks(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function rx(i,e,t,n){let r=[],s,a,o,l,f;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,f=Md(i,o,l,n,!1),f===f.next&&(f.steiner=!0),r.push(ux(f));for(r.sort(sx),s=0;s<r.length;s++)t=ax(r[s],t);return t}function sx(i,e){return i.x-e.x}function ax(i,e){let t=ox(i,e);if(!t)return e;let n=bd(t,i);return Ki(n,n.next),Ki(t,t.next)}function ox(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=s&&h>n&&(n=h,r=t.x<t.next.x?t:t.next,h===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,f=r.y,c=1/0,u;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Rr(a<f?s:n,a,l,f,a<f?n:s,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(s-t.x),zs(t,i)&&(u<c||u===c&&(t.x>r.x||t.x===r.x&&lx(r,t)))&&(r=t,c=u)),t=t.next;while(t!==o);return r}function lx(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function fx(i,e,t,n){let r=i;do r.z===0&&(r.z=Of(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,cx(r)}function cx(i){let e,t,n,r,s,a,o,l,f=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<f&&(o++,n=n.nextZ,!!n);e++);for(l=f;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,f*=2}while(a>1);return i}function Of(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ux(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rr(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function hx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dx(i,e)&&(zs(i,e)&&zs(e,i)&&px(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||yl(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yl(i,e){return i.x===e.x&&i.y===e.y}function Sd(i,e,t,n){let r=Ja(Mt(i,e,t)),s=Ja(Mt(i,e,n)),a=Ja(Mt(t,n,i)),o=Ja(Mt(t,n,e));return!!(r!==s&&a!==o||r===0&&Za(i,t,e)||s===0&&Za(i,n,e)||a===0&&Za(t,i,n)||o===0&&Za(t,e,n))}function Za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ja(i){return i>0?1:i<0?-1:0}function dx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zs(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function px(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bd(i,e){let t=new kf(i.i,i.x,i.y),n=new kf(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function bh(i,e,t,n){let r=new kf(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kf(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mx(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Ir=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];wh(e),Th(n,e);let a=e.length;t.forEach(wh);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Th(n,t[l]);let o=Qm.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function wh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Th(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hs=class i extends xo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Bn=class i extends dt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),f=o+1,c=l+1,u=e/o,h=t/l,m=[],x=[],_=[],d=[];for(let p=0;p<c;p++){let M=p*h-a;for(let S=0;S<f;S++){let g=S*u-s;x.push(g,-M,0),_.push(0,0,1),d.push(S/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let S=M+f*p,g=M+f*(p+1),R=M+1+f*(p+1),T=M+1+f*p;m.push(S,g,T),m.push(g,R,T)}this.setIndex(m),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var $i=class i extends dt{constructor(e=new Ei([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)f(e);else for(let c=0;c<e.length;c++)f(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(s,3)),this.setAttribute("uv",new lt(a,2));function f(c){let u=r.length/3,h=c.extractPoints(t),m=h.shape,x=h.holes;Ir.isClockWise(m)===!1&&(m=m.reverse());for(let d=0,p=x.length;d<p;d++){let M=x[d];Ir.isClockWise(M)===!0&&(x[d]=M.reverse())}let _=Ir.triangulateShape(m,x);for(let d=0,p=x.length;d<p;d++){let M=x[d];m=m.concat(M)}for(let d=0,p=m.length;d<p;d++){let M=m[d];r.push(M.x,M.y,0),s.push(0,0,1),a.push(M.x,M.y)}for(let d=0,p=_.length;d<p;d++){let M=_[d],S=M[0]+u,g=M[1]+u,R=M[2]+u;n.push(S,g,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return xx(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function xx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var ji=class i extends dt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),f=0,c=[],u=new z,h=new z,m=[],x=[],_=[],d=[];for(let p=0;p<=n;p++){let M=[],S=p/n,g=0;p===0&&a===0?g=.5/t:p===n&&l===Math.PI&&(g=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(r+T*s)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(r+T*s)*Math.sin(a+S*o),x.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),d.push(T+g,1-S),M.push(f++)}c.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let S=c[p][M+1],g=c[p][M],R=c[p+1][M],T=c[p+1][M+1];(p!==0||a>0)&&m.push(S,g,T),(p!==n-1||l<Math.PI)&&m.push(g,R,T)}this.setIndex(m),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qi=class i extends dt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],f=[],c=new z,u=new z,h=new z;for(let m=0;m<=n;m++)for(let x=0;x<=r;x++){let _=x/r*s,d=m/n*Math.PI*2;u.x=(e+t*Math.cos(d))*Math.cos(_),u.y=(e+t*Math.cos(d))*Math.sin(_),u.z=t*Math.sin(d),o.push(u.x,u.y,u.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),h.subVectors(u,c).normalize(),l.push(h.x,h.y,h.z),f.push(x/r),f.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=r;x++){let _=(r+1)*m+x-1,d=(r+1)*(m-1)+x-1,p=(r+1)*(m-1)+x,M=(r+1)*m+x;a.push(_,d,M),a.push(d,p,M)}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gs=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var rn=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=No,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},go=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ka(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends er{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Df,endingEnd:Df}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uf:s=e,o=2*t-n;break;case Ff:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uf:a=e,l=2*n-t;break;case Ff:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let f=(n-t)*.5,c=this.valueSize;this._weightPrev=f/(t-o),this._weightNext=f/(l-n),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(r-t),_=x*x,d=_*x,p=-h*d+2*h*_-h*x,M=(1+h)*d+(-1.5-2*h)*_+(-.5+h)*x+1,S=(-1-m)*d+(1.5+m)*_+.5*x,g=m*d-m*_;for(let R=0;R!==o;++R)s[R]=p*a[c+R]+M*a[f+R]+S*a[l+R]+g*a[u+R];return s}},_o=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,c=(n-t)/(r-t),u=1-c;for(let h=0;h!==o;++h)s[h]=a[f+h]*u+a[l+h]*c;return s}},Mo=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&gx(r))for(let o=0,l=r.length;o!==l;++o){let f=r[o];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===$a,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,f=e[o],c=e[o+1];if(f!==c&&(o!==1||f!==e[0]))if(r)l=!0;else{let u=o*n,h=u-n,m=u+n;for(let x=0;x!==n;++x){let _=t[u+x];if(_!==t[h+x]||_!==t[m+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[u+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,f=0;f!==n;++f)t[l+f]=t[o+f];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=to;var Ci=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ms;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Mn{};So.prototype.ValueTypeName="color";var bo=class extends Mn{};bo.prototype.ValueTypeName="number";var wo=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),f=e*o;for(let c=f+o;f!==c;f+=4)oi.slerpFlat(s,0,a,f-o,a,f,l);return s}},Ws=class extends Mn{InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ms;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Mn{};To.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,s===!1&&r.onStart!==void 0&&r.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return f.push(c,u),this},this.removeHandler=function(c){let u=f.indexOf(c);return u!==-1&&f.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=f.length;u<h;u+=2){let m=f[u],x=f[u+1];if(m.global&&(m.lastIndex=0),m.test(c))return x}return null}}},wd=new Ao,Eo=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xs=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lf=new mt,Ah=new z,Eh=new z,zf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eh),t.updateMatrixWorld(),Lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ys=class extends Ps{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=f*this.view.offsetX,a=s+f*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vf=class extends zf{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Vf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ci=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Co=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var fc="\\[\\]\\.:\\/",vx=new RegExp("["+fc+"]","g"),cc="[^"+fc+"]",yx="[^"+fc.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",cc),Mx=/(WCOD+)?/.source.replace("WCOD",yx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),wx=new RegExp("^"+_x+Mx+Sx+bx+"$"),Tx=["material","materials","bones","map"],Hf=class{constructor(e,t,n){let r=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vx,"")}static parseTrackName(e){let t=wx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Tx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===f){f=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let a=e[r];if(a===void 0){let f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Hf;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);function uc(i,e,t,n){let r=Ax(n);switch(t){case jf:return i*e;case ec:return i*e;case tc:return i*e*2;case di:return i*e/r.components*r.byteLength;case Go:return i*e/r.components*r.byteLength;case nc:return i*e*2/r.components*r.byteLength;case Wo:return i*e*2/r.components*r.byteLength;case Qf:return i*e*3/r.components*r.byteLength;case Sn:return i*e*4/r.components*r.byteLength;case qo:return i*e*4/r.components*r.byteLength;case $s:case js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qs:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Jo:return Math.max(i,16)*Math.max(e,8)/4;case Xo:case Zo:return Math.max(i,8)*Math.max(e,8)/2;case Ko:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ta:case dl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ic:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xl:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ax(i){switch(i){case Yn:case Jf:return{byteLength:1,components:1};case Fr:case Kf:case Nr:return{byteLength:2,components:1};case Vo:case Ho:return{byteLength:2,components:4};case Pi:case zo:case On:return{byteLength:4,components:1};case $f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Cx(i){let e=new WeakMap;function t(o,l){let f=o.array,c=o.usage,u=f.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,f,c),o.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(f instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,f){let c=l.array,u=l.updateRanges;if(i.bindBuffer(f,o),u.length===0)i.bufferSubData(f,0,c);else{u.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<u.length;m++){let x=u[h],_=u[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++h,u[h]=_)}u.length=h+1;for(let m=0,x=u.length;m<x;m++){let _=u[m];i.bufferSubData(f,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let f=e.get(o);if(f===void 0)e.set(o,t(o,l));else if(f.version<o.version){if(f.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,o,l),f.version=o.version}}return{get:r,remove:s,update:a}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Px=`#ifdef USE_ALPHAHASH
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
#endif`,Ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bx=`#ifdef USE_BATCHING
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
#endif`,Ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,Gx=`#ifdef USE_BUMPMAP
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Qx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Eg=`struct PhysicalMaterial {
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
}`,Cg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Og=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,X0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,ev=`#define TOON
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
}`,tv=`#define TOON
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
}`,nv=`uniform float size;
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
}`,iv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,sv=`uniform vec3 color;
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
}`,av=`uniform float rotation;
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
}`,ov=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Rx,alphahash_pars_fragment:Px,alphamap_fragment:Ix,alphamap_pars_fragment:Lx,alphatest_fragment:Dx,alphatest_pars_fragment:Ux,aomap_fragment:Fx,aomap_pars_fragment:Nx,batching_pars_vertex:Bx,batching_vertex:Ox,begin_vertex:kx,beginnormal_vertex:zx,bsdfs:Vx,iridescence_fragment:Hx,bumpmap_pars_fragment:Gx,clipping_planes_fragment:Wx,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:Xx,clipping_planes_vertex:Yx,color_fragment:Zx,color_pars_fragment:Jx,color_pars_vertex:Kx,color_vertex:$x,common:jx,cube_uv_reflection_fragment:Qx,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:rg,colorspace_fragment:sg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:lg,envmap_pars_fragment:fg,envmap_pars_vertex:cg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:hg,fog_pars_vertex:dg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:gg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:_g,lights_toon_fragment:Sg,lights_toon_pars_fragment:bg,lights_phong_fragment:wg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Eg,lights_fragment_begin:Cg,lights_fragment_maps:Rg,lights_fragment_end:Pg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ug,map_fragment:Fg,map_pars_fragment:Ng,map_particle_fragment:Bg,map_particle_pars_fragment:Og,metalnessmap_fragment:kg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Vg,morphcolor_vertex:Hg,morphnormal_vertex:Gg,morphtarget_pars_vertex:Wg,morphtarget_vertex:qg,normal_fragment_begin:Xg,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:Kg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:e0,iridescence_pars_fragment:t0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:r0,project_vertex:s0,dithering_fragment:a0,dithering_pars_fragment:o0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:u0,shadowmap_vertex:h0,shadowmask_pars_fragment:d0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:x0,skinnormal_vertex:g0,specularmap_fragment:v0,specularmap_pars_fragment:y0,tonemapping_fragment:_0,tonemapping_pars_fragment:M0,transmission_fragment:S0,transmission_pars_fragment:b0,uv_pars_fragment:w0,uv_pars_vertex:T0,uv_vertex:A0,worldpos_vertex:E0,background_vert:C0,background_frag:R0,backgroundCube_vert:P0,backgroundCube_frag:I0,cube_vert:L0,cube_frag:D0,depth_vert:U0,depth_frag:F0,distanceRGBA_vert:N0,distanceRGBA_frag:B0,equirect_vert:O0,equirect_frag:k0,linedashed_vert:z0,linedashed_frag:V0,meshbasic_vert:H0,meshbasic_frag:G0,meshlambert_vert:W0,meshlambert_frag:q0,meshmatcap_vert:X0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:K0,meshphong_frag:$0,meshphysical_vert:j0,meshphysical_frag:Q0,meshtoon_vert:ev,meshtoon_frag:tv,points_vert:nv,points_frag:iv,shadow_vert:rv,shadow_frag:sv,sprite_vert:av,sprite_frag:ov},ye={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Zn={basic:{uniforms:Xt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Xt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Xt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Xt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Xt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Xt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Xt([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Xt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Xt([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Xt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Xt([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Xt([ye.common,ye.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Xt([ye.lights,ye.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Zn.physical={uniforms:Xt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var _l={r:0,b:0,g:0},ar=new gn,lv=new mt;function fv(i,e,t,n,r,s,a){let o=new Ge(0),l=s===!0?0:1,f,c,u=null,h=0,m=null;function x(S){let g=S.isScene===!0?S.background:null;return g&&g.isTexture&&(g=(S.backgroundBlurriness>0?t:e).get(g)),g}function _(S){let g=!1,R=x(S);R===null?p(o,l):R&&R.isColor&&(p(R,1),g=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(S,g){let R=x(g);R&&(R.isCubeTexture||R.mapping===Js)?(c===void 0&&(c=new Ke(new vn(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:sr(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ar.copy(g.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),c.material.uniforms.envMap.value=R,c.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(ar)),c.material.toneMapped=tt.getTransfer(R.colorSpace)!==ut,(u!==R||h!==R.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,h=R.version,m=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(f===void 0&&(f=new Ke(new Bn(2,2),new Tt({name:"BackgroundMaterial",uniforms:sr(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=R,f.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,f.material.toneMapped=tt.getTransfer(R.colorSpace)!==ut,R.matrixAutoUpdate===!0&&R.updateMatrix(),f.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||h!==R.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,u=R,h=R.version,m=i.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null))}function p(S,g){S.getRGB(_l,oc(i)),n.buffers.color.setClear(_l.r,_l.g,_l.b,g,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),f!==void 0&&(f.geometry.dispose(),f.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,g=1){o.set(S),l=g,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:_,addToRenderList:d,dispose:M}}function cv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(y,A,L,I,D){let k=!1,F=u(I,L,A);s!==F&&(s=F,f(s.object)),k=m(y,I,L,D),k&&x(y,I,L,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,g(y,A,L,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function f(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function u(y,A,L){let I=L.wireframe===!0,D=n[y.id];D===void 0&&(D={},n[y.id]=D);let k=D[A.id];k===void 0&&(k={},D[A.id]=k);let F=k[I];return F===void 0&&(F=h(l()),k[I]=F),F}function h(y){let A=[],L=[],I=[];for(let D=0;D<t;D++)A[D]=0,L[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:I,object:y,attributes:{},index:null}}function m(y,A,L,I){let D=s.attributes,k=A.attributes,F=0,O=L.getAttributes();for(let B in O)if(O[B].location>=0){let Q=D[B],j=k[B];if(j===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),Q===void 0||Q.attribute!==j||j&&Q.data!==j.data)return!0;F++}return s.attributesNum!==F||s.index!==I}function x(y,A,L,I){let D={},k=A.attributes,F=0,O=L.getAttributes();for(let B in O)if(O[B].location>=0){let Q=k[B];Q===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));let j={};j.attribute=Q,Q&&Q.data&&(j.data=Q.data),D[B]=j,F++}s.attributes=D,s.attributesNum=F,s.index=I}function _(){let y=s.newAttributes;for(let A=0,L=y.length;A<L;A++)y[A]=0}function d(y){p(y,0)}function p(y,A){let L=s.newAttributes,I=s.enabledAttributes,D=s.attributeDivisors;L[y]=1,I[y]===0&&(i.enableVertexAttribArray(y),I[y]=1),D[y]!==A&&(i.vertexAttribDivisor(y,A),D[y]=A)}function M(){let y=s.newAttributes,A=s.enabledAttributes;for(let L=0,I=A.length;L<I;L++)A[L]!==y[L]&&(i.disableVertexAttribArray(L),A[L]=0)}function S(y,A,L,I,D,k,F){F===!0?i.vertexAttribIPointer(y,A,L,D,k):i.vertexAttribPointer(y,A,L,I,D,k)}function g(y,A,L,I){_();let D=I.attributes,k=L.getAttributes(),F=A.defaultAttributeValues;for(let O in k){let B=k[O];if(B.location>=0){let q=D[O];if(q===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){let Q=q.normalized,j=q.itemSize,oe=e.get(q);if(oe===void 0)continue;let ue=oe.buffer,Z=oe.type,G=oe.bytesPerElement,le=Z===i.INT||Z===i.UNSIGNED_INT||q.gpuType===zo;if(q.isInterleavedBufferAttribute){let N=q.data,Y=N.stride,ae=q.offset;if(N.isInstancedInterleavedBuffer){for(let ce=0;ce<B.locationSize;ce++)p(B.location+ce,N.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ce=0;ce<B.locationSize;ce++)d(B.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ce=0;ce<B.locationSize;ce++)S(B.location+ce,j/B.locationSize,Z,Q,Y*G,(ae+j/B.locationSize*ce)*G,le)}else{if(q.isInstancedBufferAttribute){for(let N=0;N<B.locationSize;N++)p(B.location+N,q.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let N=0;N<B.locationSize;N++)d(B.location+N);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let N=0;N<B.locationSize;N++)S(B.location+N,j/B.locationSize,Z,Q,j*G,j/B.locationSize*N*G,le)}}else if(F!==void 0){let Q=F[O];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(B.location,Q);break;case 3:i.vertexAttrib3fv(B.location,Q);break;case 4:i.vertexAttrib4fv(B.location,Q);break;default:i.vertexAttrib1fv(B.location,Q)}}}}M()}function R(){E();for(let y in n){let A=n[y];for(let L in A){let I=A[L];for(let D in I)c(I[D].object),delete I[D];delete A[L]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let L in A){let I=A[L];for(let D in I)c(I[D].object),delete I[D];delete A[L]}delete n[y.id]}function b(y){for(let A in n){let L=n[A];if(L[y.id]===void 0)continue;let I=L[y.id];for(let D in I)c(I[D].object),delete I[D];delete L[y.id]}}function E(){v(),a=!0,s!==r&&(s=r,f(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:d,disableUnusedAttributes:M}}function uv(i,e,t){let n;function r(f){n=f}function s(f,c){i.drawArrays(n,f,c),t.update(c,n,1)}function a(f,c,u){u!==0&&(i.drawArraysInstanced(n,f,c,u),t.update(c,n,u))}function o(f,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,c,0,u);let m=0;for(let x=0;x<u;x++)m+=c[x];t.update(m,n,1)}function l(f,c,u,h){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<f.length;x++)a(f[x],c[x],h[x]);else{m.multiDrawArraysInstancedWEBGL(n,f,0,c,0,h,0,u);let x=0;for(let _=0;_<u;_++)x+=c[_]*h[_];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==Sn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let E=b===Nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Yn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==On&&!E)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",c=l(f);c!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",c,"instead."),f=c);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:g,vertexTextures:R,maxSamples:T}}function dv(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Hn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let m=u.length!==0||h||n!==0||r;return r=h,n=u.length,m},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=c(u,h,0)},this.setState=function(u,h,m){let x=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,p=i.get(u);if(!r||x===null||x.length===0||s&&!d)s?c(null):f();else{let M=s?0:n,S=M*4,g=p.clippingState||null;l.value=g,g=c(x,h,S,m);for(let R=0;R!==S;++R)g[R]=t[R];p.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function f(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,h,m,x){let _=u!==null?u.length:0,d=null;if(_!==0){if(d=l.value,x!==!0||d===null){let p=m+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(d===null||d.length<p)&&(d=new Float32Array(p));for(let S=0,g=m;S!==_;++S,g+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(d,g),d[g+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}function pv(i){let e=new WeakMap;function t(a,o){return o===Bo?a.mapping=tr:o===Oo&&(a.mapping=nr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bo||o===Oo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let f=new lo(l.height);return f.fromEquirectangularTexture(i,a),e.set(a,f),a.addEventListener("dispose",r),t(f.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var zr=4,Td=[.125,.215,.35,.446,.526,.582],fr=20,hc=new Ys,Ad=new Ge,dc=null,pc=0,mc=0,xc=!1,lr=(1+Math.sqrt(5))/2,kr=1/lr,Ed=[new z(-lr,kr,0),new z(lr,kr,0),new z(-kr,0,lr),new z(kr,0,lr),new z(0,lr,-kr),new z(0,lr,kr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dc,pc,mc),this._renderer.xr.enabled=xc,e.scissorTest=!1,Ml(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Nr,format:Sn,colorSpace:Yi,depthBuffer:!1},r=Cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mv(s)),this._blurMaterial=xv(s,e,t)}return r}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,hc)}_sceneToCubeUV(e,t,n,r){let o=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,h=c.toneMapping;c.getClearColor(Ad),c.toneMapping=hi,c.autoClear=!1;let m=new Wt({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),x=new Ke(new vn,m),_=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,_=!0):(m.color.copy(Ad),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(f[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,f[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,f[p]));let S=this._cubeSize;Ml(r,M*S,p>2?S:0,S,S),c.setRenderTarget(r),_&&c.render(x,o),c.render(e,o)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=h,c.autoClear=u,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===tr||e.mapping===nr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Ml(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,hc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ed[(r-s-1)%Ed.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,f=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Ke(this._lodPlanes[r],f),h=f.uniforms,m=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*fr-1),_=s/x,d=isFinite(s)?1+Math.floor(c*_):fr;d>fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${fr}`);let p=[],M=0;for(let b=0;b<fr;++b){let E=b/_,v=Math.exp(-E*E/2);p.push(v),b===0?M+=v:b<d&&(M+=2*v)}for(let b=0;b<p.length;b++)p[b]=p[b]/M;h.envMap.value=e.texture,h.samples.value=d,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:S}=this;h.dTheta.value=x,h.mipInt.value=S-n;let g=this._sizeLods[r],R=3*g*(r>S-zr?r-S+zr:0),T=4*(this._cubeSize-g);Ml(t,R,T,3*g,2*g),l.setRenderTarget(t),l.render(u,hc)}};function mv(i){let e=[],t=[],n=[],r=i,s=i-zr+1+Td.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-zr?l=Td[a-i+zr-1]:a===0&&(l=0),n.push(l);let f=1/(o-2),c=-f,u=1+f,h=[c,c,u,c,u,u,c,c,u,u,c,u],m=6,x=6,_=3,d=2,p=1,M=new Float32Array(_*x*m),S=new Float32Array(d*x*m),g=new Float32Array(p*x*m);for(let T=0;T<m;T++){let b=T%3*2/3-1,E=T>2?0:-1,v=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];M.set(v,_*x*T),S.set(h,d*x*T);let y=[T,T,T,T,T,T];g.set(y,p*x*T)}let R=new dt;R.setAttribute("position",new At(M,_)),R.setAttribute("uv",new At(S,d)),R.setAttribute("faceIndex",new At(g,p)),e.push(R),r>zr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cd(i,e,t){let n=new Wn(i,e,t);return n.texture.mapping=Js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ml(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function xv(i,e,t){let n=new Float32Array(fr),r=new z(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Rd(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Pd(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Ac(){return`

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
	`}function gv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,f=l===Bo||l===Oo,c=l===tr||l===nr;if(f||c){let u=e.get(o),h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new bl(i)),u=f?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return f&&m&&m.height>0||c&&m&&r(m)?(t===null&&(t=new bl(i)),u=f?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,f=6;for(let c=0;c<f;c++)o[c]!==void 0&&l++;return l===f}function s(o){let l=o.target;l.removeEventListener("dispose",s);let f=e.get(l);f!==void 0&&(e.delete(l),f.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function vv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function yv(i,e,t,n){let r={},s=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete r[h.id];let m=s.get(h);m&&(e.remove(m),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let m in h)e.update(h[m],i.ARRAY_BUFFER)}function f(u){let h=[],m=u.index,x=u.attributes.position,_=0;if(m!==null){let M=m.array;_=m.version;for(let S=0,g=M.length;S<g;S+=3){let R=M[S+0],T=M[S+1],b=M[S+2];h.push(R,T,T,b,b,R)}}else if(x!==void 0){let M=x.array;_=x.version;for(let S=0,g=M.length/3-1;S<g;S+=3){let R=S+0,T=S+1,b=S+2;h.push(R,T,T,b,b,R)}}else return;let d=new(ac(h)?Rs:Cs)(h,1);d.version=_;let p=s.get(u);p&&e.remove(p),s.set(u,d)}function c(u){let h=s.get(u);if(h){let m=u.index;m!==null&&h.version<m.version&&f(u)}else f(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function _v(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,m){i.drawElements(n,m,s,h*a),t.update(m,n,1)}function f(h,m,x){x!==0&&(i.drawElementsInstanced(n,m,s,h*a,x),t.update(m,n,x))}function c(h,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,h,0,x);let d=0;for(let p=0;p<x;p++)d+=m[p];t.update(d,n,1)}function u(h,m,x,_){if(x===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h.length;p++)f(h[p]/a,m[p],_[p]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,h,0,_,0,x);let p=0;for(let M=0;M<x;M++)p+=m[M]*_[M];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Mv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Sv(i,e,t){let n=new WeakMap,r=new St;function s(a,o,l){let f=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(o);if(h===void 0||h.count!==u){let v=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;m===!0&&(S=1),x===!0&&(S=2),_===!0&&(S=3);let g=o.attributes.position.count*S,R=1;g>e.maxTextureSize&&(R=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let T=new Float32Array(g*R*4*u),b=new As(T,g,R,u);b.type=On,b.needsUpdate=!0;let E=S*4;for(let y=0;y<u;y++){let A=d[y],L=p[y],I=M[y],D=g*R*4*y;for(let k=0;k<A.count;k++){let F=k*E;m===!0&&(r.fromBufferAttribute(A,k),T[D+F+0]=r.x,T[D+F+1]=r.y,T[D+F+2]=r.z,T[D+F+3]=0),x===!0&&(r.fromBufferAttribute(L,k),T[D+F+4]=r.x,T[D+F+5]=r.y,T[D+F+6]=r.z,T[D+F+7]=0),_===!0&&(r.fromBufferAttribute(I,k),T[D+F+8]=r.x,T[D+F+9]=r.y,T[D+F+10]=r.z,T[D+F+11]=I.itemSize===4?r.w:1)}}h={count:u,texture:b,size:new Ae(g,R)},n.set(o,h),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<f.length;_++)m+=f[_];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",f)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function bv(i,e,t,n){let r=new WeakMap;function s(l){let f=n.render.frame,c=l.geometry,u=e.get(l,c);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return u}function a(){r=new WeakMap}function o(l){let f=l.target;f.removeEventListener("dispose",o),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:s,dispose:a}}var Jd=new Jt,Id=new Ds(1,1),Kd=new As,$d=new so,jd=new Is,Ld=[],Dd=[],Ud=new Float32Array(16),Fd=new Float32Array(9),Nd=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ld[r];if(s===void 0&&(s=new Float32Array(r),Ld[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tl(i,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Nd.set(n),i.uniformMatrix2fv(this.addr,!1,Nd),Lt(t,n)}}function Rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),Lt(t,n)}}function Pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,n))return;Ud.set(n),i.uniformMatrix4fv(this.addr,!1,Ud),Lt(t,n)}}function Iv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function kv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Id.compareFunction=rc,s=Id):s=Jd,t.setTexture2D(e||s,r)}function zv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||$d,r)}function Vv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||jd,r)}function Hv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Kd,r)}function Gv(i){switch(i){case 5126:return wv;case 35664:return Tv;case 35665:return Av;case 35666:return Ev;case 35674:return Cv;case 35675:return Rv;case 35676:return Pv;case 5124:case 35670:return Iv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Nv;case 36295:return Bv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Wv(i,e){i.uniform1fv(this.addr,e)}function qv(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xv(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function Yv(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function Zv(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jv(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kv(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $v(i,e){i.uniform1iv(this.addr,e)}function jv(i,e){i.uniform2iv(this.addr,e)}function Qv(i,e){i.uniform3iv(this.addr,e)}function ey(i,e){i.uniform4iv(this.addr,e)}function ty(i,e){i.uniform1uiv(this.addr,e)}function ny(i,e){i.uniform2uiv(this.addr,e)}function iy(i,e){i.uniform3uiv(this.addr,e)}function ry(i,e){i.uniform4uiv(this.addr,e)}function sy(i,e,t){let n=this.cache,r=e.length,s=Tl(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Jd,s[a])}function ay(i,e,t){let n=this.cache,r=e.length,s=Tl(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||$d,s[a])}function oy(i,e,t){let n=this.cache,r=e.length,s=Tl(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||jd,s[a])}function ly(i,e,t){let n=this.cache,r=e.length,s=Tl(t,r);It(n,s)||(i.uniform1iv(this.addr,s),Lt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Kd,s[a])}function fy(i){switch(i){case 5126:return Wv;case 35664:return qv;case 35665:return Xv;case 35666:return Yv;case 35674:return Zv;case 35675:return Jv;case 35676:return Kv;case 5124:case 35670:return $v;case 35667:case 35671:return jv;case 35668:case 35672:return Qv;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return iy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ly}}var vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gv(t.type)}},yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fy(t.type)}},_c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function Bd(i,e){i.seq.push(e),i.map[e.id]=e}function cy(i,e,t){let n=i.name,r=n.length;for(gc.lastIndex=0;;){let s=gc.exec(n),a=gc.lastIndex,o=s[1],l=s[2]==="]",f=s[3];if(l&&(o=o|0),f===void 0||f==="["&&a+2===r){Bd(t,f===void 0?new vc(o,i,e):new yc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new _c(o),Bd(t,u)),t=u}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);cy(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Od(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uy=37297,hy=0;function dy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kd=new We;function py(i){tt._getMatrix(kd,tt.workingColorSpace,i);let e=`mat3( ${kd.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Ss:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+dy(i.getShaderSource(e),a)}else return r}function my(i,e){let t=py(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xy(i,e){let t;switch(e){case $h:t="Linear";break;case jh:t="Reinhard";break;case Qh:t="Cineon";break;case ed:t="ACESFilmic";break;case nd:t="AgX";break;case id:t="Neutral";break;case td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new z;function gy(){tt.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function yy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _y(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function na(i){return i!==""}function Vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(My,by)}var Sy=new Map;function by(i,e){let t=Je[e];if(t===void 0){let n=Sy.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Mc(t)}var wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(i){return i.replace(wy,Ty)}function Ty(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ay(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ey(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tr:case nr:e="ENVMAP_TYPE_CUBE";break;case Js:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===nr&&(e="ENVMAP_MODE_REFRACTION"),e}function Ry(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case No:e="ENVMAP_BLENDING_MULTIPLY";break;case Jh:e="ENVMAP_BLENDING_MIX";break;case Kh:e="ENVMAP_BLENDING_ADD";break}return e}function Py(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Iy(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ay(t),f=Ey(t),c=Cy(t),u=Ry(t),h=Py(t),m=vy(t),x=yy(s),_=r.createProgram(),d,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(na).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(na).join(`
`),p.length>0&&(p+=`
`)):(d=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),p=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Je.tonemapping_pars_fragment:"",t.toneMapping!==hi?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,my("linearToOutputTexel",t.outputColorSpace),gy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=Mc(a),a=Vd(a,t),a=Hd(a,t),o=Mc(o),o=Vd(o,t),o=Hd(o,t),a=Gd(a),o=Gd(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+d+a,g=M+p+o,R=Od(r,r.VERTEX_SHADER,S),T=Od(r,r.FRAGMENT_SHADER,g);r.attachShader(_,R),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(A){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(_).trim(),I=r.getShaderInfoLog(R).trim(),D=r.getShaderInfoLog(T).trim(),k=!0,F=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,R,T);else{let O=zd(r,R,"vertex"),B=zd(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+O+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||D==="")&&(F=!1);F&&(A.diagnostics={runnable:k,programLog:L,vertexShader:{log:I,prefix:d},fragmentShader:{log:D,prefix:p}})}r.deleteShader(R),r.deleteShader(T),E=new Vr(r,_),v=_y(r,_)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,uy)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var Ly=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bc(e),t.set(e,n)),n}},bc=class{constructor(e){this.id=Ly++,this.code=e,this.usedTimes=0}};function Dy(i,e,t,n,r,s,a){let o=new Es,l=new Sc,f=new Set,c=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,m=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return f.add(v),v===0?"uv":`uv${v}`}function d(v,y,A,L,I){let D=L.fog,k=I.geometry,F=v.isMeshStandardMaterial?L.environment:null,O=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),B=O&&O.mapping===Js?O.image.height:null,q=x[v.type];v.precision!==null&&(m=r.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,j=Q!==void 0?Q.length:0,oe=0;k.morphAttributes.position!==void 0&&(oe=1),k.morphAttributes.normal!==void 0&&(oe=2),k.morphAttributes.color!==void 0&&(oe=3);let ue,Z,G,le;if(q){let ct=Zn[q];ue=ct.vertexShader,Z=ct.fragmentShader}else ue=v.vertexShader,Z=v.fragmentShader,l.update(v),G=l.getVertexShaderID(v),le=l.getFragmentShaderID(v);let N=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),ae=I.isInstancedMesh===!0,ce=I.isBatchedMesh===!0,re=!!v.map,K=!!v.matcap,ee=!!O,U=!!v.aoMap,Ce=!!v.lightMap,xe=!!v.bumpMap,_e=!!v.normalMap,de=!!v.displacementMap,Ve=!!v.emissiveMap,me=!!v.metalnessMap,C=!!v.roughnessMap,w=v.anisotropy>0,V=v.clearcoat>0,ie=v.dispersion>0,se=v.iridescence>0,te=v.sheen>0,ge=v.transmission>0,ve=w&&!!v.anisotropyMap,Me=V&&!!v.clearcoatMap,Qe=V&&!!v.clearcoatNormalMap,pe=V&&!!v.clearcoatRoughnessMap,Re=se&&!!v.iridescenceMap,Ne=se&&!!v.iridescenceThicknessMap,ke=te&&!!v.sheenColorMap,Pe=te&&!!v.sheenRoughnessMap,je=!!v.specularMap,Ze=!!v.specularColorMap,pt=!!v.specularIntensityMap,H=ge&&!!v.transmissionMap,Se=ge&&!!v.thicknessMap,ne=!!v.gradientMap,fe=!!v.alphaMap,Te=v.alphaTest>0,we=!!v.alphaHash,Ye=!!v.extensions,bt=hi;v.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(bt=i.toneMapping);let Ot={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:ue,fragmentShader:Z,defines:v.defines,customVertexShaderID:G,customFragmentShaderID:le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:ce,batchingColor:ce&&I._colorsTexture!==null,instancing:ae,instancingColor:ae&&I.instanceColor!==null,instancingMorph:ae&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Yi,alphaToCoverage:!!v.alphaToCoverage,map:re,matcap:K,envMap:ee,envMapMode:ee&&O.mapping,envMapCubeUVHeight:B,aoMap:U,lightMap:Ce,bumpMap:xe,normalMap:_e,displacementMap:h&&de,emissiveMap:Ve,normalMapObjectSpace:_e&&v.normalMapType===od,normalMapTangentSpace:_e&&v.normalMapType===vl,metalnessMap:me,roughnessMap:C,anisotropy:w,anisotropyMap:ve,clearcoat:V,clearcoatMap:Me,clearcoatNormalMap:Qe,clearcoatRoughnessMap:pe,dispersion:ie,iridescence:se,iridescenceMap:Re,iridescenceThicknessMap:Ne,sheen:te,sheenColorMap:ke,sheenRoughnessMap:Pe,specularMap:je,specularColorMap:Ze,specularIntensityMap:pt,transmission:ge,transmissionMap:H,thicknessMap:Se,gradientMap:ne,opaque:v.transparent===!1&&v.blending===Wi&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:Te,alphaHash:we,combine:v.combine,mapUv:re&&_(v.map.channel),aoMapUv:U&&_(v.aoMap.channel),lightMapUv:Ce&&_(v.lightMap.channel),bumpMapUv:xe&&_(v.bumpMap.channel),normalMapUv:_e&&_(v.normalMap.channel),displacementMapUv:de&&_(v.displacementMap.channel),emissiveMapUv:Ve&&_(v.emissiveMap.channel),metalnessMapUv:me&&_(v.metalnessMap.channel),roughnessMapUv:C&&_(v.roughnessMap.channel),anisotropyMapUv:ve&&_(v.anisotropyMap.channel),clearcoatMapUv:Me&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(v.sheenRoughnessMap.channel),specularMapUv:je&&_(v.specularMap.channel),specularColorMapUv:Ze&&_(v.specularColorMap.channel),specularIntensityMapUv:pt&&_(v.specularIntensityMap.channel),transmissionMapUv:H&&_(v.transmissionMap.channel),thicknessMapUv:Se&&_(v.thicknessMap.channel),alphaMapUv:fe&&_(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(_e||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(re||fe),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Y,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:re&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===ut,decodeVideoTextureEmissive:Ve&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ft,flipSided:v.side===Nt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ye&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&v.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ot.vertexUv1s=f.has(1),Ot.vertexUv2s=f.has(2),Ot.vertexUv3s=f.has(3),f.clear(),Ot}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)y.push(A),y.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(M(y,v),S(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function M(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function S(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)}function g(v){let y=x[v.type],A;if(y){let L=Zn[y];A=_d.clone(L.uniforms)}else A=v.uniforms;return A}function R(v,y){let A;for(let L=0,I=c.length;L<I;L++){let D=c[L];if(D.cacheKey===y){A=D,++A.usedTimes;break}}return A===void 0&&(A=new Iy(i,y,v,s),c.push(A)),A}function T(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),v.destroy()}}function b(v){l.remove(v)}function E(){l.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:g,acquireProgram:R,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:E}}function Uy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Fy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,h,m,x,_,d){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:m,groupOrder:x,renderOrder:u.renderOrder,z:_,group:d},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=m,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=_,p.group=d),e++,p}function o(u,h,m,x,_,d){let p=a(u,h,m,x,_,d);m.transmission>0?n.push(p):m.transparent===!0?r.push(p):t.push(p)}function l(u,h,m,x,_,d){let p=a(u,h,m,x,_,d);m.transmission>0?n.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function f(u,h){t.length>1&&t.sort(u||Fy),n.length>1&&n.sort(h||qd),r.length>1&&r.sort(h||qd)}function c(){for(let u=e,h=i.length;u<h;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:c,sort:f}}function Ny(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Xd,i.set(n,[a])):r>=s.length?(a=new Xd,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function By(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ge};break;case"SpotLight":t={position:new z,direction:new z,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Oy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ky=0;function zy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vy(i){let e=new By,t=Oy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new z);let r=new z,s=new mt,a=new mt;function o(f){let c=0,u=0,h=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let m=0,x=0,_=0,d=0,p=0,M=0,S=0,g=0,R=0,T=0,b=0;f.sort(zy);for(let v=0,y=f.length;v<y;v++){let A=f[v],L=A.color,I=A.intensity,D=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)c+=L.r*I,u+=L.g*I,h+=L.b*I;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],I);b++}else if(A.isDirectionalLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,B=t.get(A);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=A.shadow.matrix,M++}n.directional[m]=F,m++}else if(A.isSpotLight){let F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(L).multiplyScalar(I),F.distance=D,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[_]=F;let O=A.shadow;if(A.map&&(n.spotLightMap[R]=A.map,R++,O.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[_]=O.matrix,A.castShadow){let B=t.get(A);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=k,g++}_++}else if(A.isRectAreaLight){let F=e.get(A);F.color.copy(L).multiplyScalar(I),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[d]=F,d++}else if(A.isPointLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let O=A.shadow,B=t.get(A);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,B.shadowCameraNear=O.camera.near,B.shadowCameraFar=O.camera.far,n.pointShadow[x]=B,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=A.shadow.matrix,S++}n.point[x]=F,x++}else if(A.isHemisphereLight){let F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(I),F.groundColor.copy(A.groundColor).multiplyScalar(I),n.hemi[p]=F,p++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;let E=n.hash;(E.directionalLength!==m||E.pointLength!==x||E.spotLength!==_||E.rectAreaLength!==d||E.hemiLength!==p||E.numDirectionalShadows!==M||E.numPointShadows!==S||E.numSpotShadows!==g||E.numSpotMaps!==R||E.numLightProbes!==b)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=d,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=g+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,E.directionalLength=m,E.pointLength=x,E.spotLength=_,E.rectAreaLength=d,E.hemiLength=p,E.numDirectionalShadows=M,E.numPointShadows=S,E.numSpotShadows=g,E.numSpotMaps=R,E.numLightProbes=b,n.version=ky++)}function l(f,c){let u=0,h=0,m=0,x=0,_=0,d=c.matrixWorldInverse;for(let p=0,M=f.length;p<M;p++){let S=f[p];if(S.isDirectionalLight){let g=n.directional[u];g.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(d),u++}else if(S.isSpotLight){let g=n.spot[m];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(d),g.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(d),m++}else if(S.isRectAreaLight){let g=n.rectArea[x];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(d),a.identity(),s.copy(S.matrixWorld),s.premultiply(d),a.extractRotation(s),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(d),h++}else if(S.isHemisphereLight){let g=n.hemi[_];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(d),_++}}}return{setup:o,setupView:l,state:n}}function Yd(i){let e=new Vy(i),t=[],n=[];function r(c){f.camera=c,t.length=0,n.length=0}function s(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let f={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Hy(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Yd(i),e.set(r,[o])):s>=a.length?(o=new Yd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`;function qy(i,e,t){let n=new Dr,r=new Ae,s=new Ae,a=new St,o=new go({depthPacking:ad}),l=new vo,f={},c=t.maxTextureSize,u={[Nn]:Nt,[Nt]:Nn,[ft]:ft},h=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Gy,fragmentShader:Wy}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new dt;x.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(x,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wf;let p=this.type;this.render=function(T,b,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ui),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=p!==qn&&this.type===qn,D=p===qn&&this.type!==qn;for(let k=0,F=T.length;k<F;k++){let O=T[k],B=O.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let q=B.getFrameExtents();if(r.multiply(q),s.copy(B.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/q.x),r.x=s.x*q.x,B.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/q.y),r.y=s.y*q.y,B.mapSize.y=s.y)),B.map===null||I===!0||D===!0){let j=this.type!==qn?{minFilter:Ht,magFilter:Ht}:{};B.map!==null&&B.map.dispose(),B.map=new Wn(r.x,r.y,j),B.map.texture.name=O.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let Q=B.getViewportCount();for(let j=0;j<Q;j++){let oe=B.getViewport(j);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),L.viewport(a),B.updateMatrices(O,j),n=B.getFrustum(),g(b,E,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===qn&&M(B,E),B.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(v,y,A)};function M(T,b){let E=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Wn(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,E,h,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,E,m,_,null)}function S(T,b,E,v){let y=null,A=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)y=A;else if(y=E.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let L=y.uuid,I=b.uuid,D=f[L];D===void 0&&(D={},f[L]=D);let k=D[I];k===void 0&&(k=y.clone(),D[I]=k,b.addEventListener("dispose",R)),y=k}if(y.visible=b.visible,y.wireframe=b.wireframe,v===qn?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:u[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=E}return y}function g(T,b,E,v,y){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let I=e.update(T),D=T.material;if(Array.isArray(D)){let k=I.groups;for(let F=0,O=k.length;F<O;F++){let B=k[F],q=D[B.materialIndex];if(q&&q.visible){let Q=S(T,q,v,y);T.onBeforeShadow(i,T,b,E,I,Q,B),i.renderBufferDirect(E,null,I,Q,T,B),T.onAfterShadow(i,T,b,E,I,Q,B)}}}else if(D.visible){let k=S(T,D,v,y);T.onBeforeShadow(i,T,b,E,I,k,null),i.renderBufferDirect(E,null,I,k,T,null),T.onAfterShadow(i,T,b,E,I,k,null)}}let L=T.children;for(let I=0,D=L.length;I<D;I++)g(L[I],b,E,v,y)}function R(T){T.target.removeEventListener("dispose",R);for(let E in f){let v=f[E],y=T.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var Xy={[Ro]:Po,[Io]:Uo,[Lo]:Fo,[qi]:Do,[Po]:Ro,[Uo]:Io,[Fo]:Lo,[Do]:qi};function Yy(i,e){function t(){let H=!1,Se=new St,ne=null,fe=new St(0,0,0,0);return{setMask:function(Te){ne!==Te&&!H&&(i.colorMask(Te,Te,Te,Te),ne=Te)},setLocked:function(Te){H=Te},setClear:function(Te,we,Ye,bt,Ot){Ot===!0&&(Te*=bt,we*=bt,Ye*=bt),Se.set(Te,we,Ye,bt),fe.equals(Se)===!1&&(i.clearColor(Te,we,Ye,bt),fe.copy(Se))},reset:function(){H=!1,ne=null,fe.set(-1,0,0,0)}}}function n(){let H=!1,Se=!1,ne=null,fe=null,Te=null;return{setReversed:function(we){if(Se!==we){let Ye=e.get("EXT_clip_control");Se?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let bt=Te;Te=null,this.setClear(bt)}Se=we},getReversed:function(){return Se},setTest:function(we){we?N(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(we){ne!==we&&!H&&(i.depthMask(we),ne=we)},setFunc:function(we){if(Se&&(we=Xy[we]),fe!==we){switch(we){case Ro:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=we}},setLocked:function(we){H=we},setClear:function(we){Te!==we&&(Se&&(we=1-we),i.clearDepth(we),Te=we)},reset:function(){H=!1,ne=null,fe=null,Te=null,Se=!1}}}function r(){let H=!1,Se=null,ne=null,fe=null,Te=null,we=null,Ye=null,bt=null,Ot=null;return{setTest:function(ct){H||(ct?N(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(ct){Se!==ct&&!H&&(i.stencilMask(ct),Se=ct)},setFunc:function(ct,In,Qn){(ne!==ct||fe!==In||Te!==Qn)&&(i.stencilFunc(ct,In,Qn),ne=ct,fe=In,Te=Qn)},setOp:function(ct,In,Qn){(we!==ct||Ye!==In||bt!==Qn)&&(i.stencilOp(ct,In,Qn),we=ct,Ye=In,bt=Qn)},setLocked:function(ct){H=ct},setClear:function(ct){Ot!==ct&&(i.clearStencil(ct),Ot=ct)},reset:function(){H=!1,Se=null,ne=null,fe=null,Te=null,we=null,Ye=null,bt=null,Ot=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,f=new WeakMap,c={},u={},h=new WeakMap,m=[],x=null,_=!1,d=null,p=null,M=null,S=null,g=null,R=null,T=null,b=new Ge(0,0,0),E=0,v=!1,y=null,A=null,L=null,I=null,D=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,O=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=O>=2);let q=null,Q={},j=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),ue=new St().fromArray(j),Z=new St().fromArray(oe);function G(H,Se,ne,fe){let Te=new Uint8Array(4),we=i.createTexture();i.bindTexture(H,we),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ne;Ye++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Se+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return we}let le={};le[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),N(i.DEPTH_TEST),a.setFunc(qi),xe(!1),_e(Gf),N(i.CULL_FACE),U(ui);function N(H){c[H]!==!0&&(i.enable(H),c[H]=!0)}function Y(H){c[H]!==!1&&(i.disable(H),c[H]=!1)}function ae(H,Se){return u[H]!==Se?(i.bindFramebuffer(H,Se),u[H]=Se,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Se),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function ce(H,Se){let ne=m,fe=!1;if(H){ne=h.get(Se),ne===void 0&&(ne=[],h.set(Se,ne));let Te=H.textures;if(ne.length!==Te.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Ye=Te.length;we<Ye;we++)ne[we]=i.COLOR_ATTACHMENT0+we;ne.length=Te.length,fe=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ne)}function re(H){return x!==H?(i.useProgram(H),x=H,!0):!1}let K={[Ai]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};K[Uh]=i.MIN,K[Fh]=i.MAX;let ee={[Nh]:i.ZERO,[Bh]:i.ONE,[Oh]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[Hh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[kh]:i.ONE_MINUS_SRC_COLOR,[Qa]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[Xh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function U(H,Se,ne,fe,Te,we,Ye,bt,Ot,ct){if(H===ui){_===!0&&(Y(i.BLEND),_=!1);return}if(_===!1&&(N(i.BLEND),_=!0),H!==Ih){if(H!==d||ct!==v){if((p!==Ai||g!==Ai)&&(i.blendEquation(i.FUNC_ADD),p=Ai,g=Ai),ct)switch(H){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qf:i.blendFunc(i.ONE,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,S=null,R=null,T=null,b.set(0,0,0),E=0,d=H,v=ct}return}Te=Te||Se,we=we||ne,Ye=Ye||fe,(Se!==p||Te!==g)&&(i.blendEquationSeparate(K[Se],K[Te]),p=Se,g=Te),(ne!==M||fe!==S||we!==R||Ye!==T)&&(i.blendFuncSeparate(ee[ne],ee[fe],ee[we],ee[Ye]),M=ne,S=fe,R=we,T=Ye),(bt.equals(b)===!1||Ot!==E)&&(i.blendColor(bt.r,bt.g,bt.b,Ot),b.copy(bt),E=Ot),d=H,v=!1}function Ce(H,Se){H.side===ft?Y(i.CULL_FACE):N(i.CULL_FACE);let ne=H.side===Nt;Se&&(ne=!ne),xe(ne),H.blending===Wi&&H.transparent===!1?U(ui):U(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);let fe=H.stencilWrite;o.setTest(fe),fe&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(H){y!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),y=H)}function _e(H){H!==Ch?(N(i.CULL_FACE),H!==A&&(H===Gf?i.cullFace(i.BACK):H===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),A=H}function de(H){H!==L&&(F&&i.lineWidth(H),L=H)}function Ve(H,Se,ne){H?(N(i.POLYGON_OFFSET_FILL),(I!==Se||D!==ne)&&(i.polygonOffset(Se,ne),I=Se,D=ne)):Y(i.POLYGON_OFFSET_FILL)}function me(H){H?N(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function C(H){H===void 0&&(H=i.TEXTURE0+k-1),q!==H&&(i.activeTexture(H),q=H)}function w(H,Se,ne){ne===void 0&&(q===null?ne=i.TEXTURE0+k-1:ne=q);let fe=Q[ne];fe===void 0&&(fe={type:void 0,texture:void 0},Q[ne]=fe),(fe.type!==H||fe.texture!==Se)&&(q!==ne&&(i.activeTexture(ne),q=ne),i.bindTexture(H,Se||le[H]),fe.type=H,fe.texture=Se)}function V(){let H=Q[q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ie(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ge(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(H){ue.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),ue.copy(H))}function Pe(H){Z.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Z.copy(H))}function je(H,Se){let ne=f.get(Se);ne===void 0&&(ne=new WeakMap,f.set(Se,ne));let fe=ne.get(H);fe===void 0&&(fe=i.getUniformBlockIndex(Se,H.name),ne.set(H,fe))}function Ze(H,Se){let fe=f.get(Se).get(H);l.get(Se)!==fe&&(i.uniformBlockBinding(Se,fe,H.__bindingPointIndex),l.set(Se,fe))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},q=null,Q={},u={},h=new WeakMap,m=[],x=null,_=!1,d=null,p=null,M=null,S=null,g=null,R=null,T=null,b=new Ge(0,0,0),E=0,v=!1,y=null,A=null,L=null,I=null,D=null,ue.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:N,disable:Y,bindFramebuffer:ae,drawBuffers:ce,useProgram:re,setBlending:U,setMaterial:Ce,setFlipSided:xe,setCullFace:_e,setLineWidth:de,setPolygonOffset:Ve,setScissorTest:me,activeTexture:C,bindTexture:w,unbindTexture:V,compressedTexImage2D:ie,compressedTexImage3D:se,texImage2D:Re,texImage3D:Ne,updateUBOMapping:je,uniformBlockBinding:Ze,texStorage2D:Qe,texStorage3D:pe,texSubImage2D:te,texSubImage3D:ge,compressedTexSubImage2D:ve,compressedTexSubImage3D:Me,scissor:ke,viewport:Pe,reset:pt}}function Zy(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ae,c=new WeakMap,u,h=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,w){return m?new OffscreenCanvas(C,w):ws("canvas")}function _(C,w,V){let ie=1,se=me(C);if((se.width>V||se.height>V)&&(ie=V/Math.max(se.width,se.height)),ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let te=Math.floor(ie*se.width),ge=Math.floor(ie*se.height);u===void 0&&(u=x(te,ge));let ve=w?x(te,ge):u;return ve.width=te,ve.height=ge,ve.getContext("2d").drawImage(C,0,0,te,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+te+"x"+ge+")."),ve}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function d(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,w,V,ie,se=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=w;if(w===i.RED&&(V===i.FLOAT&&(te=i.R32F),V===i.HALF_FLOAT&&(te=i.R16F),V===i.UNSIGNED_BYTE&&(te=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.R8UI),V===i.UNSIGNED_SHORT&&(te=i.R16UI),V===i.UNSIGNED_INT&&(te=i.R32UI),V===i.BYTE&&(te=i.R8I),V===i.SHORT&&(te=i.R16I),V===i.INT&&(te=i.R32I)),w===i.RG&&(V===i.FLOAT&&(te=i.RG32F),V===i.HALF_FLOAT&&(te=i.RG16F),V===i.UNSIGNED_BYTE&&(te=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RG8UI),V===i.UNSIGNED_SHORT&&(te=i.RG16UI),V===i.UNSIGNED_INT&&(te=i.RG32UI),V===i.BYTE&&(te=i.RG8I),V===i.SHORT&&(te=i.RG16I),V===i.INT&&(te=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGB8UI),V===i.UNSIGNED_SHORT&&(te=i.RGB16UI),V===i.UNSIGNED_INT&&(te=i.RGB32UI),V===i.BYTE&&(te=i.RGB8I),V===i.SHORT&&(te=i.RGB16I),V===i.INT&&(te=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),V===i.UNSIGNED_INT&&(te=i.RGBA32UI),V===i.BYTE&&(te=i.RGBA8I),V===i.SHORT&&(te=i.RGBA16I),V===i.INT&&(te=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),w===i.RGBA){let ge=se?Ss:tt.getTransfer(ie);V===i.FLOAT&&(te=i.RGBA32F),V===i.HALF_FLOAT&&(te=i.RGBA16F),V===i.UNSIGNED_BYTE&&(te=ge===ut?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(C,w){let V;return C?w===null||w===Pi||w===ir?V=i.DEPTH24_STENCIL8:w===On?V=i.DEPTH32F_STENCIL8:w===Fr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pi||w===ir?V=i.DEPTH_COMPONENT24:w===On?V=i.DEPTH_COMPONENT32F:w===Fr&&(V=i.DEPTH_COMPONENT16),V}function R(C,w){return d(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ht&&C.minFilter!==Zt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function T(C){let w=C.target;w.removeEventListener("dispose",T),E(w),w.isVideoTexture&&c.delete(w)}function b(C){let w=C.target;w.removeEventListener("dispose",b),y(w)}function E(C){let w=n.get(C);if(w.__webglInit===void 0)return;let V=C.source,ie=h.get(V);if(ie){let se=ie[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&v(C),Object.keys(ie).length===0&&h.delete(V)}n.remove(C)}function v(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let V=C.source,ie=h.get(V);delete ie[w.__cacheKey],a.memory.textures--}function y(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let se=0;se<w.__webglFramebuffer[ie].length;se++)i.deleteFramebuffer(w.__webglFramebuffer[ie][se]);else i.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)i.deleteFramebuffer(w.__webglFramebuffer[ie]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=C.textures;for(let ie=0,se=V.length;ie<se;ie++){let te=n.get(V[ie]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(V[ie])}n.remove(C)}let A=0;function L(){A=0}function I(){let C=A;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),A+=1,C}function D(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function k(C,w){let V=n.get(C);if(C.isVideoTexture&&de(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){let ie=C.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,C,w);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function F(C,w){let V=n.get(C);if(C.version>0&&V.__version!==C.version){Z(V,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function O(C,w){let V=n.get(C);if(C.version>0&&V.__version!==C.version){Z(V,C,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function B(C,w){let V=n.get(C);if(C.version>0&&V.__version!==C.version){G(V,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let q={[Lr]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},Q={[Ht]:i.NEAREST,[rd]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},j={[ld]:i.NEVER,[pd]:i.ALWAYS,[fd]:i.LESS,[rc]:i.LEQUAL,[cd]:i.EQUAL,[dd]:i.GEQUAL,[ud]:i.GREATER,[hd]:i.NOTEQUAL};function oe(C,w){if(w.type===On&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Zt||w.magFilter===ko||w.magFilter===Ks||w.magFilter===Xn||w.minFilter===Zt||w.minFilter===ko||w.minFilter===Ks||w.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,q[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,q[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,q[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Q[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Q[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ht||w.minFilter!==Ks&&w.minFilter!==Xn||w.type===On&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ue(C,w){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",T));let ie=w.source,se=h.get(ie);se===void 0&&(se={},h.set(ie,se));let te=D(w);if(te!==C.__cacheKey){se[te]===void 0&&(se[te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),se[te].usedTimes++;let ge=se[C.__cacheKey];ge!==void 0&&(se[C.__cacheKey].usedTimes--,ge.usedTimes===0&&v(w)),C.__cacheKey=te,C.__webglTexture=se[te].texture}return V}function Z(C,w,V){let ie=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=i.TEXTURE_3D);let se=ue(C,w),te=w.source;t.bindTexture(ie,C.__webglTexture,i.TEXTURE0+V);let ge=n.get(te);if(te.version!==ge.__version||se===!0){t.activeTexture(i.TEXTURE0+V);let ve=tt.getPrimaries(tt.workingColorSpace),Me=w.colorSpace===kn?null:tt.getPrimaries(w.colorSpace),Qe=w.colorSpace===kn||ve===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let pe=_(w.image,!1,r.maxTextureSize);pe=Ve(w,pe);let Re=s.convert(w.format,w.colorSpace),Ne=s.convert(w.type),ke=S(w.internalFormat,Re,Ne,w.colorSpace,w.isVideoTexture);oe(ie,w);let Pe,je=w.mipmaps,Ze=w.isVideoTexture!==!0,pt=ge.__version===void 0||se===!0,H=te.dataReady,Se=R(w,pe);if(w.isDepthTexture)ke=g(w.format===Xi,w.type),pt&&(Ze?t.texStorage2D(i.TEXTURE_2D,1,ke,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,ke,pe.width,pe.height,0,Re,Ne,null));else if(w.isDataTexture)if(je.length>0){Ze&&pt&&t.texStorage2D(i.TEXTURE_2D,Se,ke,je[0].width,je[0].height);for(let ne=0,fe=je.length;ne<fe;ne++)Pe=je[ne],Ze?H&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Pe.width,Pe.height,Re,Ne,Pe.data):t.texImage2D(i.TEXTURE_2D,ne,ke,Pe.width,Pe.height,0,Re,Ne,Pe.data);w.generateMipmaps=!1}else Ze?(pt&&t.texStorage2D(i.TEXTURE_2D,Se,ke,pe.width,pe.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe.width,pe.height,Re,Ne,pe.data)):t.texImage2D(i.TEXTURE_2D,0,ke,pe.width,pe.height,0,Re,Ne,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ze&&pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ke,je[0].width,je[0].height,pe.depth);for(let ne=0,fe=je.length;ne<fe;ne++)if(Pe=je[ne],w.format!==Sn)if(Re!==null)if(Ze){if(H)if(w.layerUpdates.size>0){let Te=uc(Pe.width,Pe.height,w.format,w.type);for(let we of w.layerUpdates){let Ye=Pe.data.subarray(we*Te/Pe.data.BYTES_PER_ELEMENT,(we+1)*Te/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,we,Pe.width,Pe.height,1,Re,Ye)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Pe.width,Pe.height,pe.depth,Re,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,ke,Pe.width,Pe.height,pe.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Pe.width,Pe.height,pe.depth,Re,Ne,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,ke,Pe.width,Pe.height,pe.depth,0,Re,Ne,Pe.data)}else{Ze&&pt&&t.texStorage2D(i.TEXTURE_2D,Se,ke,je[0].width,je[0].height);for(let ne=0,fe=je.length;ne<fe;ne++)Pe=je[ne],w.format!==Sn?Re!==null?Ze?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Pe.width,Pe.height,Re,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,ke,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?H&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Pe.width,Pe.height,Re,Ne,Pe.data):t.texImage2D(i.TEXTURE_2D,ne,ke,Pe.width,Pe.height,0,Re,Ne,Pe.data)}else if(w.isDataArrayTexture)if(Ze){if(pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ke,pe.width,pe.height,pe.depth),H)if(w.layerUpdates.size>0){let ne=uc(pe.width,pe.height,w.format,w.type);for(let fe of w.layerUpdates){let Te=pe.data.subarray(fe*ne/pe.data.BYTES_PER_ELEMENT,(fe+1)*ne/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,pe.width,pe.height,1,Re,Ne,Te)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Re,Ne,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,pe.width,pe.height,pe.depth,0,Re,Ne,pe.data);else if(w.isData3DTexture)Ze?(pt&&t.texStorage3D(i.TEXTURE_3D,Se,ke,pe.width,pe.height,pe.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Re,Ne,pe.data)):t.texImage3D(i.TEXTURE_3D,0,ke,pe.width,pe.height,pe.depth,0,Re,Ne,pe.data);else if(w.isFramebufferTexture){if(pt)if(Ze)t.texStorage2D(i.TEXTURE_2D,Se,ke,pe.width,pe.height);else{let ne=pe.width,fe=pe.height;for(let Te=0;Te<Se;Te++)t.texImage2D(i.TEXTURE_2D,Te,ke,ne,fe,0,Re,Ne,null),ne>>=1,fe>>=1}}else if(je.length>0){if(Ze&&pt){let ne=me(je[0]);t.texStorage2D(i.TEXTURE_2D,Se,ke,ne.width,ne.height)}for(let ne=0,fe=je.length;ne<fe;ne++)Pe=je[ne],Ze?H&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Re,Ne,Pe):t.texImage2D(i.TEXTURE_2D,ne,ke,Re,Ne,Pe);w.generateMipmaps=!1}else if(Ze){if(pt){let ne=me(pe);t.texStorage2D(i.TEXTURE_2D,Se,ke,ne.width,ne.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ne,pe)}else t.texImage2D(i.TEXTURE_2D,0,ke,Re,Ne,pe);d(w)&&p(ie),ge.__version=te.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function G(C,w,V){if(w.image.length!==6)return;let ie=ue(C,w),se=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let te=n.get(se);if(se.version!==te.__version||ie===!0){t.activeTexture(i.TEXTURE0+V);let ge=tt.getPrimaries(tt.workingColorSpace),ve=w.colorSpace===kn?null:tt.getPrimaries(w.colorSpace),Me=w.colorSpace===kn||ge===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Qe=w.isCompressedTexture||w.image[0].isCompressedTexture,pe=w.image[0]&&w.image[0].isDataTexture,Re=[];for(let fe=0;fe<6;fe++)!Qe&&!pe?Re[fe]=_(w.image[fe],!0,r.maxCubemapSize):Re[fe]=pe?w.image[fe].image:w.image[fe],Re[fe]=Ve(w,Re[fe]);let Ne=Re[0],ke=s.convert(w.format,w.colorSpace),Pe=s.convert(w.type),je=S(w.internalFormat,ke,Pe,w.colorSpace),Ze=w.isVideoTexture!==!0,pt=te.__version===void 0||ie===!0,H=se.dataReady,Se=R(w,Ne);oe(i.TEXTURE_CUBE_MAP,w);let ne;if(Qe){Ze&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,je,Ne.width,Ne.height);for(let fe=0;fe<6;fe++){ne=Re[fe].mipmaps;for(let Te=0;Te<ne.length;Te++){let we=ne[Te];w.format!==Sn?ke!==null?Ze?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te,0,0,we.width,we.height,ke,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te,je,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te,0,0,we.width,we.height,ke,Pe,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te,je,we.width,we.height,0,ke,Pe,we.data)}}}else{if(ne=w.mipmaps,Ze&&pt){ne.length>0&&Se++;let fe=me(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,je,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(pe){Ze?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Re[fe].width,Re[fe].height,ke,Pe,Re[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,je,Re[fe].width,Re[fe].height,0,ke,Pe,Re[fe].data);for(let Te=0;Te<ne.length;Te++){let Ye=ne[Te].image[fe].image;Ze?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te+1,0,0,Ye.width,Ye.height,ke,Pe,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te+1,je,Ye.width,Ye.height,0,ke,Pe,Ye.data)}}else{Ze?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ke,Pe,Re[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,je,ke,Pe,Re[fe]);for(let Te=0;Te<ne.length;Te++){let we=ne[Te];Ze?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te+1,0,0,ke,Pe,we.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Te+1,je,ke,Pe,we.image[fe])}}}d(w)&&p(i.TEXTURE_CUBE_MAP),te.__version=se.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function le(C,w,V,ie,se,te){let ge=s.convert(V.format,V.colorSpace),ve=s.convert(V.type),Me=S(V.internalFormat,ge,ve,V.colorSpace),Qe=n.get(w),pe=n.get(V);if(pe.__renderTarget=w,!Qe.__hasExternalTextures){let Re=Math.max(1,w.width>>te),Ne=Math.max(1,w.height>>te);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,te,Me,Re,Ne,w.depth,0,ge,ve,null):t.texImage2D(se,te,Me,Re,Ne,0,ge,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),_e(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,se,pe.__webglTexture,0,xe(w)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,se,pe.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function N(C,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let ie=w.depthTexture,se=ie&&ie.isDepthTexture?ie.type:null,te=g(w.stencilBuffer,se),ge=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=xe(w);_e(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,te,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,C)}else{let ie=w.textures;for(let se=0;se<ie.length;se++){let te=ie[se],ge=s.convert(te.format,te.colorSpace),ve=s.convert(te.type),Me=S(te.internalFormat,ge,ve,te.colorSpace),Qe=xe(w);V&&_e(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Me,w.width,w.height):_e(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,Me,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Me,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(w.depthTexture);ie.__renderTarget=w,(!ie.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);let se=ie.__webglTexture,te=xe(w);if(w.depthTexture.format===Gi)_e(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(w.depthTexture.format===Xi)_e(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ae(C){let w=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ie=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",se)};ie.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=ie}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Y(w.__webglFramebuffer,C)}else if(V){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=i.createRenderbuffer(),N(w.__webglDepthbuffer[ie],C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,te)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),N(w.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,w,V){let ie=n.get(C);w!==void 0&&le(ie.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ae(C)}function re(C){let w=C.texture,V=n.get(C),ie=n.get(w);C.addEventListener("dispose",b);let se=C.textures,te=C.isWebGLCubeRenderTarget===!0,ge=se.length>1;if(ge||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=w.version,a.memory.textures++),te){V.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ve]=[];for(let Me=0;Me<w.mipmaps.length;Me++)V.__webglFramebuffer[ve][Me]=i.createFramebuffer()}else V.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)V.__webglFramebuffer[ve]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ve=0,Me=se.length;ve<Me;ve++){let Qe=n.get(se[ve]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&_e(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ve=0;ve<se.length;ve++){let Me=se[ve];V.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ve]);let Qe=s.convert(Me.format,Me.colorSpace),pe=s.convert(Me.type),Re=S(Me.internalFormat,Qe,pe,Me.colorSpace,C.isXRRenderTarget===!0),Ne=xe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Re,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,V.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),N(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),oe(i.TEXTURE_CUBE_MAP,w);for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)le(V.__webglFramebuffer[ve][Me],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Me);else le(V.__webglFramebuffer[ve],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);d(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let ve=0,Me=se.length;ve<Me;ve++){let Qe=se[ve],pe=n.get(Qe);t.bindTexture(i.TEXTURE_2D,pe.__webglTexture),oe(i.TEXTURE_2D,Qe),le(V.__webglFramebuffer,C,Qe,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),d(Qe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ie.__webglTexture),oe(ve,w),w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)le(V.__webglFramebuffer[Me],C,w,i.COLOR_ATTACHMENT0,ve,Me);else le(V.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ve,0);d(w)&&p(ve),t.unbindTexture()}C.depthBuffer&&ae(C)}function K(C){let w=C.textures;for(let V=0,ie=w.length;V<ie;V++){let se=w[V];if(d(se)){let te=M(C),ge=n.get(se).__webglTexture;t.bindTexture(te,ge),p(te),t.unbindTexture()}}}let ee=[],U=[];function Ce(C){if(C.samples>0){if(_e(C)===!1){let w=C.textures,V=C.width,ie=C.height,se=i.COLOR_BUFFER_BIT,te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(C),ve=w.length>1;if(ve)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Me]);let Qe=n.get(w[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,V,ie,0,0,V,ie,se,i.NEAREST),l===!0&&(ee.length=0,U.length=0,ee.push(i.COLOR_ATTACHMENT0+Me),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ee.push(te),U.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Me]);let Qe=n.get(w[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function xe(C){return Math.min(r.maxSamples,C.samples)}function _e(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function de(C){let w=a.render.frame;c.get(C)!==w&&(c.set(C,w),C.update())}function Ve(C,w){let V=C.colorSpace,ie=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Yi&&V!==kn&&(tt.getTransfer(V)===ut?(ie!==Sn||se!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function me(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(f.width=C.naturalWidth||C.width,f.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(f.width=C.displayWidth,f.height=C.displayHeight):(f.width=C.width,f.height=C.height),f}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=F,this.setTexture3D=O,this.setTextureCube=B,this.rebindTextures=ce,this.setupRenderTarget=re,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=le,this.useMultisampledRTT=_e}function Jy(i,e){function t(n,r=kn){let s,a=tt.getTransfer(r);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return i.BYTE;if(n===Kf)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===zo)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Nr)return i.HALF_FLOAT;if(n===jf)return i.ALPHA;if(n===Qf)return i.RGB;if(n===Sn)return i.RGBA;if(n===ec)return i.LUMINANCE;if(n===tc)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===di)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===nc)return i.RG;if(n===Wo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===$s||n===js||n===Qs||n===ea)if(a===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$s)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$s)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===js)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===Yo||n===Zo||n===Jo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===$o||n===jo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ko||n===$o)return a===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jo)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qo||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===fl||n===cl||n===ul||n===hl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qo)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===dl||n===pl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ta)return a===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===ml||n===xl||n===gl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ta)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ky={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){a=!0;for(let _ of e.hand.values()){let d=t.getJointPose(_,n),p=this._getHandJoint(f,_);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let c=f.joints["index-finger-tip"],u=f.joints["thumb-tip"],h=c.position.distanceTo(u.position),m=.02,x=.005;f.inputState.pinching&&h>m+x?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&h<=m-x&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ky)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),f!==null&&(f.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$y=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jy=`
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

}`,wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Jt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:$y,fragmentShader:jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends ai{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,f=null,c=null,u=null,h=null,m=null,x=null,_=new wc,d=t.getContextAttributes(),p=null,M=null,S=[],g=[],R=new Ae,T=null,b=new Vt;b.viewport=new St;let E=new Vt;E.viewport=new St;let v=[b,E],y=new Co,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let G=S[Z];return G===void 0&&(G=new ia,S[Z]=G),G.getTargetRaySpace()},this.getControllerGrip=function(Z){let G=S[Z];return G===void 0&&(G=new ia,S[Z]=G),G.getGripSpace()},this.getHand=function(Z){let G=S[Z];return G===void 0&&(G=new ia,S[Z]=G),G.getHandSpace()};function I(Z){let G=g.indexOf(Z.inputSource);if(G===-1)return;let le=S[G];le!==void 0&&(le.update(Z.inputSource,Z.frame,f||a),le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",k);for(let Z=0;Z<S.length;Z++){let G=g[Z];G!==null&&(g[Z]=null,S[Z].disconnect(G))}A=null,L=null,_.reset(),e.setRenderTarget(p),m=null,h=null,u=null,r=null,M=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||a},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",D),r.addEventListener("inputsourceschange",k),d.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let le=null,N=null,Y=null;d.depth&&(Y=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=d.stencil?Xi:Gi,N=d.stencil?ir:Pi);let ae={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};u=new XRWebGLBinding(r,t),h=u.createProjectionLayer(ae),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Wn(h.textureWidth,h.textureHeight,{format:Sn,type:Yn,depthTexture:new Ds(h.textureWidth,h.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{let le={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Wn(m.framebufferWidth,m.framebufferHeight,{format:Sn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),f=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(Z){for(let G=0;G<Z.removed.length;G++){let le=Z.removed[G],N=g.indexOf(le);N>=0&&(g[N]=null,S[N].disconnect(le))}for(let G=0;G<Z.added.length;G++){let le=Z.added[G],N=g.indexOf(le);if(N===-1){for(let ae=0;ae<S.length;ae++)if(ae>=g.length){g.push(le),N=ae;break}else if(g[ae]===null){g[ae]=le,N=ae;break}if(N===-1)break}let Y=S[N];Y&&Y.connect(le)}}let F=new z,O=new z;function B(Z,G,le){F.setFromMatrixPosition(G.matrixWorld),O.setFromMatrixPosition(le.matrixWorld);let N=F.distanceTo(O),Y=G.projectionMatrix.elements,ae=le.projectionMatrix.elements,ce=Y[14]/(Y[10]-1),re=Y[14]/(Y[10]+1),K=(Y[9]+1)/Y[5],ee=(Y[9]-1)/Y[5],U=(Y[8]-1)/Y[0],Ce=(ae[8]+1)/ae[0],xe=ce*U,_e=ce*Ce,de=N/(-U+Ce),Ve=de*-U;if(G.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ve),Z.translateZ(de),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Y[10]===-1)Z.projectionMatrix.copy(G.projectionMatrix),Z.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let me=ce+de,C=re+de,w=xe-Ve,V=_e+(N-Ve),ie=K*re/C*me,se=ee*re/C*me;Z.projectionMatrix.makePerspective(w,V,ie,se,me,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function q(Z,G){G===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(G.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let G=Z.near,le=Z.far;_.texture!==null&&(_.depthNear>0&&(G=_.depthNear),_.depthFar>0&&(le=_.depthFar)),y.near=E.near=b.near=G,y.far=E.far=b.far=le,(A!==y.near||L!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,L=y.far),b.layers.mask=Z.layers.mask|2,E.layers.mask=Z.layers.mask|4,y.layers.mask=b.layers.mask|E.layers.mask;let N=Z.parent,Y=y.cameras;q(y,N);for(let ae=0;ae<Y.length;ae++)q(Y[ae],N);Y.length===2?B(y,b,E):y.projectionMatrix.copy(b.projectionMatrix),Q(Z,y,N)};function Q(Z,G,le){le===null?Z.matrix.copy(G.matrixWorld):(Z.matrix.copy(le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(G.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(G.projectionMatrix),Z.projectionMatrixInverse.copy(G.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=no*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let j=null;function oe(Z,G){if(c=G.getViewerPose(f||a),x=G,c!==null){let le=c.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let N=!1;le.length!==y.cameras.length&&(y.cameras.length=0,N=!0);for(let ae=0;ae<le.length;ae++){let ce=le[ae],re=null;if(m!==null)re=m.getViewport(ce);else{let ee=u.getViewSubImage(h,ce);re=ee.viewport,ae===0&&(e.setRenderTargetTextures(M,ee.colorTexture,h.ignoreDepthValues?void 0:ee.depthStencilTexture),e.setRenderTarget(M))}let K=v[ae];K===void 0&&(K=new Vt,K.layers.enable(ae),K.viewport=new St,v[ae]=K),K.matrix.fromArray(ce.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ce.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(re.x,re.y,re.width,re.height),ae===0&&(y.matrix.copy(K.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),N===!0&&y.cameras.push(K)}let Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")){let ae=u.getDepthInformation(le[0]);ae&&ae.isValid&&ae.texture&&_.init(e,ae,r.renderState)}}for(let le=0;le<S.length;le++){let N=g[le],Y=S[le];N!==null&&Y!==void 0&&Y.update(N,G,f||a)}j&&j(Z,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}let ue=new Zd;ue.setAnimationLoop(oe),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},or=new gn,Qy=new mt;function e1(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,oc(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,M,S,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(d,p):p.isMeshToonMaterial?(s(d,p),u(d,p)):p.isMeshPhongMaterial?(s(d,p),c(d,p)):p.isMeshStandardMaterial?(s(d,p),h(d,p),p.isMeshPhysicalMaterial&&m(d,p,g)):p.isMeshMatcapMaterial?(s(d,p),x(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),_(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,M,S):p.isSpriteMaterial?f(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Nt&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Nt&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,g=M.envMapRotation;S&&(d.envMap.value=S,or.copy(g),or.x*=-1,or.y*=-1,or.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),d.envMapRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(or)),d.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,M,S){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*M,d.scale.value=S*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function f(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function u(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function h(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,M){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nt&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,p){p.matcap&&(d.matcap.value=p.matcap)}function _(d,p){let M=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function t1(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let g=S.program;n.uniformBlockBinding(M,g)}function f(M,S){let g=r[M.id];g===void 0&&(x(M),g=c(M),r[M.id]=g,M.addEventListener("dispose",d));let R=S.program;n.updateUBOMapping(M,R);let T=e.render.frame;s[M.id]!==T&&(h(M),s[M.id]=T)}function c(M){let S=u();M.__bindingPointIndex=S;let g=i.createBuffer(),R=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,g),g}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let S=r[M.id],g=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,b=g.length;T<b;T++){let E=Array.isArray(g[T])?g[T]:[g[T]];for(let v=0,y=E.length;v<y;v++){let A=E[v];if(m(A,T,v,R)===!0){let L=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],D=0;for(let k=0;k<I.length;k++){let F=I[k],O=_(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,L+D,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,D),D+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,S,g,R){let T=M.value,b=S+"_"+g;if(R[b]===void 0)return typeof T=="number"||typeof T=="boolean"?R[b]=T:R[b]=T.clone(),!0;{let E=R[b];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return R[b]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function x(M){let S=M.uniforms,g=0,R=16;for(let b=0,E=S.length;b<E;b++){let v=Array.isArray(S[b])?S[b]:[S[b]];for(let y=0,A=v.length;y<A;y++){let L=v[y],I=Array.isArray(L.value)?L.value:[L.value];for(let D=0,k=I.length;D<k;D++){let F=I[D],O=_(F),B=g%R,q=B%O.boundary,Q=B+q;g+=q,Q!==0&&R-Q<O.storage&&(g+=R-Q),L.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=g,g+=O.storage}}}let T=g%R;return T>0&&(g+=R-T),M.__size=g,M.__cache={},this}function _(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function d(M){let S=M.target;S.removeEventListener("dispose",d);let g=a.indexOf(S.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:f,dispose:p}}var wl=class{constructor(e={}){let{canvas:t=md(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=new Uint32Array(4),_=new Int32Array(4),d=null,p=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=hi,this.toneMappingExposure=1;let g=this,R=!1,T=0,b=0,E=null,v=-1,y=null,A=new St,L=new St,I=null,D=new Ge(0),k=0,F=t.width,O=t.height,B=1,q=null,Q=null,j=new St(0,0,F,O),oe=new St(0,0,F,O),ue=!1,Z=new Dr,G=!1,le=!1;this.transmissionResolutionScale=1;let N=new mt,Y=new mt,ae=new z,ce=new St,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function ee(){return E===null?B:1}let U=n;function Ce(P,W){return t.getContext(P,W)}try{let P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",we,!1),U===null){let W="webgl2";if(U=Ce(W,P),U===null)throw Ce(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let xe,_e,de,Ve,me,C,w,V,ie,se,te,ge,ve,Me,Qe,pe,Re,Ne,ke,Pe,je,Ze,pt,H;function Se(){xe=new vv(U),xe.init(),Ze=new Jy(U,xe),_e=new hv(U,xe,e,Ze),de=new Yy(U,xe),_e.reverseDepthBuffer&&h&&de.buffers.depth.setReversed(!0),Ve=new Mv(U),me=new Uy,C=new Zy(U,xe,de,me,_e,Ze,Ve),w=new pv(g),V=new gv(g),ie=new Cx(U),pt=new cv(U,ie),se=new yv(U,ie,Ve,pt),te=new bv(U,se,ie,Ve),ke=new Sv(U,_e,C),pe=new dv(me),ge=new Dy(g,w,V,xe,_e,pt,pe),ve=new e1(g,me),Me=new Ny,Qe=new Hy(xe),Ne=new fv(g,w,V,de,te,m,l),Re=new qy(g,te,_e),H=new t1(U,Ve,_e,de),Pe=new uv(U,xe,Ve),je=new _v(U,xe,Ve),Ve.programs=ge.programs,g.capabilities=_e,g.extensions=xe,g.properties=me,g.renderLists=Me,g.shadowMap=Re,g.state=de,g.info=Ve}Se();let ne=new Tc(g,U);this.xr=ne,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=xe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=xe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(F,O,!1))},this.getSize=function(P){return P.set(F,O)},this.setSize=function(P,W,J=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,O=W,t.width=Math.floor(P*B),t.height=Math.floor(W*B),J===!0&&(t.style.width=P+"px",t.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(F*B,O*B).floor()},this.setDrawingBufferSize=function(P,W,J){F=P,O=W,B=J,t.width=Math.floor(P*J),t.height=Math.floor(W*J),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(j)},this.setViewport=function(P,W,J,$){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,W,J,$),de.viewport(A.copy(j).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(oe)},this.setScissor=function(P,W,J,$){P.isVector4?oe.set(P.x,P.y,P.z,P.w):oe.set(P,W,J,$),de.scissor(L.copy(oe).multiplyScalar(B).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(P){de.setScissorTest(ue=P)},this.setOpaqueSort=function(P){q=P},this.setTransparentSort=function(P){Q=P},this.getClearColor=function(P){return P.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(P=!0,W=!0,J=!0){let $=0;if(P){let X=!1;if(E!==null){let he=E.texture.format;X=he===qo||he===Wo||he===Go}if(X){let he=E.texture.type,be=he===Yn||he===Pi||he===Fr||he===ir||he===Vo||he===Ho,Ee=Ne.getClearColor(),Ie=Ne.getClearAlpha(),ze=Ee.r,He=Ee.g,De=Ee.b;be?(x[0]=ze,x[1]=He,x[2]=De,x[3]=Ie,U.clearBufferuiv(U.COLOR,0,x)):(_[0]=ze,_[1]=He,_[2]=De,_[3]=Ie,U.clearBufferiv(U.COLOR,0,_))}else $|=U.COLOR_BUFFER_BIT}W&&($|=U.DEPTH_BUFFER_BIT),J&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ne.dispose(),Me.dispose(),Qe.dispose(),me.dispose(),w.dispose(),V.dispose(),te.dispose(),pt.dispose(),H.dispose(),ge.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ju),ne.removeEventListener("sessionend",Ku),Ni.stop()};function fe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let P=Ve.autoReset,W=Re.enabled,J=Re.autoUpdate,$=Re.needsUpdate,X=Re.type;Se(),Ve.autoReset=P,Re.enabled=W,Re.autoUpdate=J,Re.needsUpdate=$,Re.type=X}function we(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ye(P){let W=P.target;W.removeEventListener("dispose",Ye),bt(W)}function bt(P){Ot(P),me.remove(P)}function Ot(P){let W=me.get(P).programs;W!==void 0&&(W.forEach(function(J){ge.releaseProgram(J)}),P.isShaderMaterial&&ge.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,J,$,X,he){W===null&&(W=re);let be=X.isMesh&&X.matrixWorld.determinant()<0,Ee=gm(P,W,J,$,X);de.setMaterial($,be);let Ie=J.index,ze=1;if($.wireframe===!0){if(Ie=se.getWireframeAttribute(J),Ie===void 0)return;ze=2}let He=J.drawRange,De=J.attributes.position,et=He.start*ze,at=(He.start+He.count)*ze;he!==null&&(et=Math.max(et,he.start*ze),at=Math.min(at,(he.start+he.count)*ze)),Ie!==null?(et=Math.max(et,0),at=Math.min(at,Ie.count)):De!=null&&(et=Math.max(et,0),at=Math.min(at,De.count));let Ct=at-et;if(Ct<0||Ct===1/0)return;pt.setup(X,$,Ee,J,Ie);let wt,nt=Pe;if(Ie!==null&&(wt=ie.get(Ie),nt=je,nt.setIndex(wt)),X.isMesh)$.wireframe===!0?(de.setLineWidth($.wireframeLinewidth*ee()),nt.setMode(U.LINES)):nt.setMode(U.TRIANGLES);else if(X.isLine){let Ue=$.linewidth;Ue===void 0&&(Ue=1),de.setLineWidth(Ue*ee()),X.isLineSegments?nt.setMode(U.LINES):X.isLineLoop?nt.setMode(U.LINE_LOOP):nt.setMode(U.LINE_STRIP)}else X.isPoints?nt.setMode(U.POINTS):X.isSprite&&nt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)nt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))nt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ue=X._multiDrawStarts,Ut=X._multiDrawCounts,ot=X._multiDrawCount,Ln=Ie?ie.get(Ie).bytesPerElement:1,mr=me.get($).currentProgram.getUniforms();for(let ln=0;ln<ot;ln++)mr.setValue(U,"_gl_DrawID",ln),nt.render(Ue[ln]/Ln,Ut[ln])}else if(X.isInstancedMesh)nt.renderInstances(et,Ct,X.count);else if(J.isInstancedBufferGeometry){let Ue=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,Ue);nt.renderInstances(et,Ct,Ut)}else nt.render(et,Ct)};function ct(P,W,J){P.transparent===!0&&P.side===ft&&P.forceSinglePass===!1?(P.side=Nt,P.needsUpdate=!0,Ca(P,W,J),P.side=Nn,P.needsUpdate=!0,Ca(P,W,J),P.side=ft):Ca(P,W,J)}this.compile=function(P,W,J=null){J===null&&(J=P),p=Qe.get(J),p.init(W),S.push(p),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),P!==J&&P.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let $=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let he=X.material;if(he)if(Array.isArray(he))for(let be=0;be<he.length;be++){let Ee=he[be];ct(Ee,J,X),$.add(Ee)}else ct(he,J,X),$.add(he)}),S.pop(),p=null,$},this.compileAsync=function(P,W,J=null){let $=this.compile(P,W,J);return new Promise(X=>{function he(){if($.forEach(function(be){me.get(be).currentProgram.isReady()&&$.delete(be)}),$.size===0){X(P);return}setTimeout(he,10)}xe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let In=null;function Qn(P){In&&In(P)}function Ju(){Ni.stop()}function Ku(){Ni.start()}let Ni=new Zd;Ni.setAnimationLoop(Qn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(P){In=P,ne.setAnimationLoop(P),P===null?Ni.stop():Ni.start()},ne.addEventListener("sessionstart",Ju),ne.addEventListener("sessionend",Ku),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(W),W=ne.getCamera()),P.isScene===!0&&P.onBeforeRender(g,P,W,E),p=Qe.get(P,S.length),p.init(W),S.push(p),Y.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z.setFromProjectionMatrix(Y),le=this.localClippingEnabled,G=pe.init(this.clippingPlanes,le),d=Me.get(P,M.length),d.init(),M.push(d),ne.enabled===!0&&ne.isPresenting===!0){let he=g.xr.getDepthSensingMesh();he!==null&&sf(he,W,-1/0,g.sortObjects)}sf(P,W,0,g.sortObjects),d.finish(),g.sortObjects===!0&&d.sort(q,Q),K=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,K&&Ne.addToRenderList(d,P),this.info.render.frame++,G===!0&&pe.beginShadows();let J=p.state.shadowsArray;Re.render(J,P,W),G===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=d.opaque,X=d.transmissive;if(p.setupLights(),W.isArrayCamera){let he=W.cameras;if(X.length>0)for(let be=0,Ee=he.length;be<Ee;be++){let Ie=he[be];ju($,X,P,Ie)}K&&Ne.render(P);for(let be=0,Ee=he.length;be<Ee;be++){let Ie=he[be];$u(d,P,Ie,Ie.viewport)}}else X.length>0&&ju($,X,P,W),K&&Ne.render(P),$u(d,P,W);E!==null&&b===0&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(g,P,W),pt.resetDefaultState(),v=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],G===!0&&pe.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?d=M[M.length-1]:d=null};function sf(P,W,J,$){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){$&&ce.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Y);let be=te.update(P),Ee=P.material;Ee.visible&&d.push(P,be,Ee,J,ce.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){let be=te.update(P),Ee=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ce.copy(P.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ce.copy(be.boundingSphere.center)),ce.applyMatrix4(P.matrixWorld).applyMatrix4(Y)),Array.isArray(Ee)){let Ie=be.groups;for(let ze=0,He=Ie.length;ze<He;ze++){let De=Ie[ze],et=Ee[De.materialIndex];et&&et.visible&&d.push(P,be,et,J,ce.z,De)}}else Ee.visible&&d.push(P,be,Ee,J,ce.z,null)}}let he=P.children;for(let be=0,Ee=he.length;be<Ee;be++)sf(he[be],W,J,$)}function $u(P,W,J,$){let X=P.opaque,he=P.transmissive,be=P.transparent;p.setupLightsView(J),G===!0&&pe.setGlobalState(g.clippingPlanes,J),$&&de.viewport(A.copy($)),X.length>0&&Ea(X,W,J),he.length>0&&Ea(he,W,J),be.length>0&&Ea(be,W,J),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function ju(P,W,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Wn(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Nr:Yn,minFilter:Xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let he=p.state.transmissionRenderTarget[$.id],be=$.viewport||A;he.setSize(be.z*g.transmissionResolutionScale,be.w*g.transmissionResolutionScale);let Ee=g.getRenderTarget();g.setRenderTarget(he),g.getClearColor(D),k=g.getClearAlpha(),k<1&&g.setClearColor(16777215,.5),g.clear(),K&&Ne.render(J);let Ie=g.toneMapping;g.toneMapping=hi;let ze=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),G===!0&&pe.setGlobalState(g.clippingPlanes,$),Ea(P,J,$),C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he),xe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let De=0,et=W.length;De<et;De++){let at=W[De],Ct=at.object,wt=at.geometry,nt=at.material,Ue=at.group;if(nt.side===ft&&Ct.layers.test($.layers)){let Ut=nt.side;nt.side=Nt,nt.needsUpdate=!0,Qu(Ct,J,$,wt,nt,Ue),nt.side=Ut,nt.needsUpdate=!0,He=!0}}He===!0&&(C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he))}g.setRenderTarget(Ee),g.setClearColor(D,k),ze!==void 0&&($.viewport=ze),g.toneMapping=Ie}function Ea(P,W,J){let $=W.isScene===!0?W.overrideMaterial:null;for(let X=0,he=P.length;X<he;X++){let be=P[X],Ee=be.object,Ie=be.geometry,ze=$===null?be.material:$,He=be.group;Ee.layers.test(J.layers)&&Qu(Ee,W,J,Ie,ze,He)}}function Qu(P,W,J,$,X,he){P.onBeforeRender(g,W,J,$,X,he),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(g,W,J,$,P,he),X.transparent===!0&&X.side===ft&&X.forceSinglePass===!1?(X.side=Nt,X.needsUpdate=!0,g.renderBufferDirect(J,W,$,X,P,he),X.side=Nn,X.needsUpdate=!0,g.renderBufferDirect(J,W,$,X,P,he),X.side=ft):g.renderBufferDirect(J,W,$,X,P,he),P.onAfterRender(g,W,J,$,X,he)}function Ca(P,W,J){W.isScene!==!0&&(W=re);let $=me.get(P),X=p.state.lights,he=p.state.shadowsArray,be=X.state.version,Ee=ge.getParameters(P,X.state,he,W,J),Ie=ge.getProgramCacheKey(Ee),ze=$.programs;$.environment=P.isMeshStandardMaterial?W.environment:null,$.fog=W.fog,$.envMap=(P.isMeshStandardMaterial?V:w).get(P.envMap||$.environment),$.envMapRotation=$.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,ze===void 0&&(P.addEventListener("dispose",Ye),ze=new Map,$.programs=ze);let He=ze.get(Ie);if(He!==void 0){if($.currentProgram===He&&$.lightsStateVersion===be)return th(P,Ee),He}else Ee.uniforms=ge.getUniforms(P),P.onBeforeCompile(Ee,g),He=ge.acquireProgram(Ee,Ie),ze.set(Ie,He),$.uniforms=Ee.uniforms;let De=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(De.clippingPlanes=pe.uniform),th(P,Ee),$.needsLights=ym(P),$.lightsStateVersion=be,$.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.lightProbe.value=X.state.probe,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.directionalShadowMap.value=X.state.directionalShadowMap,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotShadowMap.value=X.state.spotShadowMap,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMap.value=X.state.pointShadowMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=He,$.uniformsList=null,He}function eh(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Vr.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function th(P,W){let J=me.get(P);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function gm(P,W,J,$,X){W.isScene!==!0&&(W=re),C.resetTextureUnits();let he=W.fog,be=$.isMeshStandardMaterial?W.environment:null,Ee=E===null?g.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Yi,Ie=($.isMeshStandardMaterial?V:w).get($.envMap||be),ze=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,He=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),De=!!J.morphAttributes.position,et=!!J.morphAttributes.normal,at=!!J.morphAttributes.color,Ct=hi;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ct=g.toneMapping);let wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,nt=wt!==void 0?wt.length:0,Ue=me.get($),Ut=p.state.lights;if(G===!0&&(le===!0||P!==y)){let Yt=P===y&&$.id===v;pe.setState($,P,Yt)}let ot=!1;$.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Ut.state.version||Ue.outputColorSpace!==Ee||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==Ie||$.fog===!0&&Ue.fog!==he||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==pe.numPlanes||Ue.numIntersection!==pe.numIntersection)||Ue.vertexAlphas!==ze||Ue.vertexTangents!==He||Ue.morphTargets!==De||Ue.morphNormals!==et||Ue.morphColors!==at||Ue.toneMapping!==Ct||Ue.morphTargetsCount!==nt)&&(ot=!0):(ot=!0,Ue.__version=$.version);let Ln=Ue.currentProgram;ot===!0&&(Ln=Ca($,W,X));let mr=!1,ln=!1,us=!1,yt=Ln.getUniforms(),pn=Ue.uniforms;if(de.useProgram(Ln.program)&&(mr=!0,ln=!0,us=!0),$.id!==v&&(v=$.id,ln=!0),mr||y!==P){de.buffers.depth.getReversed()?(N.copy(P.projectionMatrix),gd(N),vd(N),yt.setValue(U,"projectionMatrix",N)):yt.setValue(U,"projectionMatrix",P.projectionMatrix),yt.setValue(U,"viewMatrix",P.matrixWorldInverse);let en=yt.map.cameraPosition;en!==void 0&&en.setValue(U,ae.setFromMatrixPosition(P.matrixWorld)),_e.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&yt.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,ln=!0,us=!0)}if(X.isSkinnedMesh){yt.setOptional(U,X,"bindMatrix"),yt.setOptional(U,X,"bindMatrixInverse");let Yt=X.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),yt.setValue(U,"boneTexture",Yt.boneTexture,C))}X.isBatchedMesh&&(yt.setOptional(U,X,"batchingTexture"),yt.setValue(U,"batchingTexture",X._matricesTexture,C),yt.setOptional(U,X,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",X._indirectTexture,C),yt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",X._colorsTexture,C));let mn=J.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ke.update(X,J,Ln),(ln||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,yt.setValue(U,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(pn.envMap.value=Ie,pn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&W.environment!==null&&(pn.envMapIntensity.value=W.environmentIntensity),ln&&(yt.setValue(U,"toneMappingExposure",g.toneMappingExposure),Ue.needsLights&&vm(pn,us),he&&$.fog===!0&&ve.refreshFogUniforms(pn,he),ve.refreshMaterialUniforms(pn,$,B,O,p.state.transmissionRenderTarget[P.id]),Vr.upload(U,eh(Ue),pn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Vr.upload(U,eh(Ue),pn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&yt.setValue(U,"center",X.center),yt.setValue(U,"modelViewMatrix",X.modelViewMatrix),yt.setValue(U,"normalMatrix",X.normalMatrix),yt.setValue(U,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Yt=$.uniformsGroups;for(let en=0,af=Yt.length;en<af;en++){let Bi=Yt[en];H.update(Bi,Ln),H.bind(Bi,Ln)}}return Ln}function vm(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function ym(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,W,J){me.get(P.texture).__webglTexture=W,me.get(P.depthTexture).__webglTexture=J;let $=me.get(P);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,W){let J=me.get(P);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};let _m=U.createFramebuffer();this.setRenderTarget=function(P,W=0,J=0){E=P,T=W,b=J;let $=!0,X=null,he=!1,be=!1;if(P){let Ie=me.get(P);if(Ie.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Ie.__webglFramebuffer===void 0)C.setupRenderTarget(P);else if(Ie.__hasExternalTextures)C.rebindTextures(P,me.get(P.texture).__webglTexture,me.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let De=P.depthTexture;if(Ie.__boundDepthTexture!==De){if(De!==null&&me.has(De)&&(P.width!==De.image.width||P.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(P)}}let ze=P.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(be=!0);let He=me.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(He[W])?X=He[W][J]:X=He[W],he=!0):P.samples>0&&C.useMultisampledRTT(P)===!1?X=me.get(P).__webglMultisampledFramebuffer:Array.isArray(He)?X=He[J]:X=He,A.copy(P.viewport),L.copy(P.scissor),I=P.scissorTest}else A.copy(j).multiplyScalar(B).floor(),L.copy(oe).multiplyScalar(B).floor(),I=ue;if(J!==0&&(X=_m),de.bindFramebuffer(U.FRAMEBUFFER,X)&&$&&de.drawBuffers(P,X),de.viewport(A),de.scissor(L),de.setScissorTest(I),he){let Ie=me.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,J)}else if(be){let Ie=me.get(P.texture),ze=W;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.__webglTexture,J,ze)}else if(P!==null&&J!==0){let Ie=me.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,J)}v=-1},this.readRenderTargetPixels=function(P,W,J,$,X,he,be){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){de.bindFramebuffer(U.FRAMEBUFFER,Ee);try{let Ie=P.texture,ze=Ie.format,He=Ie.type;if(!_e.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-$&&J>=0&&J<=P.height-X&&U.readPixels(W,J,$,X,Ze.convert(ze),Ze.convert(He),he)}finally{let Ie=E!==null?me.get(E).__webglFramebuffer:null;de.bindFramebuffer(U.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(P,W,J,$,X,he,be){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){let Ie=P.texture,ze=Ie.format,He=Ie.type;if(!_e.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=P.width-$&&J>=0&&J<=P.height-X){de.bindFramebuffer(U.FRAMEBUFFER,Ee);let De=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,De),U.bufferData(U.PIXEL_PACK_BUFFER,he.byteLength,U.STREAM_READ),U.readPixels(W,J,$,X,Ze.convert(ze),Ze.convert(He),0);let et=E!==null?me.get(E).__webglFramebuffer:null;de.bindFramebuffer(U.FRAMEBUFFER,et);let at=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await xd(U,at,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,De),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,he),U.deleteBuffer(De),U.deleteSync(at),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,W=null,J=0){P.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,P=arguments[1]);let $=Math.pow(2,-J),X=Math.floor(P.image.width*$),he=Math.floor(P.image.height*$),be=W!==null?W.x:0,Ee=W!==null?W.y:0;C.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,be,Ee,X,he),de.unbindTexture()};let Mm=U.createFramebuffer(),Sm=U.createFramebuffer();this.copyTextureToTexture=function(P,W,J=null,$=null,X=0,he=null){P.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,P=arguments[1],W=arguments[2],he=arguments[3]||0,J=null),he===null&&(X!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=X,X=0):he=0);let be,Ee,Ie,ze,He,De,et,at,Ct,wt=P.isCompressedTexture?P.mipmaps[he]:P.image;if(J!==null)be=J.max.x-J.min.x,Ee=J.max.y-J.min.y,Ie=J.isBox3?J.max.z-J.min.z:1,ze=J.min.x,He=J.min.y,De=J.isBox3?J.min.z:0;else{let mn=Math.pow(2,-X);be=Math.floor(wt.width*mn),Ee=Math.floor(wt.height*mn),P.isDataArrayTexture?Ie=wt.depth:P.isData3DTexture?Ie=Math.floor(wt.depth*mn):Ie=1,ze=0,He=0,De=0}$!==null?(et=$.x,at=$.y,Ct=$.z):(et=0,at=0,Ct=0);let nt=Ze.convert(W.format),Ue=Ze.convert(W.type),Ut;W.isData3DTexture?(C.setTexture3D(W,0),Ut=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(C.setTexture2DArray(W,0),Ut=U.TEXTURE_2D_ARRAY):(C.setTexture2D(W,0),Ut=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let ot=U.getParameter(U.UNPACK_ROW_LENGTH),Ln=U.getParameter(U.UNPACK_IMAGE_HEIGHT),mr=U.getParameter(U.UNPACK_SKIP_PIXELS),ln=U.getParameter(U.UNPACK_SKIP_ROWS),us=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,wt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,He),U.pixelStorei(U.UNPACK_SKIP_IMAGES,De);let yt=P.isDataArrayTexture||P.isData3DTexture,pn=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let mn=me.get(P),Yt=me.get(W),en=me.get(mn.__renderTarget),af=me.get(Yt.__renderTarget);de.bindFramebuffer(U.READ_FRAMEBUFFER,en.__webglFramebuffer),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,af.__webglFramebuffer);for(let Bi=0;Bi<Ie;Bi++)yt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.get(P).__webglTexture,X,De+Bi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.get(W).__webglTexture,he,Ct+Bi)),U.blitFramebuffer(ze,He,be,Ee,et,at,be,Ee,U.DEPTH_BUFFER_BIT,U.NEAREST);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||me.has(P)){let mn=me.get(P),Yt=me.get(W);de.bindFramebuffer(U.READ_FRAMEBUFFER,Mm),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,Sm);for(let en=0;en<Ie;en++)yt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mn.__webglTexture,X,De+en):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mn.__webglTexture,X),pn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,he,Ct+en):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,he),X!==0?U.blitFramebuffer(ze,He,be,Ee,et,at,be,Ee,U.COLOR_BUFFER_BIT,U.NEAREST):pn?U.copyTexSubImage3D(Ut,he,et,at,Ct+en,ze,He,be,Ee):U.copyTexSubImage2D(Ut,he,et,at,ze,He,be,Ee);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else pn?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Ut,he,et,at,Ct,be,Ee,Ie,nt,Ue,wt.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Ut,he,et,at,Ct,be,Ee,Ie,nt,wt.data):U.texSubImage3D(Ut,he,et,at,Ct,be,Ee,Ie,nt,Ue,wt):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,he,et,at,be,Ee,nt,Ue,wt.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,he,et,at,wt.width,wt.height,nt,wt.data):U.texSubImage2D(U.TEXTURE_2D,he,et,at,be,Ee,nt,Ue,wt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ot),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ln),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mr),U.pixelStorei(U.UNPACK_SKIP_ROWS,ln),U.pixelStorei(U.UNPACK_SKIP_IMAGES,us),he===0&&W.generateMipmaps&&U.generateMipmap(Ut),de.unbindTexture()},this.copyTextureToTexture3D=function(P,W,J=null,$=null,X=0){return P.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,$=arguments[1]||null,P=arguments[2],W=arguments[3],X=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,W,J,$,X)},this.initRenderTarget=function(P){me.get(P).__webglFramebuffer===void 0&&C.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),de.unbindTexture()},this.resetState=function(){T=0,b=0,E=null,de.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Be=(...i)=>new z(...i);var it=Math.PI,vt=2*it,Fe=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Cn=(i,e,t)=>i+(e-i)*t,an=i=>Math.atan2(Math.sin(i),Math.cos(i));function ht(i,e,t){let n=Fe((t-i)/(e-i));return n*n*(3-2*n)}var Bt=(i,e,t,n)=>Cn(i,e,1-Math.exp(-t*n));function hn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var Fp=.9130301886031071,ua=i=>(i-898)*Fp,ns=i=>(i-583)*Fp,dn=(i,e,t)=>Be(ua(i),t,ns(e)),Kc=matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&navigator.platform==="MacIntel",_t=Kc&&(Math.min(screen.height,screen.width)<820||/iPhone|Android|iPod/.test(navigator.userAgent)),Vn=(i,e=0)=>Be(Math.cos(i)*Math.cos(e),Math.sin(e),Math.sin(i)*Math.cos(e));function xi(i,e){try{if(e===void 0)return JSON.parse(localStorage.getItem("sunny-letter."+i));localStorage.setItem("sunny-letter."+i,JSON.stringify(e))}catch{}}var jt=(i,e=1)=>new lt(i,e);function Np(i){let e=hn(i),t=256,n=new Uint8Array(t*t);for(let s=0;s<t*t;s++)n[s]=Math.floor(256*e());let r=new fi(n,t,t,di);return r.wrapS=r.wrapT=Lr,r.magFilter=Zt,r.minFilter=Xn,r.generateMipmaps=!0,r.needsUpdate=!0,r}async function $c(i){let e;if(window.__inbox){let n=window.__inbox[i];if(!n)throw new Error("missing "+i);let r=atob(n);e=new Uint8Array(r.length);for(let s=0;s<r.length;s++)e[s]=r.charCodeAt(s)}else{let n=await fetch(i);if(!n.ok)throw Error(i+" "+n.status);e=new Uint8Array(await n.arrayBuffer())}if(e[0]!==31||e[1]!==139)return e.buffer;if(window.DecompressionStream)return await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();let{gunzipSync:t}=await Promise.resolve().then(()=>(Up(),Dp));return t(e).buffer}async function jc(i){return JSON.parse(new TextDecoder().decode(await $c(i)))}function is(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let r=n.getContext("2d");t(r);let s=new Zi(n);return s.colorSpace=Ft,s}function Ol(i,e,t,n){let r=new dt;return r.setAttribute("position",jt(i,3)),e&&r.setIndex(e),t&&r.setAttribute("color",jt(t,3)),n&&r.setAttribute("uv",jt(n,2)),r.computeVertexNormals(),r.computeBoundingSphere(),r}var{PI:w1,cos:da,sin:pa,hypot:Qc,min:ma,max:xa,atan2:Sb,abs:Oe,floor:ss,ceil:T1}=Math,as=.9130301886031071,kl=i=>(i-898)*as,zl=i=>(i-583)*as,Qt=(i,e,t)=>ma(xa(i,e),t);function Kn(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let a=t[r],o=t[s];a[1]>e!=o[1]>e&&i<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(n=!n)}return n}function rs(i,e,t){let[n,r,s,a]=i.bb;return e<n||e>s||t<r||t>a?!1:i.floor.some(o=>Kn(e,t,o[0])&&!o.some((l,f)=>f>0&&Kn(e,t,l)))}function Bp(i){let e=1e6,t=-1e6,n=1e6,r=-1e6;for(let[s,a]of i)e=ma(e,s),n=ma(n,a),r=xa(r,s),t=xa(t,a);return[e,n,r,t]}function Op(i,e,t){let n=i-t.x,r=e-t.z;return[n*t.c+r*t.s,-n*t.s+r*t.c]}function eu(i,e,t){let n=i-t.x,r=e-t.z;return[n*t.s-r*t.c,n*t.c+r*t.s]}var nu=(i,e)=>ss(i*.25)*1e4+ss(e*.25);function A1(i){let e=new Map;for(let[t,n,r,s,a]of i.coll){let o=da(a),l=pa(a),f=r*.5+.18,c=s*.5+.18,u=f*Oe(o)+c*Oe(l),h=f*Oe(l)+c*Oe(o),m=[t,n,f,c,o,l];for(let x=ss((t-u)*.25);x<=ss((t+u)*.25);x++)for(let _=ss((n-h)*.25);_<=ss((n+h)*.25);_++){let d=x*1e4+_;e.has(d)||e.set(d,[]),e.get(d).push(m)}}i.occupancy=e}function ha(i,e,t){i.occupancy||A1(i);let n=i.occupancy.get(nu(e,t));if(!n)return!0;for(let[r,s,a,o,l,f]of n){let c=e-r,u=t-s;if(Oe(c*l+u*f)<a&&Oe(-c*f+u*l)<o)return!1}return!0}function tu(i,e,t){let n=0;for(let[r,s,a,o,l,f]of i.steps){let c=da(l),u=pa(l),h=e-r,m=t-s;Oe(h*c+m*u)<a*.5+.015&&Oe(-h*u+m*c)<o*.5+.015&&(n=xa(n,f))}return i.z+n}function E1(i){return!!(i&&!i.proposed)}var Vl=class{constructor(e,t){this.layout=e,this.B=e.buildings,this.mx=t,this.planes=[],this.doors=[],this.fl=null,this.rise=null,this.lake=t.lake,this.obstacles=t.exterior.filter(([n])=>!["WC","WEST","EAST","VC","EC","TC","TC2","A4"].includes(n)).map(([n,r])=>[n,r,Bp(r)]),this.treebins={};for(let[n,[r,s,a]]of t.trees.entries()){let o=nu(r,s);(this.treebins[o]||=[]).push([r,s,a,t.botany?.[n]?.[6]])}for(let[n,r]of Object.entries(this.B))r.k=n,r.floors.forEach((s,a)=>{s.k=n,s.idx=a,s.id=n+"/"+s.level,s.proposed=/^P[0-9]/.test(n),s.bb=Bp(s.floor.flatMap(o=>o[0])),s.up=r.floors[a+1],s.down=r.floors[a-1],s.thresholds=[],s.stairs=s.core.map(([o,l,f,c,u,h,m,x,_])=>({id:o,x:l,z:f,c:da(c),s:pa(c),a:c,w:u,l:h,end:h+m,lo:x,hi:_})),s.entry.slice(0,s.doors).forEach(([o,l,f],c)=>{let u={f:s,j:c,x:o,z:l,a:f,c:da(f),s:pa(f)};this.doors.push(u),s.thresholds.push(u)}),this.planes.push(s)});for(let n of this.planes)n.passages=(n.cross||[]).map(([r,s,a,o])=>({f:this.at(r,n.level),x:s,z:a,a:o,c:da(o),s:pa(o)}));this.x=kl(898),this.z=zl(661.8),this.y=.22,this.yaw=-w1/2,this.pitch=.255,this.walking=!0,this.falling=!1,this.vy=0,this.head=1.64,this.h=this.y+this.head,this.phase=!1,this.dist=0}active(e){return E1(e)||e&&this.phase}at(e,t){return this.B[e].floors.find(n=>n.level===t)}closestFloor(e,t,n){let r=null,s=-1e5;for(let a of this.planes)!this.active(a)||a.z>n+.2||a.z+a.h+.301<n||!rs(a,e,t)||a.z>s&&(r=a,s=a.z);return r}outdoors(e,t){let n=e/as+898,r=t/as+583;if(Math.abs(n-786)<1.53&&r>=727.39&&r<=734)return .185+2.325*Qt((r-727.39)/6.25,0,1);if(Qc(n-786,r-738)<4.61)return 2.51;if(n>765&&n<835&&r>642.8&&r<654.2)return .193+.325*Qt(ma(n-765,835-n)/10,0,1);if(n>=787.6&&n<798.9&&r>=567.55&&r<572.45)return .527;if(n>=802&&n<828&&r>622.5&&r<637.5&&(Qc(n-811,r-630)<6.7||Oe(r-630)<1.31&&n>=811))return .53;if(n>748&&n<778&&r>726&&r<749&&this.mx.deck&&Kn(e,t,this.mx.deck)||n>808&&n<833&&r>681&&r<702&&this.mx.crescent&&Kn(e,t,this.mx.crescent))return .517;if(Oe(n-754.9)<1.994&&r>747&&r<748.5)return .182+.328*Qt(748.3-r,0,1);if(Oe(n-828.1)<1.92&&r>699.7&&r<701.26)return .191+.309*Qt(701-r,0,1);if(n>887&&n<910&&r>620&&r<632)return .28;if(r>516&&r<531&&n>862&&n<934){if(n<878&&r>517&&r<531)return .21+5.05*Qt((n-863)/15,0,1);if(n>918&&r>517&&r<531)return .21+5.05*Qt((933-n)/15,0,1);if(n>=878&&n<=918&&r>=517)return 5.26}if(n>=878&&n<=918&&r>=531&&r<536)return 5.26;if(n>1097.32&&n<1145.68){if((Oe(r-580)<=1.54||Oe(r-630)<=1.54)&&this.y>3.76)return 4.908+.267*Qt((n-1098)/2.88,0,1)+.185*Qt((n-1142.1)/2.9,0,1);if(Oe(n-1139)<1.33&&r>=581.5&&r<=601.18)return .198+4.977*Qt((601-r)/19,0,1);if(Oe(n-1102)<1.33&&r>=608.82&&r<=628.5)return .198+4.977*Qt((r-609)/19,0,1)}if(n>1110&&n<1138&&r>=428&&r<438)return .23;let s=e-(kl(465)+55.4),a=t-zl(568);return s>=-.4&&s<=24.76&&Oe(a)<2.59?-3.91+4.09*Qt(s/24.66,0,1):.198}moveLevel(e,t){let n=this.fl;for(let r of n.passages){if(Oe(e-r.x)+Oe(t-r.z)>1.6)continue;let[s,a]=eu(e,t,r);if(Oe(s)<.961&&a<0){let o=r.f;return!ha(o,e,t)||!rs(o,e,t)?!1:(this.fl=o,this.x=e,this.z=t,this.y=tu(o,e,t),!0)}}for(let r of n.thresholds){if(Oe(e-r.x)+Oe(t-r.z)>3)continue;let[s,a]=eu(e,t,r);if(Oe(s)<.94&&a<-.255)return this.fl=null,this.x=e,this.z=t,this.y=this.outdoors(e,t),!0}if(!rs(n,e,t)||!ha(n,e,t))return!1;for(let r of n.stairs){let[s,a]=Op(e,t,r);if(s<0||a<0||s>r.w||a>r.end)continue;if(a>.34||s<.28||s>r.w-.28||Oe(s-r.w*.5)<.247)return!1;let o=s<r.w/2;if(o&&n.level===r.hi||!o&&n.level===r.lo)return!1;let l=o?n:n.down,f=o?n.up:n;return this.rise={a:r,old:l,next:f},this.moveStair(e,t)}return this.x=e,this.z=t,this.y=tu(n,e,t),!0}moveStair(e,t){let{a:n,old:r,next:s}=this.rise,[a,o]=Op(e,t,n),l=n.w*.5;if(o<0){let c=a<l?r:s;return!ha(c,e,t)||!rs(c,e,t)?!1:(this.fl=c,this.rise=null,this.x=e,this.z=t,this.y=tu(c,e,t),!0)}if(a<.255||a>n.w-.255||o>n.end-.255||o<n.l+.247&&Oe(a-l)<.238)return!1;let f=Qt(o/n.l,0,1)/2;return this.x=e,this.z=t,this.y=r.z+(s.z-r.z)*(a<l?f:1-f),this.fl=r,!0}freeOutside(e,t){if(e<kl(127)||e>kl(1433)||t<zl(43)||t>zl(959))return!1;let n=e/as+898,r=t/as+583;if(n>721&&n<848&&r>511&&r<757&&Kn(e,t,this.lake)&&!(r>643.25&&r<653.74||n>787.6&&n<798.9&&r>567.55&&r<572.45||this.outdoors(e,t)>.49))return!1;if(n>1098&&n<1145&&(Oe(n-1139)<1.33&&r>=581.51&&r<=601.18||Oe(n-1102)<1.33&&r>=608.82&&r<=628.5||this.y>3.76&&(Oe(r-580)<=1.54||Oe(r-630)<=1.54)))return!0;if(this.mx.runs){let a=this.mx.runs[Math.round(r*7)],o=Math.round(n*7);if(a){let l=0,f=a.length>>1;for(;l<f;){let c=l+f>>1;a[c*2+1]<o?l=c+1:f=c}if(o>=a[l*2]&&o<=a[l*2+1])return!1}}if((n-898)**2+(r-771)**2<3.78**2||Oe(n-749)<5.8&&Oe(r-496)<2.68)return!1;let s=this.treebins[nu(e,t)];if(s){for(let[a,o,l,f]of s)if(!(f&&this.phase)&&(e-a)**2+(t-o)**2<l*l)return!1}for(let[a,o,l]of this.obstacles)if(!(!this.phase&&/^P[0-9]/.test(a))&&!(e<l[0]||e>l[2]||t<l[1]||t>l[3])&&Kn(e,t,o))return!1;for(let a of this.planes)if(a.level===1&&this.active(a)&&rs(a,e,t))return!1;return!(r>884&&r<894&&Oe(n-898)>11&&Oe(n-898)<20||n>1243&&n<1251&&Oe(r-496.5)>5.95&&Oe(r-496.5)<9.8||Oe(n-898)<4.9&&Oe(r-914)<1.58||Oe(n-388)<1.7&&Oe(r-497)<5.3||Oe(n-1216)<1.7&&Oe(r-496)<6.5)}moveOut(e,t){let n=this.outdoors(e,t),r=!1;if(Oe(n-this.y)>.43)return!1;for(let s of this.doors){if(!this.active(s.f)||Oe(s.f.z-n)>.47||Oe(e-s.x)+Oe(t-s.z)>14)continue;let[a,o]=eu(e,t,s);if(!(Oe(a)>.932||o<-9.6||o>1)&&(r=!0,o>=-.245))return ha(s.f,e,t)?(this.x=e,this.z=t,this.y=s.f.z,this.fl=s.f,!0):!1}return!r&&!this.freeOutside(e,t)?!1:(this.x=e,this.z=t,this.y=n,!0)}tryMove(e,t){return this.rise?this.moveStair(e,t):this.fl?this.moveLevel(e,t):this.moveOut(e,t)}step(e,t){let n=T1(Qc(e,t)/.078);for(let r=0;r<n;r++){let s=this.x+e/n,a=this.z+t/n;this.tryMove(s,a)||(Oe(e)>1e-7&&this.tryMove(s,this.z),Oe(t)>1e-7&&this.tryMove(this.x,a))}}setFly(){this.walking=!1,this.falling=!1,this.rise=null,this.vy=0}drop(){this.setFly(),this.falling=!0}go(e,t,n,r){if(this.walking)this.step(e,t);else if(this.x=Qt(this.x+e,-1120,906),this.z=Qt(this.z+t,-1040,908),this.falling&&(this.vy=xa(-44,this.vy-26*r),n+=this.vy*r),this.y=Qt(this.y+n,-10.7,1290),this.fl=this.closestFloor(this.x,this.z,this.y),this.falling||n<0){let o=this.outdoors(this.x,this.z),l=null;for(let f of this.planes)!this.active(f)||f.z>this.y-n+.18||!rs(f,this.x,this.z)||(f.z>o||this.y<-.32&&f.z<0&&(!l||f.z>l.z))&&(l=f,o=f.z);this.y<=o+.04&&this.y>=o-3.91&&(l&&ha(l,this.x,this.z)||!l&&this.freeOutside(this.x,this.z)?(this.y=o,this.fl=l,this.walking=!0):this.falling&&(this.y=o+.055),this.falling=!1,this.vy=0)}let s=this.y+this.head;this.h=this.walking?this.h+(s-this.h)*ma(1,r*18):s}};var{sin:Hl,cos:kp,atan2:zp,abs:os,min:ls,max:xt,hypot:Pb,exp:ga,ceil:C1,sqrt:R1}=Math,Gl=class{constructor(e){this.world=e,this.pos=Be(),this.prev=Be(),this.aim=Be(),this.reset()}reset(){this.pos.copy(dn(898,862,2.02)),this.prev.copy(this.pos),Object.assign(this,{yaw:-it/2,bank:0,pitch:.01,vy:0,roll:0,speed:9,energy:1,burst:0,brake:0,turn:0,horizon:0,travel:0,altitude:2.02,flip:0,spinT:0,spinCD:0,spinSide:1,trailTime:0,flightTime:0,border:!1,low:0,airlift:0,combo:0,spinCount:0,boostClock:0,motion:Be(),ready:!0,takeoff:0})}launch(e,t){this.pos.copy(e),this.pos.y+=1.4,this.prev.copy(this.pos),Object.assign(this,{yaw:t,bank:0,pitch:.33,vy:7,speed:6,burst:0,brake:0,turn:0,airlift:0,spinT:0,flip:0,spinCD:.6,takeoff:.73}),this.energy=xt(this.energy,.37)}stunt(){return this.spinCD>0||this.speed<3.5?!1:(this.spinCD=1.36,this.spinT=.847,this.spinSide=this.turn<-.12?1:-1,this.vy=xt(this.vy,2.24),!0)}fence(){let e=this.pos,t=this.world.data.site;if(Kn(e.x,e.z,t))return null;let n=t[t.length-1],r=1e8,s=0,a=0;for(let o of t){let l=o[0]-n[0],f=o[1]-n[1],c=Fe(((e.x-n[0])*l+(e.z-n[1])*f)/(l*l+f*f)),u=n[0]+l*c-e.x,h=o[1]-f*(1-c)-e.z,m=u*u+h*h;m<r&&(r=m,s=u,a=h),n=o}return{out:R1(r),yaw:zp(a,s)}}step(e,t,n){this.prev.copy(this.pos);let r=C1(e*82);for(let s=0;s<r;s++)this.integrate(e/r,t,n);this.motion.subVectors(this.pos,this.prev).multiplyScalar(1/xt(.001,e))}integrate(e,t,n){let r=this.pos,s=this.world,a=t.x||0,o=t.y||0;if(this.flightTime+=e,this.takeoff=xt(0,this.takeoff-e),this.spinCD=xt(0,this.spinCD-e),this.spinT>0){this.spinT=xt(0,this.spinT-e);let O=1-this.spinT/.847;this.flip=this.spinT?this.spinSide*vt*ht(0,1,O):0,this.spinT||(this.energy=ls(1,this.energy+.039),this.spinCount++)}this.brake=Bt(this.brake,t.brake?1:0,9.1,e);let l=t.boost&&this.energy>.006&&!t.brake;this.burst=Bt(this.burst,l?1:0,l?5.2:4.6,e);let c=Cn(2.41,1.28,ht(5,46,this.speed))*a,u=this.fence();if(this.border=!!(u&&u.out>21),this.border){let O=ht(21,72,u.out),B=an(u.yaw-this.yaw);c=Cn(c,Fe(B*2.84,-2.18,2.18),O),o=Cn(o,.144,O)}this.turn=Bt(this.turn,c,8.14,e),this.yaw=an(this.yaw+this.turn*e),this.bank=Bt(this.bank,Fe(this.turn*.462,-.991,.991)*(1-.36*this.brake),6.68,e);let h=xt(0,-Hl(this.pitch)),m=os(this.bank)*1.85+xt(Hl(this.pitch),0)*4.62,x=xt(8.5,15.3+this.burst*21.3+h*11+this.low*2.08-m);this.border&&(x*=.76),x=Cn(x,.153,this.brake),this.speed=Bt(this.speed,x,t.brake?5.28:1.65+this.burst*.78,e);let _=kp(this.yaw),d=Hl(this.yaw),p=s.height(r.x,r.z),M=Fe(11+this.speed*1.093,13,54),S=p+.648,g=p,R=.924,T=!1;for(let O=.78;O<=M;O+=O<8?.91:2.17){let B=r.x+_*O,q=r.z+d*O,Q=s.height(B,q);if(O<4.2&&(Q=xt(Q,s.height(B-d*.89,q+_*.89),s.height(B+d*.89,q-_*.89))),O<2.62&&(g=xt(g,Q)),Q<.28)continue;let j=ht(M+2,xt(1,M*.37),O),oe=Q+1.07-xt(0,O-1.8)*R;S=xt(S,Cn(p+.61,oe,j))}this.altitude=r.y-p,this.low=ht(5.31,1.03,os(this.altitude))*ht(4.4,15.3,this.speed);let b=Math.max(.78,g+.65),E=this.speed*.926*o;if(this.takeoff>0&&(E+=this.takeoff*10.5),r.y>104&&(E=ls(E,(132-r.y)*.986)),n&&!this.border){let O=n.x-r.x,B=n.z-r.z,q=O*_+B*d,Q=os(O*d-B*_);if(q>0&&q<59&&Q<12.5){let j=(1-ht(.085,.58,os(o)))*ht(59,20,q)*ht(12.5,4,Q),oe=(n.y-r.y)*ls(2.84,this.speed*1.51/xt(q,4));E=Cn(E,Fe(oe,-23,23),j)}}let v=Fe((S-r.y)*3.18,-this.speed*1.28,27.6);t.brake&&this.speed<2.1&&b<=r.y&&(v=ls(v,0)),this.spinT>.41&&(E+=3.16);let y=xt(E,v);this.border&&(y=xt(y,Fe((39-r.y)*1.7,0,18))),this.vy=Bt(this.vy,y,y>E+.022?11.8:6.56,e),r.y=Fe(r.y+this.vy*e,xt(.683,p+.671),134.5),r.y<=xt(.684,p+.672)&&(this.vy=xt(0,this.vy)),this.airlift=Bt(this.airlift,Fe((v-E)/20),4.91,e);let A=zp(this.vy,xt(4.9,this.speed));this.pitch=Bt(this.pitch,Fe(A,-.948,.921),7.38,e);let L=this.speed*e*(.991-.297*os(Hl(this.pitch)));g>r.y-.41&&(L*=Fe(1-(g+.586-r.y)*.193,.069,.967));let I=r.x+_*L,D=r.z+d*L,k=xt(s.height(I,D),s.height(I+.46*_,D+.46*d));this.border&&u.out>81&&kp(u.yaw-this.yaw)<0&&(I=r.x,D=r.z),k+.613>r.y&&(this.vy=xt(this.vy,ls(24,(k+1-r.y)*5)),this.speed*=ga(-e*.754),I=r.x,D=r.z,T=!0),r.x=I,r.z=D,this.travel+=T?0:L;let F=.073+.125*this.low;this.energy=Fe(this.energy+e*(l?-.081+this.low*.032:t.boost?0:F)),l&&(this.boostClock+=e)}},Wl=class{constructor(e,t){this.camera=e,this.map=t,this.focus=Be(),this.follow=Be(),this.dir=Be(),this.point=Be(),this.reset()}reset(){this.snapped=!1,this.fov=55,this.mode=0,this.side=0,this.spring=0,this.blend=1}wallCheck(e,t){let n=t.clone().sub(e),r=n.length();if(r<.028)return t;for(let s=.18;s<r+.15;s+=.232){let a=ls(s/r,1),o=e.x+a*n.x,l=e.z+a*n.z,f=this.map.height(o,l)+.341;if(!(f<=e.y+a*n.y))if(f<e.y+3.46)t.y=xt(t.y,f+.24),n.y=t.y-e.y;else{t.copy(e).addScaledVector(n,xt(.049,(s-.44)/r));break}}return t}step(e,t,n=!1,r=null){let s=this.camera,a=s.aspect<.95;(!this.snapped||n)&&(this.ang=e.yaw,this.pitch=e.pitch,this.bank=e.bank,this.dist=0,this.snapped=!0,n=!0);let o=this.mode,l=n?1:1-ga(-t*(o===2?17.6:7.89));this.ang=an(this.ang+l*an(e.yaw-this.ang)),this.pitch=Cn(this.pitch,e.pitch,l),this.bank=Cn(this.bank,e.bank,l);let f=e.burst,c=Fe(e.speed/32),u=o===1?8.47:5.63;u=(u+1.09*f+.189*e.brake)*(a?1.166:1);let h=Fe(this.pitch*.635,-.617,.501),m=Vn(this.ang,h),x=h>0?2.29+h*1.47:2.28,_=Be().copy(e.pos);_.y+=.833;let d=_.clone().addScaledVector(m,-u);d.y=xt(d.y+x-.823,.911);let p=_.clone().addScaledVector(m,3.46);if(p.y+=.344-.199*f,o===2&&(d.copy(_).addScaledVector(Vn(e.yaw),.493),d.y+=.453,p.copy(d).addScaledVector(Vn(e.yaw,this.pitch*.79-.103),7.4)),r){let S=r[0],g=r[1],R=r[2];d.lerp(S,R),p.lerp(g,R)}this.wallCheck(_,d),n?s.position.copy(d):s.position.lerp(d,1-ga(-t*(o===2?40:13.44))),this.wallCheck(_,s.position),n?this.focus.copy(p):this.focus.lerp(p,1-ga(-t*15.6)),s.up.set(0,1,0),s.lookAt(this.focus),s.rotateZ(-this.bank*(o===2?.436:.166));let M=o===2?82:o===1?64:53.7+c*4.86;a&&(M+=14),r&&(M=Cn(M,a?65:47,r[2])),this.fov=Cn(this.fov,M+f*9.14,n?1:1-ga(-t*4.72)),os(s.fov-this.fov)>.035&&(s.fov=this.fov,s.updateProjectionMatrix())}};var va=new z;function Rn(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;va.copy(e),va[n]=0,va.normalize();let f=.5*a/(a+o),c=1-va.angleTo(i)/l;return Math.sign(va[t])===1?c*f:o/(a+o)+f+f*(1-c)}var ql=class extends vn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new z,l=new z,f=new z(e,t,n).divideScalar(2).subScalar(s),c=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,m=c.length/6,x=new z,_=.5/r;for(let d=0,p=0;d<c.length;d+=3,p+=2)switch(o.fromArray(c,d),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),c[d+0]=f.x*Math.sign(o.x)+l.x*s,c[d+1]=f.y*Math.sign(o.y)+l.y*s,c[d+2]=f.z*Math.sign(o.z)+l.z*s,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/m)){case 0:x.set(1,0,0),h[p+0]=Rn(x,l,"z","y",s,n),h[p+1]=1-Rn(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),h[p+0]=1-Rn(x,l,"z","y",s,n),h[p+1]=1-Rn(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),h[p+0]=1-Rn(x,l,"x","z",s,e),h[p+1]=Rn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),h[p+0]=1-Rn(x,l,"x","z",s,e),h[p+1]=1-Rn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),h[p+0]=1-Rn(x,l,"x","y",s,e),h[p+1]=1-Rn(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),h[p+0]=Rn(x,l,"x","y",s,e),h[p+1]=1-Rn(x,l,"y","x",s,t);break}}};function iu(){let m=Be(0,1,0),x=new Gs({vertexColors:!0,side:ft,roughness:.712,metalness:.046});function _(b,E=0,v=0,y=0){let A=new qt;return A.position.set(E,v,y),b?.add(A),A}function d(b,E,v,y,A,L,I=null){let D=new Ke(E,x);return D.position.set(y,A,L),I&&D.rotation.set(...I),D.userData.c=v,b.add(D),D}function p(b,E,v,y,A,L,I,D,k=null,F=16){let O=d(b,new ji(1,F,Math.ceil(F*.69)),E,v,y,A,k);return O.scale.set(L,I,D),O}function M(b,E,v,y,A,L,I,D,k=.018,F){return d(b,k?new ql(L,I,D,2,k):new vn(L,I,D),E,v,y,A,F)}function S(b,E,v,y,A,L=A,I=12){let D=Be(...v),k=Be(...y),F=k.clone().sub(D),O=d(b,new Os(L,A,F.length(),I),E,...D.add(k).multiplyScalar(.5).toArray());return O.quaternion.setFromUnitVectors(m,F.normalize()),O}function g(b,E,v,y,A,L,I,D=[0,0,0],k=vt){return d(b,new Qi(L,I,7,32,k),E,v,y,A,D)}function R(b,E,v,y=[0,1,2]){return d(b,Ol(v.flat(),y),E,0,0,0)}function T(b){let E=[],v=[],y=[],A=[];for(let D of b.children.slice()){if(!D.isMesh)continue;D.updateMatrix();let k=D.geometry.applyMatrix4(D.matrix),{position:F,normal:O}=k.attributes,B=new Ge(D.userData.c),q=E.length/3;for(let Q=0;Q<F.count;Q++)E.push(F.getX(Q),F.getY(Q),F.getZ(Q)),y.push(O.getX(Q),O.getY(Q),O.getZ(Q)),v.push(B.r,B.g,B.b);if(k.index)for(let Q of k.index.array)A.push(Q+q);else for(let Q=0;Q<F.count;Q++)A.push(Q+q);b.remove(D),k.dispose()}if(!E.length)return;let L=new dt;L.setAttribute("position",jt(E,3)),L.setAttribute("color",jt(v,3)),L.setAttribute("normal",jt(y,3)),L.setIndex(A);let I=new Ke(L,x);return b.add(I),I}return{chalk:16774616,white:16775920,denim:2443641,navy:1517892,rust:12732193,sun:16755233,red:16733233,blue:2383817,blue2:4360682,ink:1450809,strap:9193001,skin:15708030,hair:5386020,mat:x,set:_,shape:d,egg:p,box:M,link:S,ring:g,ply:R,bake:T}}function ru(i,e,t,n,r,s=1){let{egg:a,link:o,box:l,ply:f,white:c,navy:u,sun:h,red:m}=e,x=(_,d,p)=>[t+_*s,n+d*s,r+p*s];l(i,c,t,n,r,.408*s,.268*s,.042*s,.013*s);for(let _ of[-1,1]){o(i,13596724,x(0,-.037,.026),x(.191*_,.113,.026),.008*s),o(i,14663566,x(.062*_,-.002,.024),x(.193*_,-.109,.024),.004*s);for(let d=0;d<3;d++)o(i,d===1?u:m,x(.193*_,.081-.077*d,.023),x(.193*_,.121-.077*d,.023),.006*s)}a(i,m,...x(0,-.031,.036),.045*s,.044*s,.015*s),a(i,h,...x(0,-.032,.051),.02*s,.02*s,.004*s)}function P1(i,e){let{bake:t,ply:n,link:r,white:s,blue:a,navy:o,red:l,sun:f,shape:c}=e,u=[],h=[0,.135,-2.23],m=[0,-.264,1.09],x=(d,p,M,S=0)=>d.map((g,R)=>g+(p[R]-g)*M+(R===1?S:0)),_=(d,p,M,S,g)=>n(i,d,[p,M,S,g],[0,1,2,0,2,3]);for(let d of[-1,1]){let p=[d*.105,.089,1.08],M=[d*1.382,.286,1.29],S=[d*1.409,.391,1.287],g=x(p,M,.294,.031),R=x(h,M,.186,-.015);n(i,11189210,[h,m,p]),n(i,16379606,[h,p,g]),n(i,16776437,[h,g,M]),n(i,15326137,[h,x(g,M,.2,-.021),R]),n(i,15922943,[h,x(g,M,.45,-.015),x(g,M,.2,-.021)]);let T=x(h,M,.66);n(i,15131607,[T,M,S]),n(i,l,[x(T,M,.62,.002),M,S]),n(i,a,[x(T,M,.18,.002),x(T,M,.52,.002),x(T,S,.54,.002)]);let b=(E,v)=>x(x(g,M,v),h,E,.003);for(let E=0;E<9;E++){let v=.057+.103*E;_(E%2?l:a,b(.011,v),b(.011,v+.065),b(.041,v+.113),b(.041,v+.048))}_(a,b(.078,.917),b(.078,.988),b(.675,.994),b(.517,.929)),n(i,f,[b(.081,.866),b(.08,.826),b(.4,.893)]);for(let E=0;E<6;E++){let v=E*.12+.05;_(12043482,b(v,.014),b(v,.022),b(v+.064,.022),b(v+.064,.014))}if(r(i,12826539,p,M,.006,.004,6),r(i,16776436,p,m,.009,.005,6),r(i,16578023,h,M,.001,.006,5),r(i,14997959,h,g,.002,.006,6),r(i,10136780,h,p,.002,.006,6),d===1){let E=(v,y)=>b(.172+.041*y,.51+.16*v);for(let v=0;v<32;v++){let y=v*vt/32,A=(v+1)*vt/32;_(a,E(Math.cos(y),Math.sin(y)),E(Math.cos(A),Math.sin(A)),E(.925*Math.cos(A),.925*Math.sin(A)),E(.925*Math.cos(y),.925*Math.sin(y)))}n(i,a,[E(-.61,-.34),E(.72,.37),E(-.15,.06)]),n(i,l,[E(.72,.37),E(.14,-.06),E(.02,-.78)]);for(let v=0;v<3;v++)for(let y=0;y<11;y++){let A=L=>E(.918+L*.177,.15*(v-1)+.067*Math.sin(L*.78));r(i,6063821,A(y),A(y+1),.00224,.00224,4)}}u.push(Be(...S))}return n(i,8227237,[h,[0,.056,1.01],m]),t(i),u}function Vp(i){let e=iu(),{chalk:t,white:n,denim:r,navy:s,rust:a,sun:o,red:l,blue:f,blue2:c,ink:u,strap:h,mat:m,set:x,shape:_,egg:d,box:p,link:M,ring:S,ply:g,bake:R}=e,T=x(i),b=x(T),E=x(b),v=x(b,0,.427,.08);T.name="小满 · 飞行邮差";let y=P1(E,e),A=[],L=[],I=[],D=16772309,k=16774888,F=14185789,O=6762272,B=16555661,q=16759875,Q=15655641,j=x(b);for(let N of[-1,1]){let Y=[N*.154,.476,.105],ae=[N*.197,.326,-.057+.127*N],ce=[.168*N,.214,.157+N*.231];M(j,2443124,Y,ae,.148,.139),d(j,f,...ae,.139,.134,.137),M(j,k,ae,ce,.113,.091),M(j,s,[ce[0],.204,ce[2]],[ce[0],.304,ce[2]-.049],.109,.112),M(j,q,[ce[0],.265,ce[2]-.035],[ce[0],.287,ce[2]-.037],.114,.114),d(j,k,ce[0],.191,ce[2]-.072,.122,.098,.191,[.035,-N*.318,0],20);for(let re=-1;re<=1;re++)d(j,Q,ce[0]+N*.039+re*.059,.179,ce[2]-.219+.014*Math.abs(re),.034,.036,.035,null,10)}d(j,s,0,.431,.152,.226,.154,.212),d(j,k,0,.428,.387,.126,.11,.127,null,22);for(let N=0;N<8;N++){let Y=N*vt/8;d(j,N%2?D:k,.075*Math.cos(Y),.425+.063*Math.sin(Y),.415,.067,.067,.074,null,11)}R(j);let oe=x(v);d(oe,f,0,.248,0,.286,.319,.226,null,28),d(oe,1720943,0,.069,0,.269,.084,.218,null,24),d(oe,16757051,0,.114,-.006,.273,.041,.23),d(oe,f,0,.172,-.007,.278,.077,.231);for(let N of[-1,1]){let Y=[N*.184,.458,.035];M(oe,9519906,Y,[N*.21,.211,.18],.033),M(oe,9847070,Y,[N*.164,.35,-.18],.033),M(oe,10703399,[N*.164,.35,-.18],[N*.212,.153,-.146],.025),p(oe,q,N*.18,.279,-.178,.064,.058,.022,.008,[0,-N*.5,0]),g(oe,t,[[N*.018,.387,-.232],[N*.182,.413,-.17],[N*.067,.256,-.218]]),g(oe,c,[[N*.028,.379,-.236],[N*.137,.383,-.19],[N*.077,.299,-.221]])}for(let N=0;N<3;N++)d(oe,q,.006,.17+.073*N,-.238,.019,.019,.012);p(oe,7943966,0,.278,.263,.432,.375,.182,.072),p(oe,13463602,0,.277,.282,.434,.363,.183,.061),p(oe,15702847,0,.363,.348,.443,.164,.099,.044);for(let N of[-1,1]){p(oe,h,N*.157,.269,.388,.037,.303,.021,.009),p(oe,q,N*.157,.254,.407,.062,.061,.016,.009),p(oe,h,N*.157,.255,.419,.035,.037,.016,.006),p(oe,t,N*.157,.272,.425,.012,.041,.01,.004);for(let Y=0;Y<4;Y++)p(oe,16763501,N*.193,.15+Y*.042,.373,.008,.022,.01,.002)}ru(oe,e,0,.317,.405,.541);for(let N=0;N<2;N++)d(oe,N?l:a,0,.489+N*.054,-.02,.302,.083,.258,[0,0,(N-.5)*.215],24);d(oe,l,.213,.507,.141,.123,.085,.094),R(oe);let ue=x(v,0,.813,-.068);d(ue,D,0,.025,.006,.434,.382,.382,null,36),d(ue,k,0,-.075,-.041,.44,.289,.363,null,32);for(let N of[-1,1]){d(ue,k,N*.178,-.107,-.152,.267,.189,.231,[0,-N*.39,0],26),d(ue,B,N*.281,-.104,-.344,.075,.036,.012,[0,-N*.56,.03],16);for(let ae=-1;ae<=1;ae++)M(ue,16761004,[N*.286+ae*.026,-.114,-.363+ae*N*.016],[N*.273+ae*.026,-.09,-.369+ae*N*.016],.0038,.0042,6);let Y=x(ue,.173*N,-.016,-.374);I.push(Y),Y.rotation.y=-N*.366,d(Y,5647906,0,0,-.004,.055,.079,.022,null,24),d(Y,2824480,0,.014,-.006,.053,.062,.023,null,18),d(Y,13530155,0,-.043,-.023,.035,.021,.007),d(Y,n,.011,.031,-.028,.019,.019,.009),d(Y,n,-.024,-.016,-.028,.008,.009,.006),R(Y),d(ue,9390376,N*.181,.099,-.348,.043,.012,.009,[0,-N*.61,N*.21]),d(ue,k,N*.059,-.124,-.376,.091,.069,.054);for(let ae=0;ae<6;ae++){let ce=re=>[N*.077*re,-.137-.029*Math.sin(re*it),-.429+.012*re*re];M(ue,7286304,ce(ae/6),ce((ae+1)/6),.006,.006,7)}}d(ue,11292727,0,-.091,-.427,.038,.023,.015),d(ue,16560780,.01,-.083,-.438,.012,.006,.003),M(ue,7813676,[0,-.098,-.43],[0,-.14,-.43],.0055),d(ue,6829350,0,.166,.05,.451,.326,.393,null,34),d(ue,11753260,0,.22,.05,.449,.292,.399,null,32);for(let N of[-1,1]){let K=function(ee){let U=[],Ce=[];for(let xe=0;xe<=ce;xe++){let _e=xe/ce,de=ee?.098+.809*_e:_e,Ve=(ee?.066:.114)*Math.pow(Math.sin((.05+.949*_e)*it),.435),me=(N>0?.636:.705)*de,C=N*(.038*de+.106*de**2),w=(N>0?.201:.123)*de**2;for(let V=0;V<re;V++){let ie=V/re*vt;U.push(C+Math.sin(ie)*Ve,me-de**6*(N>0?.073:.025),w+(ee?-.064*Math.sin((.05+.949*de)*it)**.435:0)+Ve*Math.cos(ie)*(ee?.252:.616));let se=xe*re+V,te=xe*re+(V+1)%re;xe&&Ce.push(se-re,te-re,se,se,te-re,te)}}_(ae,Ol(U,Ce),ee?16755607:N>0?14385486:k,0,0,0)};d(ue,8798241,N*.164,.253,.023,.238,.254,.409,[0,0,.126*N],24),d(ue,6697508,N*.434,.09,.061,.055,.209,.175,[-.082,0,0],22),M(ue,13861428,[N*.432,.079,.04],[N*.484,.079,.04],.144,.14,24),M(ue,6305836,[N*.484,.079,.04],[N*.503,.079,.04],.126,.121,24),M(ue,q,[N*.503,.079,.04],[N*.513,.079,.04],.074,.072,18);for(let ee=0;ee<3;ee++)M(ue,t,[N*.516,.083-.012*ee,-.011],[N*.516,.098+.036*ee,.1-ee*.022],.017,.007,7);let Y=x(ue,N*.181,.249,-.312);Y.rotation.set(.32,-N*.34,0,"YXZ"),M(Y,4401954,[0,0,.041],[0,0,-.047],.159,.16,32),M(Y,q,[0,0,-.041],[0,0,-.079],.151,.148,32),S(Y,16765049,0,0,-.074,.133,.011),d(Y,1189702,0,0,-.069,.13,.128,.064,null,26),d(Y,4360382,0,.019,-.078,.122,.101,.059,null,22),d(Y,9225471,-.006,.047,-.086,.101,.063,.049,[0,0,.21],18),d(Y,16644826,.04,.057,-.133,.041,.014,.007,[.31,-.04,-.48],12),d(Y,16580095,-.018,.032,-.138,.012,.01,.007),R(Y);for(let ee=0;ee<12;ee++){let U=.021+ee*.115,Ce=xe=>[N*(.216-.101*Math.cos(xe)),.214+.278*Math.sin(xe),.07+.384*Math.cos(xe)];M(ue,16760940,Ce(U),Ce(U+.062),.004,.004,5)}let ae=x(ue,N*.179,.391,.103);A.push(ae);let ce=17,re=16;K(!1),K(!0),N<0&&d(ae,F,-.108,.581,.094,.096,.091,.058,[.27,-.47,.34],18),N>0&&(S(ae,q,.016,.139,.008,.098,.013,[it/2,0,.078]).scale.y=.69),R(ae)}M(ue,q,[-.064,.272,-.43],[.064,.272,-.43],.022,.022),p(ue,4533028,0,.153,.432,.364,.098,.027,.011),p(ue,q,0,.157,.455,.122,.092,.037,.018),g(ue,s,[[-.048,.189,.478],[.008,.121,.478],[.046,.182,.478]]);for(let N=0;N<3;N++)d(ue,n,(N-1)*.05,.083,.398,.012,.012,.006);R(ue);for(let N of[-1,1]){let Y=x(v,N*.23,.383,0);L.push(Y);let ae=[N*.17,-.12,.081],ce=[N*.33,-.18,.064],re=[N*.405,-.197,.049];d(Y,f,0,0,0,.113,.109,.117),M(Y,f,[0,0,0],ae,.116,.092),d(Y,f,...ae,.094,.096,.098),M(Y,f,ae,ce,.095,.083),M(Y,q,[N*.223,-.139,.077],[N*.252,-.149,.074],.096,.093),M(Y,s,[N*.312,-.173,.065],[N*.36,-.187,.058],.091,.086),d(Y,k,...re,.129,.079,.096,[0,N*.35,.03],20),d(Y,D,N*.385,-.15,-.021,.058,.048,.048);for(let K=-1;K<=1;K++)d(Y,k,N*.497,-.191,.017+K*.04,.042,.039,.031);R(Y)}let Z=[];for(let N of[-1,1]){let Y=[],ae=[],ce=[];for(let ee=0;ee<=22;ee++){let U=new Ge([18,19].includes(ee)?16764776:N>0?l:16283177);Y.push(0,0,0,0,0,0),ce.push(U.r,U.g,U.b,U.r,U.g,U.b),ee&&ae.push(ee*2-2,ee*2-1,ee*2,ee*2+1,ee*2,ee*2-1)}let re=Ol(Y,ae,ce),K=new Ke(re,new rn({vertexColors:!0,side:ft,emissive:3477509}));K.frustumCulled=!1,v.add(K),Z.push(K)}function G(N,Y,ae){let ce=N.burst||0,re=N.bank||0;T.position.copy(N.pos),T.rotation.set(N.pitch,-N.yaw-it/2,-re+(N.flip||0),"YXZ"),b.position.y=.032*Math.sin(Y*4.16)+.013*Math.sin(Y*7.13);let K=.194+ce*.354+Fe((N.speed-6)/48)*.18;v.rotation.set(-K,.11-re*.18,-re*.277),ue.rotation.set(K*.79+.032*Math.sin(Y*3.65),-.111-re*.48,-re*.051);for(let ee=0;ee<2;ee++){let U=ee?1:-1;L[ee].rotation.set(-.1,-U*(.139+.51*ce),.127*Math.sin(Y*2+ee)-re*.45+.198*U),A[ee].rotation.set(.123+.383*ce+.16*Fe(N.speed/26)+.054*Math.sin(5.9*Y+ee),-U*.12,-U*(.134+.081*Math.sin(Y*3.5+ee))-re*.29),I[ee].scale.y=.063+.937*Fe(Math.abs((Y+.43)%3.171-.164)*12);let Ce=Z[ee].geometry,xe=Ce.attributes.position;for(let _e=0;_e<=22;_e++){let de=_e/22,Ve=de*(U>0?1.142:.829)*(.65+Fe(N.speed/19,.02,.85)*.68),me=Math.sin(Y*9-8.6*de+ee),C=.085*Math.sin(Y*5-de*6.2),w=.225+.033*de+(U*.195-re*.39+C)*Ve,V=.51+Ve*(.28-K*.87)+.072*de*me+.078*Math.sin(de*it),ie=.16+Ve,se=(1-.507*de)*.085;for(let te=0;te<2;te++){let ge=(te?1:-1)*se;xe.setXYZ(_e*2+te,w+ge*(.782+.116*me),V+ge*me*.77,ie+(_e===22?U*ge:0))}}xe.needsUpdate=!0,Ce.computeVertexNormals()}E.rotation.z=.024*Math.cos(4*Y),T.updateMatrixWorld()}function le(N,Y,ae){return b.localToWorld(Be(N,Y,ae))}return{pivot:T,ship:b,pilot:v,update:G,wingTips:y,anchor:le}}var{cos:ya,sin:on,max:su,min:Xl,atan2:Hp,hypot:Xb,abs:I1}=Math,L1=[["智慧树",898,771,14.81],["图书馆",898,578,37.95],["西海",787,695,3.74],["文理楼",687,612,35.76],["西操场",455,671,5.51],["工学楼",617,396,32.24],["信息路",750,496,10.64],["东门",1245,496,17.31],["东操场",1276,765,5.11],["南门",898,872,8.74]],D1=[["月牙栈台",814,690,4.02],["廓然亭",786,738,14.69],["学三公寓",801,789,29.38],["智慧树",898,771,14.81],["学一公寓",1113,780,28.35],["东操场",1276,762,3.4],["体育馆",1185,606,29.11],["立德楼",1126,413,35.18],["科研楼",937,296,41.15],["信息楼",848,428,29.92],["图书馆",898,581,38.84]],Zl=[["弯月",813.8,689,4.45],["风铃",786,738,15],["蓝幕",628,594,11.24],["长风",396,498,9.65],["球场",520,563,4.5],["校门",703,130,10],["白羽",1193,611,29.6],["暮色",1083,867,29.83]],U1=[L1,D1];function Jl(i){let e=Math.floor(i);return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function Gp(i,e=!1){let t=iu(),n=t.set(i),r=t.set(n),s=t.set(n),{sun:a,white:o,navy:l,red:f,link:c,ply:u,box:h,ring:m,egg:x}=t;if(e){m(s,a,0,0,0,1.34,.049);for(let _=0;_<10;_++){let d=_*it/5,p=(_+1)*it/5,M=_%2?.484:1.16,S=_%2?1.16:.484;u(r,_%2?16757278:16768889,[[0,0,.38],[M*on(d),M*ya(d),0],[S*on(p),S*ya(p),0]])}x(r,o,0,0,.35,.126,.126,.126)}else{for(let _=0;_<3;_++)m(s,_===1?16301126:16775380,0,0,0,3.79+.072*_,_===1?.071:.026);for(let _=0;_<18;_++){let d=vt*_/18;h(s,_%3===0?f:a,4.162*ya(d),4.162*on(d),0,.56,_%3?.084:.156,.159,.034,[0,0,d+it/2])}ru(r,t,0,0,0,6.47);for(let _ of[-1,1])for(let d=0;d<3;d++){let p=_*(1.33+.04*d),M=.445-.27*d;u(r,d===0?16763989:o,[[p,M-.22,0],[p+.61*_,M-.169,0],[p+_*(1.26-d*.253),M+.38,0],[p,M+.031,0]],[0,1,2,0,2,3])}}return t.bake(s),t.bake(r),{root:n,core:r,halo:s}}function F1(i,e,t){let n=[];for(let r=0;r<e.length;r++){let s=e[r].pos,a=r?e[r-1].pos:t,o=a.distanceTo(s),l=Math.max(1,Math.round((o-13)/22.65)),f=[];for(let c=0;c<l;c++){let u=(c+.744)/(l+.61),h=a.clone().lerp(s,u),m=Vn(Hp(s.z-a.z,s.x-a.x)+it/2);r>1&&h.addScaledVector(m,.89*on(u*Math.PI)*on(c*.493+r)),h.y+=.586*Math.sin(u*it*2),f.push(h)}for(let c=0;c<f.length;c++){let u=f[c],h=Vn(Hp(s.z-a.z,s.x-a.x));for(let m=-30;m<=30;m+=1.68){let x=u.x+h.x*m,_=u.z+h.z*m,d=i.height(x,_);u.y=su(u.y,d+3.46-I1(m)*.73)}}n.push(f)}return n}function N1(i,e){let t=new Hs(1),n=new _n(t,new Wt({color:16765272}),e),r=new _n(t,new Wt({color:16774064,transparent:!0,opacity:.235,depthWrite:!1}),e),s=new _n(new Qi(.91,.035,6,20),new Wt({color:16774614}),e),a=new _n(t,new Wt({color:16776161}),e*3);for(let f of[n,r,s,a])i.add(f),f.frustumCulled=!1,f.instanceMatrix.setUsage(Br);let o=new Pt;function l(f,c,u){let h=0;for(let m of f){if(m.taken||m.pos.distanceToSquared(u.position)>13924||!m.active)continue;let x=c+m.index*4.3;o.position.copy(m.pos),o.position.y+=on(x*2.4)*.187,o.rotation.set(.19,x*2.64,.24),o.scale.set(.329,.679,.324),o.updateMatrix(),n.setMatrixAt(h,o.matrix),o.scale.multiplyScalar(2.16),o.updateMatrix(),r.setMatrixAt(h,o.matrix),o.quaternion.copy(u.quaternion),o.scale.setScalar(.763+.081*on(x*3.23)),o.updateMatrix(),s.setMatrixAt(h,o.matrix);for(let _=0;_<3;_++){let d=x*2+vt*_/3;o.position.copy(m.pos).add(Be(.628*ya(d),.72*on(d+_),.67*on(d))),o.scale.set(.069,.117,.069),o.updateMatrix(),a.setMatrixAt(h*3+_,o.matrix)}h++}for(let m of[n,r,s,a])m.count=m===a?h*3:h,m.instanceMatrix.needsUpdate=!0}return l}var Yl=class{constructor(e,t,n,r){this.notify=r,this.record=xi("records-2")||{stamps:0,route:0,personal:[0,0],post:0},this.routes=U1.map(s=>s.map(([a,o,l,f])=>({name:a,pos:dn(o,l,f)}))),this.paths=this.routes.map((s,a)=>F1(t,s,a===0?n:dn(898,872,8.74))),this.delivery=Gp(e),this.hidden=Zl.map(([s,a,o,l],f)=>({name:s,pos:dn(a,o,l),g:Gp(e,!0),i:f})),this.wind=[],this.paint=N1(e,240),this.begin(0)}begin(e=0){this.sequence=e,this.stops=this.routes[e%2],this.path=this.paths[e%2],this.time=0,this.index=0,this.combo=0,this.timer=0,this.windCount=0,this.points=0,this.peak=0,this.complete=!1,this.free=!1,this.arc=0,this.best=!1,this.wind=[];for(let[t,n]of this.path.entries())for(let r of n)this.wind.push({segment:t,pos:r,index:this.wind.length,taken:!1,active:!1});this.delivery.root.visible=!0}get goal(){return this.complete||this.free?null:this.stops[this.index]}get stamps(){return this.record.stamps.toString(2).split("1").length-1}save(){xi("records-2",this.record)}update(e,t){if(this.complete)return;this.time+=t,this.timer=su(0,this.timer-t),this.timer===0&&(this.combo=0);let n=e.pos,r=this.goal;for(let s of this.wind)this.free?s.active=!0:s.active=s.segment===this.index,!(!s.active||s.taken)&&n.distanceToSquared(s.pos)<3.71**2&&(e.energy=Xl(1,e.energy+.233),s.taken=!0,this.windCount++,this.combo++,this.peak=su(this.peak,this.combo),this.timer=3.47,this.points+=10*Xl(5,this.combo),this.notify("wind",s.pos,this.combo));for(let s of this.hidden)this.record.stamps&1<<s.i||n.distanceToSquared(s.pos)<5.49**2&&(this.record.stamps|=1<<s.i,this.save(),this.points+=150,e.energy=1,this.notify("seal",s.pos,s));if(r&&n.distanceTo(r.pos)<6.64){if(this.points+=125+Xl(50,5*this.combo),this.record.post++,this.index++,this.arc=1,this.notify("mail",r.pos,r),e.energy=Xl(1,e.energy+.472),!this.goal){this.complete=!0;let a=this.sequence%2,o=this.record.personal[a];this.best=!o||this.time<o,this.best&&(this.record.personal[a]=this.time),this.record.route++,this.notify("done",r.pos,this)}this.save()}}draw(e,t,n){let r=this.goal;if(this.delivery.root.visible=n&&!!r,r&&n){let s=this.delivery;s.root.position.copy(r.pos),s.root.position.y+=.25*on(2.4*t),s.root.quaternion.copy(e.quaternion),s.halo.rotation.z=t*.226,s.core.rotation.z=.125*on(t*2.8),s.core.rotation.y=.175*ya(t*2.7),s.root.scale.setScalar(1+.24*ht(80,240,e.position.distanceTo(r.pos)))}for(let s of this.hidden){let a=s.g;a.root.visible=!!n&&!(this.record.stamps&1<<s.i)&&e.position.distanceToSquared(s.pos)<148**2,a.root.visible&&(a.root.position.copy(s.pos),a.root.position.y+=.231*on(t*2.13+s.i),a.root.quaternion.copy(e.quaternion),a.core.rotation.y=.442*on(t*2.41+s.i),a.core.rotation.z=.27*on(t*1.46))}this.paint(n?this.wind:[],t,e)}};var Fi=`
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
`;function Wp(i,e){let t=_t?21300:44400,n=new Tt({uniforms:{...e.uniforms,course:{value:Be()},fogPower:{value:0}},side:ft,vertexShader:Fi.split("vec3 faceNormal")[0]+`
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
   `}),r=new ci;r.setAttribute("position",jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,2,3,0]);let s=new Float32Array(t*3),a=hn(143);for(let l=0;l<t;l++)s.set([a()*72,a()*72,a()],l*3);r.setAttribute("patchInfo",new yn(s,3)),r.instanceCount=t;let o=new Ke(r,n);return o.frustumCulled=!1,i.add(o),(l,f,c,u)=>{o.visible=!u&&l.position.y<48,o.visible&&(n.uniforms.course.value.copy(f),n.uniforms.fogPower.value=c)}}var{sin:Pn,cos:hr,abs:B1,max:qp,min:rw,sqrt:O1,floor:dr,hypot:k1}=Math,z1=`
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
`,V1=Fi+`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 hue;
varying vec3 pt;
void main(){
 #include <logdepthbuf_fragment>
 float lt=shade(pt,vec3(0.,1.,0.));
 gl_FragColor=vec4(hue*(.743+.326*lt),1.);
}
`;function H1(i,e){let t=hn(86271),n=new Map,r={...e.uniforms,energy:{value:0},direction:{value:Be(1,0,0)}},s=new Tt({uniforms:r,vertexShader:z1,fragmentShader:V1,side:ft}),o=[[0,.13,1],[-.43,.042,.26],[-.369,.18,-.421],[0,0,-1],[.368,.122,-.38],[.56,.084,.407],[0,.26,0]].flat();function l(d,p,M,S,g,R){let T=dr(d/68)*200+dr(p/68);n.has(T)||n.set(T,[[],[],[]]);let b=R[dr(t()*R.length)],E=.832+t()*.183;n.get(T)[M].push([d,g,p,S,b[0]*E,b[1]*E,b[2]*E,vt*t()+M*15])}let f=[[.981,.737,.24],[.817,.562,.23],[.81,.461,.192],[.704,.551,.254],[.657,.645,.261],[.938,.707,.318]],c=[[1,.617,.696],[1,.817,.855],[1,.929,.788],[.989,.909,.927],[1,.634,.667],[1,.568,.599]],u=[[.54,.687,.282],[.664,.793,.32],[.462,.661,.262],[.818,.833,.283]],h=e.ground,m=e.height,x=[];for(let[d,p,M,S,g]of e.data.trees){let R=g===2||g===6||t()<.128;for(let T=0;T<(_t?13:21);T++){let b=vt*t(),E=.3+8.46*O1(t()),v=d+E*hr(b),y=p+E*Pn(b),A=h(v,y);if(A===9){T%6===0&&x.push([v,y]);continue}![5,6,1].includes(A)||m(v,y)>.41||l(v,y,0,(.058+t()*.136)*(R?.78:1),A===6?.113:.206,R?c:f)}}for(let d of e.data.roads)for(let p=1;p<d.length;p++){let M=d[p-1],S=d[p],g=S[0]-M[0],R=S[1]-M[1],T=k1(g,R);if(!(T<.08))for(let b=0;b<T*(_t?1.65:3.24);b++){let E=t(),v=(2.7+t()*2.43)*(t()>.5?1:-1),y=M[0]+g*E-R/T*v,A=M[1]+R*E+g/T*v;t()<.17&&(y+=t()*4-2,A+=t()*4-2);let L=h(y,A);(L===6||L===5)&&m(y,A)<.29&&l(y,A,0,t()*.104+.071,L===6?.109:.178,t()<.136?c:f)}}for(let d=0;d<3400;d++){let p=ua(898)+(t()-.5)*20.9,M=ns(668)+t()*179;h(p,M)===9&&x.push([p,M])}for(let[d,p]of x){let M=t()<.37,S=B1(d)<12&&p>ns(669)?.168:.041;for(let g=0;g<(_t?4:9);g++){let R=d+1.51*(t()-.5),T=p+1.58*(t()-.5);h(R,T)!==9||m(R,T)>.31||(l(R,T,1,.153+t()*.215,S,u),M&&g%2===0&&l(R+.02,T,2,.237+t()*.26,S,c))}}let _=[];for(let[d,p]of n)for(let M=0;M<3;M++){if(!p[M].length)continue;let S=new ci,g=[],R=[];if(!M)g=o,R=[6,0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0];else if(M===1)g=[-.13,0,0,.13,0,0,-.35,.94,.26,0,0,-.11,0,0,.09,.26,.63,-.32,.18,0,0,.34,0,0,.37,1.15,.07],R=[0,1,2,3,4,5,6,7,8];else for(let y=0;y<5;y++){let A=y*vt/5,L=hr(A),I=Pn(A);g.push(0,.81,0,.179*L-.122*I,1,.179*I+.122*L,.31*L,.943,.31*I,.17*L+.115*I,1,.17*I-.115*L),R.push(y*4,y*4+1,y*4+2,y*4,y*4+2,y*4+3)}S.setAttribute("position",jt(g,3)),S.setIndex(R);let T=[],b=[],E=new Gt;for(let y of p[M])T.push(...y.slice(0,4)),b.push(...y.slice(4)),E.expandByPoint(Be(y[0],y[1],y[2]));S.setAttribute("place",new yn(new Float32Array(T),4)),S.setAttribute("seed",new yn(new Float32Array(b),4)),S.instanceCount=p[M].length,S.boundingBox=E.expandByScalar(1.66),S.boundingSphere=E.getBoundingSphere(new nn);let v=new Ke(S,s);i.add(v),_.push(v)}return(d,p,M)=>{r.energy.value=ht(1,24,p.speed),r.direction.value.set(hr(p.yaw),0,Pn(p.yaw));for(let S of _)S.visible=!M&&S.geometry.boundingBox.distanceToPoint(d.position)<(_t?58:79)}}function fs(i,e,t=.78){let r=new Float32Array(324),s=new Float32Array(432),a=[],o=new Ge(e);for(let m=0;m<54;m++){for(let _=0;_<2;_++)s.set([o.r,o.g,o.b,t*(1-m/54)**1.3],m*8+_*4);let x=m*2;m>0&&a.push(x-2,x-1,x,x,x-1,x+1)}let l=new dt;l.setAttribute("position",new At(r,3).setUsage(Br)),l.setAttribute("color",new At(s,4)),l.setIndex(a);let f=new Ke(l,new Wt({vertexColors:!0,transparent:!0,side:ft,depthWrite:!1}));f.frustumCulled=!1,f.renderOrder=81,i.add(f);let c=[],u=-10;function h(m,x,_,d,p){if((d<u||d-u>.257||p<.008)&&(c=[],f.visible=!1,u=d,p<.008))return;for(!c.length||d-u>.0138?(c.unshift([m.clone(),x.clone(),_,d]),c.length>54&&c.pop(),u=d):c[0]&&(c[0]=[m.clone(),x.clone(),_,d]);c.length&&c.at(-1)[3]<d-.788;)c.pop();f.visible=c.length>1,f.material.opacity=p;let M=c.length;for(let S=0;S<M;S++){let[g,R,T,b]=c[S],E=(d-b)/.788;for(let v=0;v<2;v++){let y=(v?1:-1)*(1-E**1.42)*T;r.set([g.x+R.x*y,g.y+R.y*y+Pn(15*b+E)*E*.079,g.z+R.z*y],S*6+3*v)}}l.setDrawRange(0,6*qp(0,M-1)),l.attributes.position.needsUpdate=!0}return h}function Xp(i,e,t){let n=H1(i,e),r=Wp(i,e),s=Be(),a=hn(51125),o=[],l=_t?1580:2980,f=new dt;f.setAttribute("position",jt([-.18,0,-.93,-.61,.216,-.33,-.55,.216,.442,0,.119,.93,.565,.256,.432,.46,.137,-.46,0,0,0],3)),f.setIndex([6,0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0]),f.computeVertexNormals();let c=new _n(f,new rn({side:ft,emissive:1641478}),l);c.instanceMatrix.setUsage(Br),c.frustumCulled=!1,i.add(c);let u=new Pt,h=new Ge,m=[16760640,13728291,15112990,15710516,16243560,12040007],x=[16749231,16636382,16769461,16742541,16756394,16763617],_=[14546687,9755116,16383231,14347770],d=[fs(i,16777215),fs(i,16777215),fs(i,16762739),fs(i,16762739)],p=[fs(i,15399679,.61),fs(i,15399679,.61)],M=is(128,128,L=>{let I=L.createRadialGradient(64,64,0,64,64,64);I.addColorStop(0,"rgba(34,37,61,0.7)"),I.addColorStop(.47,"rgba(37,42,53,0.54)"),I.addColorStop(1,"rgba(57,62,78,0)"),L.fillStyle=I,L.fillRect(0,0,128,128)}),S=new Ke(new Bn(3.9,4.5),new Wt({transparent:!0,map:M,depthWrite:!1}));S.rotation.x=-it/2,i.add(S);let g=0,R=0,T=0,b=0,E=Be(2e3,2e3,2e3);function v(L,I,D,k,F,O,B,q,Q,j,oe){o.length>=l&&(o[0]=o.pop()),o.push({x:L,y:I,z:D,vx:k,vy:F,vz:O,k:B,size:q,color:Q,left:j,life:j,spin:oe,phase:a()*vt})}function y(L,I){for(let D=0;D<(I?121:26);D++){let k=a()*vt,F=(I?8:4)*(.4+.9*a());v(L.x,L.y,L.z,F*hr(k),a()*9-2,F*Pn(k),3,.057+a()*.138,D%2?16758325:16773321,a()*.67+.46,a()*9)}}function A(L,I,D,k,F=!1,O=!1){n(L,I,O);let B=I.pos,q=I.speed,Q=ht(1.7,22,q),j=hr(I.yaw),oe=Pn(I.yaw),ue=e.height(B.x,B.z),Z=e.ground(B.x,B.z),G=Z===7&&B.y<4.16&&ue<.54,le=Fe(I.burst||0),N=ht(14,2.7,B.y),Y=F?0:ht(1.16,16,q)*N;B.distanceToSquared(E)>18**2&&(o.length=0),E.copy(B),r(L,s.set(j,0,oe),Y,O),S.visible=!F&&I.altitude<29,S.visible&&(S.position.set(B.x+.25,Math.max(ue+.076,G?.234:.279),B.z-.23),S.rotation.z=-I.yaw+it/2,S.material.opacity=.88*ht(24,.7,I.altitude),S.scale.setScalar(1+.071*I.altitude));let ae=Be(0,1,0).applyQuaternion(t.pivot.quaternion);ae.y+=.06;for(let re=0;re<2;re++){let K=re===0?-1:1,ee=t.anchor(1.397*K,.343,1.282);d[re](ee,ae,.016+I.burst*.032,k,F?0:Fe(.24+.39*Q+I.burst*.55)),d[re+2](t.anchor(1.27*K,.265,1.239),ae,.01+I.burst*.022,k,F?0:.848*I.burst);let U=Be(B.x-j*.74-oe*K*.926,.229,B.z-oe*.74+j*K*.926);p[re](U,Be(-oe,0,j),.139+.059*Pn(k*6.3+re),k,G?Y*.69:0)}for(R+=F?0:D*(_t?32:57)*(.36+N*.89);R>=1;){R--;let re=(a()-.126)*26,K=(a()-.5)*26,ee=x[dr(a()*x.length)];a()>.89&&(ee=m[dr(a()*m.length)]),v(B.x+re*j-K*oe,B.y+a()*9-2,B.z+re*oe+K*j,.64+a(),-.357,a()-.5,0,.024+a()*.071,ee,1.65+a()*1.25,1.42+a()*3)}for(b+=F?0:D*(_t?204:408)*(.135+.84*N+.44*le)*ht(3.6,13,q);b>=1;){b--;let re=a()<.5?-1:1,K=a(),ee=a()*1.2,U=t.anchor(re*(1.135+.557*a()),.193+.3*a(),.583+ee*.55),Ce=q*(.38+.29*a()),xe=G&&a()<.51?_:x;v(U.x,U.y,U.z,j*Ce,(a()-.23)*2,oe*Ce,4,.041+.091*K,xe[dr(a()*xe.length)],1.07+.94*a(),re*(5.13+6*a()));let _e=o[o.length-1];_e.dx=-oe*re,_e.dz=j*re,_e.u=.16+a()*.745,_e.speed=7.56+4.16*a(),_e.phase=a()*2.21-.83}let ce=G?491:Z===9?573:408;for(g+=D*Y*ce*(1+.77*I.burst)*(_t?.713:1),T=G?2:Z===9?1:0;g>=1;){g--;let re=a(),K=a()<.5?-1:1,ee=(a()-.44)*3.56,U=(.279+a()*(G?.959:3.64))*K,Ce=B.x+j*ee-U*oe,xe=B.z+oe*ee+U*j,_e=(G?2.61:1.72)+.125*q,de=j*q*.352-oe*K*_e*(.44+re),Ve=oe*q*.352+j*K*_e*(.44+re),me=G?_:Z===9||a()<.734?x:m,C=.21+a()*.16;v(Ce,C,xe,de,(G?4.94:6.81)*(.372+a()*.899)*(1+I.burst*.34),Ve,G?2:1,(G?.025:.047)+a()*(G?.086:.098),me[dr(a()*me.length)],(G?.76:1.74)+a()*.4,K*(3+7*a()))}for(let re=o.length-1;re>=0;re--){let K=o[re];K.left-=D;let ee=K.life-K.left;if(K.left<=0||K.y<.154||O){o[re]=o[o.length-1],o.pop();continue}let U=G1(K.k===4?.97:K.k===2?1.82:K.k===3?3.87:K.k===0?.11:2.34,D);if(K.vx*=U,K.vz*=U,K.k==1||K.k==3){let Ce=K.phase+ee*K.spin;K.vx+=Pn(Ce)*D*11,K.vz+=hr(Ce)*D*11,K.vy=qp(-2.99,K.vy-D*(10.46+3.21*Pn(Ce)))}K.k===2&&(K.vy-=D*18.06),K.k===0&&(K.vy=-.51+.234*Pn(ee*3.54)),K.x+=D*K.vx,K.y+=D*K.vy,K.z+=D*K.vz}for(let[re,K]of o.entries()){let ee=K.life-K.left,U=K.size*ht(0,.18,K.left)*ht(0,.086,ee);if(u.position.set(K.x,K.y,K.z),K.k===4){let Ce=K.phase+ee*K.speed,xe=(.132+2.84*ee)*K.u,_e=Pn(Ce)*xe+ee*2.63+.17*ee*Pn(K.phase);u.position.x+=K.dx*_e,u.position.z+=K.dz*_e,u.position.y+=(1-hr(Ce))*xe+.703*ee-1.52*ee**2}U*=ht(.74,2.21,L.position.distanceTo(u.position)),u.rotation.set(K.spin*ee,K.phase+4.22*ee,ee*3.2),u.scale.set(U,K.k===2?U*.54:U,K.k===2?U*1.82:U),u.updateMatrix(),c.setMatrixAt(re,u.matrix),c.setColorAt(re,h.setHex(K.color))}c.count=o.length,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}return{update:A,shower:y,clear:()=>{o.length=g=R=b=0},count:()=>o.length,kind:()=>T}}function G1(i,e){return Math.exp(-i*e)}var W1=`
varying vec3 eye;
void main(){
  eye=position;
  gl_Position=projectionMatrix * modelViewMatrix * vec4(position,1.);
  gl_Position.z=gl_Position.w*.99996;
}`,q1=`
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
`,X1=`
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
`,Y1=`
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
`;function Yp(i,e,t){let n=hn(1496),r=new Ke(new ji(2368,50,29),new Tt({uniforms:e,vertexShader:W1,fragmentShader:q1,side:Nt,depthTest:!1,depthWrite:!1}));r.renderOrder=-200,r.frustumCulled=!1,i.add(r);let s=[],a=[],o=[];function l(M,S,g,R,T){let b=s.length/3;for(let E of[M,S,g,R])s.push(...E),a.push(...T);o.push(b,b+1,b+2,b,b+2,b+3)}let f=2400;l([-f,-.27,-f],[f,-.27,-f],[f,-.27,f],[-f,-.27,f],[.76,.8,.695]);let c=3;for(let M=0;M<c;M++){let S=1e3+379*M,g=[],R=24+101*M;for(let T=0;T<266;T++){let b=vt*T/266,E=Math.cos(b),v=Math.sin(b),y=.67+Math.cos(b*7+2.3*M)*.187+Math.sin(b*17+M)*.126+Math.cos(b*43-M)*.076+.102*n();y*=R*(1-.594*v-.273*E),y+=28,g.push([E*S-80,y,v*S-55])}for(let T=0;T<g.length;T++){let b=g[T],E=g[(T+1)%g.length],v=.4+n()*.06+.06*M;l([b[0]*.79,-2,b[2]*.79],b,E,[E[0]*.79,-2,E[2]*.79],[v,v+.123,v+.169])}}function u(M,S,g,R,T,b){let E=[b,b-.005,b+.004],v=[[M-g,-1,S-R],[M-g,-1,S+R],[M+g,-1,S+R],[M+g,-1,S-R]],y=v.map(([A,L,I])=>[A,T,I]);for(let A=0;A<4;A++)l(v[A],v[(A+1)%4],y[(A+1)%4],y[A],E.map(L=>L*[.92,.98,.78,.81][A]));l(...y,E.map(A=>A+.036))}for(let M=-9;M<=7;M++)for(let S=-11;S<10;S++){let g=114*M+8*n(),R=83*S+11*n();if(Kn(g,R,t.site))continue;let T=2e3,b=t.site.at(-1);for(let y of t.site){let A=y[0]-b[0],L=y[1]-b[1],I=Fe(((g-b[0])*A+(R-b[1])*L)/(A*A+L*L));T=Math.min(T,Math.hypot(g-(b[0]+A*I),R-(b[1]+L*I))),b=y}if(T<81||n()<(g<-308?.74:.46))continue;let E=8+Math.pow(n(),1.8)*53,v=.709+.19*n();for(let y=-1;y<2;y++){let A=E+4*n();u(g+5*n(),R+y*21,24+14*n(),6+n()*3,A,v),n()>.6&&u(g,R+y*21,8,4,A+3,v*.86)}}let h=new dt;h.setAttribute("position",jt(s,3)),h.setAttribute("tint",jt(a,3)),h.setIndex(o);let m=new Ke(h,new Tt({uniforms:e,side:ft,vertexShader:X1,fragmentShader:Y1}));m.renderOrder=26,i.add(m);let x=new qt,_=new Ei;_.moveTo(0,0),_.bezierCurveTo(.26,.179,.548,.152,.853,.26),_.bezierCurveTo(.58,.059,.42,-.112,.16,-.142),_.lineTo(.018,-.272);let d=new $i(_,5);d.rotateX(it/2);let p=new rn({color:16249832,side:ft});for(let M=0;M<17;M++){let S=new Ke(d,p),g=new Ke(d,p),R=new qt;R.add(S,g),g.scale.x=-1,R.scale.setScalar(.72+n()*.58),x.add(R)}return i.add(x),(M,S)=>{r.position.copy(M.position);for(let[g,R]of x.children.entries()){let T=S*(g<9?.171:.119)+g*.347,b=g<9?25:57,E=b+2.57*(g%5),v=Math.sin(S*6+g*1.17)*.448*(.5+.5*Math.sin(S*1.56+g*.17))+.15;R.children[0].rotation.z=v,R.children[1].rotation.z=-v,R.position.set(ua(g<9?794:935)+E*Math.cos(T),(g<9?10:42)+Math.sin(T*1.5)*2.29+.54*g,ns(g<9?700:518)+E*Math.sin(T)),R.rotation.y=-T,R.rotation.z=-.22*Math.sin(T)}}}function Zp(i){let e=is(768,512,t=>{if(t.scale(25.6,25.6),t.fillStyle=i?"#df2033":"#205abb",t.fillRect(0,0,30,20),!i){t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.font="600 6px Arial,sans-serif",t.fillText("BISTU",15,10);return}t.translate(30,0),t.scale(-1,1),t.fillStyle="#ffda2c";for(let[n,r,s]of[[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){let a=s===3?-it/2:Math.atan2(5-r,5-n);t.beginPath();for(let o=0;o<10;o++){let l=a+it*o/5,f=o%2===0?s:.381966*s;t.lineTo(n+f*Math.cos(l),r+f*Math.sin(l))}t.closePath(),t.fill()}});return e.anisotropy=4,new rn({map:e,emissive:1970197,side:ft})}function Jp(i){let e=[Zp(!1),Zp(!0)],t=[];for(let n=0;n<2;n++)for(let r=-1;r<=1;r++){let s=n?1125:898+3*r,a=n?496+3*r:666,o=(n?17.36:19.19)-(r?2:0),l=new Bn(1,1,19,7),f=new Ke(l,e[+!r]);f.position.copy(dn(s,a,o)),l.boundingSphere=new nn(new z(-1,-.84,0),2.46),i.add(f),t.push([f,n*1.6+r*.51])}return(n,r)=>{for(let[s,a]of t){let o=s.position.distanceTo(r.position);if(s.visible=o<451,!s.visible)continue;let{position:l,uv:f}=s.geometry.attributes;for(let c=0;c<l.count;c++){let u=1-f.getX(c),h=1-f.getY(c),m=n*4.78-8.96*u+a+.604*h,x=.051+(.148+.11*u)*Math.sin(m)+.054*Math.sin(2.4*m-h)+.133*Math.sin(.93*n+.55*h);l.setXYZ(c,-.054-2.396*u+.039*u*Math.cos(2*m),-1.64*h-.089*u+u*.086*Math.cos(m+.47),u*x)}l.needsUpdate=!0,s.geometry.computeVertexNormals()}}}function Z1(){let i=hn(2414),e=512,t=is(e*2,e*2,n=>{function r(s,a,o,l,f,c){let u=Fe(Math.round(c),35,255);n.fillStyle="rgb("+u+","+u+","+u+")",n.beginPath(),n.ellipse(s,a,o,l,f,0,vt),n.fill()}for(let s=0;s<4;s++){if(n.save(),n.translate(s%2*e+256,(s>>1)*e+256),s===3)for(let a=0;a<38;a++){let o=i()*339+122,l=(i()-.5)*361,f=0;for(let c=0;c<o;c+=3+i()*2){f+=i()*1.72-.86;let u=l*(.44+.56*c/o)+f+12*Math.sin(c*.011+a);r(u,-235+c,i()*2+1.47,7+i()*7,(i()-.5)*.84,154+97*i())}}else for(let a=0;a<(s===0?216:s===1?90:47);a++){let o=a*2.4,l=Math.sqrt(i())*(s===2?166:179),f=Math.cos(o)*l,c=Math.sin(o)*l,u=143+58*i()-c*.136+(.5-i())*25;s===0&&r(.859*f,.859*c,32+17*i(),31+27*i(),i()*vt,u-33);for(let h=0;h<(s===2?21:38);h++){let m=i()*vt,x=48*Math.sqrt(i()),_=f+x*Math.cos(m),d=c+x*Math.sin(m),p=u-d*.042+i()*66-23;r(_,d,(s===2?4.65:3.51)+i()*4.04,(s===2?8.96:6.86)+i()*7.36,m+.61*i(),p)}}n.restore()}});return t.colorSpace=kn,t.anisotropy=2,t}var J1=`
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
`,K1=Fi+`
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
`,$1=["","68983e","8caa4d","588240","517a3c","739840","91af54"];function j1(i,e){let t=new ci,n=new Bn(1,1);t.index=n.index,t.setAttribute("position",n.attributes.position),t.setAttribute("uv",n.attributes.uv);let r=[],s=[],a=[];for(let f of i)r.push(...f.slice(0,4)),s.push(...f.slice(4,8)),a.push(...f.slice(8,12));for(let[f,c]of[["xyzr",r],["dye",s],["attr",a]])t.setAttribute(f,new yn(new Float32Array(c),4));t.instanceCount=i.length;let o=new Gt;for(let f of i)o.expandByPoint(Be(f[0],f[1],f[2]));o.expandByScalar(6),t.boundingBox=o,t.boundingSphere=o.getBoundingSphere(new nn);let l=new Ke(t,e);return l.renderOrder=12,l}function Kp(i,e,t,n){let r=hn(11691),s=new Map,a=Z1(),o=new Tt({uniforms:{...e,uLeaves:{value:a}},vertexShader:J1,fragmentShader:K1,side:ft}),l=new Set(t.willow.map(u=>u[0].toFixed(2)+"/"+u[1].toFixed(2))),f=$1.map(u=>u?u.match(/../g).map(h=>parseInt(h,16)/255):[.4,.54,.23]);for(let[u,h,m,x,_,d]of t.trees){let v=function(L,I,D,k,F,O,B,q){let Q=r()*.158+q-.073;M[L].push([D,k,F,O,g[0]*Q,g[1]*Q,g[2]*Q,I,B,r()*13,r(),r()])},p=Math.floor(u/141)*100+Math.floor(h/141),M=s.get(p);M||(M=[[],[],[]],s.set(p,M));let S=l.has(u.toFixed(2)+"/"+h.toFixed(2)),g=f[_],R=(d?.684:1)*m,T=(d?.81:.634)*x,b=x*(d?.66:.715),E=vt*r();v(0,0,u,b,h,R*2.56,T*1.19,.906);let y=_t?4:6;for(let L=0;L<y;L++){let I=E+2.399*L,D=r()*.88-.38,k=(.41+r()*.41)*R*Math.sqrt(1-D*D),F=u+Math.cos(I)*k,O=b+T*D*.6,B=h+Math.sin(I)*k,q=.93+r()*.44;v(1,1,F,O,B,R*1.52*q,T*.715*q,.994+.116*D)}let A=_t?8:16;for(let L=0;L<A;L++){let I=E+2.399*L,D=1-2*(L+.5)/A,k=(.722+.239*r())*R*Math.sqrt(1-D*D),F=u+Math.cos(I)*k,O=b+T*D*.47,B=h+k*Math.sin(I);v(2,2,F,O,B,R*(.924+r()*.69),(.342+r()*.195)*T,.982+.11*D)}if(S)for(let L=0;L<(_t?6:10);L++){let I=E+vt*L/10,D=.876*R;v(1,3,u+D*Math.cos(I),x*.438,h+D*Math.sin(I),R*.935,x*.58,.992+r()*.144)}}let c=[];for(let u of s.values()){let h=j1(u.flat(),o);i.add(h),c.push([h,u[0].length,u[0].length+u[1].length,h.geometry.instanceCount])}return(u,h,m,x)=>{let _=x*(_t?.815:1);for(let[d,p,M,S]of c){let g=d.geometry.boundingBox.distanceToPoint(u.position);d.visible=g<(m?160:860),d.geometry.instanceCount=g<89*_?S:g<237*_?M:p}}}var Q1=`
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
`,e_=Fi+`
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
`;async function $p(i,e){let t=await $c("campus.bin"),n=new Uint32Array(t,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),s=4+n,[a,o]=r.origin,[l,f]=r.size,c=new Uint8Array(t,s+r.height,l*f*4).slice(),u=new Uint8Array(t,s+r.terrain,l*f).slice();function h(A,L){let I=Math.floor((A-a)*2),D=Math.floor((L-o)*2);return I<0||I>=2*l||D<0||D>=2*f?0:c[D*l*2+I]*.2}function m(A,L){let I=Math.floor(A-a),D=Math.floor(L-o);return I<0||I>=l||D<0||D>=f?0:u[D*l+I]}let x=new Uint8Array(t,s+r.shade,l*f*16),_=4;if(e.capabilities.maxTextureSize<4*l){_=2;let A=new Uint8Array(l*f*4);for(let L=0;L<f*2;L++)for(let I=0;I<l*2;I++){let D=L*8*l+2*I;A[L*l*2+I]=x[D]+x[D+1]+x[D+l*4]+x[D+l*4+1]+2>>2}x=A}else x=x.slice();let d=new fi(x,l*_,f*_,di);d.minFilter=d.magFilter=Zt,d.needsUpdate=!0;let p=new fi(u,l,f,di);p.minFilter=p.magFilter=Ht,p.needsUpdate=!0;let M={uGround:{value:p},uShade:{value:d},uOrigin:{value:new Ae(a,o)},uSpan:{value:new Ae(l,f)},uSun:{value:Be(...r.light)},uTime:{value:0},uNoise:{value:Np(1391)},uHero:{value:Be(0,99,0)}},S=new Tt({uniforms:M,vertexShader:Q1,fragmentShader:e_,side:ft}),g=[],R=new Map,T=r.colors.flat();for(let[A,L,I,D,k,F,O,B,q,Q,j,oe,ue,Z]of r.meshes){let G=new Uint16Array(t,s+L,k*3),le=new Uint8Array(t,s+I,k),N=new Float32Array(k*3),Y=new Uint8Array(k*4),ae=0,ce=0,re=0;for(let de=0;de<k;de++){ae=ae+G[de]&65535,ce=ce+G[k+de]&65535,re=re+G[2*k+de]&65535;let Ve=de*3,me=de*4,C=le[de]*4;N[Ve]=q+oe*ae,N[Ve+1]=Q+ue*ce,N[Ve+2]=j+Z*re,Y[me]=T[C],Y[me+1]=T[C+1],Y[me+2]=T[C+2],Y[me+3]=T[C+3]}let K=new Uint16Array(t,s+D,F).slice();for(let de=1;de<F;de++)K[de]+=K[de-1];let ee=new dt;ee.setAttribute("position",new At(N,3)),ee.setAttribute("ink",new At(Y,4,!0)),ee.setIndex(new At(K,1)),ee.computeBoundingSphere();let U=new Ke(ee,S);U.name=A;let Ce=R.get(A);Ce||(Ce=new qt,Ce.name=A,R.set(A,Ce),i.add(Ce)),Ce.add(U);let xe=ee.boundingSphere,_e=xe.radius>130?new Gt().setFromBufferAttribute(ee.getAttribute("position")):null;g.push({m:U,s:xe,g:ee,medium:O,far:B,indexCount:F,bound:_e,k:A})}x=null,t=null;let b=Yp(i,M,r),E=Jp(i),v=Kp(i,M,r,m);function y(A,L,I,D,k=1){M.uTime.value=L,M.uHero.value.copy(I),E(L,A),b(A,L),v(A,L,D,k);let F=(_t?.76:1)*k;for(let[O,B]of R)B.visible=O!==D&&!(D==="A2"&&O==="A4"),D&&D!=="WC"&&O==="BASE"&&I.y<.23&&(B.visible=!1),D==="LIB"&&O==="ATR"&&(B.visible=!1);for(let O of g){let{g:B,s:q,m:Q,medium:j,far:oe,indexCount:ue,bound:Z,k:G}=O,le=Z?Z.distanceToPoint(A.position):Math.max(0,A.position.distanceTo(q.center)-q.radius),N=le/F,Y=N<96?ue:N<243?j:oe;(G==="ROADS"||G==="BASE"||G==="WALK"||G==="BR"||G==="CULT")&&(Y=ue),(G==="LIB"||G==="GS"||G==="GE"||G==="GN"||G==="PAV")&&(Y=N<155?ue:j),Q.visible=Y>0&&le<(D?269:1060),B.drawRange.count!==Y&&B.setDrawRange(0,Y)}}return{data:r,height:h,ground:m,uniforms:M,update:y,groups:R,land:b,grove:v}}var t_=`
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
`,n_=`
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
`;var i_=(i,e)=>{let t=n=>n.split(" ").includes(i);return e?t("floor vinyl paper concrete tile")?"insidefloor":t("birch oak cedar walnut wood court")?"woodwork":t("alt wall panel")?"plaster":i==="lid"?"ceiling":"":t("stone sand sand2 side beige cream pearl")?"cladding":t("tint glass slate pale sky")?"curtain":t("brick tile clay terra russet")?"brickwall":t("grass lawn dune soil")?"yard":t("drive asphalt pebble roof roof2 roof3")?"road":t("pave granite walk path space")?"paving":t("water deep lake stream")?"water":t("wood wood2 bark trunk")?"woodwork":i.startsWith("leaf")||t("hedge hedge2 shrub")?"leaves":""},r_={cladding:`vec2 uv=uvM/vec2(1.19,.59);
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
tinted*=.93+.39*(shNoise(uv)-.5)+speck(uvM*14.3,.58)+speck(uvM*52.,.26);`};function au(i,e,t=!1){let n=i_(e,t);return!n||i.userData.finished||(i.userData.finished=!0,i.customProgramCacheKey=()=>n,i.onBeforeCompile=r=>{r.vertexShader=`varying vec3 vPosCampus;
`+r.vertexShader.replace("#include <project_vertex>",["vec4 vp0=vec4(transformed,1.0);","#ifdef USE_INSTANCING","vp0=instanceMatrix * vp0;","#endif","vPosCampus=(modelMatrix*vp0).xyz;","#include <project_vertex>"].join(`
`)),r.fragmentShader=`varying vec3 vPosCampus;
`+t_+(n==="curtain"||n==="water"?n_:"")+r.fragmentShader,r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",["#include <color_fragment>","vec3 pScene=vPosCampus; vec3 eyeVec=pScene-cameraPosition; float meters=length(eyeVec);","vec3 sceneN=normalize(cross(dFdx(pScene),dFdy(pScene)));","vec3 an=abs(sceneN);float horiz=smoothstep(.54,.88,an.y);","vec2 uvM=an.y>.7?pScene.xz:(an.x>an.z?pScene.zy:pScene.xy);","vec3 tinted=diffuseColor.rgb;",r_[n],"diffuseColor.rgb=max(vec3(.002),tinted);"].join(`
`))}),i}var{sin:ou,cos:lu,PI:s_,ceil:a_,floor:o_}=Math,fu={},l_=new vn;function jp(i,e,t){function n(l){if(fu[l])return fu[l];let f="#"+i.palette[l];if(!i.palette[l])throw Error("unknown "+l);let c=l==="light"?new Wt({color:16777215}):new rn({color:f});return l==="glass"&&(c.transparent=!0,c.opacity=.224,c.depthWrite=!1),["metal","iron","silver","ink","blue"].includes(l)&&(c.metalness=.2,c.roughness=.48),fu[l]=au(c,l,!0)}function r(l,f,c){let u=l.map(([_,...d])=>{let p=new Ei(_.map(([M,S])=>new Ae(M,-S)));return d.forEach(M=>p.holes.push(new Ji(M.map(([S,g])=>new Ae(S,-g))))),p}),h=new $i(u);h.rotateX(-s_/2);let m=n(f).color,x=new Ke(h,new rn({color:m,side:ft}));return x.position.y=c,x.receiveShadow=!0,au(x.material,c>0?"lid":f,!0),x}function s(l){let f=l.length;if(!f)return;let c=6,u=288,h=72,m=u*c,x=a_(f/c)*h,_=document.createElement("canvas");_.width=m,_.height=x;let d=_.getContext("2d",{alpha:!1}),p=[],M=[],S=[];for(let T=0;T<f;T++){let[b,E,v,y,A,L,I,D]=l[T],k=T%c*u,F=o_(T/c)*h;d.fillStyle=D===2?"#f8f9fa":D===1?"#174493":D===3?"#181d24":"#243958",d.fillRect(k,F,u,h),d.fillStyle=D===2?"#174493":D===3?"#f16455":"#fff",d.font='600 40px "Microsoft YaHei", sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText(b,k+u/2,F+h*.516,u*.924);for(let[B,q]of[[-1,-1],[1,-1],[1,1],[-1,1]])p.push(E+B*A*.5*lu(I),y+q*L*.5,v+B*A*.5*ou(I)),S.push((k+u*(.5+.496*B))/m,1-(F+h*(.5-.479*q))/x);let O=4*T;M.push(O,O+1,O+2,O,O+2,O+3)}let g=new Zi(_);g.colorSpace=Ft,g.anisotropy=2;let R=new dt;return R.setAttribute("position",new lt(p,3)),R.setAttribute("uv",new lt(S,2)),R.setIndex(M),new Ke(R,new Wt({map:g,side:Nn}))}function a(l){let f=new qt;f.name=l.id,f.position.y=l.z;let c={},u={},h=(p,M)=>p==="light"||M>l.h-.84&&["silver","panel","metal","white","gold","iron","ink","red"].includes(p);function m(p,M,S,g,R,T,b,E,v=0){let y=p+(h(p,g)?"+":""),A=c[y]||=[],L=lu(E),I=ou(E);A.push(L*R,0,I*R,0,0,b,0,0,-I*T,v,L*T,0,M,g+b*.5,S,1)}for(let p of l.blocks)m(...p);for(let[p,M,S,g,R]of l.props){let T=lu(R),b=ou(R);for(let[E,v,y,A,L,I,D,k]of i.assets[p])m(E,M+v*T-y*b,S+v*b+y*T,g+A,L,I,D,R+k)}let x=l.h;for(let[p,M]of Object.entries(c)){let S=p.replace("+",""),g=new _n(l_,n(S),M.length/16);g.instanceMatrix.array.set(M),g.instanceMatrix.needsUpdate=!0,g.castShadow=S!=="glass"&&!p.endsWith("+"),g.receiveShadow=S!=="light",g.computeBoundingSphere(),f.add(g)}f.add(r(l.deck||l.floor,l.fm,0));let _=r(l.lid||l.floor,"wall",x);_.receiveShadow=!1,f.add(_);let d=s(l.text);return d&&f.add(d),e.add(f),f.updateMatrixWorld(!0),f}function o(l){for(let f of l.children)f.isInstancedMesh?f.dispose():(f.geometry.dispose(),f.material.map&&f.material.map.dispose(),f.material.dispose());e.remove(l),t.renderLists.dispose()}return{chamber:a,unbuild:o}}var{sin:Kl,cos:_a,abs:Qp,hypot:em,max:$l,min:Hw,atan2:Gw}=Math,jl=class{constructor(e,t,n){this.scene=e,this.renderer=t,this.world=n,this.loading=null,this.p=null,this.pending=new Map,this.recent=new Map,this.eye=Be(),this.look=Be(),this.visible=[],this.seq=0,this.error=""}load(){return this.loading?this.loading:(this.error="",this.loading=jc("indoors.bin").then(([e,t])=>(t.botany=this.world.data.trees,this.p=new Vl(e,t),this.rooms=jp(e,this.scene,this.renderer),this.p)).catch(e=>(this.loading=null,this.error=e.message,null)),this.loading)}async fetch(e){if(!this.p||!e||this.pending.has(e))return this.pending.get(e);let t=jc("interiors/"+e+".bin").then(n=>(this.p.B[e].floors.forEach((s,a)=>Object.assign(s,n[a])),!0)).catch(n=>(this.error=n.message,this.pending.delete(e),!1));return this.pending.set(e,t),t}floor(e){if(!e?.blocks)return;let t=e.id,n=this.recent.get(t);n||(n={root:this.rooms.chamber(e),last:this.seq},this.recent.set(t,n)),n.last=this.seq,n.root.visible=!0}choose(e,t){let n=this.p;if(!n)return null;let r=9999,s=null;for(let a of[0,1,2,3,4,6,8,10,12,15,18,21,24,28,32,36,40,44,48,55,65,75,92,113]){let o=a?$l(12,Math.round(a*2.68)):1;for(let l=0;l<o;l++){let f=t+l*2*it/o,c=e.x+a*_a(f),u=e.z+a*Kl(f);if(this.world.height(c,u)>2.46||!n.freeOutside(c,u))continue;let h=n.outdoors(c,u);if(h<.1||this.world.ground(c,u)===0||![0,1,2,3].every(x=>n.freeOutside(c+.46*_a(x*it*.5),u+.46*Kl(x*it*.5))))continue;let m=a*(1.143-.396*_a(f-t))+(this.world.height(c,u)>.69?2.9:0);m<r&&(r=m,s=Be(c,h,u))}if(r<.72*(a+1))break}return s}plan(e,t){let n=this.choose(e,t);if(!n)return null;let r=e.clone(),s=e.y;for(let l=0;l<=75;l++){let f=r.clone().lerp(n,l/75);s=$l(s,this.world.height(f.x,f.z)+2.1)}let a=r.distanceTo(n),o=Fe(.68+a*.021,.823,3.04);return this.curve={start:r,point:n,peak:s,duration:o,age:0,yaw:t},this.curve}descend(e,t){let{start:n,point:r,peak:s,yaw:a,duration:o}=this.curve;this.curve.age+=t;let l=Fe(this.curve.age/o);return e.pos.copy(n).lerp(r,ht(0,.56,l)),e.pos.y=n.y+(s-n.y)*ht(0,.27,l)-(s-(r.y+.637))*ht(.52,1,l),l<.9&&(e.pos.y=$l(e.pos.y,this.world.height(e.pos.x,e.pos.z)+.678)),e.burst=Bt(e.burst,0,10,t),e.bank=Bt(e.bank,0,7,t),e.flip=0,e.pitch=Bt(e.pitch,.097,6.34,t),e.speed=Bt(e.speed,1,5.41,t),l>=1?(this.enter(r,a),!0):!1}enter(e,t){let n=this.p;Object.assign(n,{x:e.x,z:e.z,y:e.y,h:e.y+n.head,yaw:t,pitch:-.031,fl:null,rise:null,walking:!0,falling:!1}),this.refresh()}refresh(){let e=this.p,t=e.fl,n=new Set;this.seq++;let r=s=>{s&&n.add(s)};if(t){r(t),r(t.up),r(t.down);for(let s of t.passages)r(s.f),this.fetch(s.f.k);if(t.k==="LIB"&&t.level>1)for(let s of e.B.LIB.floors)s.level>1&&r(s);if(t.k==="GYM"&&t.level>0)for(let s of e.B.GYM.floors)s.level>0&&r(s)}else{let s=e.doors.map(a=>[a,em(a.x-e.x,a.z-e.z)]).filter(([a,o])=>o<53&&Qp(e.y-a.f.z)<8).sort((a,o)=>a[1]-o[1]);for(let[a,o]of s.slice(0,3))this.fetch(a.f.k),o<27&&(r(a.f),o<11&&!_t&&r(a.f.up))}for(let s of n)this.floor(s);for(let s of this.recent.values())s.last!==this.seq&&(s.root.visible=!1);for(;this.recent.size>Math.max(n.size,_t?5:11);){let[s,a]=[...this.recent].sort((o,l)=>o[1].last-l[1].last)[0];this.rooms.unbuild(a.root),this.recent.delete(s)}this.eye.set(e.x,e.h,e.z),this.look.copy(this.eye).addScaledVector(Vn(e.yaw,e.pitch),4)}walk(e,t){let n=this.p,r=e.walkX,s=e.walkY;n.yaw=an(n.yaw+e.lookX+t*e.yaw*1.82),n.pitch=Fe(n.pitch+e.lookY+t*e.tilt*1.37,-1.45,1.47);let a=t*(n.fl?2.87:4.88)*(e.boost?2.35:1)/$l(1,em(r,s));if(r||s||Qp(n.y+n.head-n.h)>.001){let o=[n.x,n.y,n.z,n.fl,n.rise];n.go((_a(n.yaw)*s-Kl(n.yaw)*r)*a,(Kl(n.yaw)*s+_a(n.yaw)*r)*a,0,t),n.fl&&!n.fl.blocks&&(this.fetch(n.fl.k),[n.x,n.y,n.z,n.fl,n.rise]=o,n.h=n.y+n.head)}this.refresh()}hide(){for(let e of this.recent.values())e.root.visible=!1}clear(){for(let e of this.recent.values())this.rooms.unbuild(e.root);this.recent.clear()}};var{min:jw,max:tm,abs:f_,hypot:nm,sign:c_}=Math,Xe=i=>document.getElementById(i);function $n(i,e=.112){let t=Fe((f_(i)-e)/(1-e));return c_(i)*t*(.73+.27*t)}function im(i){let e=new Set,t=new Set,n=Xe("play"),r=Xe("stick"),s=Xe("nub"),a=null,o=null,l=null,f=[],c=0,u=0,h=0,m=0,x=-500,_=0,d=0,p=0,M=()=>i.accept();function S(){a=o=l=null,x=-500,_=d=c=u=h=m=0,e.clear(),t.clear(),document.querySelectorAll(".held").forEach(v=>v.classList.remove("held")),s.style.transform="",r.style.transform=""}function g(){let v=performance.now();if(i.walking()){i.command("land"),x=-500;return}v-x>32&&v-x<355?(x=-500,i.command("land")):x=v}addEventListener("keydown",v=>{if(v.altKey||v.ctrlKey||v.metaKey||v.code==="Tab"||(["ArrowUp","ArrowLeft","ArrowRight","ArrowDown","Space","PageUp","PageDown"].includes(v.code)&&v.preventDefault(),v.repeat))return;if((v.code==="Enter"||v.code==="Space")&&!M()){i.command("confirm");return}v.code==="Space"&&g();let y={KeyQ:"flip",KeyP:"clean",KeyM:"sound",KeyI:"invert",KeyC:"view",KeyJ:"journal",Escape:"pause",KeyF:"land",KeyG:"full",Enter:"confirm"};y[v.code]&&i.command(y[v.code]),e.add(v.code),/^(Arrow|Key[WASDE])/.test(v.code)&&(_=d=0)}),addEventListener("keyup",v=>e.delete(v.code)),addEventListener("blur",S),addEventListener("contextmenu",v=>v.preventDefault());for(let v of document.querySelectorAll("[data-act]"))v.addEventListener("click",y=>{y.preventDefault(),v.blur(),i.command(v.dataset.act)});for(let v of document.querySelectorAll("[data-press]")){let A=function(){t.delete(y),v.classList.remove("held")},y=v.dataset.press;v.addEventListener("pointerdown",L=>{L.preventDefault(),v.setPointerCapture(L.pointerId),M()&&(y==="brake"&&g(),t.add(y),v.classList.add("held"))});for(let L of["pointerup","pointercancel","lostpointercapture"])v.addEventListener(L,A)}function R(v){if(!M())return;v.preventDefault();let y=v.clientX,A=v.clientY,L=v.pointerId;if(v.pointerType!=="mouse")if(document.body.classList.add("touch"),!a&&(y<innerWidth*.52||v.currentTarget===r)){r.style.transform="";let I=r.getBoundingClientRect(),D=I.left+I.width*.5,k=I.top+I.height*.5,F=tm(28,I.width*.37);nm(y-D,A-k)>I.width*.56&&(r.style.transform="translate("+(y-D)+"px,"+(A-k)+"px)",D=y,k=A),a={id:L,x:D,y:k,radius:F},r.classList.add("held"),T(v)}else o||(o={id:L,x:y,y:A,x0:y,y0:A});else v.button===0&&t.add("mouse"),v.button===2&&(t.add("brake"),g()),l={id:L,x:y,y:A,x0:y,y0:A};if(v.currentTarget?.setPointerCapture)try{v.currentTarget.setPointerCapture(L)}catch{}}function T(v){if(!M())return;let y=v.clientX,A=v.clientY,L=v.pointerId;if(v.pointerType!=="mouse")if(a?.id===L){let I=(y-a.x)/a.radius,D=(A-a.y)/a.radius,k=tm(1,nm(I,D));c=I/k,u=-D/k,s.style.transform="translate("+c*a.radius+"px,"+-u*a.radius+"px)"}else o?.id===L&&(i.walking()?(h+=(o.x-y)*.0062,m+=(o.y-A)*.0051):(_=Fe((y-o.x0)/86,-1,1),d=Fe((o.y0-A)/76,-1,1),p=performance.now()),o.x=y,o.y=A);else i.walking()?l&&(h+=(l.x-y)*.0043,m+=(l.y-A)*.0043,l.x=y,l.y=A):a||(_=Fe((y-innerWidth*.5)/(innerWidth*.361),-1,1),d=Fe((innerHeight*.5-A)/(innerHeight*.399),-1,1),p=performance.now())}function b(v){let y=v.pointerId;a?.id===y&&(a=null,c=u=0,s.style.transform="",r.style.transform="",r.classList.remove("held")),o?.id===y&&(o=null,_=d=0),l?.id===y&&(l=null,t.delete("mouse"),t.delete("brake"))}for(let v of[n,r]){v.addEventListener("pointerdown",R),v.addEventListener("pointermove",T);for(let y of["pointerup","pointercancel","lostpointercapture"])v.addEventListener(y,b)}n.addEventListener("pointerleave",v=>{v.pointerType==="mouse"&&!l&&(_=d=0)});function E(){let v=0,y=0,A=!1,L=!1,I=navigator.getGamepads?.()?.[0];if(I){v=$n(I.axes[0]),y=$n(-I.axes[1]);let j=I.buttons.map(oe=>oe.pressed);A=!!(j[7]||j[0]),L=!!(j[6]||j[1]);for(let[oe,ue]of[[2,"flip"],[3,"view"],[4,"land"],[8,"journal"],[9,"pause"]])j[oe]&&!f[oe]&&i.command(ue);!M()&&j[0]&&!f[0]&&i.command("confirm"),f=j,i.walking()&&(h+=$n(I.axes[2]||0)*.034,m-=$n(I.axes[3]||0)*.029)}let D=j=>e.has(j)?1:0,k=D("ArrowRight")-D("ArrowLeft"),F=D("KeyE")-D("KeyS"),O=D("KeyD")-D("KeyA");!l&&!o&&performance.now()-p>1630&&(_=d=0);let B=O||k||v||$n(c)||$n(_,.126),q=F||D("ArrowUp")-D("ArrowDown")||y||$n(u)||$n(d,.125),Q={x:B,y:F||(i.inverted()?-1:1)*q,brake:!!(D("Space")||t.has("brake")||L),boost:!!(!i.walking()&&D("KeyW")||D("ShiftLeft")||D("ShiftRight")||t.has("boost")||t.has("mouse")||A),walkX:O||v||$n(c),walkY:D("KeyW")-D("KeyS")||D("ArrowUp")-D("ArrowDown")||y||$n(u),lookX:h,lookY:m,yaw:k,tilt:D("PageUp")-D("PageDown")};return h=m=0,Q}return{poll:E,release:S}}function rm(){let i,e,t,n,r,s,a,o,l,f,c,u,h,m,x,_,d=!1,p=!!xi("mute"),M=!1,S=!1,g=0,R=0,T=0,b=0,E=0,v=!1,y=0,A=hn(412735),L;function I(G,le,N=.09){G.setTargetAtTime(le,i.currentTime,N)}function D(){return i.createStereoPanner?i.createStereoPanner():i.createGain()}function k(){if(i)return;let G=window.AudioContext||window.webkitAudioContext;if(!G)return;i=new G({latencyHint:"interactive"}),e=i.createGain(),e.gain.value=0,t=i.createDynamicsCompressor(),t.threshold.value=-10,t.knee.value=5,t.ratio.value=3.8,t.attack.value=.004,t.release.value=.18,e.connect(t).connect(i.destination),n=i.createGain(),n.gain.value=.69,n.connect(e),r=i.createDelay(.43);let le=i.createGain();le.gain.value=.17,r.delayTime.value=.254,n.connect(r).connect(le).connect(e),le.connect(r),L=i.createBuffer(1,Math.floor(i.sampleRate*4.21),i.sampleRate);let N=L.getChannelData(0);for(let ae=0;ae<N.length;ae++)N[ae]=A()*2-1;function Y(ae,ce,re,K=0){let ee=i.createBufferSource();ee.buffer=L,ee.loop=!0;let U=i.createBiquadFilter();U.type=ce,U.Q.value=re,U.frequency.value=ae;let Ce=i.createGain();Ce.gain.value=0;let xe=D();return xe.pan&&(xe.pan.value=K),ee.connect(U).connect(Ce).connect(xe).connect(e),ee.start(i.currentTime,A()*3.7),{gain:Ce.gain,f:U.frequency,stereo:xe.pan}}s=Y(542,"lowpass",.24),x=Y(231,"bandpass",1,-.19),a=Y(3466,"bandpass",.66,.17),l=Y(1452,"bandpass",.94,-.6),o=Y(842,"bandpass",1.25,.57),f=Y(927,"bandpass",8),c=Y(2360,"bandpass",.71,-.34),_=Y(5360,"bandpass",1.12,.38),u=Y(1528,"bandpass",1.17),h=Y(3424,"bandpass",2.6),m=Y(721,"bandpass",1.54),v=!0}function F(G,le,N,Y,ae="sine",ce,re=0){if(!i||p||!d)return;let K=i.currentTime+le,ee=i.createOscillator();ee.type=ae,ee.frequency.setValueAtTime(G,K),ce&&ee.frequency.exponentialRampToValueAtTime(ce,K+N);let U=i.createGain();U.gain.setValueAtTime(1e-4,K),U.gain.exponentialRampToValueAtTime(Y,K+Math.min(.019,N*.21)),U.gain.exponentialRampToValueAtTime(1e-4,K+N);let Ce=D();Ce.pan&&(Ce.pan.value=re),ee.connect(U).connect(Ce).connect(n),ee.start(K),ee.stop(K+N+.04)}let O=G=>440*Math.pow(2,(G-69)/12);function B(G,le,N,Y=.83){F(O(G),le,Y,N,"sine"),F(O(G)*2.007,le,.46*Y,N*.25,"triangle"),F(O(G)*3.01,le,.25*Y,N*.17,"sine")}function q(G,le,N,Y,ae=.014,ce=0,re=0,K=.92){if(!i||p||!d)return;let ee=i.currentTime+re,U=i.createBufferSource();U.buffer=L;let Ce=i.createBiquadFilter();Ce.type="bandpass",Ce.Q.value=K,Ce.frequency.setValueAtTime(G,ee),Ce.frequency.exponentialRampToValueAtTime(le,ee+Y);let xe=i.createGain(),_e=D();_e.pan&&(_e.pan.value=ce),xe.gain.setValueAtTime(0,ee),xe.gain.linearRampToValueAtTime(N,ee+ae),xe.gain.exponentialRampToValueAtTime(1e-4,ee+Y),U.connect(Ce).connect(xe).connect(_e).connect(e),U.start(ee,A()*2.98),U.stop(ee+Y+.01)}function Q(G,le=0){if(!(!i||p||!d)){if(G==="wind"&&B([74,76,79,81,83,86,88,91][(le-1)%8],0,.133,.602),G==="flip"&&(q(478,2674,.262,.73,.19,-.67),q(2009,384,.31,.61,.16,.71,.247),q(6340,1402,.078,.27,.031,.43,.59)),(G==="lift"||G==="start")&&(q(447,3677,.295,.92,.196),q(4324,1591,.137,.27,.01,-.28,.02,1.4)),(G==="done"||G==="mail"||G==="seal"||G==="start")&&((G==="done"?[67,71,74,79,81,83,86,91]:G==="mail"?[69,74,78,81]:G==="seal"?[76,79,83,88]:[62,69,76,81]).forEach((Y,ae)=>B(Y,ae*.092,.122,1.47)),(G==="mail"||G==="seal")&&(q(3910,1234,.169,.182,.02,.07),q(352,109,.494,.169,.015,.02,.069))),G==="foot"){E++;let N=(E%2?1:-1)*.19;q(338+68*A(),91,.51,.238,.013,N,0),q(le?1089:4038,le?522:1738,le?.126:.153,.193,.012,N,.027)}G==="no"&&F(392,0,.176,.112,"sine",293)}}function j(G,le,N,Y,ae=!1){if(!v||p||!d||!i)return;let ce=i.currentTime,re=N?.035:Fe(G.speed/39),K=N?0:Fe(G.low),ee=N?0:G.burst,U=N?0:G.bank,Ce=Math.abs(U),xe=1+.084*Math.sin(ce*1.44)+.041*Math.sin(ce*4.29)+.026*Math.cos(ce*7.82);b+=Y*((ae?1:0)-b)*3.56;let _e=1-.91*b;I(s.gain,(.054+.381*re)*xe*_e,.123),I(s.f,294+999*re+117*Math.sin(ce*1.38)+241*K),I(x.gain,(.029+re*.213+ee*.113)*xe*_e),I(x.f,141+102*re+33*Math.sin(ce*.95)),I(l.gain,(.005+.12*re+.07*ee)*xe*_e),I(l.f,727+1234*re+93*Math.sin(ce*2.7)),I(o.gain,(.016+re*.148+ee*.078)*(2-xe)*_e),I(o.f,708+1120*re+165*Math.sin(ce*1.91)),I(a.gain,(.004+.059*re*re+.019*K)*_e),I(f.gain,(.065*ee*re+.023*Ce)*xe),I(f.f,496+611*re-129*(G.pitch||0)+31*Math.sin(ce*5)),I(m.gain,Ce*(.022+.128*re),.045),I(m.f,472+658*Ce),m.stereo&&I(m.stereo,U*.85);let de=le&&!N?(.76*K+.26)*re:0;I(c.gain,de*.217*xe),I(_.gain,de*(.103+.032*Math.cos(ce*15.1))),I(u.gain,le?0:K*(.025+.046*re)*xe),I(u.f,898+1088*re+566*Math.sin(ce*13)),y+=Y*(8.62+14.62*re),I(h.gain,(.011+.052*re)*(1.03+Math.sin(y*6.283)*.58+Math.sin(y*3.2)*.19)*re,.009);let Ve=ee>.18;if(Ve&&!M&&ce>g&&(q(356,2269,.36,.828,.144,-.14),q(2634,378,.164,.661,.098,.18,.125),g=ce+.336),G.brake>.29&&!S&&!N&&(q(3662,413,.173,.44,.08,.129),q(1508,297,.139,.31,.056,-.183,.084)),M=Ve,S=G.brake>.29,(K>.22||re>.6)&&R<ce){let me=A()>.5?.62:-.62;le?q(900+A()*2110,5100,.12,.14,.011,me):q(1920+A()*2571,1530,.054+.069*A(),.08+.079*A(),.009,me),R=ce+.049+.141*A()}if(!ae&&re<.61&&ce>T){let me=1947+A()*843,C=A()*1.6-.8;F(me,.12,.132,.014,"sine",me*1.61,C),F(me*1.58,.22,.158,.012,"sine",me*.92,C),A()>.56&&F(me*1.27,.422,.174,.011,"sine",me*1.56,C),T=ce+6+A()*8.81}}function oe(G){if(d=G,d&&!p)try{k(),i?.resume()?.catch(()=>{})}catch{v=!1}i&&e&&I(e.gain,d&&!p?.56:0,.031)}function ue(){return p=!p,xi("mute",p),oe(d),!p&&d&&B(74,0,.17),p}return{toggle:ue,state:oe,event:Q,update:j,get muted(){return p}}}var{cos:Ma,sin:Sa,hypot:u_,asin:h_,atan2:d_,abs:ba,sign:p_,min:s2,max:a2}=Math,wa=it/180;function cu(){return(screen.orientation?.angle??window.orientation??0)*wa}function sm(i){let e="off",t="",n=0,r=0,s=0,a=0,o=0,l=-1/0,f=0,c=0,u=0,h=0,m=0,x=0,_=0,d=0,p=0,M=0,S=()=>performance.now(),g=()=>["active","calibrating","pending"].includes(e),R=F=>{e=F,i?.(F)};function T(F=0){g()&&(p=M=_=d=u=h=c=0,s=cu(),a=S()+F,o=a+170,R("calibrating"),clearTimeout(r),r=setTimeout(()=>{e==="calibrating"&&L("unavailable")},4200+F))}function b(){(e==="active"||e==="calibrating")&&T(380)}function E(F,O){let B=Fe((ba(F)-wa*2.6)/((O-2.6)*wa));return p_(F)*(.62*B+.38*B*B)}function v(F,O,B){if(e!=="active"&&e!=="calibrating")return;if(cu()!==s){T(336);return}let q=S();if(q<a)return;let Q=Fe(F*Ma(s)-O*Sa(s),-1,1),j=F*Sa(s)+O*Ma(s),oe=-h_(Q),ue=d_(j,B);if(l=q,e==="calibrating"){if(c?(u+=an(oe-u)/(c+1),h+=an(ue-h)/(c+1)):(u=oe,h=ue),c++,q<o||c<2)return;m=u,x=h,clearTimeout(r),R("active")}_=E(an(oe-m),26),d=E(an(ue-x),23)}function y(F){if(!Number.isFinite(F.beta)||!Number.isFinite(F.gamma))return;let O=F.beta*wa,B=F.gamma*wa;t==="motion"&&T(64),t="orientation";let q=Ma(O);v(-Sa(B)*q,Sa(O),Ma(B)*q)}function A(F){if(t==="orientation"&&S()-l<1440)return;let O=F.accelerationIncludingGravity;if(!O||![O.x,O.y,O.z].every(Number.isFinite))return;let B=u_(O.x,O.y,O.z);if(B<6.89||B>13.22)return;if(!t||t!=="motion"){t="motion",T(140);let Q=cu(),j=O.x*Sa(Q)+O.y*Ma(Q);f=(ba(O.z)>ba(j)?O.z:j)<0?-1:1}let q=(f||1)/B;v(O.x*q,O.y*q,O.z*q)}function L(F="off"){n++,clearTimeout(r),window.removeEventListener("deviceorientation",y),window.removeEventListener("devicemotion",A),window.removeEventListener("orientationchange",b),screen.orientation?.removeEventListener?.("change",b),p=M=_=d=0,t="",l=-1/0,R(F)}async function I(){if(g()){L();return}let F=++n,O=window.DeviceOrientationEvent,B=window.DeviceMotionEvent;if(!window.isSecureContext||!O&&!B){L("unavailable");return}try{R("pending");let q=null;if(typeof O?.requestPermission=="function"?q=await O.requestPermission():typeof B?.requestPermission=="function"&&(q=await B.requestPermission()),n!==F)return;if(q!==null&&q!=="granted"){L("denied");return}T(),addEventListener("deviceorientation",y,{passive:!0}),addEventListener("devicemotion",A,{passive:!0}),addEventListener("orientationchange",b),screen.orientation?.addEventListener?.("change",b)}catch{n===F&&L("denied")}}function D(F,O,B){if(e!=="active")return F;let q=S()-l>780;return p=Bt(p,q?0:_,12.6,O),M=Bt(M,q?0:d,11.6,O),ba(F.x)<.012&&(F.x=p),ba(F.y)<.012&&(F.y=B?-M:M),F}return{toggle:I,calibrate:T,stop:L,apply:D,get state(){return e},get enabled(){return g()}}}/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ql={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var am=([i,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let s=am(r);n.appendChild(s)}),n},om=(i,e={})=>{let n={...Ql,...e};return am(["svg",n,i])};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lm=(...i)=>{let e=new Set;for(let t of i)if(typeof t=="string")for(let n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uu=i=>{if(i==null||typeof i!="object")return!1;for(let e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fm=i=>{let e="",t=!1;for(let n of i){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cm=i=>{let e=fm(i);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var m_=i=>Array.from(i.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),um=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],hu=(i,{nameAttr:e,icons:t,attrs:n})=>{let r=i.getAttribute(e);if(r==null)return;let s=cm(r),a=t[s];if(!a)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);let o=m_(i),l=uu(o)||uu(n)?{}:{"aria-hidden":"true"},f={...Ql,"data-lucide":r,...l,...n,...o},c=um(o),u=um(n),h=lm("lucide",`lucide-${r}`,...c,...u);h&&Object.assign(f,{class:h});let m=om(a,f);return i.parentNode?.replaceChild(m,i)};/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var du=[["path",{d:"m21 16-4 4-4-4"}],["path",{d:"M17 20V4"}],["path",{d:"m3 8 4-4 4 4"}],["path",{d:"M7 4v16"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pu=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mu=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xu=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gu=[["path",{d:"m7 6 5 5 5-5"}],["path",{d:"m7 13 5 5 5-5"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var vu=[["path",{d:"m17 11-5-5-5 5"}],["path",{d:"m17 18-5-5-5 5"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var yu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _u=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Mu=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Su=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bu=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wu=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ef=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Tu=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Au=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Eu=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Cu=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ru=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Pu=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tf=[["path",{d:"M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Iu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Lu=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ta=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Du=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Uu=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fu=[["rect",{x:"6",y:"2",width:"12",height:"20",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Nu=[["path",{d:"M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"}],["path",{d:"M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z"}],["path",{d:"M5 22h14"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bu=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ou=[["path",{d:"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"}],["path",{d:"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"}],["path",{d:"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"}],["path",{d:"M4 22h16"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"}],["path",{d:"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ku=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zu=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vu=[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Hu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.95.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Gu=({icons:i={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(a=>hu(a,{nameAttr:e,icons:i,attrs:t})),r&&Array.from(n.querySelectorAll("template")).forEach(o=>Gu({icons:i,nameAttr:e,attrs:t,root:o.content,inTemplates:r})),e==="data-lucide"){let a=n.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(o=>hu(o,{nameAttr:"icon-name",icons:i,attrs:t})))}};var{min:Wu,max:qu,abs:nf,round:rf,atan2:hm,cos:HT,sin:GT}=Math,x_={Send:Uu,Compass:yu,Mail:Eu,Navigation2:tf,Wind:Vu,Rotate3D:Ta,Rotate3d:Ta,Footprints:wu,ChevronsUp:vu,ChevronsDown:gu,Eye:Mu,EyeOff:_u,Stamp:Nu,Camera:xu,Volume2:ku,VolumeX:zu,Maximize:Cu,Minimize:Ru,Pause:Iu,Play:Lu,ArrowUpDown:du,RotateCcw:Du,House:ef,X:Hu,Moon:Pu,Bell:pu,BookOpen:mu,Feather:Su,Flag:bu,Sunset:Bu,Landmark:Tu,Trophy:Ou,Smartphone:Fu,LocateFixed:Au};function Xu(i){return i>999?(i/1e3).toFixed(2)+" km":rf(i)+" m"}var dm=new Map;function jn(i,e){dm.get(i)!==e&&(Xe(i).textContent=e,dm.set(i,e))}function cs(i,e){document.body.classList.toggle(i,!!e)}function pm(i,e){Xe(i).replaceChildren(...e.map(([t,n])=>{let r=document.createElement("div"),s=document.createElement("b");return s.textContent=n,r.append(s,document.createTextNode(t)),r}))}function mm(){for(let[u,h]of["moon","bell","book-open","wind","trophy","landmark","feather","sunset"].entries()){let m=document.createElement("div"),x=document.createElement("i");x.dataset.lucide=h,m.append(x,document.createTextNode(Zl[u][0])),Xe("stamps").append(m)}Gu({icons:x_}),cs("touch",Kc),!document.fullscreenEnabled&&!document.documentElement.webkitRequestFullscreen&&(Xe("full").hidden=!0);function i(){cs("full",document.fullscreenElement||document.webkitFullscreenElement)}addEventListener("fullscreenchange",i),addEventListener("webkitfullscreenchange",i);function e(){try{let u=document,h=u.documentElement;(u.fullscreenElement||u.webkitFullscreenElement?(u.exitFullscreen||u.webkitExitFullscreen).call(u):(h.requestFullscreen||h.webkitRequestFullscreen).call(h))?.catch(()=>{})}catch{}}function t(u){let h=Xe("pickup");jn("pickup",u),h.classList.remove("show"),h.offsetWidth,h.classList.add("show")}function n(u,h,m){cs("modal",!!u),Xe("modal").hidden=!u;for(let x of["pause","journal","finish"])Xe(x).hidden=x!==u;if(u==="pause"&&(Xe("mode").querySelector("span").textContent=h.free?"继续送信":"自由飞行",jn("pauseTitle",document.body.classList.contains("walking")?"漫游暂停":"飞行暂停")),u==="journal"){for(let[_,d]of[...Xe("stamps").children].entries()){let p=!!(h.record.stamps&1<<_);d.classList.toggle("got",p),d.setAttribute("aria-label",Zl[_][0]+(p?" · 已收集":" · 未收集"))}let x=h.record.personal[h.sequence%2];pm("journalStats",[["已送达",h.record.post],["飞行里程",Xu(m.travel)],["最快送达",x?Jl(x):"—"]])}u==="finish"&&(jn("finishTitle",h.best?"全程送达 · 新纪录":"全程送达"),pm("results",[["用时",Jl(h.time)],["得分",h.points],["最高连击",h.peak]]))}function r(u,h,m,x){document.body.dataset.screen=u==="start"?"start":"play",cs("walking",u==="walk"),cs("free",h.free);let _=u==="walk"?"起飞":"落地步行";for(let d of[Xe("keyLand"),Xe("land")])d.title=_+" F",d.setAttribute("aria-label",_),d.disabled=u==="descent"||!!(u==="walk"&&x.p?.fl);Xe("pickup").classList.remove("show")}let s="",a=Xe("marker"),o=Xe("pointer"),l=Be();function f(u,h,m){let x=m.goal?.pos,_=h.border;if(_&&(x=dn(898,690,36)),!x){a.hidden=!0;return}let d=h.pos.distanceTo(x);if(a.hidden=d<12.1,a.hidden)return;l.copy(x).applyMatrix4(u.matrixWorldInverse);let p=l.z>=0;l.applyMatrix4(u.projectionMatrix);let M=innerWidth,S=innerHeight,g=M<550?39:59,R=S<446?75:96,T=l.x*M*.5,b=-l.y*S*.5,E=M*.5-g,v=qu(S*.5-R,S*.225),y=!p&&nf(T)<E&&nf(b)<v;if(p){let L=an(hm(x.z-h.pos.z,x.x-h.pos.x)-h.yaw);T=Math.sign(L||1)*M*.71,b=Fe((h.pos.y-x.y)/d,-.74,.74)*S*.5}let A=Math.PI;if(y){let I=Fe(5/d,.015,.151)*S/(2*Math.tan(u.fov*it/360));b-=Wu(I+37,S*.23)}else{A=hm(T,-b);let L=Wu(1,E/qu(.01,nf(T)),v/qu(.01,nf(b)));T*=L,b*=L}T=Fe(T+M/2,g,M-g),b=Fe(b+S/2,R,S-54),(T<M*.28||T>M*.72)&&document.body.classList.contains("touch")&&(b=Wu(b,S-178)),y||(b=Fe(b,R,S-R)),a.style.transform="translate3d("+rf(T)+"px,"+rf(b)+"px,0) translate(-50%,-50%)",o.style.transform="rotate("+A+"rad)",jn("distance",_?"返航":Xu(d))}function c(u,h,m,x,_){let d=x==="walk",p=d&&_.p?.fl,M=[x,m.index,m.sequence,+m.free,p?.id].join();if(s!==M){s=M,jn("destination",d?p?_.p.B[p.k].name:"校园漫游":m.free?"自由飞行":m.goal?.name||"已送达");let S=m.stops.length;d||m.free?Xe("milestones").hidden=!0:(Xe("milestones").hidden=!1,Xe("milestones").replaceChildren(...Array.from({length:S},(g,R)=>{let T=document.createElement("i");return T.className=R<m.index?"filled":R===m.index?"next":"",T})));for(let g of[Xe("keyLand"),Xe("land")])g.disabled=x==="descent"||!!p}jn("fraction",d?p?p.level>0?p.level+"F":"B"+-p.level:"":m.free?Xu(h.travel):m.index+" / "+m.stops.length),jn("marks",m.stamps+"/8"),jn("clock",d?"":Jl(m.time)),jn("velocity",rf(h.speed*3.6)),jn("chain",d?"":m.combo>1?"× "+m.combo:m.points?m.points+" 分":""),Xe("fuel").style.strokeDashoffset=100*(1-h.energy),d?a.hidden=!0:f(u,h,m)}return{menu:n,state:r,notice:t,update:c,toggle:cs,full:e}}var{min:Yu,max:gi,sin:pr,cos:Aa,abs:lA,atan2:xm}=Math,Zu=Xe("play"),g_=document.body;function v_(i,e){Xe("faultText").textContent=i,Xe("fault").hidden=!1,e&&console.error(e)}Xe("refresh").addEventListener("click",()=>location.reload());var y_=["start","explore"];async function __(){let i=mm(),e=rm(),t=new Ls,n=0,r=sm(C=>{let w=["pending","calibrating","active"].includes(C),V={pending:"等待授权",calibrating:"体感校准中",active:"体感已开启",denied:"传感器未授权",unavailable:"未收到传感器数据",off:"体感已关闭"};i.toggle("calibrating",C==="calibrating");for(let ie of["tilt","tiltPause"])Xe(ie).setAttribute("aria-pressed",String(w));Xe("center").disabled=C!=="active",Xe("sensorNote").textContent=V[C]||"",Xe("sensorNote").hidden=!1,clearTimeout(n),["pending","calibrating"].includes(C)||(n=setTimeout(()=>Xe("sensorNote").hidden=!0,2100))}),s=!!xi("invert"),a=new wl({canvas:Zu,antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance",alpha:!1}),o=new Vt(53,innerWidth/innerHeight,.054,3300);Xe("loading").value=.16;let l=1,f=1,c=1,u=1,h=1,m=!1;function x(){u=gi(1,innerWidth),h=gi(1,innerHeight),m=u/h<1.1&&h>500,o.aspect=u/h,o.clearViewOffset(),o.updateProjectionMatrix(),c=Yu(devicePixelRatio||1,_t?1.77:1.65,Math.sqrt((_t?127e4:2816e3)/u/h))*f,a.setPixelRatio(c),a.setSize(u,h,!1)}x(),addEventListener("resize",x),addEventListener("orientationchange",()=>{setTimeout(x,150)}),window.visualViewport&&visualViewport.addEventListener("resize",x),t.add(new Xs(16775935,10858441,1.88));let _=new Zs(16773593,2.61);_.position.set(-.62,1,.514),t.add(_);let d=await $p(t,a);Xe("loading").value=.68;let p=Vp(t),M=new Gl(d),S=new Wl(o,d),g=new jl(t,a,d),R=Xp(t,d,p),T=0,b="start",E="",v=!1,y=0,A=!1,L=0,I=0,D=null,k=!1,F=!1,O=!1,B={frames:0,n:0,avg:0,sec:0,elapsed:0,quality:1,fps:0,dt:0};function q(C,w,V){R.shower(w,C!=="wind"),e.event(C,C==="wind"?V:0),C==="mail"&&i.notice(V.name+" · 已送达"),C==="seal"&&i.notice("邮戳 · "+V.name),C==="done"&&(Q=.69)}let Q=0,j=new Yl(t,d,M.pos,q),oe=()=>v&&!E&&b!=="start"&&!Q&&!A,ue=im({accept:oe,walking:()=>b==="walk",inverted:()=>s,command:re});function Z(C){b=C,i.state(C,j,M,g),ue.release()}function G(){i.toggle("muted",e.muted),Xe("audio").setAttribute("aria-pressed",String(!e.muted)),Xe("flipPitch").setAttribute("aria-pressed",String(s))}G();function le(C){E=C,i.menu(E,j,M),ue.release(),e.state(!E&&b!=="start"),y=0}function N(C){F=C,i.toggle("clean",F)}function Y(C=!1,w=0){ae=!1,g.hide(),g.load(),M.reset(),S.reset(),w%2&&(M.pos.copy(dn(898,872,8.74)),M.yaw=xm(-182,-84)),M.prev.copy(M.pos),R.clear(),j.begin(w),j.free=C,o.clearViewOffset(),Z("fly"),le(""),N(!1),Q=0,I=.99,D=null,e.event("start"),y=0,S.step(M,0,!0),_e(0)}let ae=!1;async function ce(){if(b==="walk"){let w=g.p;if(w.fl||w.rise){e.event("no");return}g.hide(),Z("fly"),M.launch(Be(w.x,w.y,w.z),w.yaw),S.reset(),e.event("lift"),D={cam:o.position.clone(),target:g.look.clone(),age:0},I=0;return}if(b!=="fly"||ae)return;if(ae=!0,g.p||await g.load(),!ae||b!=="fly"||!oe()){ae=!1;return}if(ae=!1,!g.plan(M.pos,M.yaw)){e.event("no"),i.notice(g.error?"楼层载入失败":"未找到落点");return}Z("descent"),S.mode=0,M.spinT=0,M.flip=0}function re(C){if(v){if(C==="tilt"){r.toggle();return}if(C==="center"){r.calibrate(150);return}if(C==="sound"){e.toggle(),G();return}if(C==="full"){i.full();return}if(C==="invert"){s=!s,xi("invert",s),G();return}if(C==="confirm"&&(E==="finish"?C="next":E?C="resume":b==="start"&&(C="start")),y_.includes(C)){Y(C==="explore",0);return}if(C==="home"){Q=0,ae=!1,g.hide(),Z("start"),le(""),j.begin(0),R.clear(),N(!1);return}if(C==="next"||C==="retry"){Y(C==="retry"&&j.free,j.sequence+ +(C==="next"));return}if(C==="mode"){j.free=!j.free,Z(b),le("");return}if(!(b==="start"||Q>0)){if(C==="resume"||C==="pause"||C==="journal"){if(E==="finish")return;le(E?"":C==="journal"?"journal":"pause");return}oe()&&(C==="clean"&&N(!F),C==="land"&&ce(),b==="fly"&&(C==="view"&&(S.mode=(S.mode+1)%3,S.snapped=!1,D=null,I=0),C==="flip"&&M.stunt()&&e.event("flip")))}}}let K={pos:Be(),yaw:0,bank:0,pitch:0,burst:.06,speed:17.3,altitude:16,low:0},ee=matchMedia("(prefers-reduced-motion:reduce)").matches;function U(){let C=ee?1:T,w=812+3.77*pr(C*.134),V=711+4.62*Aa(C*.123),ie=18.4+.41*Aa(C*.274),se=xm(584-V,898-w)+.092*pr(C*.158),te=(m?gi(5.64,3.71/o.aspect):gi(4.81,8.94/o.aspect))+.16*Aa(C*.41),ge=K;return ge.pos.copy(dn(w,V,ie)),ge.yaw=se+2.45+.126*pr(C*.451),ge.bank=.195+.094*pr(C*.572),ge.pitch=-.041+.064*Aa(C*.661),ge.pos.y+=.126*pr(C*1.61),o.position.copy(ge.pos).add(Be(-te*Aa(se),1.61+.267*pr(C*.52),-te*pr(se))),o.up.set(0,1,0),o.lookAt(ge.pos.clone().add(Be(0,.864,0))),o.fov=m?61:47,o.setViewOffset(u,h,m?u*.026:-u*.182,m?-h*.077:h*.008,u,h),ge}let Ce=0;function xe(C,w){if(T+=C,b!=="start"){if(b==="descent")g.descend(M,C)&&(Z("walk"),e.event("foot"),Ce=0);else if(b==="walk"){let V=g.p,ie=V.x,se=V.z;g.walk(w,C),Ce+=Math.hypot(ie-V.x,se-V.z),Ce>(w.boost?1.86:1.27)&&(e.event("foot",!!V.fl),Ce=0),M.pos.set(V.x,V.y,V.z),M.yaw=V.yaw,M.speed=0,M.burst=0,M.low=0}else Q||(M.step(C,w,j.goal?.pos),j.update(M,C));I>0&&(I=gi(0,I-C)),Q>0&&(Q=gi(0,Q-C),Q||le("finish")),e.update(M,R.kind()===2,b==="walk",C,!!(b==="walk"&&g.p?.fl))}}function _e(C){let w=b==="walk",V=b==="start",ie=b==="descent",se=V?U():M,te=w&&(g.p?.fl?.k||""),ge=0;if(w)o.position.copy(g.eye),o.up.set(0,1,0),o.lookAt(g.look),o.fov=m?85:73,o.updateProjectionMatrix();else if(!V){let ve=null;if(D){let Me=D;Me.age+=C,ve=[Me.cam,Me.target,1-ht(0,.54,Me.age)],Me.age>=.54&&(D=null)}if(ie){ge=ht(.554,.976,g.curve.age/g.curve.duration);let Me=M.pos.clone().add(Be(0,1,0));ve=[Me,Me.clone().addScaledVector(Vn(M.yaw,-.031),4),ge]}S.step(M,C,ge>.952,ve)}p.pivot.visible=V||!w&&S.mode!==2&&ge<.685&&!D&&o.position.distanceTo(se.pos)>1.74,p.update(se,T,C),R.update(o,se,C,T,w||!!D||ge>.45,!!te),d.update(o,T,se.pos,te||"",l),o.updateMatrixWorld(),j.draw(o,T,!V&&!w),a.render(t,o),!V&&!F&&i.update(o,M,j,b,g)}function de(C){let w=B;C<=0||C>.26||(w.frames++,w.n++,w.elapsed+=C,w.sec+=C,w.dt=C,w.sec>2.4&&(w.fps=Math.round(w.n/w.sec),w.fps<32&&f>.68?(f=gi(.66,f-.117),l=gi(.61,l-.101),x()):w.fps>54&&f<.99&&(f=Yu(1,f+.053),l=Yu(1,l+.061),x()),w.n=0,w.sec=0,w.quality=l))}function Ve(C){if(requestAnimationFrame(Ve),k||A||document.hidden)return;let w=ue.poll();if(E){y=0;return}let V=y?gi(0,(C-y)*.001):.016;if(b==="start"&&V<(ee?.16:.024)&&y)return;y=C,b!=="start"&&de(V);let ie=Math.min(.086,V);b==="fly"&&r.apply(w,ie,s),xe(ie,w),_e(ie)}function me(){b!=="start"&&!E&&!Q&&r.state!=="pending"&&le("pause"),document.hidden&&e.state(!1),y=0}addEventListener("blur",me),document.addEventListener("visibilitychange",()=>{document.hidden?me():y=0}),Zu.addEventListener("webglcontextlost",C=>{C.preventDefault(),A=!0,e.state(!1)}),Zu.addEventListener("webglcontextrestored",()=>{A=!1,x(),me(),_e(0)}),Xe("loading").value=.92,_e(.01),v=!0,Xe("warmup").hidden=!0,g_.classList.add("loaded"),Xe("takeoff").disabled=Xe("explore").disabled=!1,requestAnimationFrame(Ve)}__().catch(i=>v_(/webgl/i.test(String(i))?"WebGL 2 不可用":"校园载入失败",i));})();
