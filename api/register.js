// Supabase Auth Admin API. Service Role Key faqat Vercel Environment Variables'da.
export default async function handler(req,res){
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({ok:false,error:'Method not allowed'})}
 try{
  const {name,phone,email,password}=req.body||{};
  if(typeof name!=='string'||name.trim().length<2||typeof phone!=='string'||phone.trim().length<7||typeof password!=='string'||password.length<8)return res.status(400).json({ok:false,error:'Kiritilgan ma’lumotlar noto‘g‘ri.'});
  const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!key)return res.status(503).json({ok:false,error:'Supabase autentifikatsiyasi sozlanmagan.'});
  const userEmail=(typeof email==='string'&&email.trim())?email.trim():`${phone.replace(/\D/g,'')}@eshikart.local`;
  const r=await fetch(`${url.replace(/\/$/,'')}/auth/v1/admin/users`,{method:'POST',headers:{'Content-Type':'application/json','apikey':key,'Authorization':`Bearer ${key}`},body:JSON.stringify({email:userEmail,password,email_confirm:true,user_metadata:{name:name.trim(),phone:phone.trim()}})});
  const data=await r.json();
  if(!r.ok){console.error('Supabase registration error',data);return res.status(r.status===422?409:502).json({ok:false,error:'Hisob yaratilmadi. Email yoki telefonni tekshiring.'})}
  return res.status(201).json({ok:true});
 }catch(e){console.error(e);return res.status(500).json({ok:false,error:'Server xatoligi.'})}
}