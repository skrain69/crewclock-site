((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bzO(){return new B.xi(null)},
xi:function xi(d){this.a=d},
aCh:function aCh(){},
aCg:function aCg(d){this.a=d},
aCf:function aCf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aCe:function aCe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aCd:function aCd(d,e){this.a=d
this.b=e},
aCb:function aCb(d){this.a=d},
aCc:function aCc(d){this.a=d}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[12],B)
D=c[35]
E=c[17]
B.xi.prototype={
cZ(d,e){var x=e.b0($.nk(),y.k),w=x.a,v=e.b0(A.Di(w.b,$.nm()),y.z),u=A.B(d)
return A.fo(A.np(null,!0,D.apw),A.bcm(v,new B.aCf(this,x,u.ax,w,d,e),new B.aCg(d),new B.aCh()),null,D.atA)},
tw(d,e,f){return this.aAl(d,e,f)},
aAl(d,e,f){var x=0,w=A.t(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$tw=A.o(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=f.c
n=o==null?f.b:o
x=3
return A.m(A.rl(null,null,!0,null,new B.aCd(n,f),d,null,!0,y.e),$async$tw)
case 3:if(h!==!0||d.e==null){x=1
break}x=4
return A.m(A.Gw(d,"Remove "+A.i(n)+" from the team?","No, go back","Yes, remove "+A.i(n)),$async$tw)
case 4:if(!h||d.e==null){x=1
break}s=e.bO($.nk(),y.k).a.b
u=6
x=9
return A.m(e.bO($.jz(),y.x).aPM(s,f.a),$async$tw)
case 9:r=h
e.h_($.nm())
e.h_($.bc0())
A.bgi(e)
x=d.e!=null?10:11
break
case 10:x=12
return A.m(E.bqy(d,r,n),$async$tw)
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
return A.r($async$tw,w)}}
var z=a.updateTypes([])
B.aCh.prototype={
$0(){return C.f0},
$S:304}
B.aCg.prototype={
$2(d,e){var x=null
return A.dA(A.T(A.ki(this.a,d),x,x,x,x,x,x,x,x,x),x,x)},
$S:305}
B.aCf.prototype={
$1(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.b.c,f=g?"You made this team, so you can remove people who should no longer see the board.":"Only the person who made the team can remove people.",e=i.c,d=e.rx
f=A.b([A.T(f,h,h,h,h,h,A.by(h,h,d==null?e.k3:d,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.a_],y.u)
for(d=J.aw(a0),x=i.d.c,w=y.q,v=e.p2,u=e.k2,e=e.fy,t=i.a,s=i.e,r=i.f,q=v==null;d.p();){p=d.gL()
o=q?u:v
n=new A.aU(18,18)
m=p.a
l=p.c
l=A.T(l==null?"--":l,h,h,h,h,h,C.jR,h,h,h)
k=m===x
j=p.b
j=A.T(k?j+" (you)":j,h,h,h,h,h,h,h,h,h)
k=g&&!k?A.e_(C.tm,new A.a6("remove-"+m,w),h,h,new B.aCe(t,s,r,p),h,A.qC(h,h,h,h,h,h,h,h,h,h,h,e,h,h,h,h,h,h,h,h,h,h,h,h,h,h)):h
f.push(new A.aH(C.iV,new A.x8(A.BY(D.X5,new A.a6("member-"+m,w),new A.KJ(p,44,h),h,h,j,l,k),C.aR,!1,0,o,h,h,h,h,!0,C.r,C.D,new A.cw(n,n,n,n),h),h))}return A.kJ(f,h,h,C.w9,h,h,!1)},
$S:925}
B.aCe.prototype={
$0(){var x=this
x.a.tw(x.b,x.c,x.d)
return null},
$S:0}
B.aCd.prototype={
$1(d){var x=null,w=this.a,v=A.T("Remove "+w+"?",x,x,x,x,x,x,x,x,x)
w=A.T(w+" ("+this.b.b+") will no longer see the board. Their leave and training come off the board.\n\nThe invite code also changes, so they cannot join again with the old one.",x,x,x,x,x,x,x,x,x)
return A.rr(A.b([A.e_(C.tl,x,x,x,new B.aCb(d),x,x),A.he(C.tm,D.ath,new B.aCc(d),A.nL(A.B(d).ax.fy,x,x,x,A.B(d).ax.go,x,x,x,x,x))],y.u),x,x,w,x,v)},
$S:61}
B.aCb.prototype={
$0(){return A.cI(this.a,!1).ej(!1)},
$S:0}
B.aCc.prototype={
$0(){return A.cI(this.a,!1).ej(!0)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.xi,A.mn)
w(A.hz,[B.aCh,B.aCe,B.aCb,B.aCc])
x(B.aCg,A.pe)
w(A.fz,[B.aCf,B.aCd])})()
A.jv(b.typeUniverse,JSON.parse('{"xi":{"R":[],"c":[]}}'))
var y={z:A.V("an<v<dT>>"),u:A.V("y<c>"),k:A.V("dk"),x:A.V("iF"),q:A.V("a6<f>"),e:A.V("w"),v:A.V("~")};(function constants(){D.X5=new A.a7(12,6,8,6)
D.apw=new A.bf("People in this team",null,null,null,null,null,null,null,null,null,null)
D.ath=new A.a6("confirm-remove-member",y.q)
D.atA=new A.a6("members-screen",y.q)})()};
(a=>{a["q035hZ7DzptUuhWSlcMFPL7hPyU="]=a.current})($__dart_deferred_initializers__);