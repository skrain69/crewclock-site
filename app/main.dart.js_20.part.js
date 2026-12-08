((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bAI(){return new B.xq(null)},
xq:function xq(d){this.a=d},
aCV:function aCV(){},
aCU:function aCU(d){this.a=d},
aCT:function aCT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aCS:function aCS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aCR:function aCR(d,e){this.a=d
this.b=e},
aCP:function aCP(d){this.a=d},
aCQ:function aCQ(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
D=c[35]
E=c[17]
B.xq.prototype={
cU(d,e){var x=e.aR($.nr(),y.k),w=x.a,v=e.aR(A.yj(w.b,$.md()),y.z),u=A.z(d)
return A.fb(A.mg(null,!0,D.apY),A.bdi(v,new B.aCT(this,x,u.ax,w,d,e),new B.aCU(d),new B.aCV()),null,D.auk)},
tA(d,e,f){return this.aAt(d,e,f)},
aAt(d,e,f){var x=0,w=A.t(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$tA=A.o(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.c
n=o==null?f.b:o
x=3
return A.m(A.rq(null,null,!0,null,new B.aCR(n,f),d,null,!0,y.e),$async$tA)
case 3:if(h!==!0||d.e==null){x=1
break}x=4
return A.m(A.GE(d,"Remove "+A.i(n)+" from the team?","No, go back","Yes, remove "+A.i(n)),$async$tA)
case 4:if(!h||d.e==null){x=1
break}s=e.be($.nr(),y.k).a.b
u=6
x=9
return A.m(e.be($.jE(),y.x).aPT(s,f.a),$async$tA)
case 9:r=h
e.eI($.md())
e.eI($.bcW())
A.bhb(e)
x=d.e!=null?10:11
break
case 10:x=12
return A.m(E.bro(d,r,n),$async$tA)
case 12:case 11:u=2
x=8
break
case 6:u=5
m=t.pop()
q=A.X(m)
if(d.e!=null)A.iv(d,A.jA(d,q))
x=8
break
case 5:x=2
break
case 8:case 1:return A.q(v,w)
case 2:return A.p(t.at(-1),w)}})
return A.r($async$tA,w)}}
var z=a.updateTypes([])
B.aCV.prototype={
$0(){return C.ej},
$S:304}
B.aCU.prototype={
$2(d,e){var x=null
return A.dw(A.S(A.jA(this.a,d),x,x,x,x,x,x,x,x,x),x,x)},
$S:305}
B.aCT.prototype={
$1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b.c,f=g?"You made this team, so you can remove people who should no longer see the board.":"Only the person who made the team can remove people.",e=i.c,d=e.rx
f=A.b([A.S(f,h,h,h,h,h,A.bs(h,h,d==null?e.k3:d,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.V],y.u)
for(d=J.at(a0),x=i.d.c,w=y.q,v=e.p2,u=e.k2,e=e.fy,t=i.a,s=i.e,r=i.f,q=v==null;d.p();){p=d.gK()
o=q?u:v
n=new A.aV(18,18)
m=p.a
l=p.c
l=A.S(l==null?"--":l,h,h,h,h,h,C.jX,h,h,h)
k=m===x
j=p.b
j=A.S(k?j+" (you)":j,h,h,h,h,h,h,h,h,h)
k=g&&!k?A.e2(C.tv,new A.a0("remove-"+m,w),h,h,new B.aCS(t,s,r,p),h,A.qF(h,h,h,h,h,h,h,h,h,h,h,e,h,h,h,h,h,h,h,h,h,h,h,h,h,h)):h
f.push(new A.aE(C.hm,new A.xg(A.C6(D.Xn,new A.a0("member-"+m,w),new A.KR(p,44,h),h,h,j,l,k),C.aL,!1,0,o,h,h,h,h,!0,C.r,C.B,new A.cx(n,n,n,n),h),h))}return A.jW(f,h,h,C.wj,h,h,!1)},
$S:934}
B.aCS.prototype={
$0(){var x=this
x.a.tA(x.b,x.c,x.d)
return null},
$S:0}
B.aCR.prototype={
$1(d){var x=null,w=this.a,v=A.S("Remove "+w+"?",x,x,x,x,x,x,x,x,x)
w=A.S(w+" ("+this.b.b+") will no longer see the board. Their leave and training come off the board.\n\nThe invite code also changes, so they cannot join again with the old one.",x,x,x,x,x,x,x,x,x)
return A.rx(A.b([A.e2(C.tu,x,x,x,new B.aCP(d),x,x),A.hg(C.tv,D.atX,new B.aCQ(d),A.nP(A.z(d).ax.fy,x,x,x,A.z(d).ax.go,x,x,x,x,x))],y.u),x,x,w,x,v)},
$S:61}
B.aCP.prototype={
$0(){return A.cG(this.a,!1).ek(!1)},
$S:0}
B.aCQ.prototype={
$0(){return A.cG(this.a,!1).ek(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.xq,A.mq)
w(A.hB,[B.aCV,B.aCS,B.aCP,B.aCQ])
x(B.aCU,A.pj)
w(A.fz,[B.aCT,B.aCR])})()
A.jy(b.typeUniverse,JSON.parse('{"xq":{"R":[],"c":[]}}'))
var y={z:A.V("af<v<dW>>"),u:A.V("y<c>"),k:A.V("dl"),x:A.V("iJ"),q:A.V("a0<f>"),e:A.V("w"),v:A.V("~")};(function constants(){D.Xn=new A.a7(12,6,8,6)
D.apY=new A.bf("People in this team",null,null,null,null,null,null,null,null,null,null)
D.atX=new A.a0("confirm-remove-member",y.q)
D.auk=new A.a0("members-screen",y.q)})()};
(a=>{a["Be6tDVIagLNoiMdREozplkHVsY0="]=a.current})($__dart_deferred_initializers__);