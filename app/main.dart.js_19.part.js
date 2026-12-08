((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
byk(){return new B.x0(null)},
x0:function x0(d){this.a=d},
aC_:function aC_(){},
aBZ:function aBZ(d){this.a=d},
aBY:function aBY(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aBX:function aBX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBW:function aBW(d,e){this.a=d
this.b=e},
aBU:function aBU(d){this.a=d},
aBV:function aBV(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
D=c[33]
E=c[17]
B.x0.prototype={
d1(d,e){var x=e.bb($.nh(),y.k),w=x.a,v=e.bb(A.CX(w.b,$.nj()),y.z),u=A.A(d)
return A.fi(A.nn(!0,D.apc),A.bbm(v,new B.aBY(this,x,u.ax,w,d,e),new B.aBZ(d),new B.aC_()),null,D.at0)},
tq(d,e,f){return this.aA9(d,e,f)},
aA9(d,e,f){var x=0,w=A.u(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$tq=A.p(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.c
n=o==null?f.b:o
x=3
return A.m(A.va(null,null,!0,null,new B.aBW(n,f),d,null,!0,y.e),$async$tq)
case 3:if(h!==!0||d.e==null){x=1
break}x=4
return A.m(A.Ge(d,"Remove "+A.j(n)+" from the team?","No, go back","Yes, remove "+A.j(n)),$async$tq)
case 4:if(!h||d.e==null){x=1
break}s=e.cb($.nh(),y.k).a.b
u=6
x=9
return A.m(e.cb($.jx(),y.x).aQ3(s,f.a),$async$tq)
case 9:r=h
e.hD($.nj())
e.hD($.baZ())
A.ba0(e)
x=d.e!=null?10:11
break
case 10:x=12
return A.m(E.bpl(d,r,n),$async$tq)
case 12:case 11:u=2
x=8
break
case 6:u=5
m=t.pop()
q=A.X(m)
if(d.e!=null)A.hQ(d,A.l1(d,q))
x=8
break
case 5:x=2
break
case 8:case 1:return A.r(v,w)
case 2:return A.q(t.at(-1),w)}})
return A.t($async$tq,w)}}
var z=a.updateTypes([])
B.aC_.prototype={
$0(){return C.f3},
$S:299}
B.aBZ.prototype={
$2(d,e){var x=null
return A.dz(A.W(A.l1(this.a,d),x,x,x,x,x,x,x,x,x),x,x)},
$S:300}
B.aBY.prototype={
$1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b.c,f=g?"You made this team, so you can remove people who should no longer see the board.":"Only the person who made the team can remove people.",e=i.c,d=e.rx
f=A.b([A.W(f,h,h,h,h,h,A.bG(h,h,d==null?e.k3:d,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.a2],y.u)
for(d=J.aA(a0),x=i.d.c,w=y.q,v=e.p2,u=e.k2,e=e.fy,t=i.a,s=i.e,r=i.f,q=v==null;d.q();){p=d.gL()
o=q?u:v
n=new A.aQ(18,18)
m=p.a
l=p.c
l=A.W(l==null?"--":l,h,h,h,h,h,C.jQ,h,h,h)
k=m===x
j=p.b
j=A.W(k?j+" (you)":j,h,h,h,h,h,h,h,h,h)
k=g&&!k?A.en(C.ti,new A.a9("remove-"+m,w),h,h,new B.aBX(t,s,r,p),h,A.yo(h,h,h,h,h,h,h,h,h,h,h,e,h,h,h,h,h,h,h,h,h,h,h,h,h)):h
f.push(new A.aL(C.iT,new A.wR(A.wM(!1,D.X2,h,h,!0,h,h,h,!0,h,new A.a9("member-"+m,w),new A.Kq(p,44,h),h,h,h,h,h,!1,h,h,h,h,j,h,l,k,h),C.aV,!1,0,o,h,h,h,h,!0,C.q,C.F,new A.cx(n,n,n,n),h),h))}return A.kE(f,h,h,C.w8,h,h,!1)},
$S:901}
B.aBX.prototype={
$0(){var x=this
x.a.tq(x.b,x.c,x.d)
return null},
$S:0}
B.aBW.prototype={
$1(d){var x=null,w=this.a,v=A.W("Remove "+w+"?",x,x,x,x,x,x,x,x,x)
w=A.W(w+" ("+this.b.b+") will no longer see the board. Their leave and training come off the board.\n\nThe invite code also changes, so they cannot join again with the old one.",x,x,x,x,x,x,x,x,x)
return A.vo(A.b([A.en(C.Pc,x,x,x,new B.aBU(d),x,x),A.iA(C.ti,D.asI,new B.aBV(d),A.nK(A.A(d).ax.fy,x,x,x,A.A(d).ax.go,x,x,x,x,x))],y.u),x,x,w,x,v)},
$S:68}
B.aBU.prototype={
$0(){return A.cR(this.a,!1).eA(!1)},
$S:0}
B.aBV.prototype={
$0(){return A.cR(this.a,!1).eA(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.x0,A.mh)
w(A.hx,[B.aC_,B.aBX,B.aBU,B.aBV])
x(B.aBZ,A.pb)
w(A.fv,[B.aBY,B.aBW])})()
A.jr(b.typeUniverse,JSON.parse('{"x0":{"Q":[],"d":[]}}'))
var y={z:A.T("ar<v<dP>>"),u:A.T("x<d>"),k:A.T("di"),x:A.T("iG"),q:A.T("a9<f>"),e:A.T("w"),v:A.T("~")};(function constants(){D.X2=new A.a8(12,6,8,6)
D.apc=new A.bm("People in this team",null,null,null,null,null,null,null,null,null,null)
D.asI=new A.a9("confirm-remove-member",y.q)
D.at0=new A.a9("members-screen",y.q)})()};
(a=>{a["Yx93ArzmToly3t4pxCfOZ0Nwitw="]=a.current})($__dart_deferred_initializers__);