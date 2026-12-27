const questions = [
  {q:"You receive an unexpected email saying your bank account will be closed today. It includes a sign-in link. What should you do?", options:["Click quickly before the deadline","Open the bank's official app or type its known website address yourself","Reply with your account details"], answer:1, why:"Correct. Verify the alert through a trusted route instead of using an unexpected link."},
  {q:"Which is the strongest warning sign in a message?", options:["You were expecting the message","The message asks for your one-time password and creates urgency","The sender uses your first name"], answer:1, why:"Requests for passwords or one-time codes, especially under pressure, are a major red flag."},
  {q:"A supplier emails new bank details for an invoice. What is the safest action?", options:["Pay immediately","Reply to the same email asking if it is real","Confirm the change using a previously known phone number or approved process"], answer:2, why:"Payment changes should be verified through an independent, trusted channel."},
  {q:"A website shows a padlock and HTTPS. Does that guarantee it is genuine?", options:["Yes, every HTTPS site is safe","No, HTTPS protects the connection but does not prove the site owner is trustworthy","Yes, if the page looks professional"], answer:1, why:"A phishing website can also use HTTPS. Check the domain and reach the service through a trusted route."},
  {q:"You clicked a suspicious link and entered your work password. What should you do first?", options:["Ignore it if nothing happened","Immediately report it to IT/security and change the password through the official site; follow their instructions","Forward the link to coworkers"], answer:1, why:"Report quickly, change the exposed password using the genuine service, and follow your organization's incident process."},
  {q:"What is spear phishing?", options:["A targeted phishing attempt tailored to a specific person or group","A phishing message sent only by phone","A harmless security test"], answer:0, why:"Spear phishing is targeted and often uses information about the intended victim."}
];
const container = document.getElementById("quiz-container");
function renderQuiz(){
  container.innerHTML = "";
  questions.forEach((item,i)=>{
    const card=document.createElement("article"); card.className="question";
    const heading=document.createElement("h3"); heading.textContent=`${i+1}. ${item.q}`; card.appendChild(heading);
    item.options.forEach((option,j)=>{
      const label=document.createElement("label"); label.className="option";
      const radio=document.createElement("input"); radio.type="radio"; radio.name=`q${i}`; radio.value=j;
      const span=document.createElement("span"); span.textContent=option;
      label.append(radio,span); card.appendChild(label);
    });
    const feedback=document.createElement("div"); feedback.className="feedback"; feedback.id=`feedback-${i}`; card.appendChild(feedback);
    container.appendChild(card);
  });
  document.getElementById("quiz-result").textContent="";
}
document.getElementById("submit-quiz").addEventListener("click",()=>{
  let score=0, answered=0;
  questions.forEach((q,i)=>{
    const selected=document.querySelector(`input[name="q${i}"]:checked`);
    const feedback=document.getElementById(`feedback-${i}`);
    feedback.className="feedback show";
    if(!selected){feedback.classList.add("wrong");feedback.textContent="Not answered. "+q.why;return;}
    answered++;
    if(Number(selected.value)===q.answer){score++;feedback.classList.add("correct");feedback.textContent="Correct! "+q.why;}
    else{feedback.classList.add("wrong");feedback.textContent="Not quite. "+q.why;}
  });
  const result=document.getElementById("quiz-result");
  result.textContent=`Your score: ${score} / ${questions.length}`;
  const note=document.createElement("small");note.textContent=`You answered ${answered} of ${questions.length} questions. Review the feedback above and try again.`;result.appendChild(note);
});
document.getElementById("reset-quiz").addEventListener("click",renderQuiz);
renderQuiz();
