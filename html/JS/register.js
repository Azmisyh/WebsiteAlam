document.querySelector('button').addEventListener('click', function() {
    const name = document.querySelectorAll('input')[0].value;
    const email = document.querySelectorAll('input')[1].value;
    const password = document.querySelectorAll('input')[2].value;

    if(!name || !email || !password){
        alert("Harap isi semua data!");
        return;
    }

    fetch('data/users.json')
    .then(res => res.json())
    .then(users => {
        if(users.some(u => u.email === email)){
            alert("Email sudah digunakan!");
            return;
        }

        users.push({name, email, password});

        fetch('save.php', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(users)
        }).then(() => {
            alert("Registrasi berhasil!");
            window.location = "index.html";
        });
    });
});
