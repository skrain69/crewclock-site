((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bzk(){return new B.xb(null)},
xb:function xb(d){this.a=d},
aCb:function aCb(){},
aCa:function aCa(d){this.a=d},
aC9:function aC9(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aC8:function aC8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aC7:function aC7(d,e){this.a=d
this.b=e},
aC5:function aC5(d){this.a=d},
aC6:function aC6(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
D=c[35]
E=c[17]
B.xb.prototype={
cZ(d,e){var x=e.b3($.nh(),y.k),w=x.a,v=e.b3(A.Db(w.b,$.nj()),y.z),u=A.B(d)
return A.fk(A.nm(!0,D.apo),A.bbZ(v,new B.aC9(this,x,u.ax,w,d,e),new B.aCa(d),new B.aCb()),null,D.atn)},
tv(d,e,f){return this.aAg(d,e,f)},
aAg(d,e,f){var x=0,w=A.t(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$tv=A.o(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.c
n=o==null?f.b:o
x=3
return A.m(A.vm(null,null,!0,null,new B.aC7(n,f),d,null,!0,y.e),$async$tv)
case 3:if(h!==!0||d.e==null){x=1
break}x=4
return A.m(A.Gr(d,"Remove "+A.i(n)+" from the team?","No, go back","Yes, remove "+A.i(n)),$async$tv)
case 4:if(!h||d.e==null){x=1
break}s=e.bT($.nh(),y.k).a.b
u=6
x=9
return A.m(e.bT($.jz(),y.x).aPB(s,f.a),$async$tv)
case 9:r=h
e.h_($.nj())
e.h_($.bbC())
A.bfU(e)
x=d.e!=null?10:11
break
case 10:x=12
return A.m(E.bq6(d,r,n),$async$tv)
case 12:case 11:u=2
x=8
break
case 6:u=5
m=t.pop()
q=A.X(m)
if(d.e!=null)A.ir(d,A.ki(d,q))
x=8
break
case 5:x=2
break
case 8:case 1:return A.q(v,w)
case 2:return A.p(t.at(-1),w)}})
return A.r($async$tv,w)}}
var z=a.updateTypes([])
B.aCb.prototype={
$0(){return C.f0},
$S:302}
B.aCa.prototype={
$2(d,e){var x=null
return A.dz(A.U(A.ki(this.a,d),x,x,x,x,x,x,x,x,x),x,x)},
$S:303}
B.aC9.prototype={
$1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b.c,f=g?"You made this team, so you can remove people who should no longer see the board.":"Only the person who made the team can remove people.",e=i.c,d=e.rx
f=A.b([A.U(f,h,h,h,h,h,A.by(h,h,d==null?e.k3:d,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.a_],y.u)
for(d=J.az(a0),x=i.d.c,w=y.q,v=e.p2,u=e.k2,e=e.fy,t=i.a,s=i.e,r=i.f,q=v==null;d.p();){p=d.gL()
o=q?u:v
n=new A.aT(18,18)
m=p.a
l=p.c
l=A.U(l==null?"--":l,h,h,h,h,h,C.jS,h,h,h)
k=m===x
j=p.b
j=A.U(k?j+" (you)":j,h,h,h,h,h,h,h,h,h)
k=g&&!k?A.eq(C.tl,new A.a6("remove-"+m,w),h,h,new B.aC8(t,s,r,p),h,A.yB(h,h,h,h,h,h,h,h,h,h,h,e,h,h,h,h,h,h,h,h,h,h,h,h,h)):h
f.push(new A.aI(C.iV,new A.x1(A.BQ(D.X1,new A.a6("member-"+m,w),new A.KG(p,44,h),h,h,j,l,k),C.aR,!1,0,o,h,h,h,h,!0,C.r,C.D,new A.cv(n,n,n,n),h),h))}return A.kJ(f,h,h,C.w6,h,h,!1)},
$S:920}
B.aC8.prototype={
$0(){var x=this
x.a.tv(x.b,x.c,x.d)
return null},
$S:0}
B.aC7.prototype={
$1(d){var x=null,w=this.a,v=A.U("Remove "+w+"?",x,x,x,x,x,x,x,x,x)
w=A.U(w+" ("+this.b.b+") will no longer see the board. Their leave and training come off the board.\n\nThe invite code also changes, so they cannot join again with the old one.",x,x,x,x,x,x,x,x,x)
return A.vy(A.b([A.eq(C.Pe,x,x,x,new B.aC5(d),x,x),A.hz(C.tl,D.at4,new B.aC6(d),A.nI(A.B(d).ax.fy,x,x,x,A.B(d).ax.go,x,x,x,x,x))],y.u),x,x,w,x,v)},
$S:64}
B.aC5.prototype={
$0(){return A.cS(this.a,!1).ey(!1)},
$S:0}
B.aC6.prototype={
$0(){return A.cS(this.a,!1).ey(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.xb,A.ml)
w(A.hx,[B.aCb,B.aC8,B.aC5,B.aC6])
x(B.aCa,A.pb)
w(A.fw,[B.aC9,B.aC7])})()
A.ju(b.typeUniverse,JSON.parse('{"xb":{"R":[],"d":[]}}'))
var y={z:A.V("aq<v<dS>>"),u:A.V("y<d>"),k:A.V("dj"),x:A.V("iF"),q:A.V("a6<f>"),e:A.V("w"),v:A.V("~")};(function constants(){D.X1=new A.a8(12,6,8,6)
D.apo=new A.bl("People in this team",null,null,null,null,null,null,null,null,null,null)
D.at4=new A.a6("confirm-remove-member",y.q)
D.atn=new A.a6("members-screen",y.q)})()};
(a=>{a["RTfKFmN3JOenh1a9DegnOaDAjKY="]=a.current})($__dart_deferred_initializers__);