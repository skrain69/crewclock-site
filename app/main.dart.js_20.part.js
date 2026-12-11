((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bF1(){return new B.xS(null)},
xS:function xS(d){this.a=d},
aEZ:function aEZ(){},
aEY:function aEY(d){this.a=d},
aEX:function aEX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aEW:function aEW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aEV:function aEV(d,e){this.a=d
this.b=e},
aET:function aET(d){this.a=d},
aEU:function aEU(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
D=c[35]
E=c[17]
B.xS.prototype={
cU(d,e){var x=e.ap($.nN(),y.k),w=x.a,v=e.ap(A.uE(w.b,$.lv()),y.z),u=A.y(d)
return A.fj(A.mB(null,!0,D.RP),A.bgx(v,new B.aEX(this,x,u.ax,w,d,e),new B.aEY(d),new B.aEZ()),null,D.avH)},
tX(d,e,f){return this.aCJ(d,e,f)},
aCJ(d,e,f){var x=0,w=A.r(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$tX=A.n(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.c
n=o==null?f.b:o
x=3
return A.i(A.rR(null,null,!0,null,new B.aEV(n,f),d,null,!0,y.e),$async$tX)
case 3:if(h!==!0||d.e==null){x=1
break}x=4
return A.i(A.Hn(d,"Remove "+A.j(n)+" from the team?","No, go back","Yes, remove "+A.j(n)),$async$tX)
case 4:if(!h||d.e==null){x=1
break}s=e.b0($.nN(),y.k).a.b
u=6
x=9
return A.i(e.b0($.jP(),y.x).aSV(s,f.a),$async$tX)
case 9:r=h
e.e9($.lv())
e.e9($.bg3())
A.bkA(e)
x=d.e!=null?10:11
break
case 10:x=12
return A.i(E.bvr(d,r,n),$async$tX)
case 12:case 11:u=2
x=8
break
case 6:u=5
m=t.pop()
q=A.U(m)
if(d.e!=null)A.iD(d,A.jL(d,q))
x=8
break
case 5:x=2
break
case 8:case 1:return A.p(v,w)
case 2:return A.o(t.at(-1),w)}})
return A.q($async$tX,w)}}
var z=a.updateTypes([])
B.aEZ.prototype={
$0(){return C.eq},
$S:312}
B.aEY.prototype={
$2(d,e){var x=null
return A.dz(A.S(A.jL(this.a,d),x,x,x,x,x,x,x,x,x),x,x)},
$S:313}
B.aEX.prototype={
$1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b.c,f=g?"You made this team, so you can remove people who should no longer see the board.":"Only the person who made the team can remove people.",e=i.c,d=e.rx
f=A.b([A.S(f,h,h,h,h,h,A.bq(h,h,d==null?e.k3:d,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.U],y.u)
for(d=J.at(a0),x=i.d.c,w=y.q,v=e.p2,u=e.k2,e=e.fy,t=i.a,s=i.e,r=i.f,q=v==null;d.p();){p=d.gJ()
o=q?u:v
n=new A.aR(18,18)
m=p.a
l=p.c
l=A.S(l==null?"--":l,h,h,h,h,h,C.k4,h,h,h)
k=m===x
j=p.b
j=A.S(k?j+" (you)":j,h,h,h,h,h,h,h,h,h)
k=g&&!k?A.ed(C.tD,new A.Z("remove-"+m,w),h,h,new B.aEW(t,s,r,p),h,A.uW(h,h,h,h,h,h,h,h,h,h,h,e,h,h,h,h,h,h,h,h,h,h,h,h,h,h)):h
f.push(new A.ay(C.ew,new A.xH(A.CG(D.Yk,new A.Z("member-"+m,w),new A.LF(p,44,h),h,h,j,l,k),C.aC,!1,0,o,h,h,h,h,!0,C.r,C.E,new A.cy(n,n,n,n),h),h))}return A.k7(f,h,h,C.wE,h,h,!1)},
$S:967}
B.aEW.prototype={
$0(){var x=this
x.a.tX(x.b,x.c,x.d)
return null},
$S:0}
B.aEV.prototype={
$1(d){var x=null,w=this.a,v=A.S("Remove "+w+"?",x,x,x,x,x,x,x,x,x)
w=A.S(w+" ("+this.b.b+") will no longer see the board. Their leave and training come off the board.\n\nThe invite code also changes, so they cannot join again with the old one.",x,x,x,x,x,x,x,x,x)
return A.rY(A.b([A.ed(C.tC,x,x,x,new B.aET(d),x,x),A.h5(C.tD,D.avf,new B.aEU(d),A.lK(A.y(d).ax.fy,x,x,x,A.y(d).ax.go,x,x,x,x,x))],y.u),x,x,w,x,v)},
$S:60}
B.aET.prototype={
$0(){return A.cM(this.a,!1).es(!1)},
$S:0}
B.aEU.prototype={
$0(){return A.cM(this.a,!1).es(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.xS,A.mN)
w(A.hL,[B.aEZ,B.aEW,B.aET,B.aEU])
x(B.aEY,A.pK)
w(A.fG,[B.aEX,B.aEV])})()
A.jI(b.typeUniverse,JSON.parse('{"xS":{"R":[],"c":[]}}'))
var y={z:A.V("ac<v<dK>>"),u:A.V("z<c>"),k:A.V("dq"),x:A.V("iS"),q:A.V("Z<f>"),e:A.V("w"),v:A.V("~")};(function constants(){D.RP=new A.kD("People in this team",null)
D.Yk=new A.a5(12,6,8,6)
D.avf=new A.Z("confirm-remove-member",y.q)
D.avH=new A.Z("members-screen",y.q)})()};
(a=>{a["hUp3RJSU9mzY6Kac6g0z1qlHVSU="]=a.current})($__dart_deferred_initializers__);