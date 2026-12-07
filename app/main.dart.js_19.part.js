((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bxD(){return new B.wQ(null)},
wQ:function wQ(d){this.a=d},
aBA:function aBA(){},
aBz:function aBz(d){this.a=d},
aBy:function aBy(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aBx:function aBx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBw:function aBw(d,e){this.a=d
this.b=e},
aBu:function aBu(d){this.a=d},
aBv:function aBv(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
D=c[33]
E=c[17]
B.wQ.prototype={
d1(d,e){var x=e.bb($.ne(),y.k),w=x.a,v=e.bb(A.CI(w.b,$.ng()),y.z),u=A.A(d)
return A.fg(A.nk(!0,D.aol),A.baI(v,new B.aBy(this,x,u.ax,w,d,e),new B.aBz(d),new B.aBA()),null,D.as0)},
tm(d,e,f){return this.azU(d,e,f)},
azU(d,e,f){var x=0,w=A.u(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$tm=A.p(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.c
n=o==null?f.b:o
x=3
return A.m(A.v0(null,null,!0,null,new B.aBw(n,f),d,null,!0,y.e),$async$tm)
case 3:if(h!==!0||d.e==null){x=1
break}x=4
return A.m(A.G_(d,"Remove "+A.j(n)+" from the team?","No, go back","Yes, remove "+A.j(n)),$async$tm)
case 4:if(!h||d.e==null){x=1
break}s=e.cc($.ne(),y.k).a.b
u=6
x=9
return A.m(e.cc($.js(),y.x).aPO(s,f.a),$async$tm)
case 9:r=h
e.hD($.ng())
e.hD($.bak())
A.b9q(e)
x=d.e!=null?10:11
break
case 10:x=12
return A.m(E.boE(d,r,n),$async$tm)
case 12:case 11:u=2
x=8
break
case 6:u=5
m=t.pop()
q=A.W(m)
if(d.e!=null)A.hQ(d,A.l_(d,q))
x=8
break
case 5:x=2
break
case 8:case 1:return A.r(v,w)
case 2:return A.q(t.at(-1),w)}})
return A.t($async$tm,w)}}
var z=a.updateTypes([])
B.aBA.prototype={
$0(){return C.f0},
$S:305}
B.aBz.prototype={
$2(d,e){var x=null
return A.dF(A.X(A.l_(this.a,d),x,x,x,x,x,x,x,x,x),x,x)},
$S:306}
B.aBy.prototype={
$1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b.c,f=g?"You made this team, so you can remove people who should no longer see the board.":"Only the person who made the team can remove people.",e=i.c,d=e.rx
f=A.b([A.X(f,h,h,h,h,h,A.bL(h,h,d==null?e.k3:d,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.a1],y.u)
for(d=J.aC(a0),x=i.d.c,w=y.q,v=e.p2,u=e.k2,e=e.fy,t=i.a,s=i.e,r=i.f,q=v==null;d.q();){p=d.gL()
o=q?u:v
n=new A.aO(18,18)
m=p.a
l=p.c
l=A.X(l==null?"--":l,h,h,h,h,h,C.jK,h,h,h)
k=m===x
j=p.b
j=A.X(k?j+" (you)":j,h,h,h,h,h,h,h,h,h)
k=g&&!k?A.ew(C.t7,new A.a8("remove-"+m,w),h,h,new B.aBx(t,s,r,p),h,A.yf(h,h,h,h,h,h,h,h,h,h,h,e,h,h,h,h,h,h,h,h,h,h,h,h,h)):h
f.push(new A.aR(C.iJ,new A.wG(A.wA(!1,D.WD,h,h,!0,h,h,h,!0,h,new A.a8("member-"+m,w),new A.Kd(p,44,h),h,h,h,h,h,!1,h,h,h,h,j,h,l,k,h),C.aU,!1,0,o,h,h,h,h,!0,C.t,C.G,new A.cw(n,n,n,n),h),h))}return A.lp(f,C.vY,h,h,!1)},
$S:893}
B.aBx.prototype={
$0(){var x=this
x.a.tm(x.b,x.c,x.d)
return null},
$S:0}
B.aBw.prototype={
$1(d){var x=null,w=this.a,v=A.X("Remove "+w+"?",x,x,x,x,x,x,x,x,x)
w=A.X(w+" ("+this.b.b+") will no longer see the board. Their leave and training come off the board.\n\nThe invite code also changes, so they cannot join again with the old one.",x,x,x,x,x,x,x,x,x)
return A.ve(A.b([A.ew(C.OW,x,x,x,new B.aBu(d),x,x),A.jC(C.t7,D.arJ,new B.aBv(d),A.pl(A.A(d).ax.fy,x,x,x,A.A(d).ax.go,x,x,x,x,x))],y.u),x,x,w,x,v)},
$S:70}
B.aBu.prototype={
$0(){return A.cZ(this.a,!1).eA(!1)},
$S:0}
B.aBv.prototype={
$0(){return A.cZ(this.a,!1).eA(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.wQ,A.mg)
w(A.hx,[B.aBA,B.aBx,B.aBu,B.aBv])
x(B.aBz,A.p5)
w(A.fu,[B.aBy,B.aBw])})()
A.jm(b.typeUniverse,JSON.parse('{"wQ":{"P":[],"d":[]}}'))
var y={z:A.T("ar<v<dO>>"),u:A.T("x<d>"),k:A.T("dg"),x:A.T("iA"),q:A.T("a8<f>"),e:A.T("w"),v:A.T("~")};(function constants(){D.WD=new A.ab(12,6,8,6)
D.aol=new A.bA("People in this team",null,null,null,null,null,null,null,null,null,null)
D.arJ=new A.a8("confirm-remove-member",y.q)
D.as0=new A.a8("members-screen",y.q)})()};
(a=>{a["OlFcnZqF30KeWNajJlRUEZ8fX/Q="]=a.current})($__dart_deferred_initializers__);