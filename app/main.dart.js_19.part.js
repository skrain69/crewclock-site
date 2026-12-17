((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bJf(){return new B.ys(null)},
ys:function ys(d){this.a=d},
aGG:function aGG(){},
aGF:function aGF(d){this.a=d},
aGE:function aGE(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aGD:function aGD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aGC:function aGC(d,e){this.a=d
this.b=e},
aGA:function aGA(d){this.a=d},
aGB:function aGB(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
D=c[34]
E=c[17]
B.ys.prototype={
da(d,e){var x=e.ai($.o9(),y.k),w=x.a,v=e.ai(A.v5(w.b,$.lL()),y.z),u=A.v(d)
return A.eL(A.k7(null,!0,D.SD),A.bk5(v,new B.aGE(this,x,u.ax,w,d,e),new B.aGF(d),new B.aGG()),null,D.axw)},
uw(d,e,f){return this.aG4(d,e,f)},
aG4(d,e,f){var x=0,w=A.t(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$uw=A.o(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.c
n=o==null?f.b:o
x=3
return A.j(A.o5(null,null,!0,null,new B.aGC(n,f),d,null,!0,y.e),$async$uw)
case 3:if(h!==!0||d.e==null){x=1
break}x=4
return A.j(A.I_(d,"Remove "+A.k(n)+" from the team?","No, go back","Yes, remove "+A.k(n)),$async$uw)
case 4:if(!h||d.e==null){x=1
break}s=e.aJ($.o9(),y.k).a.b
u=6
x=9
return A.j(e.aJ($.k2(),y.x).aWA(s,f.a),$async$uw)
case 9:r=h
e.e7($.lL())
e.e7($.bjD())
A.bov(e)
x=d.e!=null?10:11
break
case 10:x=12
return A.j(E.bzx(d,r,n),$async$uw)
case 12:case 11:u=2
x=8
break
case 6:u=5
m=t.pop()
q=A.V(m)
if(d.e!=null)A.fs(d,A.fI(d,q))
x=8
break
case 5:x=2
break
case 8:case 1:return A.q(v,w)
case 2:return A.p(t.at(-1),w)}})
return A.r($async$uw,w)}}
var z=a.updateTypes([])
B.aGG.prototype={
$0(){return C.dE},
$S:323}
B.aGF.prototype={
$2(d,e){var x=null
return A.dw(A.L(A.fI(this.a,d),x,x,x,x,x,x,x,x,x),x,x)},
$S:324}
B.aGE.prototype={
$1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b.c,f=g?"You made this team, so you can remove people who should no longer see the board.":"Only the person who made the team can remove people.",e=i.c,d=e.rx
f=A.b([A.L(f,h,h,h,h,h,A.bj(h,h,d==null?e.k3:d,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.V],y.u)
for(d=J.ap(a0),x=i.d.c,w=y.q,v=e.p2,u=e.k2,e=e.fy,t=i.a,s=i.e,r=i.f,q=v==null;d.p();){p=d.gJ()
o=q?u:v
n=new A.aY(18,18)
m=p.a
l=p.c
l=A.L(l==null?"--":l,h,h,h,h,h,C.of,h,h,h)
k=m===x
j=p.b
j=A.L(k?j+" (you)":j,h,h,h,h,h,h,h,h,h)
k=g&&!k?A.dY(C.ub,new A.T("remove-"+m,w),h,h,new B.aGD(t,s,r,p),h,A.p7(h,h,h,h,h,h,h,h,h,h,h,e,h,h,h,h,h,h,h,h,h,h,h,h,h,h)):h
f.push(new A.ah(C.ee,new A.yh(A.Dd(D.Zj,new A.T("member-"+m,w),new A.Mm(p,44,h),h,h,j,l,k),C.aw,!1,0,o,h,h,h,h,!0,C.q,C.A,new A.cE(n,n,n,n),h),h))}return A.iB(f,h,h,C.lK,h,h,!1)},
$S:1001}
B.aGD.prototype={
$0(){var x=this
x.a.uw(x.b,x.c,x.d)
return null},
$S:0}
B.aGC.prototype={
$1(d){var x=null,w=this.a,v=A.L("Remove "+w+"?",x,x,x,x,x,x,x,x,x)
w=A.L(w+" ("+this.b.b+") will no longer see the board. Their leave and training come off the board.\n\nThe invite code also changes, so they cannot join again with the old one.",x,x,x,x,x,x,x,x,x)
return A.pR(A.b([A.dY(C.og,x,x,x,new B.aGA(d),x,x),A.fj(C.ub,D.ax0,new B.aGB(d),A.m_(A.v(d).ax.fy,x,x,x,A.v(d).ax.go,x,x,x,x,x))],y.u),x,x,w,x,v)},
$S:50}
B.aGA.prototype={
$0(){return A.cq(this.a,!1).e2(!1)},
$S:0}
B.aGB.prototype={
$0(){return A.cq(this.a,!1).e2(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.ys,A.n6)
w(A.hW,[B.aGG,B.aGD,B.aGA,B.aGB])
x(B.aGF,A.qc)
w(A.fO,[B.aGE,B.aGC])})()
A.jY(b.typeUniverse,JSON.parse('{"ys":{"P":[],"c":[]}}'))
var y={z:A.W("ae<u<dR>>"),u:A.W("z<c>"),k:A.W("dx"),x:A.W("j6"),q:A.W("T<f>"),e:A.W("w"),v:A.W("~")};(function constants(){D.SD=new A.iW("People in this team",null)
D.Zj=new A.a3(12,6,8,6)
D.ax0=new A.T("confirm-remove-member",y.q)
D.axw=new A.T("members-screen",y.q)})()};
(a=>{a["1CN08o4l2+qaqpjuudNdrRXQuWk="]=a.current})($__dart_deferred_initializers__);