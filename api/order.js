// Vercel Serverless Function: Telegram token faqat server environment'da saqlanadi.
export default async function handler(req,res){
  if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({ok:false,error:'Method not allowed'})}
  try{
    const {customer,comment='',items,total}=req.body||{};
    if(!customer||!['name','phone','city','address'].every(k=>typeof customer[k]==='string'&&customer[k].trim().length>1))return res.status(400).json({ok:false,error:'Mijoz ma’lumotlari to‘liq emas.'});
    if(!Array.isArray(items)||items.length<1||items.length>30)return res.status(400).json({ok:false,error:'Mahsulotlar ro‘yxati noto‘g‘ri.'});
    let calculated=0;const lines=[];
    for(const item of items){
      if(!Number.isInteger(item.id)||!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>99||typeof item.name!=='string'||item.name.length>100||!Number.isFinite(item.price)||item.price<0)return res.status(400).json({ok:false,error:'Mahsulot ma’lumotlari noto‘g‘ri.'});
      calculated+=item.price*item.quantity;
      lines.push(`${item.id}. ${item.name}\n   Miqdori: ${item.quantity} dona\n   Narxi: ${(item.price*item.quantity).toLocaleString('ru-RU')} UZS`);
    }
    if(!Number.isFinite(total)||Math.abs(total-calculated)>1)return res.status(400).json({ok:false,error:'Umumiy summa mos kelmadi.'});
    const token=process.env.TELEGRAM_BOT_TOKEN,chatId=process.env.TELEGRAM_CHAT_ID;
    if(!token||!chatId)return res.status(500).json({ok:false,error:'Telegram server sozlamalari topilmadi.'});
    const safe=s=>String(s).replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c])).slice(0,500);
    const message=`🛒 <b>YANGI BUYURTMA — EshikArt</b>\n\n👤 <b>Mijoz:</b> ${safe(customer.name)}\n📞 <b>Telefon:</b> ${safe(customer.phone)}\n📍 <b>Manzil:</b> ${safe(customer.city)}, ${safe(customer.address)}\n\n🚪 <b>BUYURTMA MAHSULOTLARI:</b>\n${lines.map(safe).join('\n\n')}\n\n💰 <b>UMUMIY NARX:</b> ${calculated.toLocaleString('ru-RU')} UZS\n📝 <b>Izoh:</b> ${safe(comment||'—')}`;
    const tg=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:chatId,text:message,parse_mode:'HTML'})});
    const result=await tg.json();
    if(!tg.ok||!result.ok){console.error('Telegram API error',result);return res.status(502).json({ok:false,error:'Telegram xabarni qabul qilmadi.'})}
    return res.status(200).json({ok:true});
  }catch(err){console.error(err);return res.status(500).json({ok:false,error:'Server xatoligi.'})}
}