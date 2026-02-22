const btn = document.getElementById('kirim');

document.getElementById('email-form').addEventListener('submit', function(event){
    event.preventDefault();
    btn.value = 'Sending ...';

    const serviceID = 'service_m479mjk';
    const templateID = 'template_ct1hd4h';

    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
        btn.value = 'Send Email';
        alert('Pesan berhasil terkirim');
    }, (err)=> {
        btn.value = 'Send Email';
        alert(JSON.stringify(err));
    });
});