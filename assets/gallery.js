document.addEventListener('DOMContentLoaded',()=>{const cards=[...document.querySelectorAll('.evergreen-project')],filters=[...document.querySelectorAll('[data-filter]')],dialog=document.querySelector('#evergreen-dialog');let last;filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cards.forEach(c=>c.hidden=b.dataset.filter!=='All'&&c.dataset.category!==b.dataset.filter)}));if(dialog){cards.forEach(c=>c.querySelector('[data-project]').addEventListener('click',e=>{last=e.currentTarget;dialog.querySelector('.evergreen-dialog-content').replaceChildren(c.querySelector('template').content.cloneNode(true));dialog.showModal()}));dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>last?.focus());}const form=document.querySelector('#evergreen-contact');
if(form)form.addEventListener('submit',async e=>{
 e.preventDefault();
 const status=form.querySelector('[role=status]'),button=form.querySelector('button[type=submit]');
 if(button.disabled)return;
 button.disabled=true; status.dataset.state='pending'; status.textContent='Sending your enquiry…';
 try{
 const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
 if(!response.ok)throw new Error('Submission failed');
 form.reset(); status.dataset.state='success'; status.textContent='✓ Message sent successfully! Thank you for your enquiry.';
 }catch(error){status.dataset.state='error';status.textContent='Unable to send your message. Please try again later.';}
 finally{button.disabled=false;}
});});
