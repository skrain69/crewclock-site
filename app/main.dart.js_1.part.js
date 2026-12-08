((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
bDi(d){return new B.uo(d,null)},
uo:function uo(d,e){this.d=d
this.a=e},
Tc:function Tc(d,e,f,g){var _=this
_.w=d
_.x=e
_.y=f
_.z=g
_.at=_.as=_.Q=!1
_.ay=_.ax=null
_.d=$
_.c=_.a=null},
b5D:function b5D(d){this.a=d},
b5E:function b5E(d,e){this.a=d
this.b=e},
b5F:function b5F(d){this.a=d},
b5G:function b5G(d){this.a=d},
b5H:function b5H(d){this.a=d},
b5I:function b5I(d,e){this.a=d
this.b=e},
b5J:function b5J(d){this.a=d},
b5L:function b5L(d,e){this.a=d
this.b=e},
b5R:function b5R(d,e){this.a=d
this.b=e},
b5M:function b5M(d){this.a=d},
b5K:function b5K(d){this.a=d},
b5N:function b5N(d){this.a=d},
b5O:function b5O(d){this.a=d},
b5Q:function b5Q(d){this.a=d},
b5P:function b5P(d){this.a=d}},D,E,F,G
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[25]
E=c[16]
F=c[15]
G=c[23]
B.uo.prototype={
a7(){var x=$.ab()
return new B.Tc(new A.b6(null,y.o),new A.dH(C.ba,x),new A.dH(C.ba,x),new A.dH(C.ba,x))}}
B.Tc.prototype={
l(){var x=this,w=x.x,v=w.al$=$.ab()
w.ae$=0
w=x.y
w.al$=v
w.ae$=0
w=x.z
w.al$=v
w.ae$=0
x.au()},
EU(){var x=0,w=A.t(y.v),v=1,u=[],t=[],s=this,r,q,p,o
var $async$EU=A.o(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.P(new B.b5D(s))
v=3
x=6
return A.m(s.gds().be($.np(),y.s).W2(),$async$EU)
case 6:t.push(5)
x=4
break
case 3:v=2
o=u.pop()
p=A.X(o)
if(p instanceof A.iE){r=p
if(s.c!=null)s.P(new B.b5E(s,r))}else throw o
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.P(new B.b5F(s))
x=t.pop()
break
case 5:return A.q(null,w)
case 1:return A.p(u.at(-1),w)}})
return A.r($async$EU,w)},
AD(){var x=0,w=A.t(y.v),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$AD=A.o(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=r.w.gR()
m=m==null?null:m.mn()
if(m!==!0){x=1
break}r.P(new B.b5G(r))
u=4
m=r.gds().be($.np(),y.s)
o=r.x.a.a
x=7
return A.m(m.afi(r.y.a.a,o,r.z.a.a),$async$AD)
case 7:q=e
if(r.c==null){s=[1]
x=5
break}if(q===C.Ok)r.P(new B.b5H(r))
s.push(6)
x=5
break
case 4:u=3
l=t.pop()
m=A.X(l)
if(m instanceof A.iE){p=m
if(r.c!=null)r.P(new B.b5I(r,p))}else throw l
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.P(new B.b5J(r))
x=s.pop()
break
case 6:case 1:return A.q(v,w)
case 2:return A.p(t.at(-1),w)}})
return A.r($async$AD,w)},
a48(){var x=null,w="/sign-in",v=this.a.d
return v==null?w:A.j1(x,x,w,x,x,x,A.Z(["from",v],y.w,y.b),x,x).gkU()},
G(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.bD(d,C.aT,y.F)
m.toString
x=o.ay
if(x!=null)return new A.p3("Confirm your email",n,A.aI(A.b([A.S("We sent a link to "+x+". Open it on this device to finish signing up.",n,n,n,n,n,n,n,n,n),C.bB,new A.h6("Back to sign in",new B.b5L(o,d),C.fB,n,!1,n)],y.u),C.a6,n,C.i,C.j,0,C.t),n,D.Q_,n)
w=o.ax
o.gds().aR($.vF(),y.E)
v=y.u
u=A.b([],v)
if(w!=null)C.b.M(u,A.b([new A.mz(A.la(w,m),n),C.aV],v))
t=o.as
s=o.Q||t?n:o.garz()
r=A.z(d).ok.z
if(r==null)r=n
else{q=A.z(d).ax
p=q.rx
r=r.bT(p==null?q.k3:p)}r=A.b([new A.JM("Continue with Google",s,t,D.aui),C.V,A.S("One tap. No password to remember.",n,n,n,n,n,r,C.av,n,n),C.bB],v)
if(!o.at)r.push(A.e2(A.S("Use email instead",n,n,n,n,n,n,n,n,n),D.au9,n,n,new B.b5M(o),n,n))
else C.b.M(r,A.b([new A.Ll("or",n),C.bB],v))
C.b.M(u,r)
t=o.at
if(t)C.b.M(u,A.b([A.n1(!0,D.a8E,!1,o.x,A.iI(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Full name",n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),!1,n,n,D.atL,n,1,!1,n,n,n,n,n,n,C.ah,C.dJ,C.ie,new B.b5N(m)),C.V,A.n1(!0,C.qG,!1,o.y,A.iI(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Email",n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),!1,n,n,D.at2,C.jW,1,!1,n,n,n,n,n,n,C.ah,C.eG,C.ie,new B.b5O(m)),C.V,new A.tQ(o.z,"Password","At least 8 characters",new B.b5P(m),G.CV,new B.b5Q(o),n,D.atn),C.bB,new A.h6("Create account",o.gaCH(),C.dG,n,o.Q,n)],v))
return new A.p3("Create your account","Then join your team or set one up.",A.t6(n,new A.Av(A.aI(u,C.a6,n,C.i,C.j,0,C.t),n),o.w),new A.Hz("Already have an account?","Sign in",new B.b5R(o,d),n),D.Q_,n)}}
var z=a.updateTypes(["N<~>()"])
B.b5D.prototype={
$0(){var x=this.a
x.as=!0
x.ax=null},
$S:0}
B.b5E.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.b5F.prototype={
$0(){return this.a.as=!1},
$S:0}
B.b5G.prototype={
$0(){var x=this.a
x.Q=!0
x.ax=null},
$S:0}
B.b5H.prototype={
$0(){var x=this.a
return x.ay=C.d.cF(x.y.a.a)},
$S:0}
B.b5I.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.b5J.prototype={
$0(){return this.a.Q=!1},
$S:0}
B.b5L.prototype={
$0(){var x=this.a.a48()
return A.f6(this.b).jx(x,null)},
$S:0}
B.b5R.prototype={
$0(){var x=this.a.a48()
return A.f6(this.b).jx(x,null)},
$S:0}
B.b5M.prototype={
$0(){var x=this.a
return x.P(new B.b5K(x))},
$S:0}
B.b5K.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b5N.prototype={
$1(d){return A.oP(E.brD(d),this.a)},
$S:37}
B.b5O.prototype={
$1(d){return A.oP(A.bhk(d),this.a)},
$S:37}
B.b5Q.prototype={
$1(d){return this.a.AD()},
$S:21}
B.b5P.prototype={
$1(d){return A.oP(F.brF(d),this.a)},
$S:37};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.Tc.prototype,"garz","EU",0)
x(w,"gaCH","AD",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.uo,A.lj)
x(B.Tc,A.kB)
w(A.hB,[B.b5D,B.b5E,B.b5F,B.b5G,B.b5H,B.b5I,B.b5J,B.b5L,B.b5R,B.b5M,B.b5K])
w(A.fz,[B.b5N,B.b5O,B.b5Q,B.b5P])})()
A.jy(b.typeUniverse,JSON.parse('{"uo":{"R":[],"c":[]},"Tc":{"Y":["uo"]}}'))
var y={E:A.V("kr"),F:A.V("fV"),s:A.V("kw"),u:A.V("y<c>"),o:A.V("b6<ls>"),w:A.V("f"),q:A.V("a0<f>"),b:A.V("@"),v:A.V("~")};(function constants(){var x=a.makeConstList
D.a8E=x(["name"],A.V("y<f>"))
D.Q_=new A.a0("sign-up-screen",y.q)
D.at2=new A.a0("sign-up-email",y.q)
D.atn=new A.a0("sign-up-password",y.q)
D.atL=new A.a0("sign-up-name",y.q)
D.au9=new A.a0("sign-up-use-email",y.q)
D.aui=new A.a0("sign-up-google",y.q)})()};
(a=>{a["P4wQLTsaYnjLHB4SKuSIaeQkpLo="]=a.current})($__dart_deferred_initializers__);