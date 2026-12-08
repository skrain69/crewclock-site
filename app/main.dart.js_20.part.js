((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bxL(){return new B.wU(null)},
wU:function wU(d){this.a=d},
aBH:function aBH(){},
aBG:function aBG(d){this.a=d},
aBF:function aBF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aBE:function aBE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBD:function aBD(d,e){this.a=d
this.b=e},
aBB:function aBB(d){this.a=d},
aBC:function aBC(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
D=c[35]
E=c[17]
B.wU.prototype={
cY(d,e){var x=e.b8($.ne(),y.k),w=x.a,v=e.b8(A.CQ(w.b,$.ng()),y.z),u=A.B(d)
return A.fh(A.nj(!0,D.ap1),A.baR(v,new B.aBF(this,x,u.ax,w,d,e),new B.aBG(d),new B.aBH()),null,D.asR)},
th(d,e,f){return this.azn(d,e,f)},
azn(d,e,f){var x=0,w=A.u(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$th=A.p(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.c
n=o==null?f.b:o
x=3
return A.m(A.v6(null,null,!0,null,new B.aBD(n,f),d,null,!0,y.e),$async$th)
case 3:if(h!==!0||d.e==null){x=1
break}x=4
return A.m(A.G8(d,"Remove "+A.j(n)+" from the team?","No, go back","Yes, remove "+A.j(n)),$async$th)
case 4:if(!h||d.e==null){x=1
break}s=e.c9($.ne(),y.k).a.b
u=6
x=9
return A.m(e.c9($.jw(),y.x).aOG(s,f.a),$async$th)
case 9:r=h
e.fX($.ng())
e.fX($.bat())
A.beC(e)
x=d.e!=null?10:11
break
case 10:x=12
return A.m(E.boK(d,r,n),$async$th)
case 12:case 11:u=2
x=8
break
case 6:u=5
m=t.pop()
q=A.X(m)
if(d.e!=null)A.il(d,A.kc(d,q))
x=8
break
case 5:x=2
break
case 8:case 1:return A.r(v,w)
case 2:return A.q(t.at(-1),w)}})
return A.t($async$th,w)}}
var z=a.updateTypes([])
B.aBH.prototype={
$0(){return C.f0},
$S:299}
B.aBG.prototype={
$2(d,e){var x=null
return A.dx(A.V(A.kc(this.a,d),x,x,x,x,x,x,x,x,x),x,x)},
$S:300}
B.aBF.prototype={
$1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b.c,f=g?"You made this team, so you can remove people who should no longer see the board.":"Only the person who made the team can remove people.",e=i.c,d=e.rx
f=A.b([A.V(f,h,h,h,h,h,A.by(h,h,d==null?e.k3:d,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.a0],y.u)
for(d=J.aA(a0),x=i.d.c,w=y.q,v=e.p2,u=e.k2,e=e.fy,t=i.a,s=i.e,r=i.f,q=v==null;d.p();){p=d.gL()
o=q?u:v
n=new A.aT(18,18)
m=p.a
l=p.c
l=A.V(l==null?"--":l,h,h,h,h,h,C.jP,h,h,h)
k=m===x
j=p.b
j=A.V(k?j+" (you)":j,h,h,h,h,h,h,h,h,h)
k=g&&!k?A.eo(C.tf,new A.a6("remove-"+m,w),h,h,new B.aBE(t,s,r,p),h,A.yg(h,h,h,h,h,h,h,h,h,h,h,e,h,h,h,h,h,h,h,h,h,h,h,h,h)):h
f.push(new A.aJ(C.iT,new A.wK(A.Bu(D.WR,new A.a6("member-"+m,w),new A.Km(p,44,h),h,h,j,l,k),C.aQ,!1,0,o,h,h,h,h,!0,C.q,C.D,new A.cv(n,n,n,n),h),h))}return A.kD(f,h,h,C.vY,h,h,!1)},
$S:899}
B.aBE.prototype={
$0(){var x=this
x.a.th(x.b,x.c,x.d)
return null},
$S:0}
B.aBD.prototype={
$1(d){var x=null,w=this.a,v=A.V("Remove "+w+"?",x,x,x,x,x,x,x,x,x)
w=A.V(w+" ("+this.b.b+") will no longer see the board. Their leave and training come off the board.\n\nThe invite code also changes, so they cannot join again with the old one.",x,x,x,x,x,x,x,x,x)
return A.vi(A.b([A.eo(C.P1,x,x,x,new B.aBB(d),x,x),A.iw(C.tf,D.asy,new B.aBC(d),A.nF(A.B(d).ax.fy,x,x,x,A.B(d).ax.go,x,x,x,x,x))],y.u),x,x,w,x,v)},
$S:64}
B.aBB.prototype={
$0(){return A.cR(this.a,!1).ev(!1)},
$S:0}
B.aBC.prototype={
$0(){return A.cR(this.a,!1).ev(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.wU,A.mh)
w(A.hu,[B.aBH,B.aBE,B.aBB,B.aBC])
x(B.aBG,A.p7)
w(A.ft,[B.aBF,B.aBD])})()
A.jq(b.typeUniverse,JSON.parse('{"wU":{"Q":[],"c":[]}}'))
var y={z:A.U("ar<v<dQ>>"),u:A.U("y<c>"),k:A.U("di"),x:A.U("iB"),q:A.U("a6<f>"),e:A.U("w"),v:A.U("~")};(function constants(){D.WR=new A.a8(12,6,8,6)
D.ap1=new A.bm("People in this team",null,null,null,null,null,null,null,null,null,null)
D.asy=new A.a6("confirm-remove-member",y.q)
D.asR=new A.a6("members-screen",y.q)})()};
(a=>{a["1jaZmVpAfmeVa0F0nABCAEcohE4="]=a.current})($__dart_deferred_initializers__);