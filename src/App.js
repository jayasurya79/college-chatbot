
import React, { useState } from "react";

const intents = {
 greeting:["hello","hi","hey"],
 admission:["admission","apply","application"],
 fees:["fees","fee","tuition","cost"],
 hostel:["hostel","accommodation"],
 courses:["courses","programs","degrees"],
 contact:["contact","phone","email"],
 location:["location","address","where"]
};

const knowledge = {
 admission:"Admissions are open for undergraduate and postgraduate programs.",
 fees:"Tuition fees vary by course. Engineering starts from ₹75,000 per year.",
 hostel:"Separate hostel facilities are available for boys and girls.",
 courses:"Available courses include B.Tech, MBA, BBA, BCA, MCA, and M.Tech.",
 contact:"Contact: +91-99999-99999 | admissions@college.edu",
 location:"The college campus is located in Ahmedabad, Gujarat, India."
};

function predictIntent(text){
 for (const [intent, words] of Object.entries(intents)){
   for (const w of words) if(text.includes(w)) return intent;
 }
 return "unknown";
}

function getReply(msg){
 const text = msg.toLowerCase();
 const intent = predictIntent(text);
 if(intent==="greeting") return "Hello! Welcome to the College AI Assistant.";
 if(knowledge[intent]) return knowledge[intent];
 return "Ask me about admission, fees, hostel, courses, contact or location.";
}

export default function App(){
 const [messages,setMessages]=useState([{role:"bot",text:"Welcome to the AI NLP College Chatbot."}]);
 const [input,setInput]=useState("");
 const send=()=>{
   if(!input.trim()) return;
   const user=input;
   const bot=getReply(user);
   setMessages([...messages,{role:"user",text:user},{role:"bot",text:bot}]);
   setInput("");
 };
 return <div style={{fontFamily:"Arial",maxWidth:700,margin:"30px auto"}}>
   <h1>College Chatbot</h1>
   <div style={{border:"1px solid #ccc",padding:15,height:400,overflowY:"auto"}}>
   {messages.map((m,i)=><div key={i} style={{textAlign:m.role==="user"?"right":"left",margin:"8px 0"}}>{m.text}</div>)}
   </div>
   <div style={{display:"flex",gap:8,marginTop:10}}>
   <input style={{flex:1,padding:8}} value={input} onChange={e=>setInput(e.target.value)} placeholder="Type message"/>
   <button onClick={send}>Send</button>
   </div>
 </div>
}
