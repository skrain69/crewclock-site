((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
bLr(d){return new B.ve(d,null)},
ve:function ve(d,e){this.d=d
this.a=e},
V5:function V5(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.at=_.as=_.Q=!1
_.ay=_.ax=null
_.d=$
_.c=_.a=null},
baV:function baV(d){this.a=d},
baW:function baW(d,e){this.a=d
this.b=e},
baX:function baX(d){this.a=d},
baY:function baY(d){this.a=d},
baZ:function baZ(d){this.a=d},
bb_:function bb_(d,e){this.a=d
this.b=e},
bb0:function bb0(d){this.a=d},
bb2:function bb2(d,e){this.a=d
this.b=e},
bb8:function bb8(d,e){this.a=d
this.b=e},
bb3:function bb3(d){this.a=d},
bb1:function bb1(d){this.a=d},
bb4:function bb4(d){this.a=d},
bb5:function bb5(d){this.a=d},
bb7:function bb7(d){this.a=d},
bb6:function bb6(d){this.a=d}},D,E,F,G
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[25]
E=c[16]
F=c[15]
G=c[23]
B.ve.prototype={
X(){var x=$.a9()
return new B.V5(new A.b4(null,y.o),new A.d3(C.b9,x),new A.d3(C.b9,x),new A.d3(C.b9,x))}}
B.V5.prototype={
l(){var x=this,w=x.x,v=w.aj$=$.a9()
w.ac$=0
w=x.y
w.aj$=v
w.ac$=0
w=x.z
w.aj$=v
w.ac$=0
x.aq()},
GR(){var x=0,w=A.t(y.v),v=1,u=[],t=[],s=this,r,q,p,o
var $async$GR=A.n(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.P(new B.baV(s))
v=3
x=6
return A.j(s.gcW().aN($.wu(),y.s).YV(),$async$GR)
case 6:t.push(5)
x=4
break
case 3:v=2
o=u.pop()
p=A.V(o)
if(p instanceof A.j_){r=p
if(s.c!=null)s.P(new B.baW(s,r))}else throw o
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.P(new B.baX(s))
x=t.pop()
break
case 5:return A.q(null,w)
case 1:return A.p(u.at(-1),w)}})
return A.r($async$GR,w)},
C8(){var x=0,w=A.t(y.v),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$C8=A.n(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=r.w.gR()
m=m==null?null:m.m_()
if(m!==!0){x=1
break}r.P(new B.baY(r))
u=4
m=r.gcW().aN($.wu(),y.s)
o=r.x.a.a
x=7
return A.j(m.ajv(r.y.a.a,o,r.z.a.a),$async$C8)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}if(q===C.Pr)r.P(new B.baZ(r))
s.push(6)
x=5
break
case 4:u=3
l=t.pop()
m=A.V(l)
if(m instanceof A.j_){p=m
if(r.c!=null)r.P(new B.bb_(r,p))}else throw l
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.P(new B.bb0(r))
x=s.pop()
break
case 6:case 1:return A.q(v,w)
case 2:return A.p(t.at(-1),w)}})
return A.r($async$C8,w)},
a7l(){var x=null,w="/sign-in",v=this.a.d
return v==null?w:A.jq(x,x,w,x,x,x,A.Z(["from",v],y.w,y.b),x,x).glv()},
D(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.br(d,C.aY,y.F)
m.toString
x=o.ay
if(x!=null)return new A.pS("Confirm your email",n,A.az(A.b([A.N("We sent a link to "+x+". Open it on this device to finish signing up.",n,n,n,n,n,n,n,n,n),C.b8,new A.hl("Back to sign in",new B.bb2(o,d),C.fV,n,!1,n)],y.u),C.S,n,C.i,C.j,0,C.p),n,D.Rc,n)
w=o.ax
o.gcW().am($.pJ(),y.E)
v=y.u
u=A.b([],v)
if(w!=null)C.b.L(u,A.b([new A.nd(A.lF(w,m),n),C.aF],v))
t=o.as
s=o.Q||t?n:o.gawm()
r=A.w(d).ok.z
if(r==null)r=n
else{q=A.w(d).ax
p=q.rx
r=r.bQ(p==null?q.k3:p)}r=A.b([new A.Lc("Continue with Google",s,t,D.ax5),C.V,A.N("One tap. No password to remember.",n,n,n,n,n,r,C.at,n,n),C.b8],v)
if(!o.at)r.push(A.dW(A.N("Use email instead",n,n,n,n,n,n,n,n,n),D.awW,n,n,new B.bb3(o),n,n))
else C.b.L(r,A.b([new A.MP("or",n),C.b8],v))
C.b.L(u,r)
t=o.at
if(t)C.b.L(u,A.b([A.mr(!0,D.aaC,!1,o.x,A.i_(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Full name",n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),!1,n,n,D.awr,n,1,!1,n,n,n,n,n,n,C.af,C.dU,C.iy,new B.bb4(m)),C.V,A.mr(!0,C.rk,!1,o.y,A.i_(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Email",n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),!1,n,n,D.avu,C.kq,1,!1,n,n,n,n,n,n,C.af,C.dV,C.iy,new B.bb5(m)),C.V,new A.uC(o.z,"Password","At least 8 characters",new B.bb6(m),G.DU,new B.bb7(o),n,D.avZ),C.b8,new A.hl("Create account",o.gaIi(),C.dQ,n,o.Q,n)],v))
return new A.pS("Create your account","Then join your team or set one up.",A.qu(n,new A.Bt(A.az(u,C.S,n,C.i,C.j,0,C.p),n),o.w),new A.IY("Already have an account?","Sign in",new B.bb8(o,d),n),D.Rc,n)}}
var z=a.updateTypes(["O<~>()"])
B.baV.prototype={
$0(){var x=this.a
x.as=!0
x.ax=null},
$S:0}
B.baW.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.baX.prototype={
$0(){return this.a.as=!1},
$S:0}
B.baY.prototype={
$0(){var x=this.a
x.Q=!0
x.ax=null},
$S:0}
B.baZ.prototype={
$0(){var x=this.a
return x.ay=C.d.cX(x.y.a.a)},
$S:0}
B.bb_.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.bb0.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.bb2.prototype={
$0(){var x=this.a.a7l()
return A.eK(this.b).jt(x,null)},
$S:0}
B.bb8.prototype={
$0(){var x=this.a.a7l()
return A.eK(this.b).jt(x,null)},
$S:0}
B.bb3.prototype={
$0(){var x=this.a
return x.P(new B.bb1(x))},
$S:0}
B.bb1.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bb4.prototype={
$1(d){return A.pA(E.bzl(d),this.a)},
$S:34}
B.bb5.prototype={
$1(d){return A.pA(A.boh(d),this.a)},
$S:34}
B.bb7.prototype={
$1(d){return this.a.C8()},
$S:19}
B.bb6.prototype={
$1(d){return A.pA(F.bzn(d),this.a)},
$S:34};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.V5.prototype,"gawm","GR",0)
x(w,"gaIi","C8",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.ve,A.lP)
x(B.V5,A.kY)
w(A.hU,[B.baV,B.baW,B.baX,B.baY,B.baZ,B.bb_,B.bb0,B.bb2,B.bb8,B.bb3,B.bb1])
w(A.fL,[B.bb4,B.bb5,B.bb7,B.bb6])})()
A.jW(b.typeUniverse,JSON.parse('{"ve":{"Q":[],"c":[]},"V5":{"X":["ve"]}}'))
var y={E:A.W("kO"),F:A.W("ha"),s:A.W("mW"),u:A.W("z<c>"),o:A.W("b4<m_>"),w:A.W("f"),q:A.W("U<f>"),b:A.W("@"),v:A.W("~")};(function constants(){var x=a.makeConstList
D.aaC=x(["name"],A.W("z<f>"))
D.Rc=new A.U("sign-up-screen",y.q)
D.avu=new A.U("sign-up-email",y.q)
D.avZ=new A.U("sign-up-password",y.q)
D.awr=new A.U("sign-up-name",y.q)
D.awW=new A.U("sign-up-use-email",y.q)
D.ax5=new A.U("sign-up-google",y.q)})()};
(a=>{a["1yE/Lp1PGdJs966TpI10TlHqcos="]=a.current})($__dart_deferred_initializers__);