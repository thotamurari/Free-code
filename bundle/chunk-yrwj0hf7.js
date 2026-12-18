// @bun @bytecode
import{Kf}from"//mnt/d/FocusCode-native/chunk-z99gyjvt.js";import{yH,Mn,wp,So,jn,bi,ni,OA,Fo,fX,qt,bo,Oi,q,Le,p,h,H,L,m,X,d,De,je,ue,me,Ee,ru,M,Ab,_r,Ko,wr,ri}from"//mnt/d/FocusCode-native/chunk-tqj35gmp.js";import{B}from"//mnt/d/FocusCode-native/chunk-vp9xjp3k.js";var Qxe={};B(Qxe,{MigrationError:()=>E,fromBabelGlob:()=>U,fromGlob:()=>D,fromRecord:()=>Yq,make:()=>zq});class E extends qt("MigrationError"){}var zq=({dumpSchema:o=()=>h})=>({loader:a,schemaDirectory:s,table:r="effect_sql_migrations"})=>H(function*(){let e=yield*Kf,I=e.onDialectOrElse({mssql:()=>e`IF OBJECT_ID(N'${e.literal(r)}', N'U') IS NULL
  CREATE TABLE ${e(r)} (
    migration_id INT NOT NULL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT GETDATE()
  )`,mysql:()=>e`CREATE TABLE IF NOT EXISTS ${e(r)} (
  migration_id INTEGER UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  name VARCHAR(255) NOT NULL,
  PRIMARY KEY (migration_id)
)`,clickhouse:()=>e`CREATE TABLE IF NOT EXISTS ${e(r)} (
  migration_id Int32,
  created_at DateTime DEFAULT now(),
  name String
) ENGINE = MergeTree
ORDER BY migration_id`,pg:()=>m(_(e,r),(i)=>i?h:je(e`CREATE TABLE ${e(r)} (
  migration_id integer primary key,
  created_at timestamp with time zone not null default now(),
  name text not null
)`).pipe(ue((f)=>m(_(e,r),(n)=>n?h:L(f))))),orElse:()=>e`CREATE TABLE IF NOT EXISTS ${e(r)} (
  migration_id integer PRIMARY KEY NOT NULL,
  created_at datetime NOT NULL DEFAULT current_timestamp,
  name VARCHAR(255) NOT NULL
)`}),T=(i)=>e`INSERT INTO ${e(r)} ${e.insert(Fo(i,([f,n])=>({migration_id:f,name:n})))}`.withoutTransform,N=d(e`SELECT migration_id, name, created_at FROM ${e(r)} ORDER BY migration_id DESC`.withoutTransform,(i)=>bi(jn(i[0]),({created_at:f,migration_id:n,name:t})=>({id:n,name:t,createdAt:f}))),R=([i,f,n])=>ru(n,(t)=>L(new E({kind:"ImportError",message:`Could not import migration "${i}_${f}"

${t}`}))).pipe(m((t)=>bo(t)?p(t):t.default?p(t.default?.default??t.default):L(new E({kind:"ImportError",message:`Default export not found for migration "${i}_${f}"`}))),Ab((t)=>bo(t),()=>new E({kind:"ImportError",message:`Default export was not an Effect for migration "${i}_${f}"`}))),S=(i,f,n)=>M(n,(t)=>new E({cause:t,kind:"Failed",message:`Migration "${i}_${f}" failed`})),l=e.onDialectOrElse({clickhouse:()=>!1,orElse:()=>!0}),A=H(function*(){yield*e.onDialectOrElse({pg:()=>e`LOCK TABLE ${e(r)} IN ACCESS EXCLUSIVE MODE`,orElse:()=>h});let[i,f]=yield*Oi([d(N,So({onNone:()=>0,onSome:(t)=>t.id})),a]);if(new Set(f.map(([t])=>t)).size!==f.length)return yield*new E({kind:"Duplicates",message:"Found duplicate migration id's"});let n=[];for(let t of f){let[c,g]=t;if(c<=i)continue;n.push([c,g,yield*R(t)])}if(l&&ni(n))yield*yH(T(Fo(n,([t,c])=>[t,c])),M((t)=>C(t)?new E({kind:"Locked",message:"Migrations already running"}):t));return yield*q(n,([t,c,g])=>wr("Running migration").pipe(m(()=>S(t,c,g)),X(l?h:T([[t,c]])),ri("migration_id",String(t)),ri("migration_name",c),_r(`Migrator ${t}_${c}`)),{discard:!0}),yield*yH(N,m(So({onNone:()=>wr("Migrations complete"),onSome:(t)=>wr("Migrations complete").pipe(ri("latest_migration_id",t.id.toString()),ri("latest_migration_name",t.name))}))),n.map(([t,c])=>[t,c])});yield*I;let O=yield*yH(l?e.withTransaction(A):A,me("MigrationError",(i)=>i.kind==="Locked"?De(wr(i.message),[]):L(i)));if(s&&O.length>0)yield*o(`${s}/_schema.sql`,r).pipe(Ee((i)=>Ko("Could not dump schema",i)));return O}),_=(o,a)=>{let s=o`${o(a)}`.compile(!0)[0];return d(o`SELECT 1 AS found WHERE to_regclass(${s}) IS NOT NULL`.withoutTransform,(r)=>r.length>0)},u=Mn(([o],[a])=>wp(o,a)),C=(o)=>o.reason._tag==="ConstraintError"||o.reason._tag==="UniqueViolation",D=(o)=>yH(Object.keys(o),fX((a)=>a.match(/^(?:.*\/)?(\d+)_([^.]+)\.(js|ts|mjs|mts)$/)),Fo(([a,s,r])=>[Number(s),r,Le(()=>o[a]())]),OA(u),p),U=(o)=>yH(Object.keys(o),fX((a)=>a.match(/^_(\d+)_([^.]+?)(Js|Ts|Mjs|Mts)?$/)),Fo(([a,s,r])=>[Number(s),r,p(o[a])]),OA(u),p),Yq=(o)=>yH(Object.keys(o),fX((a)=>a.match(/^(\d+)_(.+)$/)),Fo(([a,s,r])=>[Number(s),r,p(o[a])]),OA(u),p);
export{zq,Yq,Qxe};
