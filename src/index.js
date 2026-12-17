const express=require('express');
const twilio=require('twilio');
const spots=require('./spots');
const app=express(); app.use(express.urlencoded({extended:false}));
app.get('/',(req,res)=>res.json({service:'VoiceMate Korea',spots}));
app.post('/voice',(req,res)=>{
 const twiml=new twilio.twiml.VoiceResponse();
 const gather=twiml.gather({numDigits:1,action:'/choose',method:'POST',timeout:8});
 gather.say({voice:'Polly.Seoyeon',language:'ko-KR'},'안녕하세요. 보이스메이트 코리아입니다. 한국 사람도 잘 모르는 숨은 여행지를 전화로 안내합니다.');
 spots.forEach(s=>gather.say({voice:'Polly.Seoyeon',language:'ko-KR'},`${s.id}번, ${s.ko}`));
 twiml.say({voice:'Polly.Seoyeon',language:'ko-KR'},'입력이 없습니다. 다시 전화해 주세요.');
 res.type('text/xml').send(twiml.toString());
});
app.post('/choose',(req,res)=>{
 const spot=spots.find(s=>s.id===req.body.Digits)||spots[0];
 const twiml=new twilio.twiml.VoiceResponse();
 twiml.say({voice:'Polly.Seoyeon',language:'ko-KR'},`${spot.ko}. ${spot.desc}`);
 twiml.say({voice:'Polly.Seoyeon',language:'ko-KR'},'즐거운 여행 되세요. 감사합니다.');
 res.type('text/xml').send(twiml.toString());
});
app.listen(process.env.PORT||3000,()=>console.log('VoiceMate Korea listening'));
