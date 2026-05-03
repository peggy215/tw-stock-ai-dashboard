'use client';
import {useState} from 'react';
const db:any={
 '2330':{name:'台積電',price:'968',change:'+1.8%',support:'940',pressure:'990',summary:'AI需求帶動，趨勢偏多'},
 '3231':{name:'緯創',price:'118',change:'+2.1%',support:'112',pressure:'123',summary:'AI伺服器概念股，量價偏強'}
};
export default function Page(){
 const [code,setCode]=useState('2330');
 const d=db[code]||{name:'查無資料',price:'--',change:'--',support:'--',pressure:'--',summary:'請輸入代號'};
 return <main style={{background:'#000',color:'#67e8f9',minHeight:'100vh',padding:'30px',fontFamily:'monospace'}}>
 <h1 style={{fontSize:'38px',fontWeight:'bold'}}>台股 AI 看板</h1>
 <input value={code} onChange={e=>setCode(e.target.value)} style={{padding:'10px',borderRadius:'8px',background:'#111',color:'#fff',border:'1px solid #0ea5e9'}} />
 <h2>{code} {d.name}</h2>
 <p>股價：{d.price}　漲跌幅：{d.change}</p>
 <p>支撐：{d.support}　壓力：{d.pressure}</p>
 <p>AI分析：{d.summary}</p>
 </main>
}
