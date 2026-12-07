((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bwE(){return new B.wK(null)},
wK:function wK(d){this.a=d},
aBb:function aBb(){},
aBa:function aBa(d){this.a=d},
aB9:function aB9(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aB8:function aB8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aB7:function aB7(d,e){this.a=d
this.b=e},
aB5:function aB5(d){this.a=d},
aB6:function aB6(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
D=c[33]
E=c[17]
B.wK.prototype={
da(d,e){var x=e.bx($.oG(),y.k),w=x.a,v=e.bx(A.CB(w.b,$.ne()),y.z),u=A.B(d)
return A.fB(A.oL(!0,D.anU),A.b9M(v,new B.aB9(this,x,u.ax,w,d,e),new B.aBa(d),new B.aBb()),null,D.ars)},
vT(d,e,f){return this.azO(d,e,f)},
azO(d,e,f){var x=0,w=A.u(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$vT=A.p(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.c
n=o==null?f.b:o
x=3
return A.m(A.zg(null,null,!0,null,new B.aB7(n,f),d,null,!0,y.e),$async$vT)
case 3:if(h!==!0||d.e==null){x=1
break}s=e.cf($.oG(),y.k).a.b
u=5
x=8
return A.m(e.cf($.jn(),y.x).aPF(s,f.a),$async$vT)
case 8:r=h
e.hM($.ne())
e.hM($.b9q())
A.b8z(e)
x=d.e!=null?9:10
break
case 9:x=11
return A.m(E.bnH(d,r,n),$async$vT)
case 11:case 10:u=2
x=7
break
case 5:u=4
m=t.pop()
q=A.W(m)
if(d.e!=null)A.iQ(d,A.n8(d,q))
x=7
break
case 4:x=2
break
case 7:case 1:return A.r(v,w)
case 2:return A.q(t.at(-1),w)}})
return A.t($async$vT,w)}}
var z=a.updateTypes([])
B.aBb.prototype={
$0(){return C.fZ},
$S:247}
B.aBa.prototype={
$2(d,e){var x=null
return A.dV(A.a_(A.n8(this.a,d),x,x,x,x,x,x,x,x,x),x,x)},
$S:176}
B.aB9.prototype={
$1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b.c,f=g?"You made this team, so you can remove people who should no longer see the board.":"Only the person who made the team can remove people.",e=i.c,d=e.rx
f=A.b([A.a_(f,h,h,h,h,h,A.c9(h,h,d==null?e.k3:d,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.a5],y.u)
for(d=J.aG(a0),x=i.d.c,w=y.q,v=e.p2,u=e.k2,e=e.fy,t=i.a,s=i.e,r=i.f,q=v==null;d.q();){p=d.gL()
o=q?u:v
n=new A.aM(18,18)
m=p.a
l=p.c
l=A.a_(l==null?"--":l,h,h,h,h,h,C.jI,h,h,h)
k=m===x
j=p.b
j=A.a_(k?j+" (you)":j,h,h,h,h,h,h,h,h,h)
k=g&&!k?A.ex(C.t2,new A.ad("remove-"+m,w),h,h,new B.aB8(t,s,r,p),h,A.qm(h,h,h,h,h,h,h,h,h,h,h,e,h,h,h,h,h,h,h,h,h,h,h,h,h)):h
f.push(new A.b_(C.iG,new A.wA(A.wu(!1,D.Wv,h,h,!0,h,h,h,!0,h,new A.ad("member-"+m,w),new A.K4(p,44,h),h,h,h,h,h,!1,h,h,h,h,j,h,l,k,h),C.b2,!1,0,o,h,h,h,h,!0,C.r,C.H,new A.ct(n,n,n,n),h),h))}return A.lk(f,C.vU,h,h,!1)},
$S:882}
B.aB8.prototype={
$0(){var x=this
x.a.vT(x.b,x.c,x.d)
return null},
$S:0}
B.aB7.prototype={
$1(d){var x=null,w=this.a,v=A.a_("Remove "+w+"?",x,x,x,x,x,x,x,x,x)
w=A.a_(w+" ("+this.b.b+") will no longer see the board. Their leave and training come off the board.\n\nThe invite code also changes, so they cannot join again with the old one.",x,x,x,x,x,x,x,x,x)
return A.zv(A.b([A.ex(C.OS,x,x,x,new B.aB5(d),x,x),A.kr(C.t2,D.arc,new B.aB6(d),A.vS(A.B(d).ax.fy,x,x,x,A.B(d).ax.go,x,x,x,x,x))],y.u),w,v)},
$S:76}
B.aB5.prototype={
$0(){return A.de(this.a,!1).eT(!1)},
$S:0}
B.aB6.prototype={
$0(){return A.de(this.a,!1).eT(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.wK,A.mb)
w(A.ht,[B.aBb,B.aB8,B.aB5,B.aB6])
x(B.aBa,A.p2)
w(A.fs,[B.aB9,B.aB7])})()
A.ji(b.typeUniverse,JSON.parse('{"wK":{"P":[],"d":[]}}'))
var y={z:A.T("av<z<e7>>"),u:A.T("v<d>"),k:A.T("df"),x:A.T("ix"),q:A.T("ad<f>"),e:A.T("w"),v:A.T("~")};(function constants(){D.Wv=new A.af(12,6,8,6)
D.anU=new A.bC("People in this team",null,null,null,null,null,null,null,null,null,null)
D.arc=new A.ad("confirm-remove-member",y.q)
D.ars=new A.ad("members-screen",y.q)})()};
(a=>{a["qffFY6Aj2weGDaY44Geq0QUo01c="]=a.current})($__dart_deferred_initializers__);