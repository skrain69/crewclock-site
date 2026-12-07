((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bw_(){return new B.wH(null)},
wH:function wH(d){this.a=d},
aAT:function aAT(){},
aAS:function aAS(d){this.a=d},
aAR:function aAR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aAQ:function aAQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAP:function aAP(d,e){this.a=d
this.b=e},
aAN:function aAN(d){this.a=d},
aAO:function aAO(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
D=c[33]
E=c[17]
B.wH.prototype={
da(d,e){var x=e.bJ($.oB(),y.k),w=x.a,v=e.bJ(A.Cv(w.b,$.lY()),y.z),u=A.B(d)
return A.fB(A.oI(!0,D.anJ),A.b9e(v,new B.aAR(this,x,u.ax,w,d,e),new B.aAS(d),new B.aAT()),null,D.arb)},
vQ(d,e,f){return this.azH(d,e,f)},
azH(d,e,f){var x=0,w=A.u(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$vQ=A.p(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.c
n=o==null?f.b:o
x=3
return A.m(A.za(null,null,!0,null,new B.aAP(n,f),d,null,!0,y.e),$async$vQ)
case 3:if(h!==!0||d.e==null){x=1
break}s=e.cu($.oB(),y.k).a.b
u=5
x=8
return A.m(e.cu($.jj(),y.x).aPw(s,f.a),$async$vQ)
case 8:r=h
e.hz($.lY())
e.hz($.b8T())
A.alL(e)
x=d.e!=null?9:10
break
case 9:x=11
return A.m(E.bn4(d,r,n),$async$vQ)
case 11:case 10:u=2
x=7
break
case 5:u=4
m=t.pop()
q=A.W(m)
if(d.e!=null)A.iO(d,A.n7(d,q))
x=7
break
case 4:x=2
break
case 7:case 1:return A.r(v,w)
case 2:return A.q(t.at(-1),w)}})
return A.t($async$vQ,w)}}
var z=a.updateTypes([])
B.aAT.prototype={
$0(){return C.fZ},
$S:297}
B.aAS.prototype={
$2(d,e){var x=null
return A.dT(A.a_(A.n7(this.a,d),x,x,x,x,x,x,x,x,x),x,x)},
$S:298}
B.aAR.prototype={
$1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b.c,f=g?"You made this team, so you can remove people who should no longer see the board.":"Only the person who made the team can remove people.",e=i.c,d=e.rx
f=A.b([A.a_(f,h,h,h,h,h,A.ce(h,h,d==null?e.k3:d,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.a5],y.u)
for(d=J.aF(a0),x=i.d.c,w=y.q,v=e.p2,u=e.k2,e=e.fy,t=i.a,s=i.e,r=i.f,q=v==null;d.q();){p=d.gL()
o=q?u:v
n=new A.aM(18,18)
m=p.a
l=p.c
l=A.a_(l==null?"--":l,h,h,h,h,h,C.jF,h,h,h)
k=m===x
j=p.b
j=A.a_(k?j+" (you)":j,h,h,h,h,h,h,h,h,h)
k=g&&!k?A.eS(C.rZ,new A.ah("remove-"+m,w),h,h,new B.aAQ(t,s,r,p),h,A.qi(h,h,h,h,h,h,h,h,h,h,h,e,h,h,h,h,h,h,h,h,h,h,h,h,h)):h
f.push(new A.b0(C.iF,new A.wx(A.wr(!1,D.Wt,h,h,!0,h,h,h,!0,h,new A.ah("member-"+m,w),new A.JY(p,44,h),h,h,h,h,h,!1,h,h,h,h,j,h,l,k,h),C.b1,!1,0,o,h,h,h,h,!0,C.q,C.H,new A.cs(n,n,n,n),h),h))}return A.lh(f,C.vQ,h,h,!1)},
$S:878}
B.aAQ.prototype={
$0(){var x=this
x.a.vQ(x.b,x.c,x.d)
return null},
$S:0}
B.aAP.prototype={
$1(d){var x=null,w=this.a,v=A.a_("Remove "+w+"?",x,x,x,x,x,x,x,x,x)
w=A.a_(w+" ("+this.b.b+") will no longer see the board. Their leave and training come off the board.\n\nThe invite code also changes, so they cannot join again with the old one.",x,x,x,x,x,x,x,x,x)
return A.zp(A.b([A.eS(C.OQ,x,x,x,new B.aAN(d),x,x),A.kn(C.rZ,D.aqX,new B.aAO(d),A.vO(A.B(d).ax.fy,x,x,x,A.B(d).ax.go,x,x,x,x,x))],y.u),w,v)},
$S:74}
B.aAN.prototype={
$0(){return A.dd(this.a,!1).eS(!1)},
$S:0}
B.aAO.prototype={
$0(){return A.dd(this.a,!1).eS(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.wH,A.m9)
w(A.hs,[B.aAT,B.aAQ,B.aAN,B.aAO])
x(B.aAS,A.p_)
w(A.fr,[B.aAR,B.aAP])})()
A.jf(b.typeUniverse,JSON.parse('{"wH":{"Q":[],"d":[]}}'))
var y={z:A.T("aG<z<e2>>"),u:A.T("v<d>"),k:A.T("dM"),x:A.T("iv"),q:A.T("ah<f>"),e:A.T("x"),v:A.T("~")};(function constants(){D.Wt=new A.ae(12,6,8,6)
D.anJ=new A.bG("People in this team",null,null,null,null,null,null,null,null,null,null)
D.aqX=new A.ah("confirm-remove-member",y.q)
D.arb=new A.ah("members-screen",y.q)})()};
(a=>{a["8T+TO1YTZ/zTjkUW2tL9zu9LFAI="]=a.current})($__dart_deferred_initializers__);